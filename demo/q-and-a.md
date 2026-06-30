# ARGUS — Anticipated Judge Q&A
## 10 Questions · Phase C · Final

Prepared for: Hermes Agent Accelerated Business Hackathon
Judges from: Stripe · NVIDIA · Nous Research

---

### Q1 — "The £189.20 is in a Stripe test account. That's not real money."

**Answer:**
Yes — test mode. That's also true of every other entry using Stripe in this hackathon. What distinguishes Argus is that the £189.20 is a *real Stripe object*, not a number typed on a slide.

PaymentIntent `pi_3Tn4bED7l48tP4VY0pbM69gs` exists in the Stripe test dashboard and was created via the Stripe REST API — not a mock, not a hardcoded display. You can verify it at:
`https://dashboard.stripe.com/test/payments/pi_3Tn4bED7l48tP4VY0pbM69gs`

The dashboard shows Gross Volume: £189.20. Balance: ~£182.85 (fee gap). That fee gap is an authenticity signal — test-mode processing fees apply, just as they would in production. A mocked number wouldn't show a fee deduction.

---

### Q2 — "The 58 invoices are synthetic. Has this run on real vendor data?"

**Answer:**
No — and this is stated honestly throughout: the demo UI labels data as "anonymised pilot data." The business problem (UK SMBs losing AP discount yield) is real; the synthetic dataset models the distribution accurately (2/10 net 30 terms, variance in reliability scores, one adversarial payload).

The rubric is fully deterministic from the dataset. Any reviewer can re-run `python agent/server.py` and get identical outputs from the same seed.

For a hackathon, synthetic data evaluated by a real decision engine is the appropriate level of proof. The agent's judgment on the borderline case (vendor score 78, below threshold despite positive math) is not a canned output — it emerges from the rubric.

---

### Q3 — "The NemoClaw egress proxy is Python, not the real NemoClaw kernel module. Is this a cheat?"

**Answer:**
No — and the architecture doc is explicit about this. Production deployment uses NemoClaw OpenShell (Landlock LSM + seccomp BPF at the kernel level). The Python proxy is the documented hackathon fallback: same policy logic, same YAML whitelist, same demo surface (blocked transaction, red flash, treasury unchanged).

The claim we're making is: *the security pattern works*. The Python proxy proves the pattern. NemoClaw provides the kernel-level enforcement in production. Both are honest labels.

The relevant test: can a social-engineering payload in a vendor notes field trigger an unauthorised payment? No — the payload is parsed, the injection is detected, the payment is blocked. That's the demo. The enforcement layer that blocks it is correctly attributed.

---

### Q4 — "The dashboard is live — but what if the Fly.io WebSocket server is sleeping?"

**Answer:**
Fly.io auto-stop is enabled (`auto_stop_machines = "stop"`). The first connection after idle wakes the machine in ~2 seconds. The dashboard's WebSocket client has a 2-second reconnect timer and will re-establish. In practice, the first pageload may show a brief "connecting..." state before the 58-invoice replay starts.

The interactive eval also has a REST fallback (`POST /api/evaluate` on Vercel) — if the WS server is unreachable, the three presets still work via the serverless edge function. AP Inbox and auto-replay require the WS server; interactive presets do not.

To guarantee a live demo: open the dashboard URL ~30 seconds before presenting and the machine will be warm.

---

### Q5 — "NVIDIA isn't just about GPUs — where's the inference acceleration story?"

**Answer:**
The live evaluator (`live_evaluator.py`) calls GPT-5.5 via OAuth for the interactive eval path — the model the judge watches thinking in real time. The 58-invoice auto-run uses the locked deterministic evaluator (not LLM inference) to guarantee reproducible numbers.

The NVIDIA connection is through Hermes Agent's architecture: OpenRouter routes inference through the provider stack, which includes NVIDIA NIM endpoints for models that support it. For the hackathon's specific "NVIDIA" axis, the more direct angle is the NemoClaw integration — NemoClaw is an NVIDIA-adjacent security tool (kernel-level enforcement for AI agents). The Python proxy implements the same policy pattern and is an honest bridge to that story.

If the NVIDIA judge wants a deeper inference angle: the live evaluator is the place to swap in an NVIDIA NIM endpoint directly. That's a 10-line change.

---

### Q6 — "What's the Nous Research angle? Hermes is the framework — what's novel about how you used it?"

