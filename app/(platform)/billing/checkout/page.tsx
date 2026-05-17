import Link from "next/link";
import type { Metadata } from "next";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type Props = { searchParams: Promise<{ plan?: string }> };

export const metadata: Metadata = {
  title: "Checkout",
  description: "Confirm subscription changes.",
};

export default async function BillingCheckoutPage({ searchParams }: Props) {
  const { plan = "growth" } = await searchParams;
  const label =
    plan === "enterprise"
      ? "Enterprise (custom)"
      : plan === "starter"
        ? "Starter"
        : "Growth";

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Checkout
        </h1>
        <p className="mt-1 text-muted-foreground text-sm">
          Plan: <span className="text-foreground font-medium">{label}</span>
        </p>
      </div>

      <Alert>
        <AlertTitle>Stripe not connected</AlertTitle>
        <AlertDescription>
          Mount{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">
            @stripe/stripe-js
          </code>{" "}
          or redirect to a Nest-hosted Checkout session. This page is a layout
          placeholder for Phase 3.
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle>Order summary</CardTitle>
          <CardDescription>Proration and tax appear here post-Stripe.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="tabular-nums">$149.00</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Estimated tax</span>
            <span className="tabular-nums">—</span>
          </div>
          <Separator />
          <div className="flex justify-between font-medium">
            <span>Due today</span>
            <span className="tabular-nums">$149.00</span>
          </div>
          <Button type="button" className="w-full" disabled>
            Pay with Stripe
          </Button>
          <Button
            variant="ghost"
            className="w-full"
            nativeButton={false}
            render={<Link href="/billing/upgrade">Change plan</Link>}
          />
        </CardContent>
      </Card>
    </div>
  );
}
