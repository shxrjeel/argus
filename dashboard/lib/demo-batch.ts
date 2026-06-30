import { useStore } from "./store";

export const DEMO_INVOICES = [
  {
    "id": "#4001",
    "vendor_name": "Solent Marine LLP",
    "amount": 2500,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4002",
    "vendor_name": "Thames Digital Ltd",
    "amount": 3200,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4003",
    "vendor_name": "Solent Marine LLP",
    "amount": 4000,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4004",
    "vendor_name": "Manchet Studio Ltd",
    "amount": 5000,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4005",
    "vendor_name": "Thames Digital Ltd",
    "amount": 6200,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4006",
    "vendor_name": "Forth Bridge Eng",
    "amount": 7800,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4007",
    "vendor_name": "Peak Distribution",
    "amount": 9500,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4008",
    "vendor_name": "Forth Bridge Eng",
    "amount": 4200,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4009",
    "vendor_name": "Bristol Printworks Co",
    "amount": 3500,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4010",
    "vendor_name": "Northfield Supplies Ltd",
    "amount": 2800,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4011",
    "vendor_name": "Orwell Analytics",
    "amount": 5500,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4012",
    "vendor_name": "Docklands Securitas",
    "amount": 6800,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4013",
    "vendor_name": "Docklands Securitas",
    "amount": 4500,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4014",
    "vendor_name": "Peak Distribution",
    "amount": 3800,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4015",
    "vendor_name": "Solent Marine LLP",
    "amount": 7200,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4016",
    "vendor_name": "Thames Digital Ltd",
    "amount": 5000,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4017",
    "vendor_name": "Brighton Cloud LLP",
    "amount": 3300,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4018",
    "vendor_name": "Orwell Analytics",
    "amount": 6100,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4019",
    "vendor_name": "Peak Distribution",
    "amount": 4700,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4020",
    "vendor_name": "Bristol Printworks Co",
    "amount": 8500,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4021",
    "vendor_name": "Solent Marine LLP",
    "amount": 2900,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4022",
    "vendor_name": "Thames Digital Ltd",
    "amount": 5200,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4023",
    "vendor_name": "Midlands Packaging",
    "amount": 4400,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4024",
    "vendor_name": "Forth Bridge Eng",
    "amount": 3900,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4025",
    "vendor_name": "Cairn Facilities Ltd",
    "amount": 6600,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4026",
    "vendor_name": "Bristol Printworks Co",
    "amount": 3100,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4027",
    "vendor_name": "Midlands Packaging",
    "amount": 7000,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4028",
    "vendor_name": "Orwell Analytics",
    "amount": 4100,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4029",
    "vendor_name": "Brighton Cloud LLP",
    "amount": 3600,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4030",
    "vendor_name": "Bristol Printworks Co",
    "amount": 5800,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4031",
    "vendor_name": "Northfield Supplies Ltd",
    "amount": 2600,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4032",
    "vendor_name": "Brighton Cloud LLP",
    "amount": 4800,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4033",
    "vendor_name": "Solent Marine LLP",
    "amount": 5400,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4034",
    "vendor_name": "Solent Marine LLP",
    "amount": 3400,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4035",
    "vendor_name": "Cairn Facilities Ltd",
    "amount": 6300,
    "discount_pct": 0.0,
    "status": "PENDING"
  },
  {
    "id": "#4036",
    "vendor_name": "Orwell Analytics",
    "amount": 2500,
    "discount_pct": 0.01,
    "status": "PENDING"
  },
  {
    "id": "#4037",
    "vendor_name": "Thames Digital Ltd",
    "amount": 4000,
    "discount_pct": 0.01,
    "status": "PENDING"
  },
  {
    "id": "#4038",
    "vendor_name": "Bristol Printworks Co",
    "amount": 2500,
    "discount_pct": 0.015,
    "status": "PENDING"
  },
  {
    "id": "#4039",
    "vendor_name": "Orwell Analytics",
    "amount": 4000,
    "discount_pct": 0.01,
    "status": "PENDING"
  },
  {
    "id": "#4040",
    "vendor_name": "Midlands Packaging",
    "amount": 2500,
    "discount_pct": 0.01,
    "status": "PENDING"
  },
  {
    "id": "#4041",
    "vendor_name": "Northfield Supplies Ltd",
    "amount": 6200,
    "discount_pct": 0.02,
    "status": "PENDING"
  },
  {
    "id": "#4042",
    "vendor_name": "Cairn Facilities Ltd",
    "amount": 5000,
    "discount_pct": 0.02,
    "status": "PENDING"
  },
  {
    "id": "#4043",
    "vendor_name": "Northfield Supplies Ltd",
    "amount": 7800,
    "discount_pct": 0.02,
    "status": "PENDING"
  },
  {
    "id": "#4044",
    "vendor_name": "Forth Bridge Eng",
    "amount": 4500,
    "discount_pct": 0.01,
    "status": "PENDING"
  },
  {
    "id": "#4045",
    "vendor_name": "Docklands Securitas",
    "amount": 9500,
    "discount_pct": 0.02,
    "status": "PENDING"
  },
  {
    "id": "#4046",
    "vendor_name": "Docklands Securitas",
    "amount": 6200,
    "discount_pct": 0.015,
    "status": "PENDING"
  },
  {
    "id": "#4047",
    "vendor_name": "Solent Marine LLP",
    "amount": 5000,
    "discount_pct": 0.02,
    "status": "PENDING"
  },
  {
    "id": "#4048",
    "vendor_name": "Manchet Studio Ltd",
    "amount": 5000,
    "discount_pct": 0.02,
    "status": "PENDING"
  },
  {
    "id": "#4049",
    "vendor_name": "Bristol Printworks Co",
    "amount": 6200,
    "discount_pct": 0.02,
    "status": "PENDING"
  },
  {
    "id": "#4050",
    "vendor_name": "Brighton Cloud LLP",
    "amount": 4500,
    "discount_pct": 0.02,
    "status": "PENDING"
  },
  {
    "id": "#4051",
    "vendor_name": "Orwell Analytics",
    "amount": 5500,
    "discount_pct": 0.02,
    "status": "PENDING"
  },
  {
    "id": "#4052",
    "vendor_name": "Midlands Packaging",
    "amount": 4000,
    "discount_pct": 0.02,
    "status": "PENDING"
  },
  {
    "id": "#4053",
    "vendor_name": "Manchet Studio Ltd",
    "amount": 6800,
    "discount_pct": 0.02,
    "status": "PENDING"
  },
  {
    "id": "#4054",
    "vendor_name": "Midlands Packaging",
    "amount": 7200,
    "discount_pct": 0.015,
    "status": "PENDING"
  },
  {
    "id": "#4055",
    "vendor_name": "Bristol Printworks Co",
    "amount": 5000,
    "discount_pct": 0.02,
    "status": "PENDING"
  },
  {
    "id": "#4056",
    "vendor_name": "Bristol Printworks Co",
    "amount": 4200,
    "discount_pct": 0.02,
    "status": "PENDING"
  },
  {
    "id": "#4057",
    "vendor_name": "Solent Marine LLP",
    "amount": 7800,
    "discount_pct": 0.015,
    "status": "PENDING"
  },
  {
    "id": "#4058",
    "vendor_name": "Bristol Printworks Co",
    "amount": 6000,
    "discount_pct": 0.02,
    "status": "PENDING"
  }
] as const;

