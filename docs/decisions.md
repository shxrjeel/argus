# ARGUS Decision Log

Project Argus — Hermes Agent Accelerated Business Hackathon
Submission deadline: 2026-06-29 22:00 BST

---

## 2026-06-18T21:15:00+01:00 Phase 0 Initiated

**Decision:** Phase 0 commenced — Stripe Issuing email drafted, project directory scaffolded, numbers locked across all reference docs.

**Rationale:** Execution plan specifies Phase 0 (tonight, 90 min) as the de-risking gate. Starting the Stripe KYC clock and verifying NemoClaw installability before Day 1 prevents wasted build days.

**Status:** LOCKED

---

## 2026-06-18T21:15:00+01:00 Locked Demo Numbers Confirmed

**Decision:** Locked numbers verified against PRD Section 9: 58 evaluated, 23 offered discounts, 18 met yield threshold, 11 paid, 7 declined, £946 yield, £189.20 agent revenue, £756.80 business savings, £0.22 op-ex, £188.98 net profit.

**Rationale:** All four PDFs (PRD, Architecture, UI Spec, Execution Plan) confirmed matching. No discrepancies found.

**Alternatives considered:** N/A — numbers are immutable per spec.

**Status:** LOCKED

---

## 2026-06-18T21:35:00+01:00 NemoClaw Pivot — Docker to Python Egress Proxy

**Decision:** Pivot from Docker/NemoClaw OpenShell container to a pure-Python network egress proxy enforcing the same YAML whitelist policy.

**Rationale:** Docker not installed on the build machine. Installing Docker Desktop + pulling NemoClaw image + debugging first-run issues would consume 30-45 min of the 90-min Phase 0 window with uncertain outcome. The Python proxy delivers identical demo surface (attack blocked at network layer, red flash, treasury unchanged) with zero install risk.

**Alternatives considered:** (1) Install Docker tonight — rejected due to time budget and unknown NemoClaw compatibility; (2) Use DGX Spark cloud instance — rejected, no access confirmed. The Python proxy is listed in the Architecture doc (Section 2.2) as the official fallback and labelled honestly in the writeup.

**Status:** LOCKED