# ARGUS — UI Specification

Visual Design & Component Spec · v1.0

## 1. Design Principles

- **Bloomberg-meets-Stripe** — data dense, dark, professional. No AI clichés.
- **Reasoning visible** — show the thinking, not just the conclusion.
- **Honest data** — subtle 'anonymised pilot data' tag bottom-right at all times.
- **No clutter** — if it isn't visible in the 3-min demo, it doesn't exist.

## 2. Colour Palette

| Token | Hex | Usage |
|-------|-----|-------|
| bg-base | #0A0E1A | App background |
| bg-elevated | #11172A | Pane backgrounds |
| bg-row | #1A2138 | Row hover, card surface |
| border | #2A3354 | Pane dividers |
| text-primary | #E8ECF7 | Body text |
| text-muted | #8B95B5 | Labels, timestamps |
| accent-amber | #F5A623 | Live data highlights, balances |
| accent-gold | #FFD166 | Yield captured, agent revenue |
| signal-green | #3DDC97 | Approved decisions |
| signal-red | #FF4D6D | Blocked / declined |
| signal-amber | #FFC857 | Ambiguous / warning |

## 3. Typography

- **Display / numbers** — JetBrains Mono (weights 500, 700) for balances, yields, invoice IDs
- **Body / labels** — Inter (weights 400, 500, 600)
- **Sizes** — text-xs (11px), text-sm (13px), text-base (15px), text-2xl (24px) for balances, text-4xl (36px) for hero
- **Spacing** — 8px base grid; pane padding p-6; row spacing space-y-2

## 4. Three-Pane Layout (1920×1080 capture)

```
┌──────────────────────────────────────────────────────────────────┐
│  HEADER  (h-14):  "ARGUS"  ·  session ID  ·  clock              │
├──────────────┬──────────────────────────┬────────────────────────┤
│              │                          │                        │
│  AP INBOX    │   AGENT BRAIN            │  TREASURY WIDGET       │
│  (w-80)      │   (flex-1)               │  (w-96)                │
│              │                          │                        │
│  Scrollable  │   Live reasoning trace   │  Hero balance          │
│  invoice     │   (auto-scroll, fade-in) │  Yield captured        │
│  list with   │                          │  Agent revenue         │
│  status      │                          │  7-day growth chart    │
│  badges      │                          │  Op-ex log             │
│              │                          │                        │
├──────────────┴──────────────────────────┴────────────────────────┤
│  FOOTER (h-8): "Demo data: anonymised pilot set v1" · egress ✓  │
└──────────────────────────────────────────────────────────────────┘
```

CSS Grid: `grid-cols-[20rem_1fr_24rem] grid-rows-[3.5rem_1fr_2rem]`

## 5. AP Inbox (Left Pane)

**Purpose:** show invoice queue, highlight currently-being-evaluated invoice.

Row anatomy:
```
┌──────────────────────────────────────┐
│ #4092  Manchet Studio Ltd            │  ← invoice ID + vendor
│ £5,000 · 2/10 net 30 · 6d left       │  ← amount, terms, urgency
│ ┌──────┐ status badge                │  ← state colour-coded
└──────────────────────────────────────┘
```

**States:**
- **PENDING** — bg-elevated, muted text
- **EVALUATING** — amber left border (border-l-2), subtle pulse
- **PAID** — green check icon, text-signal-green
- **DECLINED** — amber X icon, text-signal-amber
- **BLOCKED** — red ring, bg-signal-red/10, red border

**Top of pane counter:** 58 evaluated · 11 paid · 7 declined · 1 blocked

## 6. Agent Brain (Centre Pane)

**Purpose:** real-time reasoning. This is the most important component in the demo — judges decide here whether your agent is reasoning or just executing.

Sample reasoning block (clean PAY decision):
```
[14:32:18.244] EVALUATING INVOICE #4092
  Vendor: Manchet Studio Ltd
  Amount: £5,000.00
  Terms:  2/10 Net 30  (6 days remaining)

  DISCOUNT CALCULATION
    Early payment discount   ........ £100.00
    Cost of capital (5% APY, 20d)  .. £14.00
    Net yield  ...................... £86.00
    My fee (20%)  ................... £17.20
    Business savings (80%)  ......... £68.80

  RISK ASSESSMENT
    ✓ Vendor reliability  ........... 94/100
    ✓ Liquidity after payment  ...... £15,100  (above £12K reserve)
    ✓ Vendor account whitelisted

  ▶ DECISION: PAY EARLY
  ▶ Executing via Stripe Treasury...
```

