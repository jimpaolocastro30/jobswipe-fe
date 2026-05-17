import type { Metadata } from "next";

import { demoShortlists } from "@/lib/demo-recruiter";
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
  title: "Shortlists",
  description: "Candidate shortlists by client.",
};

export default function RecruiterShortlistsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Shortlists
          </h1>
          <p className="mt-1 text-muted-foreground text-sm">
            Bulk export, compare mode, and client approvals wire into Nest next.
          </p>
        </div>
        <Button type="button" size="sm" disabled>
          New shortlist
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active lists</CardTitle>
          <CardDescription>Demo rows from lib/demo-recruiter.</CardDescription>
        </CardHeader>
        <div className="px-4 pb-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Client</TableHead>
                <TableHead className="text-right">Candidates</TableHead>
                <TableHead className="text-right">Updated</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {demoShortlists.map((s) => (
                <TableRow key={s.id}>
                  <TableCell className="font-medium">{s.name}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {s.client}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {s.candidates}
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground text-sm">
                    {s.updated}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button type="button" variant="ghost" size="sm" disabled>
                      Open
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
