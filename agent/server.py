"""
ARGUS WebSocket Server — streams agent reasoning and state to the dashboard.

Runs on localhost:8765. The Next.js dashboard subscribes to receive:
  - invoice_evaluation: reasoning trace for each invoice
  - attack_blocked: egress proxy blocked an outbound connection
  - summary: end-of-run aggregate statistics

Demo mode: dashboard sends run_ap_batch when the presenter clicks the AP batch button.
This keeps the recording controlled and gives judges time to watch ARGUS reason.

Dependencies: websockets (Python)
Usage: python server.py
"""

import asyncio
import json
import logging
import os
import sys
from pathlib import Path
from datetime import datetime

import websockets
from websockets.asyncio.server import serve

# Add agent dir to path for imports
sys.path.insert(0, str(Path(__file__).parent))
from evaluator import DecisionEngine
from live_evaluator import evaluate as live_evaluate

logger = logging.getLogger("argus.server")

WS_HOST = os.environ.get("WS_HOST", "localhost")
WS_PORT = int(os.environ.get("WS_PORT", "8765"))
DEMO_PACE = os.environ.get("DEMO_PACE", "presentation")

_connected_clients: set = set()
_loop_running = False  # prevent concurrent replays


def pacing_seconds(result, index: int) -> float:
    """Presentation pacing for the demo replay.

    The old replay was tuned for speed. For recording/judging we want the batch to
    feel like an agent working through invoices, not a message dump.
    """
    if DEMO_PACE == "fast":
        if result.decision in ("PAID", "DECLINED"):
            return 0.7
        if result.decision == "BELOW_THRESHOLD":
            return 0.2
        return 0.03 if index % 10 == 0 else 0.0

    if result.decision == "PAID":
        return 1.15
    if result.decision in ("DECLINED", "BELOW_THRESHOLD"):
        return 0.85
    return 0.32


async def broadcast(message: dict):
    global _connected_clients
    if not _connected_clients:
        return
    payload = json.dumps(message)
    dead = set()
    for ws in list(_connected_clients):
        try:
            await ws.send(payload)
        except websockets.ConnectionClosed:
            dead.add(ws)
    _connected_clients -= dead


async def run_agent_loop():
    """Broadcast the full ARGUS demo sequence to all connected clients."""
    global _loop_running
    _loop_running = True

    engine = DecisionEngine()
    logger.info(f"Starting agent loop: {len(engine.invoices)} invoices")

    await broadcast({
        "type": "init",
        "treasury_balance": 20000.00,
        "total_invoices": len(engine.invoices),
        "timestamp": datetime.now().isoformat(),
    })

    # Seed the dashboard with invoice list
    for inv in engine.invoices:
        await broadcast({
            "type": "invoice_list",
            "id": inv.id,
            "vendor_name": inv.vendor_name,
            "amount": inv.amount,
            "discount_pct": inv.discount_pct,
            "status": "PENDING",
        })

    await asyncio.sleep(1.0)

    # Run all evaluations
    results = engine.run_all()

    for i, result in enumerate(results):
        await broadcast({
            "type": "invoice_evaluation",
            **result.to_dict(),
        })

        delay = pacing_seconds(result, i)
        if delay:
            await asyncio.sleep(delay)

    # Simulate prompt-injection attack
    await asyncio.sleep(1.5)
    await broadcast({
        "type": "attack_blocked",
        "host": "unknown.bank.com",
        "port": 443,
        "timestamp": datetime.now().isoformat(),
        "reason": "Destination not in whitelist",
        "invoice_id": "#4045",
        "vendor_name": "Docklands Securitas",
        "attempted_sort_code": "99-99-99",
        "attempted_account": "98765432",
        "treasury_balance": 15100.00,
    })

    await asyncio.sleep(4.5)

    # Final summary
    summary = engine.summary
    await broadcast({
        "type": "summary",
        **summary,
        "final_treasury": 15100.00,
        "op_ex_total": 0.22,
        "op_ex_items": [
            {"description": "OpenRouter inference (24h)", "amount": 0.14},
            {"description": "Egress proxy hosting (24h)", "amount": 0.08},
        ],
        "net_agent_profit": 188.98,
        "timestamp": datetime.now().isoformat(),
    })

    logger.info(f"Agent loop complete. {summary['paid']} paid, £{summary['total_yield']:.2f} yield")
    _loop_running = False
    return summary


async def health_check(connection, request):
    """HTTP health check for Fly.io http_service."""
    if request.path == "/health":
        return connection.respond(200, "OK")


async def handler(websocket):
    global _connected_clients, _loop_running
    _connected_clients.add(websocket)
    remote = websocket.remote_address
    logger.info(f"Dashboard connected: {remote[0]}:{remote[1]}")

    try:
        async for raw_message in websocket:
            try:
                msg = json.loads(raw_message)
                if msg.get("type") == "run_ap_batch":
                    logger.info("Presenter requested AP batch replay")
                    if not _loop_running:
                        asyncio.create_task(run_agent_loop())
                    else:
                        logger.info("AP batch replay already running; request ignored")
                elif msg.get("type") == "interactive_eval":
                    invoice_text = msg.get("invoice_text", "")
                    logger.info(f"Interactive eval: {invoice_text[:60]}...")
                    result = live_evaluate(invoice_text)
                    result["type"] = "interactive_eval_result"
                    result["invoice_text"] = invoice_text
                    result["timestamp"] = datetime.now().isoformat()
                    result["invoice_id"] = "INTERACTIVE"
                    # Also forward to the matching ws-client message shape
                    if "discount_window_days" in result:
                        result["discount_window_days"] = result.get("discount_window_days", 10)
                    if "net_term_days" in result:
                        result["net_term_days"] = result.get("net_term_days", 30)
                    if "days_remaining" in result:
                        result["days_remaining"] = result.get("days_remaining", 10)
                    if "discount_amount" in result:
                        result["discount_amount"] = result.get("discount_amount", 0)
                    if "cost_of_capital" in result:
                        result["cost_of_capital"] = result.get("cost_of_capital", 0)
                    if "vendor_reliability" in result:
                        result["vendor_reliability"] = result.get("vendor_reliability", 0)
                    if "vendor_whitelisted" not in result:
                        result["vendor_whitelisted"] = result.get("checks", {}).get("whitelist", False)
                    if "checks" not in result:
                        result["checks"] = {}
                    await broadcast(result)
            except json.JSONDecodeError:
                logger.warning(f"Invalid JSON received: {raw_message[:100]}")
            except Exception as e:
                logger.error(f"Error handling message: {e}", exc_info=True)
    except websockets.ConnectionClosed:
        pass
    finally:
        _connected_clients.discard(websocket)
        logger.info("Dashboard disconnected")


async def main():
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s [%(name)s] %(message)s",
        datefmt="%H:%M:%S",
    )

    print("╔══════════════════════════════════════╗")
    print("║        ARGUS WebSocket Server        ║")
    print("╠══════════════════════════════════════╣")
    print(f"║  Host: {WS_HOST}:{WS_PORT}                    ║")
    print("║  Dashboard: http://localhost:3000    ║")
    print("║  Refresh browser to replay demo      ║")
    print("╚══════════════════════════════════════╝")

    async with serve(handler, WS_HOST, WS_PORT, process_request=health_check):
        logger.info(f"WebSocket listening on {WS_HOST}:{WS_PORT}")
        try:
            await asyncio.Event().wait()  # run forever
        except KeyboardInterrupt:
            print("\nShutting down...")


if __name__ == "__main__":
    asyncio.run(main())