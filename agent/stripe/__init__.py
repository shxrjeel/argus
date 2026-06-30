"""
ARGUS Stripe Integration Package.

Exports the Treasury and Issuing clients for use by the agent server.
Both clients auto-detect STRIPE_MOCK env var (default: true) and fall
back gracefully if stripe-python is not installed.
"""

from agent.stripe.treasury_client import TreasuryClient
from agent.stripe.issuing_client import IssuingClient
from agent.stripe.mock_backend import (
    MockStripeBackend,
    MockPayment,
    MockIssuingAuthorization,get_mock_backend,
    STARTING_BALANCE,
    FINAL_BALANCE,
    TOTAL_YIELD,
    AGENT_REVENUE,
    BUSINESS_SAVINGS,
    OP_EX_TOTAL,
    NET_AGENT_PROFIT,
)

__all__ = [
    "TreasuryClient",
    "IssuingClient",
    "MockStripeBackend",
    "MockPayment",
    "MockIssuingAuthorization",    "get_mock_backend",
    "STARTING_BALANCE",
    "FINAL_BALANCE",
    "TOTAL_YIELD",
    "AGENT_REVENUE",
    "BUSINESS_SAVINGS",
    "OP_EX_TOTAL",
    "NET_AGENT_PROFIT",
]
