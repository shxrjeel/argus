# ARGUS — Architecture & Tech Stack

Technical Design Document · v1.1 (Phase 0 Pivot Applied)

## 1. System Architecture Overview

Argus runs the Hermes Agent with a Python network egress proxy enforcing NemoClaw-pattern policy. The proxy enforces network namespace isolation and declarative egress whitelisting (YAML policy file). The agent core orchestrates three custom skills: Invoice Evaluator, Decision Engine, and Payment Executor. A Next.js dashboard on localhost:3000 subscribes to a WebSocket stream from the agent to render reasoning, treasury state, and alerts in real time.

```
┌─────────────────────────────────────────────────────────────┐
│               PYTHON EGRESS PROXY (NemoClaw-pattern)        │
│  ┌────────────────────────────────────────────────────────┐ │
│  │            HERMES AGENT  (argus-agent profile)         │ │
│  │                                                        │ │
│  │  ┌────────────┐   ┌────────────┐   ┌──────────────┐   │ │
│  │  │ Invoice    │ → │ Decision   │ → │ Payment      │   │ │
│  │  │ Evaluator  │   │ Engine     │   │ Executor     │   │ │
│  │  │ (Skill)    │   │ (Skill)    │   │ (Skill)      │   │ │
│  │  └────────────┘   └────────────┘   └──────────────┘   │ │
│  │       ↑                                  ↓             │ │
│  │  ┌────────────┐                  ┌──────────────┐     │ │
│  │  │ Invoice    │                  │ Stripe       │     │ │
│  │  │ Dataset    │                  │ Treasury +   │     │ │
│  │  │ (JSON)     │                  │ Issuing API  │     │ │
│  │  └────────────┘                  └──────────────┘     │ │
│  └────────────────────────────────────────────────────────┘ │
│                              ↓                              │
│        ┌──────────────────────────────────────────┐         │
│        │   YAML NETWORK EGRESS POLICY             │         │
│        │   Allow: api.stripe.com (whitelisted)    │         │
│        │   Allow: openrouter.ai (inference)       │         │
│        │   Allow: <whitelisted vendor accounts>   │         │
│        │   Deny:  *                               │         │
│        └──────────────────────────────────────────┘         │
└─────────────────────────────────────────────────────────────┘
                               ↓  WebSocket (localhost:8765)
┌─────────────────────────────────────────────────────────────┐
│              NEXT.JS DASHBOARD  (localhost:3000)             │
│  ┌──────────┐   ┌──────────────────┐   ┌─────────────────┐  │
│  │ AP Inbox │   │ Agent Brain      │   │ Treasury Widget │  │
│  │ (left)   │   │ (centre)         │   │ (right)         │  │
│  └──────────┘   └──────────────────┘   └─────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## 2. Component Breakdown

### 2.1 Hermes Agent Core (Backend)
- **Runtime** — Hermes Agent v0.16+ Desktop, argus-agent profile
- **LLM router** — OpenRouter API (DeepSeek V4 Pro primary, V4 Flash for cheap reasoning)
- **Skills** — 3 custom skills (Invoice Evaluator, Decision Engine, Payment Executor)
- **Memory** — SQLite FTS5, agent-curated (Hermes default)
- **Dashboard channel** — WebSocket on localhost:8765, JSON message protocol

### 2.2 Python Egress Proxy (NemoClaw-Pattern)
- **Runtime** — Python 3.11+, stdlib-only (no external dependencies)
- **Policy engine** — Reads `policy.yaml`, enforces declarative allow/deny rules
- **Interception** — Monkey-patches `socket.create_connection` to route all outbound traffic through policy check
- **Blocking behaviour** — On deny: raises `EgressBlockedError`, logs destination + timestamp, broadcasts to WebSocket for dashboard Attack Flash
- **Production path** — NemoClaw OpenShell container (kernel-level Landlock LSM + seccomp BPF). This Python proxy implements the same policy pattern for hackathon development. Labelled honestly in writeup and demo.

> **Hackathon note:** Production deployment would use NemoClaw OpenShell for kernel-level enforcement (Landlock LSM, seccomp BPF, network namespaces). The Python proxy implements identical policy logic and produces identical demo surface — the blocked transaction, the red flash, the unchanged treasury balance. This is the documented fallback from the Architecture v1.0 Section 2.2.

### 2.3 Stripe Integration
- **Treasury** — UK test mode, £20,000 starting balance
- **Issuing** — one virtual card issued to 'Argus Ops' for the £0.14 self-payment beat
- **SDK** — official stripe-python
- **Webhook relay** — localhost:3000/api/stripe-webhook (ngrok if needed for live recording)

### 2.4 Dashboard (Frontend)
- **Framework** — Next.js 14 (App Router) + TypeScript 5
- **Styling** — Tailwind CSS 3.4, custom Argus palette
- **State** — Zustand
- **Real-time** — native WebSocket client → agent backend
- **Charts** — Recharts (treasury growth line chart)
- **Icons** — Lucide React
- **Motion** — Framer Motion (red attack flash and balance tween only)

## 3. Data Flow

1. Hermes loads invoices.json at session start
2. Invoice Evaluator skill reads next invoice, computes rubric inputs
3. Decision Engine emits PAY or DECLINE with full reasoning trace
4. Each trace streams via WebSocket to dashboard Agent Brain pane
5. On PAY → Payment Executor calls Stripe Treasury API
6. **Python egress proxy intercepts:** destination ∈ whitelist? forward, else block + log + broadcast Attack Flash
7. On success: Treasury balance updates, broadcast to dashboard Treasury Widget
8. Once daily: Issuing card pays £0.22 op-ex; broadcast to dashboard

## 4. File / Folder Structure

```
argus/
├── README.md
├── docs/
│   ├── argus-prd.md
│   ├── argus-architecture.md    ← this file
│   ├── argus-ui-spec.md
│   └── decisions.md
├── agent/
│   ├── skills/
│   │   ├── invoice_evaluator.md
│   │   ├── decision_engine.md
│   │   └── payment_executor.md
│   ├── data/
│   │   ├── invoices.json          # 58 synthetic invoices
│   │   ├── vendor_whitelist.json  # 12 approved bank accounts
│   │   └── vendor_reliability.json
│   ├── nemoclaw/
│   │   ├── policy.yaml            # network egress whitelist (YAML)
│   │   └── egress_proxy.py        # Python egress proxy (NemoClaw-pattern)
│   └── stripe/
│       ├── treasury_client.py
│       └── issuing_client.py
├── dashboard/
│   ├── app/
│   │   ├── page.tsx               # main 3-pane layout
│   │   ├── api/
│   │   │   ├── ws/route.ts        # WebSocket relay
│   │   │   └── stripe-webhook/route.ts
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ApInbox.tsx
│   │   ├── AgentBrain.tsx
│   │   ├── TreasuryWidget.tsx
│   │   ├── AttackFlash.tsx
│   │   └── Phase2Slide.tsx
│   ├── lib/
│   │   ├── store.ts               # Zustand store
│   │   └── ws-client.ts
│   ├── tailwind.config.ts
│   └── package.json
└── demo/
    ├── script.md                  # final voiceover script
    ├── q-and-a.md                 # 10 anticipated judge questions
    └── tweet.md                   # submission tweet
