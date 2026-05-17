import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { REFRESH_TOKEN_COOKIE } from "@/lib/auth/cookie-names";
import { normalizeNestAuthResponse } from "@/lib/auth/normalize-auth";
import { applyAuthCookies } from "@/lib/auth/set-auth-cookies";
import { getAuthPaths, getNestBaseUrl } from "@/lib/server/nest-config";

export async function POST(request: NextRequest) {
  const refresh = request.cookies.get(REFRESH_TOKEN_COOKIE)?.value;
  if (!refresh) {
    return NextResponse.json({ message: "No refresh session" }, { status: 401 });
  }

  const paths = getAuthPaths();
  const upstream = await fetch(`${getNestBaseUrl()}${paths.refresh}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken: refresh }),
  });

  const text = await upstream.text();
  const json: unknown = text ? safeJson(text) : null;

  if (!upstream.ok) {
    return NextResponse.json(
      json && typeof json === "object" ? json : { message: upstream.statusText },
      { status: upstream.status },
    );
  }

  const norm = normalizeNestAuthResponse(json);
  if (!norm) {
    return NextResponse.json(
      { message: "Unexpected refresh payload from NestJS" },
      { status: 502 },
    );
  }

  const res = NextResponse.json({
    ok: true,
    access_token: norm.accessToken,
    user: norm.user,
  });
  applyAuthCookies(res, {
    accessToken: norm.accessToken,
    refreshToken: norm.refreshToken,
  });
  return res;
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return { message: text };
  }
}
