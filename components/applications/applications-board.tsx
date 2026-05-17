"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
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
  applicationId,
  fetchApplicationsForJob,
  fetchMyApplications,
  updateApplicationStage,
  type Application,
  type ApplicationStage,
} from "@/lib/api/applications";
import { formatApiMessage } from "@/lib/api/format-message";
import { ApiError } from "@/services/api";
import { useAuthStore } from "@/store/auth-store";

const STAGES: ApplicationStage[] = [
  "applied",
  "shortlisted",
  "interview",
  "offer",
  "hired",
  "rejected",
];

function applicantLabel(
  applicant: Application["applicantId"],
): string {
  if (typeof applicant === "string") return applicant.slice(-8);
  const name = [applicant.firstName, applicant.lastName]
    .filter(Boolean)
    .join(" ");
  return name || applicant.email || applicant._id.slice(-8);
}

type ApplicationsBoardProps = {
  mode: "recruiter" | "applicant";
};

export function ApplicationsBoard({ mode }: ApplicationsBoardProps) {
  const role = useAuthStore((s) => s.user?.role);
  const [jobId, setJobId] = useState("");
  const queryClient = useQueryClient();

  const recruiterQuery = useQuery({
    queryKey: ["applications", "job", jobId],
    queryFn: () => fetchApplicationsForJob(jobId),
    enabled: mode === "recruiter" && jobId.length >= 24,
  });

  const mineQuery = useQuery({
    queryKey: ["applications", "me"],
    queryFn: fetchMyApplications,
    enabled: mode === "applicant",
  });

  const stageMutation = useMutation({
    mutationFn: ({
      id,
      stage,
    }: {
      id: string;
      stage: ApplicationStage;
    }) => updateApplicationStage(id, stage),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["applications"] });
    },
  });

  const rows =
    mode === "recruiter" ? (recruiterQuery.data ?? []) : (mineQuery.data ?? []);
  const loading = mode === "recruiter" ? recruiterQuery.isLoading : mineQuery.isLoading;
  const error = mode === "recruiter" ? recruiterQuery.error : mineQuery.error;

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {mode === "recruiter" ? "Job applicants" : "My applications"}
        </CardTitle>
        <CardDescription>
          {mode === "recruiter"
            ? "GET /applications/jobs/:jobId · PATCH stage (recruiter / company_admin)"
            : "GET /applications/me"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {mode === "recruiter" ? (
          <div className="flex flex-wrap gap-2">
            <input
              placeholder="Job MongoDB id"
              value={jobId}
              onChange={(e) => setJobId(e.target.value.trim())}
              className="h-10 min-w-[240px] flex-1 rounded-md border border-input bg-background px-3 text-sm"
            />
            <Button
              type="button"
              variant="outline"
              disabled={jobId.length < 24}
              onClick={() =>
                void queryClient.invalidateQueries({
                  queryKey: ["applications", "job", jobId],
                })
              }
            >
              Load
            </Button>
          </div>
        ) : null}

        {error instanceof ApiError ? (
          <p className="text-destructive text-sm">
            {formatApiMessage(error.body, error.message)}
          </p>
        ) : null}

        {loading ? (
          <p className="text-muted-foreground text-sm">Loading…</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Applicant</TableHead>
                <TableHead>Stage</TableHead>
                {mode === "recruiter" &&
                (role === "recruiter" || role === "company") ? (
                  <TableHead className="text-right">Update</TableHead>
                ) : null}
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((app) => (
                <TableRow key={applicationId(app)}>
                  <TableCell>{applicantLabel(app.applicantId)}</TableCell>
                  <TableCell className="capitalize">{app.stage}</TableCell>
                  {mode === "recruiter" &&
                  (role === "recruiter" || role === "company") ? (
                    <TableCell className="text-right">
                      <select
                        className="h-9 rounded-md border border-input bg-background px-2 text-sm"
                        value={app.stage}
                        onChange={(e) =>
                          stageMutation.mutate({
                            id: applicationId(app),
                            stage: e.target.value as ApplicationStage,
                          })
                        }
                      >
                        {STAGES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </TableCell>
                  ) : null}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {!loading && rows.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            {mode === "recruiter"
              ? "Enter a job id and load applicants."
              : "No applications yet — apply from a job card when wired."}
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
