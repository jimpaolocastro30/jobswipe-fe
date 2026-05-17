import type { Metadata } from "next";

import { demoSavedSearches } from "@/lib/demo-recruiter";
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
  title: "Saved searches",
  description: "Boolean alerts and search history.",
};

export default function RecruiterSearchesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Saved searches
          </h1>
          <p className="mt-1 text-muted-foreground text-sm">
            Schedule digest emails and webhook fan-out from your Nest worker.
          </p>
        </div>
        <Button type="button" size="sm" disabled>
          New search
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Library</CardTitle>
          <CardDescription>Alerting and last execution (demo).</CardDescription>
        </CardHeader>
        <div className="px-4 pb-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Query</TableHead>
                <TableHead>Alerts</TableHead>
                <TableHead className="text-right">Last run</TableHead>
                <TableHead className="text-right">Run</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {demoSavedSearches.map((q) => (
                <TableRow key={q.id}>
                  <TableCell className="max-w-[280px]">{q.name}</TableCell>
                  <TableCell>
                    <Badge variant={q.alerts === "on" ? "default" : "outline"}>
                      {q.alerts}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground text-sm">
                    {q.lastRun}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button type="button" variant="ghost" size="sm" disabled>
                      Run now
                    </Button>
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
