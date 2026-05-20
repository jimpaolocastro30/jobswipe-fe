"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import { AdminApiError } from "@/components/admin/admin-api-hint";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createAdminUser, type CreateUserPayload } from "@/lib/api/admin";

const fieldClass =
  "mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm";

const ROLES: { value: CreateUserPayload["role"]; label: string }[] = [
  { value: "job_seeker", label: "Job seeker" },
  { value: "freelancer", label: "Freelancer" },
  { value: "recruiter", label: "Recruiter" },
  { value: "company_admin", label: "Company admin" },
];

export function CreateUserForm() {
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("password123");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [role, setRole] = useState<CreateUserPayload["role"]>("job_seeker");
  const [success, setSuccess] = useState<string | null>(null);

  const create = useMutation({
    mutationFn: () =>
      createAdminUser({
        email,
        password,
        role,
        firstName: firstName || undefined,
        lastName: lastName || undefined,
      }),
    onSuccess: (user) => {
      setSuccess(`Created ${user.email}`);
      setEmail("");
      setFirstName("");
      setLastName("");
      void queryClient.invalidateQueries({ queryKey: ["admin", "users"] });
    },
    onError: () => setSuccess(null),
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create user</CardTitle>
        <CardDescription>
          POST /auth/register via admin BFF — does not sign you out of the
          portal.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <AdminApiError error={create.error} title="Create user failed" />
        {success ? (
          <p className="text-emerald-600 text-sm dark:text-emerald-400" role="status">
            {success}
          </p>
        ) : null}
        <form
          className="grid gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            setSuccess(null);
            create.mutate();
          }}
        >
          <label className="text-sm sm:col-span-2">
            <span className="font-medium">Email</span>
            <input
              type="email"
              required
              className={fieldClass}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className="text-sm sm:col-span-2">
            <span className="font-medium">Password</span>
            <input
              type="password"
              required
              minLength={8}
              className={fieldClass}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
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
          <label className="text-sm sm:col-span-2">
            <span className="font-medium">Role</span>
            <select
              className={fieldClass}
              value={role}
              onChange={(e) =>
                setRole(e.target.value as CreateUserPayload["role"])
              }
            >
              {ROLES.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </label>
          <div className="sm:col-span-2">
            <Button type="submit" disabled={create.isPending}>
              {create.isPending ? "Creating…" : "Create user"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
