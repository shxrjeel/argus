"use client";

import { useState, useEffect } from "react";
import { Globe, ArrowRight, CircleDollarSign } from "lucide-react";

export default function Phase2Slide() {
  const [visible, setVisible] = useState(false);

  // Trigger at ~2:30 into the demo (simulated via store or manual)
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 180000); // 3 min
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-40 bg-bg-base/90 flex items-center justify-center animate-fade-in">
      <div className="text-center space-y-6">
        <div className="text-sm uppercase tracking-widest text-accent-amber font-semibold">
          Phase 2
        </div>
        <div className="text-3xl font-bold text-text-primary">
          Global AP Arbitrage
        </div>

        <div className="flex items-center justify-center gap-8 mt-8">
          <div className="flex flex-col items-center gap-2">
            <Globe className="w-8 h-8 text-accent-amber" />
            <span className="text-xs text-text-muted">SEPA</span>
          </div>
          <ArrowRight className="w-4 h-4 text-text-muted" />
          <div className="flex flex-col items-center gap-2">
            <CircleDollarSign className="w-8 h-8 text-accent-amber" />
            <span className="text-xs text-text-muted">SWIFT</span>
          </div>
          <ArrowRight className="w-4 h-4 text-text-muted" />
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 rounded-full border-2 border-accent-gold flex items-center justify-center">
              <span className="text-xs font-mono text-accent-gold">$</span>
            </div>
            <span className="text-xs text-text-muted">Stripe Bridge (USDC)</span>
          </div>
        </div>

        <div className="mt-8 text-sm text-text-muted border border-border rounded-lg px-6 py-3 inline-block">
          Same logic · Same security · Different rails
        </div>
      </div>
    </div>
  );
}