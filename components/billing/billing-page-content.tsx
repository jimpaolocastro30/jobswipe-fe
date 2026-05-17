"use client";

import Link from "next/link";

import { SubscriptionPanel } from "@/components/billing/subscription-panel";
import { WalletPanel } from "@/components/billing/wallet-panel";
import { SwipeQuotaBar } from "@/components/billing/swipe-quota-bar";
import { currentPlan } from "@/lib/demo-billing";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function BillingPageContent() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Billing & subscription
        </h1>
        <p className="mt-1 max-w-2xl text-muted-foreground text-sm">
          Wallet, subscription, and Stripe top-up intents from jobswipe-be.
        </p>
      </div>

      <WalletPanel />
      <SubscriptionPanel />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 opacity-80">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle>Demo plan (legacy UI)</CardTitle>
              <Badge variant="secondary">{currentPlan.name}</Badge>
            </div>
            <CardDescription>{currentPlan.priceLabel}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <SwipeQuotaBar value={currentPlan.swipeQuotaPercent} />
            <Separator />
            <div className="flex flex-wrap gap-2">
              <Button
                nativeButton={false}
                render={<Link href="/billing/upgrade">Change plan</Link>}
              />
              <Button
                variant="outline"
                nativeButton={false}
                render={<Link href="/billing/invoices">Invoice history</Link>}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
