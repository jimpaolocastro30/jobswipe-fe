import type { Metadata } from "next";

import { AdminAuditPanel } from "@/components/admin/admin-audit-panel";

export const metadata: Metadata = {
  title: "Audit logs",
  description: "Platform audit trail.",
};

export default function AdminModerationPage() {
  return <AdminAuditPanel />;
}
