"use client";

import { useQuery } from "@tanstack/react-query";

import {
  AdminApiError,
  AdminForbiddenHint,
} from "@/components/admin/admin-api-hint";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { fetchAdminSubscriptions } from "@/lib/api/admin";
import { ApiError } from "@/services/api";

export function AdminSubscriptionsPanel() {
  const query = useQuery({
    queryKey: ["admin", "subscriptions"],
    queryFn: () => fetchAdminSubscriptions(100),
    retry: false,
  });

  const forbidden =
    query.error instanceof ApiError && query.error.status === 403;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
          Subscriptions
        </h1>
        <p className="mt-1 max-w-2xl text-muted-foreground text-sm">
          GET /admin/subscriptions
        </p>
      </div>

      {forbidden ? <AdminForbiddenHint /> : null}
      <AdminApiError error={query.error} />

      <Card>
        <CardHeader>
          <CardTitle>Subscriptions</CardTitle>
          <CardDescription>From the Nest admin API.</CardDescription>
        </CardHeader>
        <div className="px-4 pb-4">
          {query.isLoading ? (
            <p className="text-muted-foreground text-sm">Loading…</p>
          ) : (query.data ?? []).length === 0 ? (
            <p className="text-muted-foreground text-sm">No rows.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Organization</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>MRR</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Renews</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {query.data?.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-medium">{s.org}</TableCell>
                    <TableCell>{s.plan}</TableCell>
                    <TableCell className="tabular-nums">{s.mrr}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          s.status === "past_due"
                            ? "destructive"
                            : s.status === "trialing"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {s.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground text-sm">
                      {s.renews}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </Card>
    </div>
  );
}