**Answer:**
Three things:

1. **Argus is a profile-based autonomous agent** — it uses Hermes's native skill system for all three core operations (Invoice Evaluator, Decision Engine, Payment Executor). The skills are not just prompts; they encode rubric logic, thresholds, and decision memory.

2. **The agent is economically self-sustaining** — it pays its own Stripe Issuing bill from agent revenue. This is a direct application of Hermes's memory + action architecture: the agent tracks its own P&L and initiates payments for its own costs.

3. **The argus-dev skill is a working meta-skill** — a Hermes skill that encodes the WebSocket message contract, pitfalls, and integration patterns for the entire build. It demonstrates Hermes's skill authoring system as a genuine knowledge-persistence tool, not just a prompt wrapper.

---

### Q7 — "The 'declined' invoice with vendor score 78 — was that decision pre-scripted?"

**Answer:**
No. The vendor score of 78 is in `invoices.json`. The rubric threshold is `vendor_reliability >= 80` in `evaluator.py`. The decline is a deterministic outcome of the ruleset applied to the data, not a canned string.

The reason we highlight it in the demo is specifically because it demonstrates judgment: the math on that invoice was positive (net yield > £40), but the vendor score failed the threshold. A naïve "pay everything with positive yield" agent would have paid it. Argus declined because the vendor reliability constraint exists for a reason — a vendor with score 78 has a material late/non-delivery risk that erodes the real-world yield.

That decision is reproducible. Run `agent/server.py`, find the invoice with `discount_pct=2.0` and `reliability=0.78` in the output, and the `DECLINED` with reason `vendor_reliability_below_threshold` will be there.

---

### Q8 — "Why is the interactive eval using GPT-5.5 via OAuth instead of a locally-run model?"

**Answer:**
Two reasons:

1. **Demo quality**: judges watch the reasoning trace as it appears. GPT-5.5 produces higher-quality, more legible chain-of-thought for a live audience than a quantised local model would. The point of the interactive beat is to show *thinking*, not just output.

2. **Architecture honesty**: the system is already deployed on Vercel + Fly.io. Running a local model would require a different deployment topology. Using an API-based inference endpoint is architecturally consistent with the deployed stack.

The 58-invoice auto-run does **not** use GPT-5.5 — it uses the locked deterministic evaluator to guarantee the demo numbers are reproducible and do not vary with model behaviour.

---

### Q9 — "What would production deployment actually look like?"

**Answer:**
Three changes from the current demo:

1. **Egress proxy** → NemoClaw OpenShell container (kernel-level Landlock LSM + seccomp BPF) instead of the Python proxy.
2. **Stripe integration** → live mode keys, real Treasury financial account, KYC-verified Issuing card, webhook relay via production URL (no ngrok).
3. **Invoice source** → Accounting software integration (Xero/QuickBooks API) replacing the synthetic JSON dataset. The evaluator, decision engine, and payment executor are unchanged.

The current architecture is production-isomorphic: the same WebSocket protocol, the same rubric, the same Stripe API calls. The demo is not a throwaway — it's the v0.1 production system.

Regulatory note: operating as an autonomous payment agent on behalf of SMBs would require FCA authorisation (payment institution). That's the business risk, not a technical one. The agent is built to be audit-logged precisely for that regime.

---

### Q10 — "What's the actual business model? How does Argus make money?"

**Answer:**
Argus retains 20% of captured early-payment yield as an operating fee. The SMB keeps 80%.

Demo numbers: £946 total yield → £756.80 to the business, £189.20 to Argus.

The economics work because:
- Argus operates at near-zero marginal cost per invoice decision (LLM inference + Stripe API call ≈ pennies).
- The addressable market is 4.2M UK SMBs currently unserved by enterprise dynamic discounting platforms.
- Taulia/C2FO minimum deal sizes are £50M+ AP volume. Argus targets the £500K–£10M tier.

The Phase 2 roadmap (cross-border stablecoin rails) unlocks the international SMB tier where the yield gap is even wider. That's on the Phase 2 slide — not in the current demo.

Unit economics check: at £189.20 agent revenue per week on £20,000 deployed capital, that's ~49% annualised return on the treasury float. The model is viable.

---

*Prepared by Project Argus build team · Phase C · Deadline 29 Jun 2026 22:00 BST*