```

## 5. Environment Variables (.env.local)

```
OPENROUTER_API_KEY=***
STRIPE_SECRET_KEY=***
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_TREASURY_ACCOUNT=fa_test_...
STRIPE_ISSUING_CARD=ic_test_...
EGRESS_POLICY_PATH=./agent/nemoclaw/policy.yaml
WS_PORT=8765
DASHBOARD_PORT=3000
NEXT_PUBLIC_WS_URL=ws://localhost:8765
DEMO_SEED=42
```

## 6. External Dependencies (versions locked)

| Package | Version | Purpose |
|---------|---------|---------|
| next | 14.2.x | App framework |
| react | 18.3.x | UI |
| typescript | 5.5.x | Types |
| tailwindcss | 3.4.x | Styling |
| zustand | 4.5.x | State |
| recharts | 2.12.x | Treasury chart |
| lucide-react | latest | Icons |
| framer-motion | 11.x | Red flash + tweens |
| stripe (python) | 8.x | Stripe API |
| websockets (python) | 12.x | WS server |
| pydantic | 2.x | Schema validation |

**Egress proxy has zero external dependencies** — Python 3.11 stdlib only (socket, yaml from stdlib, json, logging).

## 7. Build Sequence (maps to 10-day plan)

- Day 1 — Python egress proxy + policy.yaml + WebSocket stub
- Day 2 — Stripe Treasury + Issuing wiring + synthetic data
- Day 3 — Hermes skills + decision rubric + closed loop
- Day 4 — Attack vector + WebSocket bridge
- Days 5–6 — Dashboard
- Day 7 — Dry run + code freeze
- Days 8–10 — Record, edit, write, submit

## 8. Testing Strategy

No unit tests. Build one `e2e_smoke.py` that loads invoices, runs the full decision loop, and asserts 11 paid / 7 declined / £946 yield / £189.20 revenue. Trigger the attack vector and assert the egress proxy blocks the destination and treasury balance unchanged. This is hackathon code with one demo path — smoke test is sufficient.