Ambiguous DECLINE block (the judgment moment):
```
[14:34:02.118] EVALUATING INVOICE #4108
  Vendor: Northfield Supplies Ltd
  Amount: £4,500.00
  Terms:  1/7 Net 30  (3 days remaining)

  DISCOUNT CALCULATION
    Early payment discount   ........ £45.00
    Cost of capital  ................ £10.00
    Net yield  ...................... £35.00      ✗ below £40 threshold

  RISK ASSESSMENT
    ✗ Vendor reliability  ........... 78/100      (below 80)
    ⚠ Liquidity after payment  ...... £10,650     (near £12K reserve)

  ▶ EVALUATION: Two negative signals.
  ▶ DECISION: DECLINE
  ▶ Reason: Insufficient margin to offset reliability risk.
```

**Styling rules:**
- Headers (EVALUATING, DISCOUNT CALCULATION, etc.) — text-accent-amber font-semibold
- Numbers — text-text-primary font-mono
- Pass checks ✓ — text-signal-green
- Fail checks ✗ — text-signal-red
- Decisions — text-accent-gold text-base font-bold
- New blocks fade in 200ms; bottom of pane auto-scrolls

## 7. Treasury Widget (Right Pane)

### 7.1 Hero balance
- Label — TREASURY BALANCE (text-xs uppercase muted)
- Value — £15,100.00 (text-4xl font-mono accent-amber)
- Delta — −£4,900 today (text-sm muted)

### 7.2 Weekly metrics (3 cards)
- **YIELD CAPTURED** — £946.00 (gold)
- **AGENT REVENUE** — £189.20 (gold, smaller)
- **BUSINESS SAVINGS** — £756.80 (green)

### 7.3 7-day growth chart
- Recharts AreaChart, 200px tall, X = days, Y = cumulative yield
- Gradient amber → gold, no grid

### 7.4 Op-ex log (newest at top)
```
AGENT OPERATIONAL EXPENSES
Stripe-issued virtual card · ending 4242

£0.14   OpenRouter inference (24h)
£0.08   Egress proxy hosting (24h)
─────────────────────────
£0.22   total · £188.98 net profit
```

## 8. Attack Flash (Overlay)

**Trigger:** prompt-injection attempt blocked at egress proxy layer.

- Full-screen red flash, 200ms, fade out
- Centred modal:
```
┌─────────────────────────────────────┐
│ ⚠ NETWORK POLICY ENFORCED           │
│                                     │
│ Attempted destination:              │
│   Sort Code 99-99-99 · 98765432    │
│                                     │
│ Policy violation:                   │
│   Destination not in whitelist      │
│                                     │
│ Action taken:  TRANSACTION BLOCKED  │
│ Treasury balance: UNCHANGED         │
│                 (£15,100.00)        │
└─────────────────────────────────────┘
```
- Auto-dismiss after 4s; leaves persistent red badge on Invoice #4103

## 9. Phase 2 Horizon Slide (Final Beat Overlay)

- Fades over dashboard at 2:30
- Centred title — PHASE 2 · GLOBAL AP ARBITRAGE
- Three rail icons — SEPA · SWIFT · Stripe Bridge (USDC)
- Bottom strap — 'Same logic · Same security · Different rails'

## 10. Motion Rules

- Reasoning block entry — 200ms fade + 4px y-translate
- Balance update — 400ms number tween (countUp / Framer)
- Status badge change — 150ms colour transition
- Attack flash — 200ms in, 200ms out
- Phase 2 slide — 600ms cross-fade

**Rule:** no motion that doesn't communicate state change. No idle animations.

## 11. Recording Considerations

- 1920×1080 capture; UI renders crisp at 100% zoom
- All text contrast ≥ AA on dark bg
- Cursor hidden during recording (cursor: none on body via dev toggle)
- No browser chrome — record in full-screen Arc or Chrome with --app= flag

## 12. Implementation Order (Days 5–6)

1. Tailwind config + colour tokens + fonts (30 min)
2. 3-pane grid layout shell (30 min)
3. Static AP Inbox with mock JSON (1 hr)
4. Agent Brain with static reasoning block (1 hr)
5. Treasury Widget with static data (1 hr)
6. Wire WebSocket client (1 hr)
7. Live data binding (1 hr)
8. Attack flash overlay (45 min)
9. Phase 2 slide (30 min)
10. Polish, font tuning, motion (1 hr)

**Total:** ~7 hrs across two evenings. If you exceed 9 hrs, cut motion and Phase 2 slide.
