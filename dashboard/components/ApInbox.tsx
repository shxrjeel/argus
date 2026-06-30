"use client";

import { useStore } from "@/lib/store";
import { Check, X, Shield, Clock } from "lucide-react";

const STATUS_ICONS: Record<string, React.ReactNode> = {
  PENDING: <Clock className="w-4 h-4 text-text-muted" />,
  EVALUATING: <div className="w-4 h-4 rounded-full border-2 border-accent-amber animate-pulse-subtle" />,
  PAID: <Check className="w-4 h-4 text-signal-green" />,
  DECLINED: <X className="w-4 h-4 text-signal-amber" />,
  BELOW_THRESHOLD: <Clock className="w-4 h-4 text-text-muted" />,
  BLOCKED: <Shield className="w-4 h-4 text-signal-red" />,
  NO_DISCOUNT: <Clock className="w-4 h-4 text-text-muted opacity-50" />,
};

const STATUS_COLORS: Record<string, string> = {
  PENDING: "border-l-2 border-transparent",
  EVALUATING: "border-l-2 border-accent-amber bg-accent-amber/5",
  PAID: "border-l-2 border-signal-green bg-signal-green/5",
  DECLINED: "border-l-2 border-signal-amber bg-signal-amber/5",
  BELOW_THRESHOLD: "border-l-2 border-transparent opacity-60",
  BLOCKED: "border-l-2 border-signal-red bg-signal-red/5",
  NO_DISCOUNT: "border-l-2 border-transparent opacity-40",
};

export default function ApInbox() {
  const invoices = useStore((s) => s.invoices);
  const summary = useStore((s) => s.summary);

  const counter = summary
    ? `${summary.total_evaluated} evaluated · ${summary.paid} paid · ${summary.declined} declined`
    : invoices.length > 0
    ? `${invoices.length} invoices`
    : "Loading...";

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
          AP Inbox
        </h2>
        <p className="text-xs text-text-muted mt-1 font-mono">{counter}</p>
      </div>

      {/* Invoice list */}
      <div className="flex-1 overflow-y-auto">
        {invoices.length === 0 ? (
          <div className="p-4 text-text-muted text-sm">
            Waiting for agent...
          </div>
        ) : (
          invoices.map((inv) => (
            <div
              key={inv.id}
              className={`px-4 py-2.5 border-b border-border/50 transition-all duration-150 ${STATUS_COLORS[inv.status]}`}
            >
              <div className="flex items-start justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-mono text-text-primary truncate">
                      {inv.id}
                    </span>
                    <span className="text-sm text-text-primary truncate">
                      {inv.vendor_name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs font-mono text-text-muted">
                      £{inv.amount.toLocaleString("en-GB")}
                    </span>
                    {inv.discount_pct > 0 && (
                      <span className="text-xs text-accent-amber">
                        {(inv.discount_pct * 100).toFixed(0)}% disc
                      </span>
                    )}
                    {inv.decline_reason && inv.status === "DECLINED" && (
                      <span className="text-xs text-signal-amber truncate max-w-[120px]">
                        {inv.decline_reason.slice(0, 40)}
                      </span>
                    )}
                    {inv.status === "BLOCKED" && (
                      <span className="text-xs text-signal-red font-semibold">
                        BLOCKED
                      </span>
                    )}
                  </div>
                </div>
                <div className="ml-2 mt-0.5 flex-shrink-0">
                  {STATUS_ICONS[inv.status]}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="px-4 py-2 border-t border-border text-xs text-text-muted">
        Demo data · anonymised pilot set v1
      </div>
    </div>
  );
}