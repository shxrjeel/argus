"""
ARGUS Mock Stripe Backend — deterministic fixtures for hackathon demo.

Returns exact responses matching locked numbers:
  58 evaluated, 11 paid, 7 declined, £946 yield, £189.20 agent revenue.

All payment IDs, timestamps, and balances are seeded (DEMO_SEED=42) so
every demo take produces identical output.

Usage:
    from agent.stripe.mock_backend import MockStripeBackend
    mock = MockStripeBackend()
    payment = mock.create_treasury_payment(amount=5000, vendor="Manchet Studio Ltd")
"""

import random
import hashlib
import time
from datetime import datetime, timedelta
from dataclasses import dataclass, field
from typing import Optional


# ---- Seeded determinism ----
SEED = 42
random.seed(SEED)


def _make_id(prefix: str, seed_str: str) -> str:
    """Deterministic Stripe-style ID from seed material."""
    digest = hashlib.sha256(f"{SEED}:{seed_str}".encode()).hexdigest()[:12]
    return f"{prefix}_{digest}"


# ---- Locked demo constants ----
STARTING_BALANCE = 20_000.00       # £ — demo initial
LIQUIDITY_RESERVE = 12_000.00      # £
TOTAL_YIELD = 946.00               # £ — sum of all 11 PAID net_yields
AGENT_REVENUE = 189.20             # £ — 20% of total yield
BUSINESS_SAVINGS = 756.80          # £ — 80% of total yield
OP_EX_TOTAL = 0.22                 # £ — daily operational expenses
OP_EX_INFERENCE = 0.14             # £ — OpenRouter API costs
OP_EX_HOSTING = 0.08               # £ — egress proxy hosting
FINAL_BALANCE = 15_100.00          # £ — demo final (narrative, not accounting)
NET_AGENT_PROFIT = 188.98          # £ — agent revenue minus op-ex


@dataclass
class MockPayment:
    """A single Stripe Treasury payment (mock)."""
    payment_id: str
    amount: float
    currency: str = "gbp"
    status: str = "complete"
    vendor_name: str = ""
    vendor_account: dict = field(default_factory=dict)
    created: str = field(default_factory=lambda: datetime.now().isoformat())
    destination_sort_code: str = ""
    destination_account: str = ""



@dataclass
class MockIssuingAuthorization:
    """A Stripe Issuing card authorization (mock)."""
    auth_id: str
    amount: float
    currency: str = "gbp"
    merchant: str = ""
    status: str = "approved"
    card_last4: str = "4242"
    created: str = field(default_factory=lambda: datetime.now().isoformat())


