"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { SampleUsersHint } from "@/components/auth/sample-users-hint";
import { Button } from "@/components/ui/button";
import { formatApiMessage } from "@/lib/api/format-message";
import { cn } from "@/lib/utils";
import { useAuthStore, type AuthUser } from "@/store/auth-store";

const fieldClass =
  "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        message?: unknown;
        user?: AuthUser | null;
      };
      if (!res.ok) {
        setError(formatApiMessage(data, "Sign in failed."));
        return;
      }
      useAuthStore.getState().setUser(
        "user" in data && data.user ? data.user : null,
      );
      const from = searchParams.get("from") || "/dashboard";
      router.push(from.startsWith("/") ? from : "/dashboard");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 px-4 pb-4">
      <SampleUsersHint
        onPick={(e, p) => {
          setEmail(e);
          setPassword(p);
          setError(null);
        }}
      />
      <div className="space-y-1.5">
        <label className="text-sm font-medium" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={cn(fieldClass)}
        />
      </div>
      <div className="space-y-1.5">
        <label className="text-sm font-medium" htmlFor="password">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={cn(fieldClass)}
        />
      </div>
      {error ? (
        <p className="text-destructive text-sm" role="alert">
          {error}
        </p>
      ) : null}
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Signing in…" : "Sign in"}
      </Button>
      <Button type="button" variant="outline" className="w-full" disabled>
        Continue with Google (wire Nest OAuth)
      </Button>
      <p className="text-center text-muted-foreground text-xs">
        <Link href="/register" className="underline-offset-4 hover:underline">
          Create account
        </Link>
        {" · "}
        <Link href="/" className="underline-offset-4 hover:underline">
          Marketing site
        </Link>
      </p>
    </form>
  );
}
