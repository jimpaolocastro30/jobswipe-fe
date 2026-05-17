/**
 * Decodes JWT payload without signature verification.
 * Use only for routing/UX; authorization must still happen on NestJS.
 */
export function decodeJwtPayload<T extends Record<string, unknown>>(
  token: string,
): T | null {
  const parts = token.split(".");
  if (parts.length < 2) return null;
  try {
    const json = base64UrlToUtf8(parts[1]);
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
}

export function jwtExpSeconds(token: string): number | null {
  const p = decodeJwtPayload<{ exp?: number }>(token);
  if (!p?.exp || typeof p.exp !== "number") return null;
  return p.exp;
}

export function isJwtExpired(token: string, skewSeconds = 30): boolean {
  const exp = jwtExpSeconds(token);
  if (!exp) return true;
  return exp * 1000 <= Date.now() + skewSeconds * 1000;
}

const ADMIN_ROLES = new Set([
  "admin",
  "super_admin",
  "moderator",
]);

export function tokenHasAdminRole(token: string): boolean {
  const p = decodeJwtPayload<{ role?: unknown; roles?: unknown }>(token);
  if (!p) return false;
  if (typeof p.role === "string" && ADMIN_ROLES.has(p.role)) return true;
  if (Array.isArray(p.roles)) {
    return p.roles.some((r) => typeof r === "string" && ADMIN_ROLES.has(r));
  }
  return false;
}

function base64UrlToUtf8(segment: string): string {
  const padded = segment.replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - (padded.length % 4)) % 4;
  const base64 = padded + "=".repeat(padLen);
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}
