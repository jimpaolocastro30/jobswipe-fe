import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { ACCESS_TOKEN_COOKIE } from "@/lib/auth/cookie-names";
import { isJwtExpired } from "@/lib/auth/jwt";

export const dynamic = "force-dynamic";

/**
 * Returns the access token for Socket.IO `auth` while the httpOnly session is valid.
 * Prefer an opaque ticket from Nest for production hardening.
 */
export async function GET(request: NextRequest) {
  const access = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  if (!access || isJwtExpired(access)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({ token: access });
}
