import type { Metadata } from "next";

import { BillingPageContent } from "@/components/billing/billing-page-content";

export const metadata: Metadata = {
  title: "Billing",
  description: "Subscription, usage, and payment method.",
};

export default function BillingPage() {
  return <BillingPageContent />;
}
