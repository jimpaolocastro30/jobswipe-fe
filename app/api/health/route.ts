import { getNestBaseUrl } from "@/lib/server/nest-config";

export const dynamic = "force-dynamic";

/**
 * Liveness/readiness probe for load balancers and uptime checks.
 */
export async function GET() {
  let backend: { status: string; service?: string } | { error: string } = {
    status: "unknown",
  };

  try {
    const res = await fetch(`${getNestBaseUrl()}/health`, {
      next: { revalidate: 0 },
    });
    if (res.ok) {
      backend = (await res.json()) as { status: string; service?: string };
    } else {
      backend = { error: res.statusText };
    }
  } catch (err) {
    backend = {
      error: err instanceof Error ? err.message : "Backend unreachable",
    };
  }

  return Response.json({
    status: "ok",
    service: "jobswipe-fe",
    backend,
    timestamp: new Date().toISOString(),
    commit:
      process.env.VERCEL_GIT_COMMIT_SHA ??
      process.env.GITHUB_SHA ??
      null,
  });
}
