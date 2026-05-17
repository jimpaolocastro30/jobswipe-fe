"use client";

import { useEffect } from "react";

import { fetchCurrentUser } from "@/lib/api/users";
import { useAuthStore } from "@/store/auth-store";

/** Hydrates Zustand user from `GET /users/me` when cookies exist. */
export function SessionBootstrap() {
  const setUser = useAuthStore((s) => s.setUser);

  useEffect(() => {
    let cancelled = false;
    void fetchCurrentUser().then((user) => {
      if (!cancelled && user) setUser(user);
    });
    return () => {
      cancelled = true;
    };
  }, [setUser]);

  return null;
}
