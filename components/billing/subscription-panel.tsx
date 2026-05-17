"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatApiMessage } from "@/lib/api/format-message";
import {
  createWalletTopUpIntent,
  fetchCurrentSubscription,
} from "@/lib/api/billing";
import { ApiError } from "@/services/api";

export function SubscriptionPanel() {
  const [amountDollars, setAmountDollars] = useState("50");
  const [topUpResult, setTopUpResult] = useState<string | null>(null);

  const subQuery = useQuery({
    queryKey: ["billing", "subscription"],
    queryFn: fetchCurrentSubscription,
  });

  const topUp = useMutation({
    mutationFn: () => {
      const cents = Math.round(parseFloat(amountDollars) * 100);
      if (!Number.isFinite(cents) || cents < 50) {
        throw new Error("Minimum top-up is $0.50");
      }
      return createWalletTopUpIntent(cents);
    },
    onSuccess: (data) => {
      setTopUpResult(
        `PaymentIntent ${data.paymentIntentId} — use clientSecret with Stripe.js: ${data.clientSecret.slice(0, 24)}…`,
      );
    },
    onError: (err) => {
      setTopUpResult(
        err instanceof ApiError
          ? formatApiMessage(err.body, err.message)
          : err instanceof Error
            ? err.message
            : "Top-up failed",
      );
    },
  });

  const sub = subQuery.data;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Subscription</CardTitle>
          <CardDescription>GET /billing/subscription</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          {subQuery.isLoading ? (
            <p className="text-muted-foreground">Loading…</p>
          ) : subQuery.isError ? (
            <p className="text-destructive">
              {subQuery.error instanceof ApiError
                ? subQuery.error.message
                : "Could not load subscription"}
            </p>
          ) : sub && typeof sub === "object" ? (
            <>
              <p>
                <span className="text-muted-foreground">Plan:</span>{" "}
                {String((sub as { plan?: string }).plan ?? "—")}
              </p>
              <p>
                <span className="text-muted-foreground">Status:</span>{" "}
                {String((sub as { status?: string }).status ?? "—")}
              </p>
            </>
          ) : (
            <p className="text-muted-foreground">No active subscription.</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Wallet top-up</CardTitle>
          <CardDescription>
            POST /billing/wallet/top-up-intent (Stripe PaymentIntent)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <label className="block text-sm">
            <span className="font-medium">Amount (USD)</span>
            <input
              type="number"
              min={0.5}
              step={0.01}
              value={amountDollars}
              onChange={(e) => setAmountDollars(e.target.value)}
              className="mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
            />
          </label>
          <Button
            type="button"
            disabled={topUp.isPending}
            onClick={() => topUp.mutate()}
          >
            {topUp.isPending ? "Creating intent…" : "Create top-up intent"}
          </Button>
          {topUpResult ? (
            <p className="rounded-lg border bg-muted/30 p-2 text-xs break-all">
              {topUpResult}
            </p>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
