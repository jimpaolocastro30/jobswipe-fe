function asRecord(v: unknown): Record<string, unknown> | null {
  return v && typeof v === "object" ? (v as Record<string, unknown>) : null;
}

function pickString(o: Record<string, unknown>, keys: string[]): string | undefined {
  for (const k of keys) {
    const v = o[k];
    if (typeof v === "string" && v.length > 0) return v;
  }
  return undefined;
}

function pickBool(o: Record<string, unknown>, keys: string[]): boolean | undefined {
  for (const k of keys) {
    const v = o[k];
    if (typeof v === "boolean") return v;
  }
  return undefined;
}

function pickNumber(o: Record<string, unknown>, keys: string[]): number | undefined {
  for (const k of keys) {
    const v = o[k];
    if (typeof v === "number" && !Number.isNaN(v)) return v;
  }
  return undefined;
}

export type ParsedAdminUser = {
  id: string;
  email: string;
  role?: string;
  firstName?: string;
  lastName?: string;
  suspended?: boolean;
  createdAt?: string;
};

export function normalizeAdminUser(raw: unknown): ParsedAdminUser | null {
  const o = asRecord(raw);
  if (!o) return null;
  const id = pickString(o, ["id", "_id"]);
  const email = pickString(o, ["email"]);
  if (!id || !email) return null;
  return {
    id,
    email,
    role: pickString(o, ["role"]),
    firstName: pickString(o, ["firstName"]),
    lastName: pickString(o, ["lastName"]),
    suspended: pickBool(o, ["suspended", "isSuspended"]),
    createdAt: pickString(o, ["createdAt"]),
  };
}

export function parseAdminUsers(raw: unknown): {
  items: ParsedAdminUser[];
  total?: number;
} {
  if (Array.isArray(raw)) {
    return {
      items: raw
        .map(normalizeAdminUser)
        .filter((u): u is ParsedAdminUser => u !== null),
    };
  }
  const o = asRecord(raw);
  if (!o) return { items: [] };
  const list = o.items ?? o.users ?? o.data ?? o.results;
  const total = pickNumber(o, ["total", "count"]);
  if (!Array.isArray(list)) return { items: [], total };
  return {
    items: list
      .map(normalizeAdminUser)
      .filter((u): u is ParsedAdminUser => u !== null),
    total,
  };
}

export function parseAdminStats(raw: unknown): Record<string, unknown> {
  const o = asRecord(raw);
  if (!o) return {};
  return o;
}

export function formatStatLabel(key: string): string {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/_/g, " ")
    .replace(/^\w/, (c) => c.toUpperCase())
    .trim();
}

export function formatStatValue(value: unknown): string {
  if (value === null || value === undefined) return "—";
  if (typeof value === "number") return value.toLocaleString();
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

export type ParsedAuditLog = {
  id: string;
  at: string;
  actor: string;
  action: string;
  meta: string;
};

export function normalizeAuditLog(raw: unknown): ParsedAuditLog | null {
  const o = asRecord(raw);
  if (!o) return null;
  const id =
    pickString(o, ["id", "_id"]) ?? `log-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  return {
    id,
    at: pickString(o, ["at", "createdAt", "timestamp"]) ?? "",
    actor: pickString(o, ["actor", "actorId", "userId", "email"]) ?? "system",
    action: pickString(o, ["action", "type", "event"]) ?? "unknown",
    meta:
      pickString(o, ["meta", "detail", "message"]) ??
      JSON.stringify(o.metadata ?? o.payload ?? ""),
  };
}

export function parseAuditLogs(raw: unknown): ParsedAuditLog[] {
  const list = Array.isArray(raw)
    ? raw
    : (() => {
        const o = asRecord(raw);
        const inner = o?.items ?? o?.logs ?? o?.data;
        return Array.isArray(inner) ? inner : [];
      })();
  return list
    .map(normalizeAuditLog)
    .filter((r): r is ParsedAuditLog => r !== null);
}

export type ParsedFraudSignal = {
  id: string;
  category: string;
  entity: string;
  score: number;
  updated: string;
};

export function normalizeFraudSignal(raw: unknown): ParsedFraudSignal | null {
  const o = asRecord(raw);
  if (!o) return null;
  const id =
    pickString(o, ["id", "_id"]) ?? `log-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const score = pickNumber(o, ["score", "riskScore"]) ?? 0;
  return {
    id,
    category: pickString(o, ["category", "type", "signal"]) ?? "signal",
    entity: pickString(o, ["entity", "entityId", "userId", "email"]) ?? "—",
    score: Math.min(100, Math.max(0, score)),
    updated:
      pickString(o, ["updated", "updatedAt", "createdAt"]) ?? "",
  };
}

export function parseFraudSignals(raw: unknown): ParsedFraudSignal[] {
  const list = Array.isArray(raw)
    ? raw
    : (() => {
        const o = asRecord(raw);
        const inner = o?.items ?? o?.signals ?? o?.data;
        return Array.isArray(inner) ? inner : [];
      })();
  return list
    .map(normalizeFraudSignal)
    .filter((s): s is ParsedFraudSignal => s !== null);
}

export type ParsedSubscription = {
  id: string;
  org: string;
  plan: string;
  mrr: string;
  status: string;
  renews: string;
};

export function normalizeSubscription(raw: unknown): ParsedSubscription | null {
  const o = asRecord(raw);
  if (!o) return null;
  const id =
    pickString(o, ["id", "_id"]) ?? `log-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  return {
    id,
    org:
      pickString(o, ["org", "organization", "userEmail", "email"]) ?? "—",
    plan: pickString(o, ["plan", "planId"]) ?? "—",
    mrr: pickString(o, ["mrr", "amount"]) ?? pickNumber(o, ["mrrCents"])?.toString() ?? "—",
    status: pickString(o, ["status"]) ?? "unknown",
    renews: pickString(o, ["renews", "renewsAt", "currentPeriodEnd"]) ?? "—",
  };
}

export function parseSubscriptions(raw: unknown): ParsedSubscription[] {
  const list = Array.isArray(raw)
    ? raw
    : (() => {
        const o = asRecord(raw);
        const inner = o?.items ?? o?.subscriptions ?? o?.data;
        return Array.isArray(inner) ? inner : [];
      })();
  return list
    .map(normalizeSubscription)
    .filter((s): s is ParsedSubscription => s !== null);
}

export function parseEventSummary(raw: unknown): { name: string; count: number }[] {
  if (Array.isArray(raw)) {
    return raw
      .map((row) => {
        const o = asRecord(row);
        if (!o) return null;
        const name = pickString(o, ["event", "name", "type"]) ?? "event";
        const count = pickNumber(o, ["count", "total"]) ?? 0;
        return { name, count };
      })
      .filter((r): r is { name: string; count: number } => r !== null);
  }
  const o = asRecord(raw);
  if (!o) return [];
  return Object.entries(o).map(([name, count]) => ({
    name,
    count: typeof count === "number" ? count : 0,
  }));
}
