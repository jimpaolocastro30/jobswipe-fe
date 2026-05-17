export type Invoice = {
  id: string;
  date: string;
  amount: string;
  status: "paid" | "open" | "void";
  description: string;
};

export const demoInvoices: Invoice[] = [
  {
    id: "INV-2026-0142",
    date: "May 1, 2026",
    amount: "$149.00",
    status: "paid",
    description: "Growth plan · recruiter seat",
  },
  {
    id: "INV-2026-0118",
    date: "Apr 1, 2026",
    amount: "$149.00",
    status: "paid",
    description: "Growth plan · recruiter seat",
  },
  {
    id: "INV-2026-0093",
    date: "Mar 1, 2026",
    amount: "$149.00",
    status: "paid",
    description: "Growth plan · recruiter seat",
  },
  {
    id: "INV-2026-0155",
    date: "May 14, 2026",
    amount: "$298.00",
    status: "open",
    description: "Prorated upgrade to Enterprise trial",
  },
];

export const currentPlan = {
  name: "Growth",
  priceLabel: "$149 / seat / mo",
  seats: 3,
  seatsUsed: 2,
  renews: "June 1, 2026",
  paymentMethod: "Visa ·••• 4242",
  swipeQuotaPercent: 68,
};
