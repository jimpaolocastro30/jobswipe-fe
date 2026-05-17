import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { ACCESS_TOKEN_COOKIE } from "@/lib/auth/cookie-names";
import { clearAuthCookies } from "@/lib/auth/set-auth-cookies";
import { getAuthPaths, getNestBaseUrl } from "@/lib/server/nest-config";

export async function POST(request: NextRequest) {
  const access = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  const paths = getAuthPaths();

  if (access) {
    await fetch(`${getNestBaseUrl()}${paths.logout}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${access}`,
      },
    }).catch(() => undefined);
  }

  const res = NextResponse.json({ ok: true });
  clearAuthCookies(res);
  return res;
}
