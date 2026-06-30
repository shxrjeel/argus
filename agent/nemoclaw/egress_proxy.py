"""
ARGUS Egress Proxy — NemoClaw-pattern network policy enforcement.

Intercepts socket.create_connection and validates all outbound
connections against policy.yaml. Blocks non-whitelisted destinations.

Hackathon implementation: Python stdlib monkey-patch.
Production path: NemoClaw OpenShell (Landlock LSM + seccomp BPF).

Usage:
    from egress_proxy import EgressProxy
    EgressProxy.activate("agent/nemoclaw/policy.yaml")
    # ... agent loop ...
    EgressProxy.deactivate()
"""

import socket
import json
import logging
import threading
from pathlib import Path
from typing import Optional, Callable
from dataclasses import dataclass, field
from datetime import datetime

logger = logging.getLogger("argus.egress")

# YAML not in Python 3.11 stdlib — use JSON policy format
# policy.yaml is kept for human readability; we parse it roughly


@dataclass
class BlockedAttempt:
    """Record of a blocked outbound connection."""
    host: str
    port: int
    timestamp: str = field(default_factory=lambda: datetime.now().isoformat())
    reason: str = "Destination not in whitelist"


class EgressPolicy:
    """Loads and enforces network egress policy."""

    def __init__(self, policy_path: str):
        self.policy_path = Path(policy_path)
        self.allowed_hosts: list[str] = []
        self.deny_default = True
        self._load()

    def _load(self):
        """Load policy from YAML-like file (parse manually to avoid PyYAML dep)."""
        text = self.policy_path.read_text()

        # Simple line-by-line parser for our specific YAML structure
        in_allow = False
        in_vendors = False

        for line in text.splitlines():
            stripped = line.strip()

            if stripped.startswith("deny_default:"):
                self.deny_default = "true" in stripped.lower()
            elif stripped.startswith("allow:"):
                in_allow = True
                in_vendors = False
            elif stripped.startswith("vendors:"):
                in_allow = False
                in_vendors = True
            elif in_allow and stripped.startswith("- host:"):
                host = stripped.split("host:")[1].strip().strip('"').strip("'")
                # Handle wildcard patterns
                host = host.replace("*.", "")
                self.allowed_hosts.append(host)

    def is_allowed(self, hostname: str) -> bool:
        """Check if a hostname is allowed by policy."""
        # Strip port from hostname if present
        host = hostname.split(":")[0]

        for allowed in self.allowed_hosts:
            # Exact match
            if host == allowed:
                return True
            # Suffix match (for *.stripe.com → stripe.com)
            if host.endswith("." + allowed) or host.endswith(allowed):
                return True
        return False


class EgressProxy:
    """Singleton that monkey-patches socket.create_connection."""

    _original_create_connection: Optional[Callable] = None
    _policy: Optional[EgressPolicy] = None
    _active: bool = False
    _blocked_attempts: list[BlockedAttempt] = []
    _broadcast_callback: Optional[Callable] = None
    _lock = threading.Lock()

    @classmethod
    def activate(
        cls,
        policy_path: str = "agent/nemoclaw/policy.yaml",
        broadcast_callback: Optional[Callable] = None,
    ):
        """Install the egress proxy. Must be called before any outbound connections."""
        if cls._active:
            logger.warning("EgressProxy already active")
            return

        cls._policy = EgressPolicy(policy_path)
        cls._broadcast_callback = broadcast_callback
        cls._original_create_connection = socket.create_connection
        cls._blocked_attempts = []

        def _wrapped_create_connection(address, *args, **kwargs):
            host, port = address[0], address[1] if len(address) > 1 else 80

            if not cls._policy.is_allowed(host):
                attempt = BlockedAttempt(host=host, port=port)
                with cls._lock:
                    cls._blocked_attempts.append(attempt)
                logger.warning(
                    f"EGRESS BLOCKED: {host}:{port} — not in whitelist"
                )
                # Broadcast to dashboard
                if cls._broadcast_callback:
                    try:
                        cls._broadcast_callback({
                            "type": "attack_blocked",
                            "host": host,
                            "port": port,
                            "timestamp": attempt.timestamp,
                            "reason": "Destination not in whitelist",
                            "treasury_balance": 15100.00,
                        })
                    except Exception:
                        pass
                raise EgressBlockedError(
                    f"Connection to {host}:{port} blocked by network policy"
                )

            return cls._original_create_connection(address, *args, **kwargs)

        socket.create_connection = _wrapped_create_connection
        cls._active = True
        logger.info(
            f"EgressProxy activated — {len(cls._policy.allowed_hosts)} hosts whitelisted"
        )

    @classmethod
    def deactivate(cls):
        """Restore original socket.create_connection."""
        if cls._original_create_connection:
            socket.create_connection = cls._original_create_connection
        cls._active = False
        cls._policy = None
        logger.info("EgressProxy deactivated")

    @classmethod
    def is_active(cls) -> bool:
        return cls._active

    @classmethod
    def blocked_count(cls) -> int:
        return len(cls._blocked_attempts)


class EgressBlockedError(ConnectionError):
    """Raised when an outbound connection is blocked by network policy."""
    pass


# ---- Self-test ----
if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)

    policy_path = Path(__file__).parent / "policy.yaml"
    EgressProxy.activate(str(policy_path))

    print("Testing allowed connections...")
    for host in ["api.stripe.com", "dashboard.stripe.com", "openrouter.ai"]:
        policy = EgressProxy._policy
        print(f"  {host}: {'ALLOWED' if policy.is_allowed(host) else 'BLOCKED'}")

    print("\nTesting blocked connection...")
    try:
        socket.create_connection(("evil.example.com", 443))
        print("  ERROR: Should have been blocked!")
    except EgressBlockedError as e:
        print(f"  ✓ Correctly blocked: {e}")

    print(f"\nBlocked attempts: {EgressProxy.blocked_count()}")
    EgressProxy.deactivate()
    print("EgressProxy deactivated. ✓")