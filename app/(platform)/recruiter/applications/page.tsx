import type { Metadata } from "next";

import { ApplicationsBoard } from "@/components/applications/applications-board";

export const metadata: Metadata = {
  title: "Applications",
  description: "Review applicants by job.",
};

export default function RecruiterApplicationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Applications
        </h1>
        <p className="mt-1 text-muted-foreground text-sm">
          Load applicants for a published job and move stages via the API.
        </p>
      </div>
      <ApplicationsBoard mode="recruiter" />
    </div>
  );
}
