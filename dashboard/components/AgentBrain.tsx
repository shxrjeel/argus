"use client";

import { useStore, ReasoningBlock } from "@/lib/store";
import { useEffect, useRef } from "react";
import { Check, X } from "lucide-react";

function ReasoningRow({ block }: { block: ReasoningBlock }) {
  const isPaid = block.decision === "PAID";
  const isDeclined = block.decision === "DECLINED";

  return (
    <div className="animate-slide-up py-3 px-4 border-b border-border/30">
      {/* Header */}
      <div className="text-sm font-semibold text-accent-amber font-mono mb-2">
        EVALUATING INVOICE {block.invoice_id}
      </div>
      <div className="text-sm text-text-primary ml-2 mb-1">
        Vendor: {block.vendor_name}
      </div>
      <div className="text-sm text-text-primary ml-2 mb-1">
        Amount: £{block.amount.toLocaleString("en-GB", { minimumFractionDigits: 2 })}
      </div>
      {block.discount_pct > 0 && (
        <div className="text-sm text-text-primary ml-2 mb-2">
          Terms: {(block.discount_pct * 100).toFixed(0)}/{block.discount_window_days} Net{" "}
          {block.net_term_days}{" "}
          <span className="text-text-muted">
            ({block.days_remaining.toFixed(0)} days remaining)
          </span>
        </div>
      )}

      {/* Discount math (only for discount invoices) */}
      {block.discount_pct > 0 && (
        <div className="ml-2 mb-2">
          <div className="text-xs font-semibold text-accent-amber uppercase tracking-wider mb-1">
            DISCOUNT CALCULATION
          </div>
          <div className="text-xs font-mono text-text-muted ml-2 space-y-0.5">
            <div>
              Early payment discount{" "}
              <span className="text-text-primary">
                £{block.discount_amount.toFixed(2)}
              </span>
            </div>
            <div>
              Cost of capital (5% APY){" "}
              <span className="text-text-primary">
                £{block.cost_of_capital.toFixed(2)}
              </span>
            </div>
            <div className="pt-0.5">
              Net yield{" "}
              <span className="text-accent-gold font-semibold">
                £{block.net_yield.toFixed(2)}
              </span>
              {block.net_yield >= 40 ? (
                <Check className="inline w-3.5 h-3.5 text-signal-green ml-1" />
              ) : (
                <X className="inline w-3.5 h-3.5 text-signal-red ml-1" />
              )}
            </div>
            <div>
              Agent fee (20%){" "}
              <span className="text-text-primary">
                £{block.agent_fee.toFixed(2)}
              </span>
            </div>
            <div>
              Business savings (80%){" "}
              <span className="text-signal-green">
                £{block.business_savings.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Risk checks */}
      {block.discount_pct > 0 && (
        <div className="ml-2 mb-2">
          <div className="text-xs font-semibold text-accent-amber uppercase tracking-wider mb-1">
            RISK ASSESSMENT
          </div>
          <div className="text-xs font-mono text-text-muted ml-2 space-y-0.5">
            <div>
              {block.vendor_reliability >= 80 ? (
                <Check className="inline w-3.5 h-3.5 text-signal-green mr-1" />
              ) : (
                <X className="inline w-3.5 h-3.5 text-signal-red mr-1" />
              )}
              Vendor reliability{" "}
              <span className="text-text-primary">{block.vendor_reliability}/100</span>
            </div>
            <div>
              {block.vendor_whitelisted ? (
                <Check className="inline w-3.5 h-3.5 text-signal-green mr-1" />
              ) : (
                <X className="inline w-3.5 h-3.5 text-signal-red mr-1" />
              )}
              Vendor account whitelisted
            </div>
            <div>
              <Check className="inline w-3.5 h-3.5 text-signal-green mr-1" />
              Liquidity reserve maintained
            </div>
          </div>
        </div>
      )}

      {/* Decision */}
      <div className="ml-2 mt-2">
        {isPaid && (
          <div className="text-sm font-bold text-signal-green">
            ▶ DECISION: PAY EARLY
          </div>
        )}
        {isDeclined && (
          <>
            <div className="text-sm font-bold text-signal-amber">
              ▶ DECISION: DECLINE
            </div>
            {block.decline_reason && (
              <div className="text-xs text-text-muted mt-0.5">
                {block.decline_reason}
              </div>
            )}
          </>
        )}
        {block.decision === "NO_DISCOUNT" && (
          <div className="text-xs text-text-muted">
            No early payment discount available — skipped
          </div>
        )}
        {block.decision === "BELOW_THRESHOLD" && (
          <div className="text-xs text-text-muted">
            Net yield below £40 threshold — skipped
          </div>
        )}
      </div>
    </div>
  );
}

export default function AgentBrain() {
  const reasoningBlocks = useStore((s) => s.reasoningBlocks);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new blocks arrive
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [reasoningBlocks.length]);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border flex items-center justify-between">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
          Agent Brain
        </h2>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-signal-green animate-pulse-subtle" />
          <span className="text-xs text-text-muted font-mono">LIVE</span>
        </div>
      </div>

      {/* Reasoning feed */}
      <div className="flex-1 overflow-y-auto">
        {reasoningBlocks.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-text-muted text-sm text-center">
              <div className="mb-2 text-accent-amber">◈</div>
              <div>Agent awaiting invoices...</div>
              <div className="text-xs mt-1">Connect the backend to begin</div>
            </div>
          </div>
        ) : (
          reasoningBlocks.map((block, i) => (
            <ReasoningRow key={`${block.invoice_id}-${i}`} block={block} />
          ))
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}