import type { Metadata } from "next";

import { AdminOverviewPanel } from "@/components/admin/admin-overview-panel";

export const metadata: Metadata = {
  title: "Overview",
  description: "Platform health and admin activity.",
};

export default function AdminOverviewPage() {
  return <AdminOverviewPanel />;
}
