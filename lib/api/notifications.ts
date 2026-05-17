import { apiFetch } from "@/services/api";

export type Notification = {
  _id: string;
  id?: string;
  userId: string;
  type: string;
  title: string;
  body?: string;
  read: boolean;
  createdAt?: string;
  metadata?: Record<string, unknown>;
};

export async function fetchNotifications(opts?: {
  limit?: number;
  unreadOnly?: boolean;
}): Promise<Notification[]> {
  const params = new URLSearchParams();
  params.set("limit", String(opts?.limit ?? 40));
  if (opts?.unreadOnly) params.set("unreadOnly", "true");
  const rows = await apiFetch<Notification[]>(`notifications?${params}`);
  return Array.isArray(rows) ? rows : [];
}

export async function markNotificationRead(id: string): Promise<void> {
  await apiFetch(`notifications/${id}/read`, { method: "PATCH" });
}

export async function markAllNotificationsRead(): Promise<void> {
  await apiFetch("notifications/read-all", { method: "POST" });
}
