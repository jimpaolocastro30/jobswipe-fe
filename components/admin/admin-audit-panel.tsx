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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { fetchAdminAuditLogs } from "@/lib/api/admin";
import { ApiError } from "@/services/api";

export function AdminAuditPanel() {
  const query = useQuery({
    queryKey: ["admin", "audit-logs"],
    queryFn: () => fetchAdminAuditLogs(100),
    retry: false,
  });

  const forbidden =
    query.error instanceof ApiError && query.error.status === 403;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
          Audit logs
        </h1>
        <p className="mt-1 max-w-2xl text-muted-foreground text-sm">
          GET /admin/audit-logs — platform actions and admin operations.
        </p>
      </div>

      {forbidden ? <AdminForbiddenHint /> : null}
      <AdminApiError error={query.error} />

      <Card>
        <CardHeader>
          <CardTitle>Log stream</CardTitle>
          <CardDescription>
            {query.data?.length ?? 0} entries loaded
          </CardDescription>
        </CardHeader>
        <div className="px-4 pb-4">
          {query.isLoading ? (
            <p className="text-muted-foreground text-sm">Loading…</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>Actor</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Detail</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(query.data ?? []).map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="tabular-nums text-xs">
                      {row.at ? new Date(row.at).toLocaleString() : "—"}
                    </TableCell>
                    <TableCell className="max-w-[140px] truncate text-xs">
                      {row.actor}
                    </TableCell>
                    <TableCell>{row.action}</TableCell>
                    <TableCell className="max-w-[280px] truncate text-muted-foreground text-xs">
                      {row.meta}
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
