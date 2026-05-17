import { apiFetch } from "@/services/api";

export type ApplicationStage =
  | "applied"
  | "shortlisted"
  | "interview"
  | "offer"
  | "hired"
  | "rejected";

export type Application = {
  _id: string;
  id?: string;
  applicantId: string | { _id: string; email?: string; firstName?: string; lastName?: string };
  jobId?: string | { _id: string; title?: string };
  projectId?: string;
  stage: ApplicationStage;
  coverLetter?: string;
  createdAt?: string;
  updatedAt?: string;
};

export function applicationId(a: Application): string {
  return a.id ?? a._id;
}

export async function applyToJob(
  jobId: string,
  coverLetter?: string,
): Promise<Application> {
  return apiFetch<Application>(`applications/jobs/${jobId}`, {
    method: "POST",
    json: { coverLetter: coverLetter ?? "" },
  });
}

export async function fetchMyApplications(): Promise<Application[]> {
  const rows = await apiFetch<Application[]>("applications/me");
  return Array.isArray(rows) ? rows : [];
}

export async function fetchApplicationsForJob(
  jobId: string,
): Promise<Application[]> {
  const rows = await apiFetch<Application[]>(`applications/jobs/${jobId}`);
  return Array.isArray(rows) ? rows : [];
}

export async function updateApplicationStage(
  applicationId: string,
  stage: ApplicationStage,
): Promise<Application> {
  return apiFetch<Application>(`applications/${applicationId}/stage`, {
    method: "PATCH",
    json: { stage },
  });
}
