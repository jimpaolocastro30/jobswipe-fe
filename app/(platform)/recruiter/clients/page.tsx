import type { Metadata } from "next";

import { demoClients } from "@/lib/demo-recruiter";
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
  title: "Clients",
  description: "Recruiter client accounts and health.",
};

export default function RecruiterClientsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Client accounts
        </h1>
        <p className="mt-1 text-muted-foreground text-sm">
          CRM-style health tags for renewals, usage, and escalations.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Portfolio</CardTitle>
          <CardDescription>Seat counts and relationship signals (demo).</CardDescription>
        </CardHeader>
        <div className="px-4 pb-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Organization</TableHead>
                <TableHead className="text-right">Seats</TableHead>
                <TableHead>Health</TableHead>
                <TableHead>Last touch</TableHead>
                <TableHead className="text-right">Open</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {demoClients.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-medium">{c.name}</TableCell>
                  <TableCell className="text-right tabular-nums">{c.seats}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        c.health === "risk"
                          ? "destructive"
                          : c.health === "watch"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {c.health}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    {c.lastTouch}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button type="button" variant="ghost" size="sm" disabled>
                      Workspace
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
