import type { Metadata } from "next";

import { AdminSubscriptionsPanel } from "@/components/admin/admin-subscriptions-panel";

export const metadata: Metadata = {
  title: "Subscriptions",
  description: "MRR snapshot and subscription health.",
};

export default function AdminSubscriptionsPage() {
  return <AdminSubscriptionsPanel />;
}
