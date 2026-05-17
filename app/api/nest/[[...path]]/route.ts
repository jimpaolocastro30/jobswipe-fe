import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { ACCESS_TOKEN_COOKIE } from "@/lib/auth/cookie-names";
import { getNestBaseUrl } from "@/lib/server/nest-config";

export const dynamic = "force-dynamic";

type RouteCtx = { params: Promise<{ path?: string[] }> };

async function handle(request: NextRequest, ctx: RouteCtx) {
  const { path = [] } = await ctx.params;
  const nestBase = getNestBaseUrl();
  const suffix = path.length ? path.join("/") : "";
  const target = suffix ? `${nestBase}/${suffix}` : nestBase;
  const url = `${target}${request.nextUrl.search}`;

  const access = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
  const headers = new Headers();
  request.headers.forEach((value, key) => {
    const lower = key.toLowerCase();
    if (
      lower === "host" ||
      lower === "connection" ||
      lower === "content-length" ||
      lower === "keep-alive"
    ) {
      return;
    }
    headers.set(key, value);
  });
  if (access) {
    headers.set("Authorization", `Bearer ${access}`);
  }

  const method = request.method;
  const hasBody = !["GET", "HEAD"].includes(method);
  const upstream = await fetch(url, {
    method,
    headers,
    body: hasBody ? await request.arrayBuffer() : undefined,
  });

  const resHeaders = new Headers();
  const ct = upstream.headers.get("content-type");
  if (ct) resHeaders.set("content-type", ct);

  return new NextResponse(upstream.body, {
    status: upstream.status,
    headers: resHeaders,
  });
}

export function GET(request: NextRequest, ctx: RouteCtx) {
  return handle(request, ctx);
}

export function POST(request: NextRequest, ctx: RouteCtx) {
  return handle(request, ctx);
}

export function PUT(request: NextRequest, ctx: RouteCtx) {
  return handle(request, ctx);
}

export function PATCH(request: NextRequest, ctx: RouteCtx) {
  return handle(request, ctx);
}

export function DELETE(request: NextRequest, ctx: RouteCtx) {
  return handle(request, ctx);
}
