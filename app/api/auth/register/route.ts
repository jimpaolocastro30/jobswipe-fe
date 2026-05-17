import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { normalizeNestAuthResponse } from "@/lib/auth/normalize-auth";
import { applyAuthCookies } from "@/lib/auth/set-auth-cookies";
import { getAuthPaths, getNestBaseUrl } from "@/lib/server/nest-config";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const paths = getAuthPaths();
  const upstream = await fetch(`${getNestBaseUrl()}${paths.register}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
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
      { message: "Unexpected auth payload from NestJS" },
      { status: 502 },
    );
  }

  const res = NextResponse.json({ user: norm.user });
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
