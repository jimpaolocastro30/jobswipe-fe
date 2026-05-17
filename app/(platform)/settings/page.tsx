import type { Metadata } from "next";

import { ProfileSettingsForm } from "@/components/profile/profile-settings-form";

export const metadata: Metadata = {
  title: "Settings",
  description: "Profile and account settings.",
};

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Settings
        </h1>
        <p className="mt-1 text-muted-foreground text-sm">
          Update your profile and download a personal data export.
        </p>
      </div>
      <ProfileSettingsForm />
    </div>
  );
}
