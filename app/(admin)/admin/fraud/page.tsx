import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";

import { fraudSignals } from "@/lib/demo-admin";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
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

export const metadata: Metadata = {
  title: "Fraud monitoring",
  description: "Risk scores and velocity signals.",
};

export default function AdminFraudPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
          Fraud monitoring
        </h1>
        <p className="mt-1 max-w-2xl text-muted-foreground text-sm">
          Hook these rows to your rules engine or third-party risk provider.
          Thresholds should live server-side.
        </p>
      </div>

      <Alert variant="destructive">
        <AlertTriangle />
        <AlertTitle>Elevated velocity</AlertTitle>
        <AlertDescription>
          3 organizations exceeded card attempt thresholds in the last hour
          (demo copy).
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle>Risk signals</CardTitle>
          <CardDescription>Score is illustrative only (0–100).</CardDescription>
        </CardHeader>
        <div className="space-y-6 px-4 pb-6">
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
              {fraudSignals.map((f) => (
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
                    {f.updated}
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
