/**
 * Generated from JobSwipe OpenAPI (`GET /api/docs-json`).
 * Regenerate: npm run generate:api-types
 */

export type UserRole =
  | "freelancer"
  | "job_seeker"
  | "recruiter"
  | "company_admin"
  | "super_admin"
  | "moderator";

export type RegisterDto = {
  email: string;
  password: string;
  role: Exclude<UserRole, "super_admin" | "moderator">;
  firstName?: string;
  lastName?: string;
};

export type LoginDto = {
  email: string;
  password: string;
};

export type RefreshDto = {
  refreshToken: string;
};

export type AuthResponse = {
  user: PublicUser;
  accessToken: string;
  refreshToken: string;
};

export type PublicUser = {
  id: string;
  email: string;
  role: UserRole;
  firstName?: string;
  lastName?: string;
  emailVerified?: boolean;
  skills?: string[];
  headline?: string;
  bio?: string;
  resumeUrl?: string | null;
  portfolioUrls?: string[];
  experience?: unknown[];
  availabilityStatus?: "open" | "busy" | "not_looking";
  suspended?: boolean;
};

export type CreateSwipeDto = {
  targetType: "user" | "job" | "project";
  targetId: string;
  direction: "left" | "right" | "super";
};

export type ApplicationStage =
  | "applied"
  | "shortlisted"
  | "interview"
  | "offer"
  | "hired"
  | "rejected";

export type WalletTopUpIntentDto = {
  amountCents: number;
};

export type TopUpIntentResponse = {
  clientSecret: string;
  paymentIntentId: string;
};
