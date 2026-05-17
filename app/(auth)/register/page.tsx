import { Suspense } from "react";

import { RegisterForm } from "@/components/auth/register-form";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function RegisterPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Create account</CardTitle>
        <CardDescription>
          Registers via{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">
            POST /api/v1/auth/register
          </code>{" "}
          on jobswipe-be (httpOnly cookies set by this app).
        </CardDescription>
      </CardHeader>
      <Suspense
        fallback={
          <div className="px-4 pb-6 text-muted-foreground text-sm">Loading…</div>
        }
      >
        <RegisterForm />
      </Suspense>
    </Card>
  );
}
