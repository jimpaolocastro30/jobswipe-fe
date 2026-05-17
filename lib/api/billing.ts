import { apiFetch } from "@/services/api";

export type SubscriptionInfo = {
  plan?: string;
  status?: string;
  currentPeriodEnd?: string;
  cancelAtPeriodEnd?: boolean;
  stripeSubscriptionId?: string;
} | null;

export type TopUpIntent = {
  clientSecret: string;
  paymentIntentId: string;
};

export async function fetchCurrentSubscription(): Promise<SubscriptionInfo> {
  return apiFetch<SubscriptionInfo>("billing/subscription");
}

export async function createWalletTopUpIntent(
  amountCents: number,
): Promise<TopUpIntent> {
  return apiFetch<TopUpIntent>("billing/wallet/top-up-intent", {
    method: "POST",
    json: { amountCents },
  });
}
