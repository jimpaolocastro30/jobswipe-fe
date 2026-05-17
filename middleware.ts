import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { ACCESS_TOKEN_COOKIE, REFRESH_TOKEN_COOKIE } from "@/lib/auth/cookie-names";
import {
  forwardSetCookieHeaders,
  forwardSetCookieHeadersFromNextResponse,
} from "@/lib/auth/forward-set-cookie";
import { isJwtExpired, tokenHasAdminRole } from "@/lib/auth/jwt";

const protectedPrefixes = [
  "/dashboard",
  "/swipe",
  "/messages",
  "/billing",
  "/recruiter",
  "/admin",
];

function isProtectedPath(pathname: string) {
  return protectedPrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

function skipAuthMiddleware() {
  if (process.env.DISABLE_AUTH_MIDDLEWARE === "true") return true;
  if (
    process.env.NODE_ENV !== "production" &&
    process.env.AUTH_MIDDLEWARE_ENABLED !== "true"
  ) {
    return true;
  }
  return false;
}

function redirectLogin(request: NextRequest, from: string) {
  const login = new URL("/login", request.url);
  login.searchParams.set("from", from);
  return NextResponse.redirect(login);
}

async function resolveAccessToken(request: NextRequest): Promise<{
  token: string | null;
  refreshResponse: NextResponse | null;
}> {
  const access = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value ?? null;
  if (access && !isJwtExpired(access)) {
    return { token: access, refreshResponse: null };
  }

  const refresh = request.cookies.get(REFRESH_TOKEN_COOKIE)?.value;
  if (!refresh) {
    return { token: null, refreshResponse: null };
  }

  const refreshUrl = new URL("/api/auth/refresh", request.url);
  const res = await fetch(refreshUrl, {
    method: "POST",
    headers: { cookie: request.headers.get("cookie") ?? "" },
  });

  if (!res.ok) {
    return { token: null, refreshResponse: null };
  }

  const data = (await res.json().catch(() => null)) as {
    access_token?: string;
  } | null;

  const refreshResponse = NextResponse.next();
  forwardSetCookieHeaders(res, refreshResponse);

  const newAccess =
    typeof data?.access_token === "string" ? data.access_token : null;
  return { token: newAccess, refreshResponse };
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!isProtectedPath(pathname)) {
    return NextResponse.next();
  }

  if (skipAuthMiddleware()) {
    return NextResponse.next();
  }

  const { token, refreshResponse } = await resolveAccessToken(request);
  if (!token) {
    return redirectLogin(request, pathname);
  }

  const adminPath = pathname === "/admin" || pathname.startsWith("/admin/");
  if (adminPath && !tokenHasAdminRole(token)) {
    const denied = NextResponse.redirect(new URL("/dashboard", request.url));
    if (refreshResponse) {
      forwardSetCookieHeadersFromNextResponse(refreshResponse, denied);
    }
    return denied;
  }

  return refreshResponse ?? NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard",
    "/dashboard/:path*",
    "/swipe",
    "/swipe/:path*",
    "/messages",
    "/messages/:path*",
    "/billing",
    "/billing/:path*",
    "/recruiter",
    "/recruiter/:path*",
    "/admin",
    "/admin/:path*",
  ],
};
