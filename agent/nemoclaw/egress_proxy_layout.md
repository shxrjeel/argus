# Egress Proxy — File Layout & Structure

## Location
`argus/agent/nemoclaw/egress_proxy.py`

## Why this folder
The folder is named `nemoclaw/` even though we're using a Python proxy — this preserves the production intent. When NemoClaw OpenShell is available (post-hackathon), the policy.yaml stays identical, and `egress_proxy.py` is replaced by the OpenShell container. The folder name signals the architectural intent to judges.

## What it imports (stdlib only, zero dependencies)
```python
import socket
import yaml        # from Python 3.11 stdlib (actually need PyYAML — check; fallback: json policy)
import json
import logging
from pathlib import Path
from typing import Optional
```

**Note on YAML:** Python 3.11 stdlib doesn't include a YAML parser. We'll either:
- Use `json` for the policy file instead (rename to `policy.json`), OR
- Add `pyyaml` as the single pip dependency (lighter than Docker)

Decision deferred to Day 1. Both are <5 min to implement.

## Class structure
```
EgressPolicy        — loads policy.yaml, provides .is_allowed(hostname) → bool
EgressProxy         — singleton, monkey-patches socket.create_connection
EgressBlockedError  — custom exception raised on blocked connections
```

## Public API
```python
# One call to activate before agent loop starts
EgressProxy.activate(policy_path="agent/nemoclaw/policy.yaml")

# After agent loop, optional
EgressProxy.deactivate()

# Query (for dashboard status)
EgressProxy.is_active() -> bool
EgressProxy.blocked_count() -> int
```

## How interception works
1. `EgressProxy.activate()` saves the original `socket.create_connection`
2. Replaces it with a wrapped version that:
   a. Extracts the destination hostname from the address tuple
   b. Checks against `EgressPolicy.is_allowed(hostname)`
   c. If allowed → delegates to original `socket.create_connection`
   d. If blocked → raises `EgressBlockedError`, logs destination + timestamp, broadcasts to WebSocket
3. `EgressProxy.deactivate()` restores the original — only needed for cleanup/testing

## Policy file format (policy.yaml)
```yaml
# ARGUS Egress Policy — NemoClaw-pattern whitelist
# Production: enforced by NemoClaw OpenShell (Landlock LSM + seccomp BPF)
# Hackathon: enforced by egress_proxy.py (same logic, Python implementation)

allow:
  - host: api.stripe.com
    purpose: Treasury + Issuing API calls
  - host: openrouter.ai
    purpose: LLM inference
  - host: "*.stripe.com"
    purpose: Stripe webhooks and dashboard

deny_default: true  # block everything not explicitly allowed

# Whitelisted vendor bank accounts (by sort code + account pattern)
# In production, NemoClaw enforces these at the network namespace level
vendors:
  - sort_code: "12-34-56"
    account: "12345678"
    name: "Manchet Studio Ltd"
  # ... (12 total)
```

## Files in this directory
```
agent/nemoclaw/
├── policy.yaml          # Egress whitelist (the demo artefact judges see)
├── egress_proxy.py      # Python proxy (~150 lines, Day 1 build)
└── README.md            # "Production uses NemoClaw OpenShell. This proxy 
                         #  implements identical policy for hackathon dev."
```

## Writeup paragraph (for final submission doc)
> **Network Security Implementation.** For the hackathon, Argus enforces network egress policy via a pure-Python proxy (`egress_proxy.py`) that implements the NemoClaw-pattern declarative whitelist. All outbound connections — Stripe API calls, LLM inference requests, payment destinations — are intercepted and validated against `policy.yaml`. Non-whitelisted destinations are blocked at the socket layer, the violation is logged, and the dashboard triggers a full-screen attack flash. In production, this identical `policy.yaml` is enforced at the kernel level by NemoClaw OpenShell (Landlock LSM + seccomp BPF + network namespaces), providing filesystem and syscall isolation in addition to network policy. The Python proxy is the documented hackathon fallback from the architecture specification and delivers identical demo surface — the blocked transaction, the red flash, the unchanged treasury balance — with the same policy artefact the judges can inspect.
