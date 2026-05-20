"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ApiError } from "@/services/api";

export function adminErrorMessage(err: unknown): string {
  if (err instanceof ApiError) {
    const body = err.body;
    if (body && typeof body === "object" && "message" in body) {
      const msg = (body as { message: unknown }).message;
      if (typeof msg === "string") return msg;
      if (Array.isArray(msg)) return msg.join(", ");
    }
    return err.message;
  }
  return err instanceof Error ? err.message : "Request failed";
}

export function AdminApiError({
  error,
  title = "API request failed",
}: {
  error: unknown;
  title?: string;
}) {
  if (!error) return null;
  return (
    <Alert variant="destructive">
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{adminErrorMessage(error)}</AlertDescription>
    </Alert>
  );
}

export function AdminForbiddenHint() {
  return (
    <Alert>
      <AlertTitle>Admin access required</AlertTitle>
      <AlertDescription>
        Sign in with a <code className="text-xs">super_admin</code> or{" "}
        <code className="text-xs">moderator</code> JWT. Local API:{" "}
        <code className="text-xs">http://localhost:3000/api/v1</code> — see{" "}
        <code className="text-xs">/api/docs</code>. Set{" "}
        <code className="text-xs">NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1</code>{" "}
        in <code className="text-xs">.env.local</code>.
      </AlertDescription>
    </Alert>
  );
}
