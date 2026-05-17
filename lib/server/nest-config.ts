import { getPublicApiBase } from "@/lib/env";

export function getNestBaseUrl(): string {
  const raw =
    process.env.INTERNAL_API_URL?.trim() ||
    process.env.NEXT_PUBLIC_API_URL?.trim() ||
    getPublicApiBase();
  return raw.replace(/\/$/, "");
}

export function getAuthPaths() {
  return {
    login: process.env.AUTH_LOGIN_PATH?.trim() || "/auth/login",
    register: process.env.AUTH_REGISTER_PATH?.trim() || "/auth/register",
    refresh: process.env.AUTH_REFRESH_PATH?.trim() || "/auth/refresh",
    logout: process.env.AUTH_LOGOUT_PATH?.trim() || "/auth/logout",
  };
}

export function getCookieMaxAges() {
  const access = Number(process.env.ACCESS_TOKEN_MAX_AGE ?? 900);
  const refresh = Number(process.env.REFRESH_TOKEN_MAX_AGE ?? 60 * 60 * 24 * 7);
  return {
    access: Number.isFinite(access) ? access : 900,
    refresh: Number.isFinite(refresh) ? refresh : 60 * 60 * 24 * 7,
  };
}
