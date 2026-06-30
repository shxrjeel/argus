"use client";

import { create } from "zustand";

export interface InvoiceStatus {
  id: string;
  vendor_name: string;
  amount: number;
  discount_pct: number;
  status: "PENDING" | "EVALUATING" | "PAID" | "DECLINED" | "BLOCKED" | "BELOW_THRESHOLD" | "NO_DISCOUNT";
  decline_reason?: string;
}

export interface ReasoningBlock {
  invoice_id: string;
  vendor_name: string;
  amount: number;
  discount_pct: number;
  discount_window_days: number;
  net_term_days: number;
  days_remaining: number;
  discount_amount: number;
  cost_of_capital: number;
  net_yield: number;
  agent_fee: number;
  business_savings: number;
  decision: string;
  decline_reason?: string;
  vendor_reliability: number;
  vendor_whitelisted: boolean;
  checks: Record<string, boolean>;
  timestamp: string;
}

export interface AttackBlocked {
  host: string;
  port: number;
  reason: string;
  invoice_id: string;
  vendor_name: string;
  attempted_sort_code: string;
  attempted_account: string;
  treasury_balance: number;
  timestamp: string;
}

export interface InteractiveEvalResult {
  invoice_text: string;
  vendor_name?: string;
  amount?: number;
  discount_pct?: number;
  decision: string;
  decline_reason?: string;
  net_yield?: number;
  agent_fee?: number;
  checks?: Record<string, boolean>;
  reasoning?: string;
  timestamp: string;
}

interface TreasuryState {
  balance: number;
  total_yield: number;
  agent_revenue: number;
  business_savings: number;
  op_ex_total: number;
  net_profit: number;
}

interface AppState {
  // Invoice queue
  invoices: InvoiceStatus[];
  evaluated: number;
  // Reasoning feed
  reasoningBlocks: ReasoningBlock[];
  currentBlock: ReasoningBlock | null;
  // Attack
  attackFlash: AttackBlocked | null;
  attackResolved: boolean;
  // Treasury
  treasury: TreasuryState;
  // Summary
  summary: {
    total_evaluated: number;
    paid: number;
    declined: number;
    total_yield: number;
    agent_revenue: number;
  } | null;
  // Interactive eval
  interactiveResult: InteractiveEvalResult | null;
  ws: WebSocket | null;
  batchRunning: boolean;
  // Actions
  setInvoices: (invoices: InvoiceStatus[]) => void;
  addReasoningBlock: (block: ReasoningBlock) => void;
  setCurrentBlock: (block: ReasoningBlock | null) => void;
  updateInvoiceStatus: (id: string, status: InvoiceStatus["status"], reason?: string) => void;
  triggerAttackFlash: (attack: AttackBlocked) => void;
  dismissAttackFlash: () => void;
  setTreasury: (treasury: Partial<TreasuryState>) => void;
  setSummary: (summary: AppState["summary"]) => void;
  setInteractiveResult: (result: InteractiveEvalResult) => void;
  clearInteractiveResult: () => void;
  applyInteractiveTreasuryImpact: (result: InteractiveEvalResult) => void;
  setWs: (ws: WebSocket | null) => void;
  setBatchRunning: (running: boolean) => void;
  resetDemoState: () => void;
}

export const useStore = create<AppState>((set, get) => ({
  invoices: [],
  evaluated: 0,
  reasoningBlocks: [],
  currentBlock: null,
  attackFlash: null,
  attackResolved: false,
  treasury: {
    balance: 20000,
    total_yield: 0,
    agent_revenue: 0,
    business_savings: 0,
    op_ex_total: 0,
    net_profit: 0,
  },
  summary: null,
  interactiveResult: null,
  ws: null,
  batchRunning: false,

  setInvoices: (invoices) => set({ invoices }),

  addReasoningBlock: (block) =>
    set((state) => ({
      reasoningBlocks: [...state.reasoningBlocks, block],
      currentBlock: block,
    })),

  setCurrentBlock: (block) => set({ currentBlock: block }),

  updateInvoiceStatus: (id, status, reason) =>
    set((state) => ({
      invoices: state.invoices.map((inv) =>
        inv.id === id ? { ...inv, status, decline_reason: reason } : inv
      ),
      evaluated: state.evaluated + 1,
    })),

  triggerAttackFlash: (attack) =>
    set({
      attackFlash: attack,
      attackResolved: false,
      invoices: get().invoices.map((inv) =>
        inv.id === attack.invoice_id ? { ...inv, status: "BLOCKED" } : inv
      ),
    }),

  dismissAttackFlash: () => set({ attackResolved: true }),

  setTreasury: (updates) =>
    set((state) => ({
      treasury: { ...state.treasury, ...updates },
    })),

  setSummary: (summary) => set({ summary }),

  setInteractiveResult: (result) => set({ interactiveResult: result }),
  clearInteractiveResult: () => set({ interactiveResult: null }),
  applyInteractiveTreasuryImpact: (result) =>
    set((state) => {
      if (result.decision !== "PAID") return state;
      const amount = result.amount ?? 0;
      const netYield = result.net_yield ?? 0;
      const agentFee = result.agent_fee ?? 0;
      const businessSavings = netYield - agentFee;
      return {
        treasury: {
          ...state.treasury,
          balance: state.treasury.balance - amount,
          total_yield: state.treasury.total_yield + netYield,
          agent_revenue: state.treasury.agent_revenue + agentFee,
          business_savings: state.treasury.business_savings + businessSavings,
        },
      };
    }),
  setWs: (ws) => set({ ws }),
  setBatchRunning: (running) => set({ batchRunning: running }),
  resetDemoState: () =>
    set({
      invoices: [],
      evaluated: 0,
      reasoningBlocks: [],
      currentBlock: null,
      attackFlash: null,
      attackResolved: false,
      summary: null,
      interactiveResult: null,
      batchRunning: true,
      treasury: {
        balance: 20000,
        total_yield: 0,
        agent_revenue: 0,
        business_savings: 0,
        op_ex_total: 0,
        net_profit: 0,
      },
    }),
}));