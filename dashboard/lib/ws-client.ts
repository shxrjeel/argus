"use client";

import { useStore } from "./store";

const WS_URL =
  process.env.NEXT_PUBLIC_WS_URL ||
  (typeof window !== "undefined" && window.location.protocol === "https:"
    ? "wss://argus-server.fly.dev"
    : "ws://localhost:8765");

let ws: WebSocket | null = null;
let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
let shouldReconnect = true;

export function connectWebSocket() {
  shouldReconnect = true;
  if (ws?.readyState === WebSocket.OPEN) return;

  ws = new WebSocket(WS_URL);

  ws.onopen = () => {
    console.log("[WS] Connected to ARGUS server", WS_URL);
    (window as unknown as Record<string, unknown>).__ws_connected = true;
    useStore.getState().setWs(ws);
  };

  ws.onmessage = (event) => {
    try {
      const msg = JSON.parse(event.data);
      const store = useStore.getState();

      switch (msg.type) {
        case "init":
          store.resetDemoState();
          useStore.getState().setTreasury({ balance: msg.treasury_balance });
          break;

        case "invoice_list": {
          const current = useStore.getState().invoices;
          if (!current.find((inv) => inv.id === msg.id)) {
            store.setInvoices(current.concat({
              id: msg.id,
              vendor_name: msg.vendor_name,
              amount: msg.amount,
              discount_pct: msg.discount_pct,
              status: "PENDING" as const,
            }));
          }
          break;
        }

        case "invoice_evaluation": {
          const existingInvoice = useStore.getState().invoices.find((inv) => inv.id === msg.invoice_id);
          if (existingInvoice && existingInvoice.status !== "PENDING" && existingInvoice.status !== "EVALUATING") {
            break;
          }

          // Add reasoning block
          const block = {
            invoice_id: msg.invoice_id,
            vendor_name: msg.vendor_name,
            amount: msg.amount,
            discount_pct: msg.discount_pct,
            discount_window_days: msg.discount_window_days,
            net_term_days: msg.net_term_days,
            days_remaining: msg.days_remaining,
            discount_amount: msg.discount_amount,
            cost_of_capital: msg.cost_of_capital,
            net_yield: msg.net_yield,
            agent_fee: msg.agent_fee,
            business_savings: msg.business_savings,
            decision: msg.decision,
            decline_reason: msg.decline_reason,
            vendor_reliability: msg.vendor_reliability,
            vendor_whitelisted: msg.vendor_whitelisted,
            checks: msg.checks,
            timestamp: msg.timestamp,
          };
          store.addReasoningBlock(block);

          // Seed invoice in list if missed (reconnect scenario)
          const current = useStore.getState().invoices;
          if (!current.find((inv) => inv.id === msg.invoice_id)) {
            store.setInvoices([...current, {
              id: msg.invoice_id,
              vendor_name: msg.vendor_name,
              amount: msg.amount,
              discount_pct: msg.discount_pct,
              status: "PENDING",
            }]);
          }

          // Update invoice status
          const status =
            msg.decision === "PAID"
              ? "PAID"
              : msg.decision === "DECLINED"
              ? "DECLINED"
              : msg.decision === "BELOW_THRESHOLD"
              ? "BELOW_THRESHOLD"
              : "NO_DISCOUNT";
          store.updateInvoiceStatus(
            msg.invoice_id, 
            status as "PAID" | "DECLINED" | "BELOW_THRESHOLD" | "NO_DISCOUNT", 
            msg.decline_reason
          );

          // Update treasury for paid invoices
          if (msg.decision === "PAID") {
            const t = store.treasury;
            store.setTreasury({
              balance: msg.treasury_after,
              total_yield: t.total_yield + msg.net_yield,
              agent_revenue: t.agent_revenue + msg.agent_fee,
              business_savings: t.business_savings + msg.business_savings,
            });
          }
          break;
        }

        case "attack_blocked":
          store.triggerAttackFlash(msg);
          // Auto-dismiss after 4 seconds
          setTimeout(() => store.dismissAttackFlash(), 4000);
          break;

        case "summary":
          store.setSummary(msg);
          store.setBatchRunning(false);
          store.setTreasury({
            balance: msg.final_treasury,
            total_yield: msg.total_yield,
            agent_revenue: msg.agent_revenue,
            business_savings: msg.business_savings,
            op_ex_total: msg.op_ex_total,
            net_profit: msg.net_agent_profit,
          });
          break;

        case "interactive_eval_result": {
          const interactiveResult = {
            invoice_text: msg.invoice_text,
            vendor_name: msg.vendor_name,
            amount: msg.amount,
            discount_pct: msg.discount_pct,
            decision: msg.decision,
            decline_reason: msg.decline_reason,
            net_yield: msg.net_yield,
            agent_fee: msg.agent_fee,
            checks: msg.checks,
            reasoning: msg.reasoning,
            timestamp: msg.timestamp,
          };
          store.setInteractiveResult(interactiveResult);
          store.applyInteractiveTreasuryImpact(interactiveResult);
          // Also push into reasoning feed so it shows in AgentBrain
          store.addReasoningBlock({
            invoice_id: msg.invoice_id || "INTERACTIVE",
            vendor_name: msg.vendor_name || "Live Input",
            amount: msg.amount || 0,
            discount_pct: msg.discount_pct || 0,
            discount_window_days: msg.discount_window_days || 10,
            net_term_days: msg.net_term_days || 30,
            days_remaining: msg.days_remaining || 10,
            discount_amount: msg.discount_amount || 0,
            cost_of_capital: msg.cost_of_capital || 0,
            net_yield: msg.net_yield || 0,
            agent_fee: msg.agent_fee || 0,
            business_savings: msg.business_savings || 0,
            decision: msg.decision,
            decline_reason: msg.decline_reason,
            vendor_reliability: msg.vendor_reliability || 0,
            vendor_whitelisted: msg.vendor_whitelisted ?? false,
            checks: msg.checks || {},
            timestamp: msg.timestamp,
          });
          break;
        }
      }
    } catch (err) {
      console.error("[WS] Failed to parse message:", err);
    }
  };

  ws.onclose = () => {
    console.log("[WS] Disconnected");
    (window as unknown as Record<string, unknown>).__ws_connected = false;
    useStore.getState().setWs(null);
    ws = null;
    if (shouldReconnect) {
      reconnectTimer = setTimeout(connectWebSocket, 2000);
    }
  };

  ws.onerror = (err) => {
    console.error("[WS] Error:", err);
  };
}

export function disconnectWebSocket() {
  shouldReconnect = false;
  if (reconnectTimer) {
    clearTimeout(reconnectTimer);
    reconnectTimer = null;
  }
  if (ws) {
    ws.close();
    ws = null;
  }
}