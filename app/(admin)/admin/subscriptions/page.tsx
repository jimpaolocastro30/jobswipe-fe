import type { Metadata } from "next";

import { subscriptionRows } from "@/lib/demo-admin";
import { Badge } from "@/components/ui/badge";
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

export const metadata: Metadata = {
  title: "Subscriptions",
  description: "MRR snapshot and subscription health.",
};

export default function AdminSubscriptionsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
            Subscriptions
          </h1>
          <p className="mt-1 max-w-2xl text-muted-foreground text-sm">
            Sync with Stripe Billing or your Nest ledger. Export should stream
            CSV for large tenants.
          </p>
        </div>
        <Button type="button" variant="outline" size="sm" disabled>
          Export CSV
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Organizations</CardTitle>
          <CardDescription>Plan, MRR, and renewal posture (demo).</CardDescription>
        </CardHeader>
        <div className="px-4 pb-4">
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
              {subscriptionRows.map((s) => (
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
        </div>
      </Card>
    </div>
  );
}
