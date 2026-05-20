import type { Metadata } from "next";

import { AdminFraudPanel } from "@/components/admin/admin-fraud-panel";

export const metadata: Metadata = {
  title: "Fraud monitoring",
  description: "Risk scores and velocity signals.",
};

export default function AdminFraudPage() {
  return <AdminFraudPanel />;
}