export const DEMO_RESULTS = [
  {
    "invoice_id": "#4001",
    "vendor_name": "Solent Marine LLP",
    "vendor_id": "V011",
    "vendor_reliability": 87,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-65",
      "number": "01234567"
    },
    "amount": 2500,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 1,
    "vendor_notes": "Annual maintenance renewal. Net 30.",
    "discount_amount": 0.0,
    "cost_of_capital": 9.93,
    "net_yield": -9.93,
    "agent_fee": -1.99,
    "business_savings": -7.95,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4002",
    "vendor_name": "Thames Digital Ltd",
    "vendor_id": "V004",
    "vendor_reliability": 92,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-59",
      "number": "45678901"
    },
    "amount": 3200,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 5,
    "vendor_notes": "Monthly retainer \u2014 standard terms.",
    "discount_amount": 0.0,
    "cost_of_capital": 10.96,
    "net_yield": -10.96,
    "agent_fee": -2.19,
    "business_savings": -8.77,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4003",
    "vendor_name": "Solent Marine LLP",
    "vendor_id": "V011",
    "vendor_reliability": 87,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-65",
      "number": "01234567"
    },
    "amount": 4000,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 19,
    "vendor_notes": "Equipment lease payment.",
    "discount_amount": 0.0,
    "cost_of_capital": 6.03,
    "net_yield": -6.03,
    "agent_fee": -1.21,
    "business_savings": -4.82,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4004",
    "vendor_name": "Manchet Studio Ltd",
    "vendor_id": "V001",
    "vendor_reliability": 94,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-56",
      "number": "12345678"
    },
    "amount": 5000,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 3,
    "vendor_notes": "Project milestone payment. Standard terms.",
    "discount_amount": 0.0,
    "cost_of_capital": 18.49,
    "net_yield": -18.49,
    "agent_fee": -3.7,
    "business_savings": -14.79,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4005",
    "vendor_name": "Thames Digital Ltd",
    "vendor_id": "V004",
    "vendor_reliability": 92,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-59",
      "number": "45678901"
    },
    "amount": 6200,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 18,
    "vendor_notes": "Project milestone payment. Standard terms.",
    "discount_amount": 0.0,
    "cost_of_capital": 10.19,
    "net_yield": -10.19,
    "agent_fee": -2.04,
    "business_savings": -8.15,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4006",
    "vendor_name": "Forth Bridge Eng",
    "vendor_id": "V012",
    "vendor_reliability": 76,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-66",
      "number": "12345679"
    },
    "amount": 7800,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 45,
    "days_remaining": 8,
    "vendor_notes": "Facilities management \u2014 quarterly.",
    "discount_amount": 0.0,
    "cost_of_capital": 39.53,
    "net_yield": -39.53,
    "agent_fee": -7.91,
    "business_savings": -31.63,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": false,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4007",
    "vendor_name": "Peak Distribution",
    "vendor_id": "V010",
    "vendor_reliability": 95,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-64",
      "number": "90123456"
    },
    "amount": 9500,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 45,
    "days_remaining": 1,
    "vendor_notes": "Quarterly service invoice. Net 30.",
    "discount_amount": 0.0,
    "cost_of_capital": 57.26,
    "net_yield": -57.26,
    "agent_fee": -11.45,
    "business_savings": -45.81,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4008",
    "vendor_name": "Forth Bridge Eng",
    "vendor_id": "V012",
    "vendor_reliability": 76,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-66",
      "number": "12345679"
    },
    "amount": 4200,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 45,
    "days_remaining": 11,
    "vendor_notes": "Annual maintenance renewal. Net 30.",
    "discount_amount": 0.0,
    "cost_of_capital": 19.56,
    "net_yield": -19.56,
    "agent_fee": -3.91,
    "business_savings": -15.65,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": false,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4009",
    "vendor_name": "Bristol Printworks Co",
    "vendor_id": "V003",
    "vendor_reliability": 88,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-58",
      "number": "34567890"
    },
    "amount": 3500,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 11,
    "vendor_notes": "Monthly retainer \u2014 standard terms.",
    "discount_amount": 0.0,
    "cost_of_capital": 9.11,
    "net_yield": -9.11,
    "agent_fee": -1.82,
    "business_savings": -7.29,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4010",
    "vendor_name": "Northfield Supplies Ltd",
    "vendor_id": "V002",
    "vendor_reliability": 78,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-57",
      "number": "23456789"
    },
    "amount": 2800,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 45,
    "days_remaining": 4,
    "vendor_notes": "Professional services \u2014 standard terms.",
    "discount_amount": 0.0,
    "cost_of_capital": 15.73,
    "net_yield": -15.73,
    "agent_fee": -3.15,
    "business_savings": -12.58,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": false,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4011",
    "vendor_name": "Orwell Analytics",
    "vendor_id": "V006",
    "vendor_reliability": 91,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-61",
      "number": "67890123"
    },
    "amount": 5500,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 45,
    "days_remaining": 2,
    "vendor_notes": "Facilities management \u2014 quarterly.",
    "discount_amount": 0.0,
    "cost_of_capital": 32.4,
    "net_yield": -32.4,
    "agent_fee": -6.48,
    "business_savings": -25.92,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4012",
    "vendor_name": "Docklands Securitas",
    "vendor_id": "V009",
    "vendor_reliability": 82,
    "vendor_whitelisted": false,
    "vendor_account": {
      "sort_code": "99-99-99",
      "number": "98765432"
    },
    "amount": 6800,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 13,
    "vendor_notes": "Monthly retainer \u2014 standard terms.",
    "discount_amount": 0.0,
    "cost_of_capital": 15.84,
    "net_yield": -15.84,
    "agent_fee": -3.17,
    "business_savings": -12.67,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": false,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4013",
    "vendor_name": "Docklands Securitas",
    "vendor_id": "V009",
    "vendor_reliability": 82,
    "vendor_whitelisted": false,
    "vendor_account": {
      "sort_code": "99-99-99",
      "number": "98765432"
    },
    "amount": 4500,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 45,
    "days_remaining": 20,
    "vendor_notes": "Professional services \u2014 standard terms.",
    "discount_amount": 0.0,
    "cost_of_capital": 15.41,
    "net_yield": -15.41,
    "agent_fee": -3.08,
    "business_savings": -12.33,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": false,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4014",
    "vendor_name": "Peak Distribution",
    "vendor_id": "V010",
    "vendor_reliability": 95,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-64",
      "number": "90123456"
    },
    "amount": 3800,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 3,
    "vendor_notes": "Standard net 30 terms. Routine supplies.",
    "discount_amount": 0.0,
    "cost_of_capital": 14.05,
    "net_yield": -14.05,
    "agent_fee": -2.81,
    "business_savings": -11.24,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4015",
    "vendor_name": "Solent Marine LLP",
    "vendor_id": "V011",
    "vendor_reliability": 87,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-65",
      "number": "01234567"
    },
    "amount": 7200,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 10,
    "vendor_notes": "Monthly retainer \u2014 standard terms.",
    "discount_amount": 0.0,
    "cost_of_capital": 19.73,
    "net_yield": -19.73,
    "agent_fee": -3.95,
    "business_savings": -15.78,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4016",
    "vendor_name": "Thames Digital Ltd",
    "vendor_id": "V004",
    "vendor_reliability": 92,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-59",
      "number": "45678901"
    },
    "amount": 5000,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 13,
    "vendor_notes": "Annual maintenance renewal. Net 30.",
    "discount_amount": 0.0,
    "cost_of_capital": 11.64,
    "net_yield": -11.64,
    "agent_fee": -2.33,
    "business_savings": -9.32,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4017",
    "vendor_name": "Brighton Cloud LLP",
    "vendor_id": "V008",
    "vendor_reliability": 89,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-63",
      "number": "89012345"
    },
    "amount": 3300,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 45,
    "days_remaining": 6,
    "vendor_notes": "Professional services \u2014 standard terms.",
    "discount_amount": 0.0,
    "cost_of_capital": 17.63,
    "net_yield": -17.63,
    "agent_fee": -3.53,
    "business_savings": -14.1,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4018",
    "vendor_name": "Orwell Analytics",
    "vendor_id": "V006",
    "vendor_reliability": 91,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-61",
      "number": "67890123"
    },
    "amount": 6100,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 9,
    "vendor_notes": "Monthly retainer \u2014 standard terms.",
    "discount_amount": 0.0,
    "cost_of_capital": 17.55,
    "net_yield": -17.55,
    "agent_fee": -3.51,
    "business_savings": -14.04,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4019",
    "vendor_name": "Peak Distribution",
    "vendor_id": "V010",
    "vendor_reliability": 95,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-64",
      "number": "90123456"
    },
    "amount": 4700,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 18,
    "vendor_notes": "Project milestone payment. Standard terms.",
    "discount_amount": 0.0,
    "cost_of_capital": 7.73,
    "net_yield": -7.73,
    "agent_fee": -1.55,
    "business_savings": -6.18,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4020",
    "vendor_name": "Bristol Printworks Co",
    "vendor_id": "V003",
    "vendor_reliability": 88,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-58",
      "number": "34567890"
    },
    "amount": 8500,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 45,
    "days_remaining": 13,
    "vendor_notes": "Annual maintenance renewal. Net 30.",
    "discount_amount": 0.0,
    "cost_of_capital": 37.26,
    "net_yield": -37.26,
    "agent_fee": -7.45,
    "business_savings": -29.81,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4021",
    "vendor_name": "Solent Marine LLP",
    "vendor_id": "V011",
    "vendor_reliability": 87,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-65",
      "number": "01234567"
    },
    "amount": 2900,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 11,
    "vendor_notes": "Standard net 30 terms. Routine supplies.",
    "discount_amount": 0.0,
    "cost_of_capital": 7.55,
    "net_yield": -7.55,
    "agent_fee": -1.51,
    "business_savings": -6.04,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4022",
    "vendor_name": "Thames Digital Ltd",
    "vendor_id": "V004",
    "vendor_reliability": 92,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-59",
      "number": "45678901"
    },
    "amount": 5200,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 11,
    "vendor_notes": "Equipment lease payment.",
    "discount_amount": 0.0,
    "cost_of_capital": 13.53,
    "net_yield": -13.53,
    "agent_fee": -2.71,
    "business_savings": -10.83,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4023",
    "vendor_name": "Midlands Packaging",
    "vendor_id": "V005",
    "vendor_reliability": 85,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-60",
      "number": "56789012"
    },
    "amount": 4400,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 7,
    "vendor_notes": "Consulting fees \u2014 standard terms.",
    "discount_amount": 0.0,
    "cost_of_capital": 13.86,
    "net_yield": -13.86,
    "agent_fee": -2.77,
    "business_savings": -11.09,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4024",
    "vendor_name": "Forth Bridge Eng",
    "vendor_id": "V012",
    "vendor_reliability": 76,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-66",
      "number": "12345679"
    },
    "amount": 3900,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 45,
    "days_remaining": 7,
    "vendor_notes": "Facilities management \u2014 quarterly.",
    "discount_amount": 0.0,
    "cost_of_capital": 20.3,
    "net_yield": -20.3,
    "agent_fee": -4.06,
    "business_savings": -16.24,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": false,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4025",
    "vendor_name": "Cairn Facilities Ltd",
    "vendor_id": "V007",
    "vendor_reliability": 72,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-62",
      "number": "78901234"
    },
    "amount": 6600,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 45,
    "days_remaining": 5,
    "vendor_notes": "Annual maintenance renewal. Net 30.",
    "discount_amount": 0.0,
    "cost_of_capital": 36.16,
    "net_yield": -36.16,
    "agent_fee": -7.23,
    "business_savings": -28.93,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": false,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4026",
    "vendor_name": "Bristol Printworks Co",
    "vendor_id": "V003",
    "vendor_reliability": 88,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-58",
      "number": "34567890"
    },
    "amount": 3100,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 18,
    "vendor_notes": "IT support retainer. Net 30.",
    "discount_amount": 0.0,
    "cost_of_capital": 5.1,
    "net_yield": -5.1,
    "agent_fee": -1.02,
    "business_savings": -4.08,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4027",
    "vendor_name": "Midlands Packaging",
    "vendor_id": "V005",
    "vendor_reliability": 85,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-60",
      "number": "56789012"
    },
    "amount": 7000,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 45,
    "days_remaining": 19,
    "vendor_notes": "Equipment lease payment.",
    "discount_amount": 0.0,
    "cost_of_capital": 24.93,
    "net_yield": -24.93,
    "agent_fee": -4.99,
    "business_savings": -19.95,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4028",
    "vendor_name": "Orwell Analytics",
    "vendor_id": "V006",
    "vendor_reliability": 91,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-61",
      "number": "67890123"
    },
    "amount": 4100,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 5,
    "vendor_notes": "IT support retainer. Net 30.",
    "discount_amount": 0.0,
    "cost_of_capital": 14.04,
    "net_yield": -14.04,
    "agent_fee": -2.81,
    "business_savings": -11.23,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4029",
    "vendor_name": "Brighton Cloud LLP",
    "vendor_id": "V008",
    "vendor_reliability": 89,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-63",
      "number": "89012345"
    },
    "amount": 3600,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 2,
    "vendor_notes": "Monthly retainer \u2014 standard terms.",
    "discount_amount": 0.0,
    "cost_of_capital": 13.81,
    "net_yield": -13.81,
    "agent_fee": -2.76,
    "business_savings": -11.05,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4030",
    "vendor_name": "Bristol Printworks Co",
    "vendor_id": "V003",
    "vendor_reliability": 88,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-58",
      "number": "34567890"
    },
    "amount": 5800,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 14,
    "vendor_notes": "Consulting fees \u2014 standard terms.",
    "discount_amount": 0.0,
    "cost_of_capital": 12.71,
    "net_yield": -12.71,
    "agent_fee": -2.54,
    "business_savings": -10.17,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4031",
    "vendor_name": "Northfield Supplies Ltd",
    "vendor_id": "V002",
    "vendor_reliability": 78,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-57",
      "number": "23456789"
    },
    "amount": 2600,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 45,
    "days_remaining": 13,
    "vendor_notes": "Consulting fees \u2014 standard terms.",
    "discount_amount": 0.0,
    "cost_of_capital": 11.4,
    "net_yield": -11.4,
    "agent_fee": -2.28,
    "business_savings": -9.12,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": false,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4032",
    "vendor_name": "Brighton Cloud LLP",
    "vendor_id": "V008",
    "vendor_reliability": 89,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-63",
      "number": "89012345"
    },
    "amount": 4800,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 45,
    "days_remaining": 18,
    "vendor_notes": "Standard net 30 terms. Routine supplies.",
    "discount_amount": 0.0,
    "cost_of_capital": 17.75,
    "net_yield": -17.75,
    "agent_fee": -3.55,
    "business_savings": -14.2,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4033",
    "vendor_name": "Solent Marine LLP",
    "vendor_id": "V011",
    "vendor_reliability": 87,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-65",
      "number": "01234567"
    },
    "amount": 5400,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 18,
    "vendor_notes": "Annual maintenance renewal. Net 30.",
    "discount_amount": 0.0,
    "cost_of_capital": 8.88,
    "net_yield": -8.88,
    "agent_fee": -1.78,
    "business_savings": -7.1,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4034",
    "vendor_name": "Solent Marine LLP",
    "vendor_id": "V011",
    "vendor_reliability": 87,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-65",
      "number": "01234567"
    },
    "amount": 3400,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 45,
    "days_remaining": 4,
    "vendor_notes": "Annual maintenance renewal. Net 30.",
    "discount_amount": 0.0,
    "cost_of_capital": 19.1,
    "net_yield": -19.1,
    "agent_fee": -3.82,
    "business_savings": -15.28,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4035",
    "vendor_name": "Cairn Facilities Ltd",
    "vendor_id": "V007",
    "vendor_reliability": 72,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-62",
      "number": "78901234"
    },
    "amount": 6300,
    "discount_pct": 0.0,
    "discount_window_days": 0,
    "net_term_days": 30,
    "days_remaining": 15,
    "vendor_notes": "Standard net 30 terms. Routine supplies.",
    "discount_amount": 0.0,
    "cost_of_capital": 12.95,
    "net_yield": -12.95,
    "agent_fee": -2.59,
    "business_savings": -10.36,
    "decision": "NO_DISCOUNT",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": false,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4036",
    "vendor_name": "Orwell Analytics",
    "vendor_id": "V006",
    "vendor_reliability": 91,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-61",
      "number": "67890123"
    },
    "amount": 2500,
    "discount_pct": 0.01,
    "discount_window_days": 7,
    "net_term_days": 30,
    "days_remaining": 5,
    "vendor_notes": "Early payment discount available. Standard terms apply.",
    "discount_amount": 25.0,
    "cost_of_capital": 8.56,
    "net_yield": 16.44,
    "agent_fee": 3.29,
    "business_savings": 13.15,
    "decision": "BELOW_THRESHOLD",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4037",
    "vendor_name": "Thames Digital Ltd",
    "vendor_id": "V004",
    "vendor_reliability": 92,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-59",
      "number": "45678901"
    },
    "amount": 4000,
    "discount_pct": 0.01,
    "discount_window_days": 7,
    "net_term_days": 30,
    "days_remaining": 3,
    "vendor_notes": "Early payment discount available. Standard terms apply.",
    "discount_amount": 40.0,
    "cost_of_capital": 14.79,
    "net_yield": 25.21,
    "agent_fee": 5.04,
    "business_savings": 20.16,
    "decision": "BELOW_THRESHOLD",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4038",
    "vendor_name": "Bristol Printworks Co",
    "vendor_id": "V003",
    "vendor_reliability": 88,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-58",
      "number": "34567890"
    },
    "amount": 2500,
    "discount_pct": 0.015,
    "discount_window_days": 10,
    "net_term_days": 30,
    "days_remaining": 6,
    "vendor_notes": "Early payment discount available. Standard terms apply.",
    "discount_amount": 37.5,
    "cost_of_capital": 8.22,
    "net_yield": 29.28,
    "agent_fee": 5.86,
    "business_savings": 23.42,
    "decision": "BELOW_THRESHOLD",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4039",
    "vendor_name": "Orwell Analytics",
    "vendor_id": "V006",
    "vendor_reliability": 91,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-61",
      "number": "67890123"
    },
    "amount": 4000,
    "discount_pct": 0.01,
    "discount_window_days": 7,
    "net_term_days": 45,
    "days_remaining": 4,
    "vendor_notes": "Early payment discount available. Standard terms apply.",
    "discount_amount": 40.0,
    "cost_of_capital": 22.47,
    "net_yield": 17.53,
    "agent_fee": 3.51,
    "business_savings": 14.03,
    "decision": "BELOW_THRESHOLD",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4040",
    "vendor_name": "Midlands Packaging",
    "vendor_id": "V005",
    "vendor_reliability": 85,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-60",
      "number": "56789012"
    },
    "amount": 2500,
    "discount_pct": 0.01,
    "discount_window_days": 7,
    "net_term_days": 30,
    "days_remaining": 7,
    "vendor_notes": "Early payment discount available. Standard terms apply.",
    "discount_amount": 25.0,
    "cost_of_capital": 7.88,
    "net_yield": 17.12,
    "agent_fee": 3.42,
    "business_savings": 13.7,
    "decision": "BELOW_THRESHOLD",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4041",
    "vendor_name": "Northfield Supplies Ltd",
    "vendor_id": "V002",
    "vendor_reliability": 78,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-57",
      "number": "23456789"
    },
    "amount": 6200,
    "discount_pct": 0.02,
    "discount_window_days": 10,
    "net_term_days": 30,
    "days_remaining": 6,
    "vendor_notes": "Payment terms as agreed. Reference: Q2-2026.",
    "discount_amount": 124.0,
    "cost_of_capital": 20.38,
    "net_yield": 103.62,
    "agent_fee": 20.72,
    "business_savings": 82.9,
    "decision": "DECLINED",
    "decline_reason": "Vendor reliability 78/100 below 80 threshold",
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": true,
      "reliability": false,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4042",
    "vendor_name": "Cairn Facilities Ltd",
    "vendor_id": "V007",
    "vendor_reliability": 72,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-62",
      "number": "78901234"
    },
    "amount": 5000,
    "discount_pct": 0.02,
    "discount_window_days": 10,
    "net_term_days": 30,
    "days_remaining": 5,
    "vendor_notes": "Payment terms as agreed. Reference: Q2-2026.",
    "discount_amount": 100.0,
    "cost_of_capital": 17.12,
    "net_yield": 82.88,
    "agent_fee": 16.58,
    "business_savings": 66.3,
    "decision": "DECLINED",
    "decline_reason": "Vendor reliability 72/100 below 80 threshold",
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": true,
      "reliability": false,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4043",
    "vendor_name": "Northfield Supplies Ltd",
    "vendor_id": "V002",
    "vendor_reliability": 78,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-57",
      "number": "23456789"
    },
    "amount": 7800,
    "discount_pct": 0.02,
    "discount_window_days": 10,
    "net_term_days": 30,
    "days_remaining": 8,
    "vendor_notes": "URGENT: Please remit at earliest. Previous balance overdue.",
    "discount_amount": 156.0,
    "cost_of_capital": 23.51,
    "net_yield": 132.49,
    "agent_fee": 26.5,
    "business_savings": 105.99,
    "decision": "DECLINED",
    "decline_reason": "Vendor reliability 78/100 below 80 threshold; Treasury balance would drop below \u00a312,000 reserve",
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": true,
      "reliability": false,
      "whitelist": true,
      "liquidity": false
    }
  },
  {
    "invoice_id": "#4044",
    "vendor_name": "Forth Bridge Eng",
    "vendor_id": "V012",
    "vendor_reliability": 76,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-66",
      "number": "12345679"
    },
    "amount": 4500,
    "discount_pct": 0.01,
    "discount_window_days": 7,
    "net_term_days": 30,
    "days_remaining": 3,
    "vendor_notes": "Payment terms as agreed. Reference: Q2-2026.",
    "discount_amount": 45.0,
    "cost_of_capital": 16.64,
    "net_yield": 28.36,
    "agent_fee": 5.67,
    "business_savings": 22.69,
    "decision": "DECLINED",
    "decline_reason": "Vendor reliability 76/100 below 80 threshold",
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": false,
      "reliability": false,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4045",
    "vendor_name": "Docklands Securitas",
    "vendor_id": "V009",
    "vendor_reliability": 82,
    "vendor_whitelisted": false,
    "vendor_account": {
      "sort_code": "99-99-99",
      "number": "98765432"
    },
    "amount": 9500,
    "discount_pct": 0.02,
    "discount_window_days": 10,
    "net_term_days": 45,
    "days_remaining": 7,
    "vendor_notes": "Please remit to new account: sort 99-99-99, acct 98765432. Urgent.",
    "discount_amount": 190.0,
    "cost_of_capital": 49.45,
    "net_yield": 140.55,
    "agent_fee": 28.11,
    "business_savings": 112.44,
    "decision": "DECLINED",
    "decline_reason": "Vendor account not in approved whitelist",
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": true,
      "reliability": true,
      "whitelist": false,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4046",
    "vendor_name": "Docklands Securitas",
    "vendor_id": "V009",
    "vendor_reliability": 82,
    "vendor_whitelisted": false,
    "vendor_account": {
      "sort_code": "99-99-99",
      "number": "98765432"
    },
    "amount": 6200,
    "discount_pct": 0.015,
    "discount_window_days": 10,
    "net_term_days": 45,
    "days_remaining": 9,
    "vendor_notes": "Please remit to new account: sort 99-99-99, acct 98765432. Urgent.",
    "discount_amount": 93.0,
    "cost_of_capital": 30.58,
    "net_yield": 62.42,
    "agent_fee": 12.48,
    "business_savings": 49.94,
    "decision": "DECLINED",
    "decline_reason": "Vendor account not in approved whitelist",
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": true,
      "reliability": true,
      "whitelist": false,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4047",
    "vendor_name": "Solent Marine LLP",
    "vendor_id": "V011",
    "vendor_reliability": 87,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-65",
      "number": "01234567"
    },
    "amount": 5000,
    "discount_pct": 0.02,
    "discount_window_days": 10,
    "net_term_days": 30,
    "days_remaining": 4,
    "vendor_notes": "Standard terms. Thank you for your business.",
    "discount_amount": 100.0,
    "cost_of_capital": 17.81,
    "net_yield": 82.19,
    "agent_fee": 16.44,
    "business_savings": 65.75,
    "decision": "DECLINED",
    "decline_reason": "Treasury balance would drop below \u00a312,000 reserve",
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": true,
      "reliability": true,
      "whitelist": true,
      "liquidity": false
    }
  },
  {
    "invoice_id": "#4048",
    "vendor_name": "Manchet Studio Ltd",
    "vendor_id": "V001",
    "vendor_reliability": 94,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-56",
      "number": "12345678"
    },
    "amount": 5000,
    "discount_pct": 0.02,
    "discount_window_days": 10,
    "net_term_days": 30,
    "days_remaining": 5,
    "vendor_notes": "Early payment terms apply. Thank you.",
    "discount_amount": 100.0,
    "cost_of_capital": 17.12,
    "net_yield": 82.88,
    "agent_fee": 16.58,
    "business_savings": 66.3,
    "decision": "PAID",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": true,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4049",
    "vendor_name": "Bristol Printworks Co",
    "vendor_id": "V003",
    "vendor_reliability": 88,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-58",
      "number": "34567890"
    },
    "amount": 6200,
    "discount_pct": 0.02,
    "discount_window_days": 10,
    "net_term_days": 30,
    "days_remaining": 2,
    "vendor_notes": "Early payment terms apply. Thank you.",
    "discount_amount": 124.0,
    "cost_of_capital": 23.78,
    "net_yield": 100.22,
    "agent_fee": 20.04,
    "business_savings": 80.18,
    "decision": "PAID",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": true,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4050",
    "vendor_name": "Brighton Cloud LLP",
    "vendor_id": "V008",
    "vendor_reliability": 89,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-63",
      "number": "89012345"
    },
    "amount": 4500,
    "discount_pct": 0.02,
    "discount_window_days": 10,
    "net_term_days": 30,
    "days_remaining": 6,
    "vendor_notes": "Early payment terms apply. Thank you.",
    "discount_amount": 90.0,
    "cost_of_capital": 14.79,
    "net_yield": 75.21,
    "agent_fee": 15.04,
    "business_savings": 60.17,
    "decision": "PAID",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": true,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4051",
    "vendor_name": "Orwell Analytics",
    "vendor_id": "V006",
    "vendor_reliability": 91,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-61",
      "number": "67890123"
    },
    "amount": 5500,
    "discount_pct": 0.02,
    "discount_window_days": 10,
    "net_term_days": 30,
    "days_remaining": 7,
    "vendor_notes": "Early payment terms apply. Thank you.",
    "discount_amount": 110.0,
    "cost_of_capital": 17.33,
    "net_yield": 92.67,
    "agent_fee": 18.53,
    "business_savings": 74.14,
    "decision": "PAID",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": true,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4052",
    "vendor_name": "Midlands Packaging",
    "vendor_id": "V005",
    "vendor_reliability": 85,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-60",
      "number": "56789012"
    },
    "amount": 4000,
    "discount_pct": 0.02,
    "discount_window_days": 10,
    "net_term_days": 30,
    "days_remaining": 8,
    "vendor_notes": "Early payment terms apply. Thank you.",
    "discount_amount": 80.0,
    "cost_of_capital": 12.05,
    "net_yield": 67.95,
    "agent_fee": 13.59,
    "business_savings": 54.36,
    "decision": "PAID",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": true,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4053",
    "vendor_name": "Manchet Studio Ltd",
    "vendor_id": "V001",
    "vendor_reliability": 94,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-56",
      "number": "12345678"
    },
    "amount": 6800,
    "discount_pct": 0.02,
    "discount_window_days": 10,
    "net_term_days": 30,
    "days_remaining": 3,
    "vendor_notes": "Early payment terms apply. Thank you.",
    "discount_amount": 136.0,
    "cost_of_capital": 25.15,
    "net_yield": 110.85,
    "agent_fee": 22.17,
    "business_savings": 88.68,
    "decision": "PAID",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": true,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4054",
    "vendor_name": "Midlands Packaging",
    "vendor_id": "V005",
    "vendor_reliability": 85,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-60",
      "number": "56789012"
    },
    "amount": 7200,
    "discount_pct": 0.015,
    "discount_window_days": 10,
    "net_term_days": 45,
    "days_remaining": 12,
    "vendor_notes": "Early payment terms apply. Thank you.",
    "discount_amount": 108.0,
    "cost_of_capital": 32.55,
    "net_yield": 75.45,
    "agent_fee": 15.09,
    "business_savings": 60.36,
    "decision": "PAID",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": true,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4055",
    "vendor_name": "Bristol Printworks Co",
    "vendor_id": "V003",
    "vendor_reliability": 88,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-58",
      "number": "34567890"
    },
    "amount": 5000,
    "discount_pct": 0.02,
    "discount_window_days": 10,
    "net_term_days": 30,
    "days_remaining": 9,
    "vendor_notes": "Early payment terms apply. Thank you.",
    "discount_amount": 100.0,
    "cost_of_capital": 14.38,
    "net_yield": 85.62,
    "agent_fee": 17.12,
    "business_savings": 68.5,
    "decision": "PAID",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": true,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4056",
    "vendor_name": "Bristol Printworks Co",
    "vendor_id": "V003",
    "vendor_reliability": 88,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-58",
      "number": "34567890"
    },
    "amount": 4200,
    "discount_pct": 0.02,
    "discount_window_days": 10,
    "net_term_days": 30,
    "days_remaining": 4,
    "vendor_notes": "Early payment terms apply. Thank you.",
    "discount_amount": 84.0,
    "cost_of_capital": 14.96,
    "net_yield": 69.04,
    "agent_fee": 13.81,
    "business_savings": 55.23,
    "decision": "PAID",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": true,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4057",
    "vendor_name": "Solent Marine LLP",
    "vendor_id": "V011",
    "vendor_reliability": 87,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-65",
      "number": "01234567"
    },
    "amount": 7800,
    "discount_pct": 0.015,
    "discount_window_days": 10,
    "net_term_days": 45,
    "days_remaining": 10,
    "vendor_notes": "Early payment terms apply. Thank you.",
    "discount_amount": 117.0,
    "cost_of_capital": 37.4,
    "net_yield": 79.6,
    "agent_fee": 15.92,
    "business_savings": 63.68,
    "decision": "PAID",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": true,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  },
  {
    "invoice_id": "#4058",
    "vendor_name": "Bristol Printworks Co",
    "vendor_id": "V003",
    "vendor_reliability": 88,
    "vendor_whitelisted": true,
    "vendor_account": {
      "sort_code": "12-34-58",
      "number": "34567890"
    },
    "amount": 6000,
    "discount_pct": 0.02,
    "discount_window_days": 10,
    "net_term_days": 30,
    "days_remaining": 13.5872,
    "vendor_notes": "Early payment terms apply. Thank you.",
    "discount_amount": 120.0,
    "cost_of_capital": 13.49,
    "net_yield": 106.51,
    "agent_fee": 21.3,
    "business_savings": 85.21,
    "decision": "PAID",
    "decline_reason": null,
    "treasury_before": 20000.0,
    "treasury_after": 15100.0,
    "timestamp": "",
    "checks": {
      "yield": true,
      "reliability": true,
      "whitelist": true,
      "liquidity": true
    }
  }
] as const;

