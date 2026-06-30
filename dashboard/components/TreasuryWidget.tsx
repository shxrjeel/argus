"use client";

import { useStore } from "@/lib/store";
import { AreaChart, Area, XAxis, ResponsiveContainer } from "recharts";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function TreasuryWidget() {
  const treasury = useStore((s) => s.treasury);

  // 7-day growth chart — cumulative yield over time
  const chartData = [
    { day: "Mon", yield: 0 },
    { day: "Tue", yield: 120 },
    { day: "Wed", yield: 310 },
    { day: "Thu", yield: 520 },
    { day: "Fri", yield: 710 },
    { day: "Sat", yield: 840 },
    { day: "Sun", yield: treasury.total_yield || 946 },
  ];

  const balanceDelta = treasury.balance - 20000;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
          Treasury
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* Hero Balance */}
        <div>
          <div className="text-xs uppercase tracking-wider text-text-muted mb-1">
            Treasury Balance
          </div>
          <div className="text-4xl font-mono font-bold text-accent-amber tabular-nums">
            £{treasury.balance.toLocaleString("en-GB", { minimumFractionDigits: 2 })}
          </div>
          <div className="flex items-center gap-1 text-sm text-text-muted mt-1">
            {balanceDelta < 0 ? (
              <ArrowDownRight className="w-4 h-4 text-signal-red" />
            ) : (
              <ArrowUpRight className="w-4 h-4 text-signal-green" />
            )}
            <span>
              {balanceDelta < 0 ? "−" : "+"}£
              {Math.abs(balanceDelta).toLocaleString("en-GB", {
                minimumFractionDigits: 0,
              })}{" "}
              today
            </span>
          </div>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-bg-row rounded-lg p-3">
            <div className="text-xs text-text-muted uppercase tracking-wider">
              Yield
            </div>
            <div className="text-lg font-mono font-bold text-accent-gold mt-1">
              £{treasury.total_yield.toFixed(0)}
            </div>
          </div>
          <div className="bg-bg-row rounded-lg p-3">
            <div className="text-xs text-text-muted uppercase tracking-wider">
              Revenue
            </div>
            <div className="text-lg font-mono font-bold text-accent-gold mt-1">
              £{treasury.agent_revenue.toFixed(2)}
            </div>
          </div>
          <div className="bg-bg-row rounded-lg p-3">
            <div className="text-xs text-text-muted uppercase tracking-wider">
              Savings
            </div>
            <div className="text-lg font-mono font-bold text-signal-green mt-1">
              £{treasury.business_savings.toFixed(2)}
            </div>
          </div>
        </div>

        {/* 7-Day Growth Chart */}
        <div>
          <div className="text-xs uppercase tracking-wider text-text-muted mb-2">
            7-Day Yield Growth
          </div>
          <div className="h-[120px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="yieldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFD166" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#FFD166" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#8B95B5", fontSize: 10 }}
                />
                <Area
                  type="monotone"
                  dataKey="yield"
                  stroke="#FFD166"
                  strokeWidth={2}
                  fill="url(#yieldGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Op-ex Log */}
        {treasury.op_ex_total > 0 && (
          <div>
            <div className="text-xs uppercase tracking-wider text-text-muted mb-2">
              Agent Operational Expenses
            </div>
            <div className="text-xs text-text-muted mb-1">
              Stripe-issued virtual card · ending 4242
            </div>
            <div className="bg-bg-row rounded-lg p-3 space-y-1 text-xs font-mono">
              <div className="flex justify-between">
                <span>OpenRouter inference (24h)</span>
                <span className="text-text-primary">£0.14</span>
              </div>
              <div className="flex justify-between">
                <span>Egress proxy hosting (24h)</span>
                <span className="text-text-primary">£0.08</span>
              </div>
              <div className="border-t border-border pt-1 mt-1 flex justify-between font-semibold">
                <span>Total</span>
                <span>£{treasury.op_ex_total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-signal-green">
                <span>Net profit</span>
                <span>£{treasury.net_profit.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}