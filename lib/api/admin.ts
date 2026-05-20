import { apiFetch } from "@/services/api";

import {
  parseAdminStats,
  parseAdminUsers,
  parseAuditLogs,
  parseEventSummary,
  parseFraudSignals,
  parseSubscriptions,
} from "@/lib/api/admin-parse";

import type {
  ParsedAdminUser,
  ParsedAuditLog,
  ParsedFraudSignal,
  ParsedSubscription,
} from "@/lib/api/admin-parse";

export type AdminStats = Record<string, unknown>;
export type AdminUser = ParsedAdminUser;
export type AdminAuditLog = ParsedAuditLog;
export type AdminFraudSignal = ParsedFraudSignal;
export type AdminSubscription = ParsedSubscription;

export type CreateUserPayload = {
  email: string;
  password: string;
  role: "freelancer" | "job_seeker" | "recruiter" | "company_admin";
  firstName?: string;
  lastName?: string;
};

export type AdminRole =
  | "freelancer"
  | "job_seeker"
  | "recruiter"
  | "company_admin"
  | "super_admin"
  | "moderator";

export async function fetchAdminStats(): Promise<AdminStats> {
  const raw = await apiFetch<unknown>("admin/stats");
  return parseAdminStats(raw);
}

export async function fetchAdminUsers(params?: {
  q?: string;
  limit?: number;
  offset?: number;
}): Promise<{ items: AdminUser[]; total?: number }> {
  const q = new URLSearchParams();
  if (params?.q) q.set("q", params.q);
  q.set("limit", String(params?.limit ?? 50));
  q.set("offset", String(params?.offset ?? 0));
  const raw = await apiFetch<unknown>(`admin/users?${q.toString()}`);
  return parseAdminUsers(raw);
}

export async function fetchAdminSubscriptions(
  limit = 50,
): Promise<AdminSubscription[]> {
  const raw = await apiFetch<unknown>(
    `admin/subscriptions?limit=${encodeURIComponent(String(limit))}`,
  );
  return parseSubscriptions(raw);
}

export async function fetchAdminFraudSignals(
  limit = 50,
): Promise<AdminFraudSignal[]> {
  const raw = await apiFetch<unknown>(
    `admin/fraud-signals?limit=${encodeURIComponent(String(limit))}`,
  );
  return parseFraudSignals(raw);
}

export async function fetchAdminAuditLogs(limit = 50): Promise<AdminAuditLog[]> {
  const raw = await apiFetch<unknown>(
    `admin/audit-logs?limit=${encodeURIComponent(String(limit))}`,
  );
  return parseAuditLogs(raw);
}

export async function fetchAdminEventSummary(): Promise<
  { name: string; count: number }[]
> {
  const raw = await apiFetch<unknown>("admin/analytics/event-summary");
  return parseEventSummary(raw);
}

export async function suspendAdminUser(
  userId: string,
  suspended: boolean,
): Promise<void> {
  await apiFetch(`admin/users/${encodeURIComponent(userId)}/suspend`, {
    method: "PATCH",
    json: { suspended },
  });
}

export async function updateAdminUserRole(
  userId: string,
  role: AdminRole,
): Promise<void> {
  await apiFetch(`admin/users/${encodeURIComponent(userId)}/role`, {
    method: "PATCH",
    json: { role },
  });
}

/** Creates a user via admin BFF (does not replace the admin session cookies). */
export async function createAdminUser(
  payload: CreateUserPayload,
): Promise<{ id?: string; email: string }> {
  const res = await fetch("/api/admin/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  const data = (await res.json().catch(() => ({}))) as {
    message?: string;
    user?: { id?: string; _id?: string; email?: string };
  };
  if (!res.ok) {
    throw new Error(
      typeof data.message === "string" ? data.message : "Failed to create user",
    );
  }
  const user = data.user;
  return {
    id: user?.id ?? user?._id,
    email: user?.email ?? payload.email,
  };
}
