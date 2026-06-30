"""
ARGUS Issuing Client — Stripe Issuing virtual card for agent op-ex.

Supports two modes controlled by STRIPE_MOCK env var:
  - STRIPE_MOCK=true (default): uses deterministic MockStripeBackend
  - STRIPE_MOCK=false: uses real stripe-python SDK against Stripe API

Usage:
    from agent.stripe.issuing_client import IssuingClient
    client = IssuingClient()
    auth = client.charge_op_ex(amount=0.14, merchant="OpenRouter")
"""

import os
import logging
from typing import Optional

logger = logging.getLogger("argus.stripe.issuing")

STRIPE_MOCK = os.getenv("STRIPE_MOCK", "true").lower() in ("true", "1", "yes")


class IssuingClient:
    """
    Manages the Argus Ops virtual card for autonomous operational expenses.

    In mock mode, uses deterministic fixtures.
    In real mode, creates Issuing authorizations against the virtual card.
    """

    def __init__(self):
        self._mock = None
        self._stripe = None
        self._card_id = None

        if STRIPE_MOCK:
            from agent.stripe.mock_backend import get_mock_backend
            self._mock = get_mock_backend()
            logger.info("IssuingClient initialized in MOCK mode")
        else:
            try:
                import stripe
                stripe.api_key = os.getenv("STRIPE_SECRET_KEY")
                self._stripe = stripe
                self._card_id = os.getenv("STRIPE_ISSUING_CARD")
                if not self._card_id:
                    raise ValueError(
                        "STRIPE_ISSUING_CARD not set. "
                        "Set it or use STRIPE_MOCK=true."
                    )
                logger.info(
                    f"IssuingClient initialized in LIVE mode "
                    f"(card: {self._card_id[:8]}...)"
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

    def charge_op_ex(
        self,
        amount: float,
        merchant: str = "OpenRouter",
    ) -> dict:
        """
        Charge an operational expense to the Argus Ops virtual card.

        Args:
            amount: Charge amount in GBP
            merchant: Merchant description (e.g. 'OpenRouter', 'Hetzner')

        Returns:
            Dict with authorization result including auth_id, status, amount
        """
        if self._mock:
            auth = self._mock.create_issuing_authorization(
                amount=amount,
                merchant=merchant,
            )
            logger.info(
                f"[MOCK] Issuing authorization: {auth.auth_id} "
                f"£{amount:.2f} — {merchant}"
            )
            return {
                "auth_id": auth.auth_id,
                "amount": auth.amount,
                "currency": auth.currency,
                "merchant": auth.merchant,
                "status": auth.status,
                "card_last4": auth.card_last4,
                "created": auth.created,
                "mock": True,
            }

        # Real Stripe Issuing authorization
        try:
            authorization = self._stripe.Issuing.Authorization.create(
                card=self._card_id,
                amount=int(amount * 100),  # Stripe expects pence
                currency="gbp",
                merchant_data={
                    "category": "computer_software",
                    "name": merchant,
                },
                metadata={
                    "purpose": "agent_operational_expense",
                    "merchant": merchant,
                },
            )
            logger.info(
                f"[LIVE] Issuing authorization: {authorization.id} "
                f"£{amount:.2f} — {merchant}"
            )
            return {
                "auth_id": authorization.id,
                "amount": amount,
                "currency": "gbp",
                "merchant": merchant,
                "status": authorization.status,
                "card_last4": self.get_card_details().get("last4", "****"),
                "created": str(authorization.created),
                "mock": False,
            }
        except Exception as e:
            logger.error(f"Issuing authorization failed: {e}")
            raise

    def get_card_details(self) -> dict:
        """Get Argus Ops virtual card details."""
        if self._mock:
            return self._mock.get_card_details()

        try:
            card = self._stripe.Issuing.Card.retrieve(self._card_id)
            return {
                "id": card.id,
                "object": "issuing.card",
                "brand": card.brand,
                "last4": card.last4,
                "exp_month": card.exp_month,
                "exp_year": card.exp_year,
                "status": card.status,
                "type": card.type,
                "cardholder": card.cardholder,
            }
        except Exception as e:
            logger.error(f"Failed to retrieve card details: {e}")
            raise

    def pay_daily_op_ex(self) -> list[dict]:
        """
        Pay all daily operational expenses.
        
        Returns list of authorization results for:
          - £0.14 OpenRouter inference (24h)
          - £0.08 Egress proxy hosting (24h)
        """
        results = []
        for item in [("OpenRouter", 0.14), ("Hetzner", 0.08)]:
            merchant, amount = item
            result = self.charge_op_ex(amount=amount, merchant=merchant)
            results.append(result)
        
        total = sum(r["amount"] for r in results)
        logger.info(f"Daily op-ex paid: £{total:.2f} across {len(results)} charges")
        return results
