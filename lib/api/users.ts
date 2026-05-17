import { normalizePublicUser } from "@/lib/auth/normalize-auth";
import { apiFetch } from "@/services/api";
import type { AuthUser } from "@/store/auth-store";

export type UpdateProfilePayload = {
  firstName?: string;
  lastName?: string;
  skills?: string[];
  headline?: string;
  bio?: string;
  resumeUrl?: string;
  portfolioUrls?: string[];
  availabilityStatus?: "open" | "busy" | "not_looking";
};

export type UserProfile = {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  skills?: string[];
  headline?: string;
  bio?: string;
  availabilityStatus?: string;
};

export async function fetchUserProfile(): Promise<UserProfile | null> {
  try {
    const raw = (await apiFetch<Record<string, unknown>>("users/me")) as Record<
      string,
      unknown
    >;
    const id = String(raw.id ?? "");
    if (!id) return null;
    return {
      id,
      email: String(raw.email ?? ""),
      firstName:
        typeof raw.firstName === "string" ? raw.firstName : undefined,
      lastName: typeof raw.lastName === "string" ? raw.lastName : undefined,
      skills: Array.isArray(raw.skills)
        ? raw.skills.map((s) => String(s))
        : undefined,
      headline:
        typeof raw.headline === "string" ? raw.headline : undefined,
      bio: typeof raw.bio === "string" ? raw.bio : undefined,
      availabilityStatus:
        typeof raw.availabilityStatus === "string"
          ? raw.availabilityStatus
          : undefined,
    };
  } catch {
    return null;
  }
}

export async function fetchCurrentUser(): Promise<AuthUser | null> {
  try {
    const raw = await apiFetch<unknown>("users/me");
    return normalizePublicUser(raw);
  } catch {
    return null;
  }
}

export async function updateProfile(
  payload: UpdateProfilePayload,
): Promise<AuthUser> {
  const raw = await apiFetch<unknown>("users/me", {
    method: "PATCH",
    json: payload,
  });
  const user = normalizePublicUser(raw);
  if (!user) throw new Error("Invalid profile response");
  return user;
}

export async function fetchPersonalDataExport(): Promise<unknown> {
  return apiFetch<unknown>("users/me/data-export");
}
