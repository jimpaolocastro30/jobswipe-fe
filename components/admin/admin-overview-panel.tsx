"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

import {
  AdminApiError,
  AdminForbiddenHint,
} from "@/components/admin/admin-api-hint";
import { Button } from "@/components/ui/button";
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
import {
  fetchAdminAuditLogs,
  fetchAdminStats,
} from "@/lib/api/admin";
import {
  formatStatLabel,
  formatStatValue,
} from "@/lib/api/admin-parse";
import { ApiError } from "@/services/api";

export function AdminOverviewPanel() {
  const statsQuery = useQuery({
    queryKey: ["admin", "stats"],
    queryFn: fetchAdminStats,
    retry: false,
  });

  const auditQuery = useQuery({
    queryKey: ["admin", "audit-logs", "preview"],
    queryFn: () => fetchAdminAuditLogs(10),
    retry: false,
  });

  const forbidden =
    (statsQuery.error instanceof ApiError && statsQuery.error.status === 403) ||
    (auditQuery.error instanceof ApiError && auditQuery.error.status === 403);

  const statEntries = Object.entries(statsQuery.data ?? {});

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
          Overview
        </h1>
        <p className="mt-1 max-w-2xl text-muted-foreground text-sm">
          Live data from GET /admin/stats and /admin/audit-logs (
          <a
            href="http://localhost:3000/api/docs"
            className="text-primary underline-offset-4 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            Swagger
          </a>
          ).
        </p>
      </div>

      {forbidden ? <AdminForbiddenHint /> : null}
      <AdminApiError error={statsQuery.error} />
      <AdminApiError error={auditQuery.error} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statsQuery.isLoading ? (
          <p className="text-muted-foreground text-sm sm:col-span-2 xl:col-span-4">
            Loading stats…
          </p>
        ) : statEntries.length === 0 ? (
          <p className="text-muted-foreground text-sm sm:col-span-2 xl:col-span-4">
            No stats returned.
          </p>
        ) : (
          statEntries.map(([key, value]) => (
            <Card key={key}>
              <CardHeader className="pb-2">
                <CardDescription>{formatStatLabel(key)}</CardDescription>
                <CardTitle className="text-2xl font-semibold tabular-nums">
                  {formatStatValue(value)}
                </CardTitle>
              </CardHeader>
            </Card>
          ))
        )}
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <div>
            <CardTitle>Recent audit logs</CardTitle>
            <CardDescription>GET /admin/audit-logs</CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            nativeButton={false}
            render={<Link href="/admin/moderation">View all</Link>}
          />
        </CardHeader>
        <div className="px-4 pb-4">
          {auditQuery.isLoading ? (
            <p className="text-muted-foreground text-sm">Loading…</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>Actor</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead className="hidden sm:table-cell">Detail</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(auditQuery.data ?? []).map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="tabular-nums text-xs">
                      {row.at ? new Date(row.at).toLocaleString() : "—"}
                    </TableCell>
                    <TableCell className="max-w-[120px] truncate text-xs">
                      {row.actor}
                    </TableCell>
                    <TableCell>{row.action}</TableCell>
                    <TableCell className="hidden max-w-[200px] truncate sm:table-cell text-xs">
                      {row.meta}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </Card>

      <div className="flex flex-wrap gap-2">
        <Button nativeButton={false} render={<Link href="/admin/users">Users</Link>} />
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/admin/analytics">Analytics</Link>}
        />
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/admin/fraud">Fraud</Link>}
        />
      </div>
    </div>
  );
}
