"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatApiMessage } from "@/lib/api/format-message";
import {
  fetchPersonalDataExport,
  fetchUserProfile,
  updateProfile,
  type UserProfile,
} from "@/lib/api/users";
import { ApiError } from "@/services/api";
import { useAuthStore } from "@/store/auth-store";

const fieldClass =
  "mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm";

function ProfileFields({
  profile,
  onSaved,
}: {
  profile: UserProfile;
  onSaved: (msg: string) => void;
}) {
  const queryClient = useQueryClient();
  const setUser = useAuthStore((s) => s.setUser);
  const [firstName, setFirstName] = useState(profile.firstName ?? "");
  const [lastName, setLastName] = useState(profile.lastName ?? "");
  const [headline, setHeadline] = useState(profile.headline ?? "");
  const [bio, setBio] = useState(profile.bio ?? "");
  const [skills, setSkills] = useState(profile.skills?.join(", ") ?? "");
  const [availability, setAvailability] = useState(
    profile.availabilityStatus ?? "open",
  );

  const save = useMutation({
    mutationFn: () =>
      updateProfile({
        firstName: firstName || undefined,
        lastName: lastName || undefined,
        headline: headline || undefined,
        bio: bio || undefined,
        skills: skills
          ? skills.split(",").map((s) => s.trim()).filter(Boolean)
          : undefined,
        availabilityStatus: availability as "open" | "busy" | "not_looking",
      }),
    onSuccess: (user) => {
      setUser(user);
      onSaved("Profile saved.");
      void queryClient.invalidateQueries({ queryKey: ["users", "me"] });
    },
    onError: (err) => {
      onSaved(
        err instanceof Error ? err.message : "Save failed",
      );
    },
  });

  const exportData = useMutation({
    mutationFn: fetchPersonalDataExport,
    onSuccess: (data) => {
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "jobswipe-data-export.json";
      a.click();
      URL.revokeObjectURL(url);
      onSaved("Export downloaded.");
    },
    onError: (err) => {
      onSaved(
        err instanceof ApiError
          ? formatApiMessage(err.body, err.message)
          : "Export failed.",
      );
    },
  });

  return (
    <>
      <p className="text-muted-foreground text-sm">
        Signed in as {profile.email}
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm">
          <span className="font-medium">First name</span>
          <input
            className={fieldClass}
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </label>
        <label className="text-sm">
          <span className="font-medium">Last name</span>
          <input
            className={fieldClass}
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </label>
      </div>
      <label className="block text-sm">
        <span className="font-medium">Headline</span>
        <input
          className={fieldClass}
          value={headline}
          onChange={(e) => setHeadline(e.target.value)}
        />
      </label>
      <label className="block text-sm">
        <span className="font-medium">Bio</span>
        <textarea
          className="mt-1 min-h-20 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />
      </label>
      <label className="block text-sm">
        <span className="font-medium">Skills (comma-separated)</span>
        <input
          className={fieldClass}
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
        />
      </label>
      <label className="block text-sm">
        <span className="font-medium">Availability</span>
        <select
          className={fieldClass}
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
        >
          <option value="open">Open</option>
          <option value="busy">Busy</option>
          <option value="not_looking">Not looking</option>
        </select>
      </label>
      <div className="flex flex-wrap gap-2">
        <Button type="button" disabled={save.isPending} onClick={() => save.mutate()}>
          {save.isPending ? "Saving…" : "Save profile"}
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={exportData.isPending}
          onClick={() => exportData.mutate()}
        >
          {exportData.isPending ? "Exporting…" : "Download data export"}
        </Button>
      </div>
    </>
  );
}

export function ProfileSettingsForm() {
  const [message, setMessage] = useState<string | null>(null);

  const profileQuery = useQuery({
    queryKey: ["users", "me", "profile"],
    queryFn: fetchUserProfile,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile</CardTitle>
        <CardDescription>
          PATCH /users/me · export via GET /users/me/data-export
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {profileQuery.isLoading ? (
          <p className="text-muted-foreground text-sm">Loading profile…</p>
        ) : profileQuery.data ? (
          <ProfileFields
            key={profileQuery.data.id}
            profile={profileQuery.data}
            onSaved={setMessage}
          />
        ) : (
          <p className="text-muted-foreground text-sm">
            Sign in to edit your profile.
          </p>
        )}
        {message ? (
          <p className="text-muted-foreground text-sm" role="status">
            {message}
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
