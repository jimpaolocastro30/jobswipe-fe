import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { ACCESS_TOKEN_COOKIE } from "@/lib/auth/cookie-names";
import { tokenHasAdminRole } from "@/lib/auth/jwt";
import { getAuthPaths, getNestBaseUrl } from "@/lib/server/nest-config";

/**
 * Admin-only proxy to POST /auth/register — creates a user without swapping
 * the caller's httpOnly session cookies.
 */
export async function POST(request: NextRequest) {
  const access = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  if (!access || !tokenHasAdminRole(access)) {
    return NextResponse.json(
      { message: "Admin role required (super_admin or moderator)" },
      { status: 403 },
    );
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const paths = getAuthPaths();
  const upstream = await fetch(`${getNestBaseUrl()}${paths.register}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${access}`,
    },
    body: JSON.stringify(body),
  });

  const text = await upstream.text();
  let json: unknown = null;
  try {
    json = text ? (JSON.parse(text) as unknown) : null;
  } catch {
    json = { message: text };
  }

  if (!upstream.ok) {
    return NextResponse.json(
      json && typeof json === "object" ? json : { message: upstream.statusText },
      { status: upstream.status },
    );
  }

  const record =
    json && typeof json === "object"
      ? (json as Record<string, unknown>)
      : null;
  const user =
    record?.user && typeof record.user === "object"
      ? (record.user as Record<string, unknown>)
      : record;

  return NextResponse.json({
    user: user
      ? {
          id: user.id ?? user._id,
          email: user.email,
          role: user.role,
        }
      : null,
  });
}
