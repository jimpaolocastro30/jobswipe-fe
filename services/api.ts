import { getPublicApiBase } from "@/lib/env";

const publicApiBase = getPublicApiBase();

function serverApiBase(): string {
  return (
    process.env.INTERNAL_API_URL?.replace(/\/$/, "") ||
    publicApiBase.replace(/\/$/, "")
  );
}

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly body?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type FetchOptions = RequestInit & {
  /** When set, JSON body is sent and Content-Type is application/json */
  json?: unknown;
};

/**
 * JSON fetch. In the browser, requests go through `/api/nest/*` so httpOnly cookies
 * become a Bearer upstream. On the server, calls hit Nest directly (no cookie forwarding here).
 */
async function tryRefreshSession(): Promise<boolean> {
  if (typeof window === "undefined") return false;
  const res = await fetch("/api/auth/refresh", {
    method: "POST",
    credentials: "include",
  });
  return res.ok;
}

export async function apiFetch<T>(
  path: string,
  options: FetchOptions = {},
  retried = false,
): Promise<T> {
  const trimmed = path.replace(/^\//, "");
  const isBrowser = typeof window !== "undefined";
  const url = trimmed.startsWith("http")
    ? trimmed
    : isBrowser
      ? `/api/nest/${trimmed}`
      : `${serverApiBase()}/${trimmed}`;

  const headers = new Headers(options.headers);

  let body = options.body;
  if (options.json !== undefined) {
    body = JSON.stringify(options.json);
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(url, {
    ...options,
    headers,
    body,
    credentials: "include",
  });

  if (res.status === 401 && isBrowser && !retried) {
    const refreshed = await tryRefreshSession();
    if (refreshed) {
      return apiFetch<T>(path, options, true);
    }
  }

  const text = await res.text();
  const data = text ? safeJsonParse(text) : null;

  if (!res.ok) {
    const message =
      typeof data === "object" && data && "message" in data
        ? Array.isArray((data as { message: unknown }).message)
          ? (data as { message: unknown[] }).message.join(", ")
          : String((data as { message: unknown }).message)
        : res.statusText;
    throw new ApiError(message, res.status, data);
  }

  return data as T;
}

function safeJsonParse(text: string): unknown {
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}
