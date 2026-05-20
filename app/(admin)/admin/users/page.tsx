import type { Metadata } from "next";

import { AdminUsersPanel } from "@/components/admin/admin-users-panel";

export const metadata: Metadata = {
  title: "Users",
  description: "Manage users and create accounts.",
};

export default function AdminUsersPage() {
  return <AdminUsersPanel />;
}
