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
import { Progress, ProgressLabel } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { fetchAdminFraudSignals } from "@/lib/api/admin";
import { ApiError } from "@/services/api";

export function AdminFraudPanel() {
  const query = useQuery({
    queryKey: ["admin", "fraud-signals"],
    queryFn: () => fetchAdminFraudSignals(50),
    retry: false,
  });

  const forbidden =
    query.error instanceof ApiError && query.error.status === 403;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
          Fraud monitoring
        </h1>
        <p className="mt-1 max-w-2xl text-muted-foreground text-sm">
          GET /admin/fraud-signals
        </p>
      </div>

      {forbidden ? <AdminForbiddenHint /> : null}
      <AdminApiError error={query.error} />

      <Card>
        <CardHeader>
          <CardTitle>Risk signals</CardTitle>
          <CardDescription>Score 0–100 from the API.</CardDescription>
        </CardHeader>
        <div className="space-y-6 px-4 pb-6">
          {query.isLoading ? (
            <p className="text-muted-foreground text-sm">Loading…</p>
          ) : (query.data ?? []).length === 0 ? (
            <p className="text-muted-foreground text-sm">No signals.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Category</TableHead>
                  <TableHead>Entity</TableHead>
                  <TableHead className="w-[40%]">Score</TableHead>
                  <TableHead className="text-right">Updated</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {query.data?.map((f) => (
                  <TableRow key={f.id}>
                    <TableCell>{f.category}</TableCell>
                    <TableCell className="max-w-[200px] truncate text-muted-foreground text-xs sm:max-w-none">
                      {f.entity}
                    </TableCell>
                    <TableCell>
                      <Progress value={f.score} className="flex-col gap-1">
                        <div className="flex w-full justify-between gap-2">
                          <ProgressLabel className="sr-only">
                            Score {f.score}
                          </ProgressLabel>
                          <span className="text-muted-foreground text-xs tabular-nums">
                            {f.score}
                          </span>
                        </div>
                      </Progress>
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground text-xs">
                      {f.updated
                        ? new Date(f.updated).toLocaleString()
                        : "—"}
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
