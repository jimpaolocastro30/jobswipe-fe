import type { Metadata } from "next";

import { moderationQueue } from "@/lib/demo-admin";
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
  title: "Moderation",
  description: "Review queue for profiles, listings, and messages.",
};

export default function AdminModerationPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
            Moderation
          </h1>
          <p className="mt-1 max-w-2xl text-muted-foreground text-sm">
            Bulk actions, assignees, and audit trails belong in Nest. This table
            is a responsive shell for moderators.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" size="sm" disabled>
            Assign to me
          </Button>
          <Button type="button" size="sm" disabled>
            Resolve selected
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Queue</CardTitle>
          <CardDescription>
            {moderationQueue.length} open items (demo)
          </CardDescription>
        </CardHeader>
        <div className="px-4 pb-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead className="text-right">Age</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {moderationQueue.map((m) => (
                <TableRow key={m.id}>
                  <TableCell className="capitalize">{m.type}</TableCell>
                  <TableCell className="max-w-[220px] truncate">{m.subject}</TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {m.reason}
                  </TableCell>
                  <TableCell>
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
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground text-xs">
                    {m.queuedAt}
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
