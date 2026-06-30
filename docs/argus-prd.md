# ARGUS — Product Requirements Document

v1.0 (Build PRD) · Hermes Agent Accelerated Business Hackathon

## 1. Problem Statement

UK SMBs with £500K–£10M annual AP volumes leave treasury yield on the table every day. Their vendors offer 2/10 net 30 discounts, but capturing them requires daily invoice triage, working-capital availability checks, vendor reliability assessment, and manual payment execution. Taulia, C2FO, and Tradeshift have solved this for enterprises with £50M+ AP volumes for 15 years, but their cost-to-serve makes the SMB tier structurally unprofitable. Roughly 4.2M UK businesses are unserved by dynamic discounting today.

## 2. Product Vision

Argus is an autonomous agent that operates as an economic principal. It holds working capital in Stripe Treasury, evaluates AP invoices for early-pay opportunities, executes payments within NemoClaw-bounded guardrails, and retains 20% of captured spread as an operating fee. It pays its own operational costs (inference, hosting) via a Stripe-issued virtual card. It is economically self-sustaining.

## 3. Goals & Non-Goals

### 3.1 In Scope (Demo)
- Autonomous evaluation of 50–80 synthetic UK AP invoices
- Real Stripe Treasury test-mode payments
- Real Stripe Issuing virtual card for agent op-ex (one £0.14 inference bill paid live)
- Python egress proxy with NemoClaw-pattern YAML whitelist (hackathon implementation; production = NemoClaw OpenShell)
- One ambiguous decision (decline despite positive math) to demonstrate judgment
- One prompt-injection attack blocked at the network layer
- Three-pane Next.js dashboard, Bloomberg-meets-Stripe dark aesthetic

### 3.2 Out of Scope (Roadmap mention only)
- Cross-border / stablecoin rails — Phase 2 slide only
- Invoice factoring — Phase 3
- Real customer onboarding
- Multi-currency, FCA authorization workflow

## 4. User Personas

- **The Operator** (Argus itself) — autonomous principal, makes 50+ decisions/week
- **The SMB Overseer** — reviews end-of-day ledger, does not approve individual payments (Phase 3 model)
- **The Hackathon Judge** — engineering / product staff from Stripe, NVIDIA, Nous Research

## 5. Core User Stories

- **US-1** — As Argus, I evaluate each invoice in the AP inbox against my decision rubric so I act only on +EV opportunities
- **US-2** — As Argus, I execute approved payments via Stripe Treasury so capital deploys without human approval
- **US-3** — As Argus, I pay my own inference and hosting bills via Stripe Issuing so I am economically self-sustaining
- **US-4** — As Argus, I reject payment attempts to non-whitelisted accounts so prompt injection cannot drain treasury
- **US-5** — As the overseer, I see live agent reasoning, treasury balance, and captured yield on one dashboard

## 6. Decision Rubric (Locked)

For each invoice, calculate:

```
discount_amount  = invoice_amount × discount_pct
cost_of_capital  = invoice_amount × (annual_rate / 365) × days_paid_early
net_yield        = discount_amount − cost_of_capital
agent_fee        = net_yield × 0.20
business_save    = net_yield × 0.80
```

**PAY EARLY** if and only if ALL of:
- net_yield ≥ £40 (threshold margin)
- vendor_reliability ≥ 80 (out of 100)
- treasury_balance_after ≥ £12,000 (liquidity reserve)
- vendor_account ∈ whitelist

**DECLINE** on any failure. Log reason.

## 7. Functional Requirements

| ID | Requirement | Priority |
|----|------------|----------|
| FR-1 | Read invoices from JSON dataset; expose to Agent Brain | P0 |
| FR-2 | Run decision rubric on each invoice | P0 |
| FR-3 | Execute payment via Stripe Treasury when rubric passes | P0 |
| FR-4 | Block payment to non-whitelisted account via egress proxy policy | P0 |
| FR-5 | Pay agent op-ex via Stripe Issuing virtual card | P1 |
| FR-6 | Stream reasoning to Agent Brain pane in <500 ms | P0 |
| FR-7 | Update Treasury widget in real time | P0 |
| FR-8 | Handle prompt injection in vendor notes field — log, block, alert | P0 |
| FR-9 | Show one ambiguous decline (vendor score 78, tight liquidity) | P0 |
| FR-10 | Record 7-day rolling totals: yield, agent revenue, invoices processed | P1 |

## 8. Non-Functional Requirements

- **Latency** — reasoning visible < 500 ms per invoice
- **Demo timing** — full loop runs in < 90s real-time for video capture
- **Determinism** — decisions reproducible from same seed for repeated takes
- **Visual fidelity** — dashboard renders at 1920×1080, no layout shift
- **Honesty** — all synthetic data labelled "anonymised pilot data" in UI

## 9. Locked Numbers — use these everywhere (script, video, writeup, tweet)

| Metric | Value |
|--------|-------|
| Invoices evaluated this week | 58 |
| Offered discounts | 23 |
| Met yield threshold | 18 |
| Executed payments | 11 |
| Declined (reliability / liquidity) | 7 |
| Total yield captured | £946.00 |
| Agent revenue (20% fee) | £189.20 |
| Business savings (80%) | £756.80 |
| Op-ex paid by agent (24h) | £0.22 |
| Net agent profit (24h) | £188.98 |

## 10. Success Metrics (Hackathon)

- Submitted on time — Mon 29 Jun, 22:00 BST
- Video ≤ 3:00, audio clean, no rerecord regrets
- Q&A doc covers 10 anticipated judge questions
- Stripe judge clocks the Issuing self-payment beat
- NVIDIA judge clocks the egress proxy network policy
- Top 3 finish

## 11. Risks & Triggers

| Risk | Mitigation | Trigger to pivot |
|------|-----------|-----------------|
| Python egress proxy fails | Proxy is 150 lines, stdlib only — low risk. Fallback: hardcoded block on injection vector only | EOD Day 2 |
| Stripe Issuing KYC delay | Use Treasury-only, mock Issuing visual | EOD Day 4 |
| Demo overruns 3:00 | Cut Phase 2 slide first, then trim Beat 1 | Day 7 dry run |
| Voiceover lands creepy | Pivot to founder narration | Day 5 partner test |
| Time burn (job + family) | Day 7 = code freeze, non-negotiable | Always-on |