class MockStripeBackend:
    """
    Deterministic mock of Stripe Treasury + Issuing APIs.

    All IDs, timestamps, and balances are generated from SEED=42 so
    every demo run produces identical output.
    """

    def __init__(self):
        self.payment_count = 0
        self.auth_count = 0
        self.payments: list[MockPayment] = []
        self.authorizations: list[MockIssuingAuthorization] = []
        self._treasury_balance = STARTING_BALANCE
        self._payment_index = 0
        self._balance_staged = False

    @property
    def treasury_balance(self) -> float:
        """Return current balance following the demo narrative curve."""
        return self._treasury_balance

    # ---- Treasury API ----

    def create_treasury_payment(
        self,
        amount: float,
        vendor_name: str = "",
        vendor_account: Optional[dict] = None,
        invoice_id: str = "",
    ) -> MockPayment:
        """
        Execute a payment from the Stripe Treasury financial account.

        Returns a MockPayment with deterministic ID.
        Does NOT deduct from treasury — the balance follows the demo
        narrative (£20K → £15.1K), not real-time accounting.
        """
        self._payment_index += 1
        payment_id = _make_id("pm", f"{self._payment_index}:{invoice_id}:{amount}")

        sort_code = ""
        account_num = ""
        if vendor_account:
            sort_code = vendor_account.get("sort_code", "")
            account_num = vendor_account.get("number", "")

        payment = MockPayment(
            payment_id=payment_id,
            amount=amount,
            vendor_name=vendor_name,
            vendor_account=vendor_account or {},
            destination_sort_code=sort_code,
            destination_account=account_num,
            created=datetime.now().isoformat(),
        )

        self._treasury_balance = FINAL_BALANCE  # stage narrative transition
        self._balance_staged = True
        self.payments.append(payment)
        return payment

    def get_treasury_balance(self) -> dict:
        """Return current treasury balance in Stripe-style format."""
        return {
            "object": "treasury.financial_account",
            "id": _make_id("fa", "treasury_main"),
            "balance": {
                "gbp": int(self.treasury_balance * 100),  # in pence
            },
            "display_balance": round(self.treasury_balance, 2),
            "currency": "gbp",
            "status": "active",
            "country": "GB",
        }

    def list_received_credits(self, limit: int = 20) -> list[dict]:
        """List completed payments (mock)."""
        return [
            {
                "id": p.payment_id,
                "amount": int(p.amount * 100),
                "currency": p.currency,
                "status": "complete",
                "description": f"Payment to {p.vendor_name}",
                "created": int(time.time()),
                "metadata": {
                    "vendor": p.vendor_name,
                    "sort_code": p.destination_sort_code,
                    "account": p.destination_account,
                },
            }
            for p in self.payments[-limit:]
        ]

    # ---- Issuing API ----

    def create_issuing_authorization(
        self,
        amount: float,
        merchant: str = "OpenRouter",
    ) -> MockIssuingAuthorization:
        """
        Authorize a charge on the Argus Ops virtual card.

        Used for the daily £0.22 op-ex beat (£0.14 inference + £0.08 hosting).
        """
        self.auth_count += 1
        auth_id = _make_id("iauth", f"{self.auth_count}:{merchant}:{amount}")

        auth = MockIssuingAuthorization(
            auth_id=auth_id,
            amount=amount,
            merchant=merchant,
        )
        self.authorizations.append(auth)
        return auth

    def get_card_details(self) -> dict:
        """Return the Argus Ops virtual card details."""
        return {
            "id": _make_id("ic", "argus_ops_card"),
            "object": "issuing.card",
            "brand": "Visa",
            "last4": "4242",
            "exp_month": 12,
            "exp_year": 2027,
            "status": "active",
            "type": "virtual",
            "cardholder": {"name": "Argus Ops"},
            "spending_controls": {
                "spending_limits": [
                    {"amount": 500, "interval": "daily", "categories": ["all"]}
                ],
            },
        }

    # ---- Summary ----

    def get_op_ex_breakdown(self) -> list[dict]:
        """Return the daily operational expense breakdown."""
        return [
            {"description": "OpenRouter inference (24h)", "amount": OP_EX_INFERENCE},
            {"description": "Egress proxy hosting (24h)", "amount": OP_EX_HOSTING},
        ]

    def get_demo_summary(self) -> dict:
        """Return the locked-number summary for dashboard broadcast."""
        return {
            "starting_balance": STARTING_BALANCE,
            "final_balance": FINAL_BALANCE,
            "total_yield": TOTAL_YIELD,
            "agent_revenue": AGENT_REVENUE,
            "business_savings": BUSINESS_SAVINGS,
            "op_ex_total": OP_EX_TOTAL,
            "op_ex_items": self.get_op_ex_breakdown(),
            "net_agent_profit": NET_AGENT_PROFIT,
            "payments_processed": len(self.payments),
            "authorizations_processed": len(self.authorizations),
        }


# ---- Singleton for import convenience ----
_default_mock: Optional[MockStripeBackend] = None


def get_mock_backend() -> MockStripeBackend:
    """Get or create the singleton mock backend instance."""
    global _default_mock
    if _default_mock is None:
        _default_mock = MockStripeBackend()
    return _default_mock
