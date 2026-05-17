import { Suspense } from "react";

import { LoginForm } from "@/components/auth/login-form";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function LoginPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
        <CardDescription>
          Credentials post to this app&apos;s{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">/api/auth/login</code>{" "}
          BFF, which sets httpOnly cookies from your NestJS token response.
        </CardDescription>
      </CardHeader>
      <Suspense
        fallback={
          <div className="px-4 pb-6 text-muted-foreground text-sm">Loading…</div>
        }
      >
        <LoginForm />
      </Suspense>
    </Card>
  );
}
