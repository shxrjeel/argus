"""
ARGUS Treasury Client — Stripe Treasury payment execution.

Supports two modes controlled by STRIPE_MOCK env var:
  - STRIPE_MOCK=true (default): uses deterministic MockStripeBackend
  - STRIPE_MOCK=false: uses real stripe-python SDK against Stripe API

Usage:
    from agent.stripe.treasury_client import TreasuryClient
    client = TreasuryClient()
    result = client.execute_payment(amount=5000, vendor_name="Manchet Studio Ltd", ...)
"""

import os
import logging
from typing import Optional

logger = logging.getLogger("argus.stripe.treasury")

STRIPE_MOCK = os.getenv("STRIPE_MOCK", "true").lower() in ("true", "1", "yes")


class TreasuryClient:
    """
    Executes payments from the Stripe Treasury financial account.

    In mock mode, uses deterministic fixtures matching locked demo numbers.
    In real mode, uses the stripe-python SDK with STRIPE_SECRET_KEY and
    STRIPE_TREASURY_ACCOUNT from the environment.
    """

    def __init__(self):
        self._mock = None
        self._stripe = None
        self._treasury_account = None

        if STRIPE_MOCK:
            from agent.stripe.mock_backend import get_mock_backend
            self._mock = get_mock_backend()
            logger.info("TreasuryClient initialized in MOCK mode")
        else:
            try:
                import stripe
                stripe.api_key = os.getenv("STRIPE_SECRET_KEY")
                self._stripe = stripe
                self._treasury_account = os.getenv("STRIPE_TREASURY_ACCOUNT")
                if not self._treasury_account:
                    raise ValueError(
                        "STRIPE_TREASURY_ACCOUNT not set. "
                        "Set it or use STRIPE_MOCK=true."
                    )
                logger.info(
                    f"TreasuryClient initialized in LIVE mode "
                    f"(account: {self._treasury_account[:8]}...)"
                )
            except ImportError:
                logger.warning(
                    "stripe-python not installed — falling back to mock mode"
                )
                from agent.stripe.mock_backend import get_mock_backend
                self._mock = get_mock_backend()

    @property
    def is_mock(self) -> bool:
        return self._mock is not None

    def execute_payment(
        self,
        amount: float,
        vendor_name: str = "",
        vendor_account: Optional[dict] = None,
        invoice_id: str = "",
        description: str = "",
    ) -> dict:
        """
        Execute a payment from the Treasury financial account.

        Args:
            amount: Payment amount in GBP
            vendor_name: Vendor display name
            vendor_account: Dict with 'sort_code' and 'number' keys
            invoice_id: Invoice reference (e.g. '#4092')
            description: Payment description

        Returns:
            Dict with payment result including payment_id, status, amount
        """
        if self._mock:
            payment = self._mock.create_treasury_payment(
                amount=amount,
                vendor_name=vendor_name,
                vendor_account=vendor_account,
                invoice_id=invoice_id,
            )
            logger.info(
                f"[MOCK] Treasury payment: {payment.payment_id} "
                f"£{amount:,.2f} → {vendor_name}"
            )
            return {
                "payment_id": payment.payment_id,
                "amount": payment.amount,
                "currency": payment.currency,
                "status": payment.status,
                "vendor_name": payment.vendor_name,
                "destination_sort_code": payment.destination_sort_code,
                "destination_account": payment.destination_account,
                "created": payment.created,
                "mock": True,
            }

        # Real Stripe API call
        try:
            # Construct the outbound payment via Treasury
            payment_intent = self._stripe.Treasury.OutboundPayment.create(
                financial_account=self._treasury_account,
                amount=int(amount * 100),  # Stripe expects pence
                currency="gbp",
                description=description or f"Payment to {vendor_name} — {invoice_id}",
                statement_descriptor=f"ARGUS {invoice_id}"[:22],
                metadata={
                    "vendor": vendor_name,
                    "invoice_id": invoice_id,
                    "sort_code": vendor_account.get("sort_code", "") if vendor_account else "",
                    "account": vendor_account.get("number", "") if vendor_account else "",
                },
            )
            logger.info(
                f"[LIVE] Treasury payment: {payment_intent.id} "
                f"£{amount:,.2f} → {vendor_name}"
            )
            return {
                "payment_id": payment_intent.id,
                "amount": amount,
                "currency": "gbp",
                "status": payment_intent.status,
                "vendor_name": vendor_name,
                "destination_sort_code": (
                    vendor_account.get("sort_code", "") if vendor_account else ""
                ),
                "destination_account": (
                    vendor_account.get("number", "") if vendor_account else ""
                ),
                "created": str(payment_intent.created),
                "mock": False,
            }
        except Exception as e:
            logger.error(f"Treasury payment failed: {e}")
            raise

    def get_balance(self) -> dict:
        """Get current treasury balance."""
        if self._mock:
            return self._mock.get_treasury_balance()

        try:
            fa = self._stripe.Treasury.FinancialAccount.retrieve(
                self._treasury_account
            )
            return {
                "object": "treasury.financial_account",
                "id": fa.id,
                "balance": fa.balance,
                "currency": "gbp",
                "status": fa.status,
            }
        except Exception as e:
            logger.error(f"Failed to retrieve treasury balance: {e}")
            raise

    def get_payment_history(self, limit: int = 20) -> list[dict]:
        """List recent payments."""
        if self._mock:
            return self._mock.list_received_credits(limit=limit)

        try:
            payments = self._stripe.Treasury.OutboundPayment.list(
                financial_account=self._treasury_account,
                limit=limit,
            )
            return [
                {
                    "id": p.id,
                    "amount": p.amount,
                    "currency": p.currency,
                    "status": p.status,
                    "description": p.description,
                    "created": p.created,
                }
                for p in payments.data
            ]
        except Exception as e:
            logger.error(f"Failed to list payments: {e}")
            raise

    def get_demo_balance(self) -> float:
        """Return the current balance as a float (for dashboard)."""
        if self._mock:
            return self._mock.treasury_balance
        balance = self.get_balance()
        return balance.get("display_balance", balance.get("balance", {}).get("gbp", 0) / 100)
