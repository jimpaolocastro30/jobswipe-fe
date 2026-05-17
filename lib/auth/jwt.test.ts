import { describe, expect, it } from "vitest";

import {
  decodeJwtPayload,
  isJwtExpired,
  jwtExpSeconds,
  tokenHasAdminRole,
} from "./jwt";

function unsignedToken(payload: Record<string, unknown>): string {
  const header = Buffer.from(
    JSON.stringify({ alg: "HS256", typ: "JWT" }),
  ).toString("base64url");
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${header}.${body}.signature-not-verified`;
}

describe("decodeJwtPayload", () => {
  it("returns parsed payload for a well-formed token", () => {
    const token = unsignedToken({ sub: "u1", name: "Test" });
    const p = decodeJwtPayload<{ sub?: string; name?: string }>(token);
    expect(p?.sub).toBe("u1");
    expect(p?.name).toBe("Test");
  });

  it("returns null for malformed input", () => {
    expect(decodeJwtPayload("not-a-jwt")).toBeNull();
    expect(decodeJwtPayload("a.b")).toBeNull();
  });
});

describe("jwtExpSeconds", () => {
  it("reads exp claim", () => {
    const token = unsignedToken({ exp: 2_000_000_000 });
    expect(jwtExpSeconds(token)).toBe(2_000_000_000);
  });
});

describe("isJwtExpired", () => {
  it("treats past exp as expired", () => {
    const token = unsignedToken({ exp: 1_000_000_000 });
    expect(isJwtExpired(token)).toBe(true);
  });

  it("treats far-future exp as valid", () => {
    const token = unsignedToken({ exp: 9_999_999_999 });
    expect(isJwtExpired(token)).toBe(false);
  });
});

describe("tokenHasAdminRole", () => {
  it("detects role admin string", () => {
    const token = unsignedToken({ role: "admin" });
    expect(tokenHasAdminRole(token)).toBe(true);
  });

  it("detects admin in roles array", () => {
    const token = unsignedToken({ roles: ["editor", "admin"] });
    expect(tokenHasAdminRole(token)).toBe(true);
  });

  it("returns false for non-admin", () => {
    const token = unsignedToken({ role: "freelancer" });
    expect(tokenHasAdminRole(token)).toBe(false);
  });

  it("detects super_admin role", () => {
    const token = unsignedToken({ role: "super_admin" });
    expect(tokenHasAdminRole(token)).toBe(true);
  });
});
