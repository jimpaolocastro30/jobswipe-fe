import type { NextResponse } from "next/server";

/**
 * Forwards Set-Cookie headers from an upstream fetch Response onto a NextResponse.
 */
export function forwardSetCookieHeaders(from: Response, to: NextResponse) {
  const anyFrom = from.headers as unknown as { getSetCookie?: () => string[] };
  const cookies =
    typeof anyFrom.getSetCookie === "function"
      ? anyFrom.getSetCookie()
      : splitSetCookieHeader(from.headers.get("set-cookie"));

  for (const cookie of cookies) {
    to.headers.append("Set-Cookie", cookie);
  }
}

/** Copy cookies that were attached via `cookies.set` / append on another NextResponse. */
export function forwardSetCookieHeadersFromNextResponse(
  from: NextResponse,
  to: NextResponse,
) {
  const anyFrom = from.headers as unknown as { getSetCookie?: () => string[] };
  if (typeof anyFrom.getSetCookie === "function") {
    for (const cookie of anyFrom.getSetCookie()) {
      to.headers.append("Set-Cookie", cookie);
    }
    return;
  }
  from.headers.forEach((value, key) => {
    if (key.toLowerCase() === "set-cookie") {
      to.headers.append("Set-Cookie", value);
    }
  });
}

function splitSetCookieHeader(
  header: string | null,
): string[] {
  if (!header) return [];
  return [header];
}
