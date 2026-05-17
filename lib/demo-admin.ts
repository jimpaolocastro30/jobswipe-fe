export const adminKpis = [
  { label: "MAU", value: "48.2k", delta: "+6.1%", positive: true },
  { label: "Swipe sessions / day", value: "312k", delta: "+2.4%", positive: true },
  { label: "Active subscriptions", value: "1,902", delta: "-0.3%", positive: false },
  { label: "Chargeback rate", value: "0.12%", delta: "+0.02pp", positive: false },
];

export type AdminActivity = {
  id: string;
  at: string;
  actor: string;
  action: string;
  meta: string;
};

export const adminRecentActivity: AdminActivity[] = [
  {
    id: "1",
    at: "09:41",
    actor: "system",
    action: "flag_review",
    meta: "User #8821 · spam pattern",
  },
  {
    id: "2",
    at: "09:22",
    actor: "sarah@northwind.io",
    action: "seat_upgrade",
    meta: "Growth → Enterprise",
  },
  {
    id: "3",
    at: "08:58",
    actor: "moderator_bot",
    action: "auto_hide",
    meta: "Listing #44102 · policy P-14",
  },
  {
    id: "4",
    at: "08:12",
    actor: "finance_export",
    action: "csv_ready",
    meta: "EU VAT · March",
  },
];

export type ModerationItem = {
  id: string;
  type: "profile" | "listing" | "message";
  subject: string;
  reason: string;
  priority: "low" | "med" | "high";
  queuedAt: string;
};

export const moderationQueue: ModerationItem[] = [
  {
    id: "m1",
    type: "listing",
    subject: "Senior Rust engineer — duplicate text",
    reason: "Duplicate_of_#992",
    priority: "med",
    queuedAt: "12m ago",
  },
  {
    id: "m2",
    type: "profile",
    subject: "Portfolio links redirect chain",
    reason: "Malware_scan",
    priority: "high",
    queuedAt: "34m ago",
  },
  {
    id: "m3",
    type: "message",
    subject: "Thread t-882 · harassment keyword",
    reason: "Keyword_policy",
    priority: "high",
    queuedAt: "1h ago",
  },
];

export type SubscriptionRow = {
  id: string;
  org: string;
  plan: string;
  mrr: string;
  status: "active" | "past_due" | "trialing";
  renews: string;
};

export const subscriptionRows: SubscriptionRow[] = [
  {
    id: "s1",
    org: "Northwind Labs",
    plan: "Enterprise",
    mrr: "$4,200",
    status: "active",
    renews: "Jun 2",
  },
  {
    id: "s2",
    org: "Aurora Studio",
    plan: "Growth",
    mrr: "$298",
    status: "active",
    renews: "May 28",
  },
  {
    id: "s3",
    org: "Signal Foundry",
    plan: "Growth",
    mrr: "$149",
    status: "past_due",
    renews: "—",
  },
  {
    id: "s4",
    org: "Vertex Pay",
    plan: "Starter",
    mrr: "$0",
    status: "trialing",
    renews: "May 20",
  },
];

export type FraudSignal = {
  id: string;
  category: string;
  score: number;
  entity: string;
  updated: string;
};

export const fraudSignals: FraudSignal[] = [
  {
    id: "f1",
    category: "Velocity",
    score: 86,
    entity: "Card ·••• 4242 · 14 attempts / hr",
    updated: "6m ago",
  },
  {
    id: "f2",
    category: "Geo mismatch",
    score: 62,
    entity: "Login cluster · SG → BR in 4m",
    updated: "22m ago",
  },
  {
    id: "f3",
    category: "Chargeback watch",
    score: 41,
    entity: "Org #771 · category digital goods",
    updated: "1d ago",
  },
];

export const analyticsSeries = [
  { label: "Mon", signups: 120, swipes: 4200 },
  { label: "Tue", signups: 132, swipes: 4580 },
  { label: "Wed", signups: 101, swipes: 4010 },
  { label: "Thu", signups: 154, swipes: 5120 },
  { label: "Fri", signups: 189, swipes: 6030 },
  { label: "Sat", signups: 210, swipes: 7200 },
  { label: "Sun", signups: 198, swipes: 6800 },
];
