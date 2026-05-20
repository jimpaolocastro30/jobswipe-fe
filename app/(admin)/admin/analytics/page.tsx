import type { Metadata } from "next";

import { AdminAnalyticsPanel } from "@/components/admin/admin-analytics-panel";

export const metadata: Metadata = {
  title: "Analytics",
  description: "Platform event analytics.",
};

export default function AdminAnalyticsPage() {
  return <AdminAnalyticsPanel />;
}
