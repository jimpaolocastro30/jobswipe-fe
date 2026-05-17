import type { NextResponse } from "next/server";

import { ACCESS_TOKEN_COOKIE, REFRESH_TOKEN_COOKIE } from "@/lib/auth/cookie-names";
import { getCookieMaxAges } from "@/lib/server/nest-config";

type CookieTarget = NextResponse | { cookies: NextResponse["cookies"] };

export function clearAuthCookies(target: CookieTarget) {
  target.cookies.delete(ACCESS_TOKEN_COOKIE);
  target.cookies.delete(REFRESH_TOKEN_COOKIE);
}

export function applyAuthCookies(
  target: CookieTarget,
  tokens: { accessToken: string; refreshToken: string | null },
) {
  const { access, refresh } = getCookieMaxAges();
  const secure = process.env.NODE_ENV === "production";

  target.cookies.set(ACCESS_TOKEN_COOKIE, tokens.accessToken, {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: access,
  });

  if (tokens.refreshToken) {
    target.cookies.set(REFRESH_TOKEN_COOKIE, tokens.refreshToken, {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: refresh,
    });
  } else {
    target.cookies.delete(REFRESH_TOKEN_COOKIE);
  }
}
