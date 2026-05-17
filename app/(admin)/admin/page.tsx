import type { Metadata } from "next";
import Link from "next/link";

import {
  adminKpis,
  adminRecentActivity,
  moderationQueue,
} from "@/lib/demo-admin";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const metadata: Metadata = {
  title: "Overview",
  description: "Platform health, activity, and moderation snapshot.",
};

export default function AdminOverviewPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
          Overview
        </h1>
        <p className="mt-1 max-w-2xl text-muted-foreground text-sm">
          Phase 3 admin shell: KPIs, audit-style activity, and quick links into
          analytics, moderation, subscriptions, and fraud views. Wire each table
          to Nest admin APIs.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {adminKpis.map((k) => (
          <Card key={k.label}>
            <CardHeader className="pb-2">
              <CardDescription>{k.label}</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums">
                {k.value}
              </CardTitle>
              <p
                className={
                  k.positive
                    ? "text-emerald-600 text-xs dark:text-emerald-400"
                    : "text-amber-700 text-xs dark:text-amber-400"
                }
              >
                {k.delta} vs last week
              </p>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle>Recent activity</CardTitle>
              <CardDescription>Immutable-style audit log (mock).</CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href="/admin/analytics">Open analytics</Link>}
            />
          </CardHeader>
          <div className="px-4 pb-4">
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
                {adminRecentActivity.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="tabular-nums">{row.at}</TableCell>
                    <TableCell>{row.actor}</TableCell>
                    <TableCell>{row.action}</TableCell>
                    <TableCell className="hidden max-w-[200px] truncate sm:table-cell">
                      {row.meta}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle>Moderation queue</CardTitle>
              <CardDescription>Oldest high-priority items surface first.</CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href="/admin/moderation">Review queue</Link>}
            />
          </CardHeader>
          <div className="space-y-3 px-4 pb-4">
            {moderationQueue.slice(0, 3).map((m) => (
              <div
                key={m.id}
                className="flex flex-col gap-2 rounded-lg border bg-muted/20 p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-sm">{m.subject}</p>
                  <p className="text-muted-foreground text-xs">
                    {m.type} · {m.reason}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Badge
                    variant={
                      m.priority === "high"
                        ? "destructive"
                        : m.priority === "med"
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {m.priority}
                  </Badge>
                  <span className="text-muted-foreground text-xs">{m.queuedAt}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
