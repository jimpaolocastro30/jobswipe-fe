import { create } from "zustand";

export type UserRole =
  | "freelancer"
  | "job_seeker"
  | "company"
  | "recruiter"
  | "admin";

export type AuthUser = {
  id: string;
  email: string;
  role: UserRole;
  displayName: string;
};

type AuthState = {
  user: AuthUser | null;
  setUser: (user: AuthUser | null) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}));
