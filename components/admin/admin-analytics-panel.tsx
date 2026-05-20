"use client";

import { useQuery } from "@tanstack/react-query";

import {
  AdminApiError,
  AdminForbiddenHint,
} from "@/components/admin/admin-api-hint";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { fetchAdminEventSummary } from "@/lib/api/admin";
import { ApiError } from "@/services/api";

export function AdminAnalyticsPanel() {
  const query = useQuery({
    queryKey: ["admin", "analytics", "event-summary"],
    queryFn: fetchAdminEventSummary,
    retry: false,
  });

  const forbidden =
    query.error instanceof ApiError && query.error.status === 403;

  const rows = query.data ?? [];
  const max = Math.max(1, ...rows.map((r) => r.count));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
          Analytics
        </h1>
        <p className="mt-1 max-w-2xl text-muted-foreground text-sm">
          GET /admin/analytics/event-summary
        </p>
      </div>

      {forbidden ? <AdminForbiddenHint /> : null}
      <AdminApiError error={query.error} />

      <Card>
        <CardHeader>
          <CardTitle>Event summary</CardTitle>
          <CardDescription>Counts by event type from the API.</CardDescription>
        </CardHeader>
        <div className="grid gap-4 px-4 pb-6 sm:grid-cols-2 lg:grid-cols-3">
          {query.isLoading ? (
            <p className="text-muted-foreground text-sm">Loading…</p>
          ) : rows.length === 0 ? (
            <p className="text-muted-foreground text-sm">No events.</p>
          ) : (
            rows.map((d) => (
              <div
                key={d.name}
                className="flex flex-col items-center gap-2 rounded-lg border bg-muted/20 p-4 text-center"
              >
                <div
                  className="flex h-32 w-full max-w-[120px] items-end justify-center"
                  title={`${d.count}`}
                >
                  <div
                    className="w-8 rounded-t-md bg-primary/80"
                    style={{
                      height: `${Math.max(8, (d.count / max) * 100)}%`,
                    }}
                  />
                </div>
                <span className="font-medium text-sm">{d.name}</span>
                <span className="text-muted-foreground text-xs tabular-nums">
                  {d.count.toLocaleString()}
                </span>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
