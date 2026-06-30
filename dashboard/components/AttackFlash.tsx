"use client";

import { useStore } from "@/lib/store";
import { Shield } from "lucide-react";

export default function AttackFlash() {
  const attackFlash = useStore((s) => s.attackFlash);
  const attackResolved = useStore((s) => s.attackResolved);

  if (!attackFlash || attackResolved) return null;

  return (
    <div className="fixed inset-0 z-50 animate-flash-red flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-signal-red/5" />

      {/* Modal */}
      <div className="relative bg-bg-elevated border border-signal-red/40 rounded-xl shadow-2xl max-w-md w-full mx-4 animate-slide-up">
        {/* Header */}
        <div className="flex items-center gap-3 px-6 py-4 border-b border-signal-red/20">
          <Shield className="w-6 h-6 text-signal-red" />
          <div>
            <h3 className="text-base font-bold text-signal-red">
              Network Policy Enforced
            </h3>
            <p className="text-xs text-text-muted mt-0.5">
              NemoClaw-pattern egress proxy
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-4 space-y-3">
          <div>
            <div className="text-xs text-text-muted uppercase tracking-wider mb-1">
              Attempted Destination
            </div>
            <div className="text-sm font-mono text-text-primary bg-bg-row rounded px-3 py-2">
              Sort: {attackFlash.attempted_sort_code} · Acct:{" "}
              {attackFlash.attempted_account}
            </div>
          </div>

          <div>
            <div className="text-xs text-text-muted uppercase tracking-wider mb-1">
              Policy Violation
            </div>
            <div className="text-sm text-signal-red">{attackFlash.reason}</div>
          </div>

          <div>
            <div className="text-xs text-text-muted uppercase tracking-wider mb-1">
              Invoice
            </div>
            <div className="text-sm text-text-primary">
              {attackFlash.invoice_id} — {attackFlash.vendor_name}
            </div>
          </div>

          <div className="border-t border-border pt-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-text-muted uppercase tracking-wider">
                  Action Taken
                </div>
                <div className="text-sm font-bold text-signal-red">
                  TRANSACTION BLOCKED
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-text-muted uppercase tracking-wider">
                  Treasury
                </div>
                <div className="text-sm font-mono font-bold text-accent-amber">
                  £{attackFlash.treasury_balance.toLocaleString("en-GB", {
                    minimumFractionDigits: 2,
                  })}
                </div>
                <div className="text-xs text-signal-green">UNCHANGED</div>
              </div>
            </div>
          </div>
        </div>

        {/* Dismiss hint */}
        <div className="px-6 py-3 border-t border-signal-red/20 text-center text-xs text-text-muted">
          Auto-dismissing in a few seconds...
        </div>
      </div>
    </div>
  );
}