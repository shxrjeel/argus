# ARGUS — Autonomous Treasury Operations Agent

ARGUS is a Hermes Agent hackathon project for autonomous treasury operations. It evaluates accounts-payable invoices for early-payment discount opportunities, executes approved payment decisions, blocks hostile instructions at the egress layer, and shows the resulting treasury economics in a live dashboard.

## Demo links

- Dashboard: https://dashboard-mu-seven-92.vercel.app
- Landing page: https://landing-eight-gamma-59.vercel.app
- Stripe proof object: `pi_3Tn4bED7l48tP4VY0pbM69gs`

## Locked demo metrics

- 58 invoices evaluated
- 11 paid early
- 7 declined
- £946 total yield captured
- £189.20 agent revenue
- £756.80 returned to the business
- £0.22 24h operating expense
- £188.98 net agent profit

## Project structure

```text
agent/      Python evaluator, WebSocket server, egress policy, Stripe mock/clients
dashboard/  Next.js dashboard with AP inbox, Agent Brain, Treasury widget, and AP batch fallback
landing/    Static submission landing page
demo/       Voiceover script, Q&A, writeup, tweet copy, Stripe proof helper
docs/       PRD, architecture, UI spec, replan, decision log
```

## Local development

### Dashboard

```bash
cd dashboard
npm install
npm run dev
```

Open http://localhost:3000.

### Backend WebSocket server

```bash
cd agent
python3 server.py
```

The dashboard can use `ws://localhost:8765` locally. The deployed dashboard also includes a browser-side deterministic AP batch fallback, so the judge-facing demo still works if the Fly.io WebSocket backend is unavailable.

## Verification

```bash
cd dashboard
npx next build
```

Expected: production build completes with no TypeScript errors.

## Hackathon positioning

Built for the Hermes Agent Accelerated Business Hackathon. Integrations and proof points include Hermes Agent skills/runtime, GPT-5.5 live invoice reasoning, Stripe Treasury/PaymentIntent proof, NemoClaw-style egress policy enforcement, Vercel deployment, and optional Fly.io WebSocket backend deployment.