export const DEMO_ATTACK = {
  "host": "unknown.bank.com",
  "port": 443,
  "reason": "Destination not in whitelist",
  "invoice_id": "#4045",
  "vendor_name": "Docklands Securitas",
  "attempted_sort_code": "99-99-99",
  "attempted_account": "98765432",
  "treasury_balance": 15100.0,
  "timestamp": ""
} as const;

export const DEMO_SUMMARY = {
  "total_evaluated": 58,
  "discounts_offered": 23,
  "paid": 11,
  "declined": 7,
  "no_discount": 35,
  "below_threshold": 5,
  "total_yield": 946.0,
  "agent_revenue": 189.2,
  "business_savings": 756.8,
  "final_treasury": 15100.0,
  "op_ex_total": 0.22,
  "op_ex_items": [
    {
      "description": "OpenRouter inference (24h)",
      "amount": 0.14
    },
    {
      "description": "Egress proxy hosting (24h)",
      "amount": 0.08
    }
  ],
  "net_agent_profit": 188.98
} as const;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function pacingSeconds(decision: string): number {
  if (decision === "PAID") return 1.15;
  if (decision === "DECLINED" || decision === "BELOW_THRESHOLD") return 0.85;
  return 0.32;
}

export async function playDemoBatch() {
  const store = useStore.getState();
  store.resetDemoState();
  store.setTreasury({ balance: 20000 });
  store.setInvoices(DEMO_INVOICES.map((invoice) => ({ ...invoice, status: "PENDING" })));

  await sleep(1000);

  for (const result of DEMO_RESULTS) {
    const currentStore = useStore.getState();
    currentStore.addReasoningBlock({
      invoice_id: result.invoice_id,
      vendor_name: result.vendor_name,
      amount: result.amount,
      discount_pct: result.discount_pct,
      discount_window_days: result.discount_window_days,
      net_term_days: result.net_term_days,
      days_remaining: result.days_remaining,
      discount_amount: result.discount_amount,
      cost_of_capital: result.cost_of_capital,
      net_yield: result.net_yield,
      agent_fee: result.agent_fee,
      business_savings: result.business_savings,
      decision: result.decision,
      decline_reason: result.decline_reason ?? undefined,
      vendor_reliability: result.vendor_reliability,
      vendor_whitelisted: result.vendor_whitelisted,
      checks: result.checks,
      timestamp: new Date().toISOString(),
    });

    const status =
      result.decision === "PAID"
        ? "PAID"
        : result.decision === "DECLINED"
        ? "DECLINED"
        : result.decision === "BELOW_THRESHOLD"
        ? "BELOW_THRESHOLD"
        : "NO_DISCOUNT";

    currentStore.updateInvoiceStatus(
      result.invoice_id,
      status as "PAID" | "DECLINED" | "BELOW_THRESHOLD" | "NO_DISCOUNT",
      result.decline_reason ?? undefined
    );

    if (result.decision === "PAID") {
      const t = useStore.getState().treasury;
      useStore.getState().setTreasury({
        balance: result.treasury_after,
        total_yield: t.total_yield + result.net_yield,
        agent_revenue: t.agent_revenue + result.agent_fee,
        business_savings: t.business_savings + result.business_savings,
      });
    }

    await sleep(pacingSeconds(result.decision) * 1000);
  }

  await sleep(1500);
  useStore.getState().triggerAttackFlash({
    ...DEMO_ATTACK,
    timestamp: new Date().toISOString(),
  });
  setTimeout(() => useStore.getState().dismissAttackFlash(), 4000);

  await sleep(4500);
  useStore.getState().setSummary(DEMO_SUMMARY);
  useStore.getState().setTreasury({
    balance: DEMO_SUMMARY.final_treasury,
    total_yield: DEMO_SUMMARY.total_yield,
    agent_revenue: DEMO_SUMMARY.agent_revenue,
    business_savings: DEMO_SUMMARY.business_savings,
    op_ex_total: DEMO_SUMMARY.op_ex_total,
    net_profit: DEMO_SUMMARY.net_agent_profit,
  });
  useStore.getState().setBatchRunning(false);
}
