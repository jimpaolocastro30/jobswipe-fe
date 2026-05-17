import { apiFetch } from "@/services/api";
import type { JobSwipeCard } from "@/types/models";

type PostedBy = {
  firstName?: string;
  lastName?: string;
  email?: string;
};

export type BackendJob = {
  _id: string;
  title: string;
  description: string;
  skills?: string[];
  salaryMin?: number;
  salaryMax?: number;
  remote?: boolean;
  location?: string;
  postedBy?: PostedBy | string;
};

function jobId(job: BackendJob): string {
  return typeof job._id === "string" ? job._id : String(job._id);
}

function posterName(postedBy: BackendJob["postedBy"]): string {
  if (!postedBy || typeof postedBy === "string") return "Hiring team";
  const name = [postedBy.firstName, postedBy.lastName].filter(Boolean).join(" ");
  return name || postedBy.email || "Hiring team";
}

function formatSalary(min?: number, max?: number): string {
  if (min != null && max != null) {
    return `$${min.toLocaleString()}–$${max.toLocaleString()}`;
  }
  if (min != null) return `From $${min.toLocaleString()}`;
  if (max != null) return `Up to $${max.toLocaleString()}`;
  return "Competitive";
}

export function mapJobToCard(job: BackendJob): JobSwipeCard {
  const location = job.remote
    ? job.location
      ? `Remote · ${job.location}`
      : "Remote"
    : (job.location ?? "On-site");

  return {
    id: jobId(job),
    title: job.title,
    company: posterName(job.postedBy),
    location,
    rateLabel: formatSalary(job.salaryMin, job.salaryMax),
    tags: job.skills ?? [],
    summary: job.description,
  };
}

export async function fetchPublishedJobs(): Promise<JobSwipeCard[]> {
  const rows = await apiFetch<BackendJob[]>("jobs");
  if (!Array.isArray(rows)) return [];
  return rows.map(mapJobToCard);
}

export async function recordJobSwipe(
  jobId: string,
  direction: "left" | "right",
): Promise<void> {
  await apiFetch("swipes", {
    method: "POST",
    json: {
      targetType: "job",
      targetId: jobId,
      direction,
    },
  });
}
