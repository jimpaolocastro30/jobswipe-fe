import type { AuthUser, UserRole } from "@/store/auth-store";

export type NestAuthTokens = {
  accessToken: string;
  refreshToken: string | null;
  user: AuthUser | null;
};

function asRecord(v: unknown): Record<string, unknown> | null {
  return v && typeof v === "object" ? (v as Record<string, unknown>) : null;
}

function pickString(o: Record<string, unknown>, keys: string[]): string | null {
  for (const k of keys) {
    const v = o[k];
    if (typeof v === "string" && v.length > 0) return v;
  }
  return null;
}

function mapRole(raw: string | undefined): UserRole | null {
  if (!raw) return null;
  const r = raw.toLowerCase().replace(/\s+/g, "_");
  if (r === "company_admin") return "company";
  if (r === "super_admin" || r === "moderator") return "admin";
  if (
    r === "freelancer" ||
    r === "job_seeker" ||
    r === "company" ||
    r === "recruiter" ||
    r === "admin"
  ) {
    return r;
  }
  return null;
}

function displayNameFromUser(userObj: Record<string, unknown>, email: string): string {
  const explicit =
    pickString(userObj, ["displayName", "name", "fullName"]) ?? null;
  if (explicit) return explicit;
  const first = pickString(userObj, ["firstName"]);
  const last = pickString(userObj, ["lastName"]);
  const combined = [first, last].filter(Boolean).join(" ");
  return combined || email;
}

export function normalizeNestAuthResponse(json: unknown): NestAuthTokens | null {
  const root = asRecord(json);
  if (!root) return null;

  const accessToken =
    pickString(root, ["access_token", "accessToken"]) ??
    (() => {
      const data = asRecord(root.data);
      return data ? pickString(data, ["access_token", "accessToken"]) : null;
    })();

  if (!accessToken) return null;

  const refreshToken = pickString(root, ["refresh_token", "refreshToken"]);

  let user: AuthUser | null = null;
  const userObj = asRecord(root.user) ?? asRecord(root.profile);
  if (userObj) {
    const id = pickString(userObj, ["id", "sub", "userId"]) ?? "unknown";
    const email = pickString(userObj, ["email"]) ?? "";
    const displayName = displayNameFromUser(userObj, email);
    const roleRaw =
      pickString(userObj, ["role"]) ??
      (typeof userObj.roles === "string" ? userObj.roles : null);
    const role = mapRole(roleRaw ?? undefined) ?? "freelancer";
    user = { id, email, displayName, role };
  }

  return { accessToken, refreshToken, user };
}

/** Map `GET /users/me` or auth `user` object to client store shape. */
export function normalizePublicUser(json: unknown): AuthUser | null {
  const userObj = asRecord(json);
  if (!userObj) return null;
  const id = pickString(userObj, ["id", "sub", "userId"]) ?? "unknown";
  const email = pickString(userObj, ["email"]) ?? "";
  const displayName = displayNameFromUser(userObj, email);
  const roleRaw =
    pickString(userObj, ["role"]) ??
    (typeof userObj.roles === "string" ? userObj.roles : null);
  const role = mapRole(roleRaw ?? undefined) ?? "freelancer";
  return { id, email, displayName, role };
}
