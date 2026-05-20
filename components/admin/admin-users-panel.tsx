"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

import {
  AdminApiError,
  AdminForbiddenHint,
  adminErrorMessage,
} from "@/components/admin/admin-api-hint";
import { CreateUserForm } from "@/components/admin/create-user-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  fetchAdminUsers,
  suspendAdminUser,
  updateAdminUserRole,
  type AdminRole,
  type AdminUser,
} from "@/lib/api/admin";
import { ApiError } from "@/services/api";

const ADMIN_ROLES: AdminRole[] = [
  "freelancer",
  "job_seeker",
  "recruiter",
  "company_admin",
  "moderator",
  "super_admin",
];

function displayName(u: AdminUser) {
  const n = [u.firstName, u.lastName].filter(Boolean).join(" ");
  return n || "—";
}

export function AdminUsersPanel() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [q, setQ] = useState("");

  const usersQuery = useQuery({
    queryKey: ["admin", "users", q],
    queryFn: () => fetchAdminUsers({ q: q || undefined, limit: 100 }),
    retry: false,
  });

  const forbidden =
    usersQuery.error instanceof ApiError && usersQuery.error.status === 403;

  const suspend = useMutation({
    mutationFn: ({ id, suspended }: { id: string; suspended: boolean }) =>
      suspendAdminUser(id, suspended),
    onSuccess: () =>
      void queryClient.invalidateQueries({ queryKey: ["admin", "users"] }),
  });

  const roleChange = useMutation({
    mutationFn: ({ id, role }: { id: string; role: AdminRole }) =>
      updateAdminUserRole(id, role),
    onSuccess: () =>
      void queryClient.invalidateQueries({ queryKey: ["admin", "users"] }),
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
          Users
        </h1>
        <p className="mt-1 max-w-2xl text-muted-foreground text-sm">
          GET /admin/users · PATCH suspend & role · create via POST /auth/register
        </p>
      </div>

      {forbidden ? <AdminForbiddenHint /> : null}
      <AdminApiError error={usersQuery.error} />

      <CreateUserForm />

      <Card>
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <CardTitle>Directory</CardTitle>
            <CardDescription>
              {usersQuery.data?.total != null
                ? `${usersQuery.data.total} total`
                : `${usersQuery.data?.items.length ?? 0} loaded`}
            </CardDescription>
          </div>
          <form
            className="flex w-full max-w-md gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              setQ(search.trim());
            }}
          >
            <input
              type="search"
              placeholder="Search email…"
              className="h-10 flex-1 rounded-md border border-input bg-background px-3 text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button type="submit" variant="outline" size="sm">
              Search
            </Button>
          </form>
        </CardHeader>
        <div className="px-4 pb-4">
          {usersQuery.isLoading ? (
            <p className="text-muted-foreground text-sm">Loading users…</p>
          ) : usersQuery.data?.items.length === 0 ? (
            <p className="text-muted-foreground text-sm">No users returned.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {usersQuery.data?.items.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell className="font-medium">{u.email}</TableCell>
                    <TableCell>{displayName(u)}</TableCell>
                    <TableCell>
                      <select
                        className="h-8 max-w-[160px] rounded-md border border-input bg-background px-2 text-xs"
                        value={u.role ?? "job_seeker"}
                        disabled={roleChange.isPending}
                        onChange={(e) =>
                          roleChange.mutate({
                            id: u.id,
                            role: e.target.value as AdminRole,
                          })
                        }
                      >
                        {ADMIN_ROLES.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </TableCell>
                    <TableCell>
                      {u.suspended ? (
                        <Badge variant="destructive">Suspended</Badge>
                      ) : (
                        <Badge variant="outline">Active</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={suspend.isPending}
                        onClick={() =>
                          suspend.mutate({
                            id: u.id,
                            suspended: !u.suspended,
                          })
                        }
                      >
                        {u.suspended ? "Unsuspend" : "Suspend"}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
          {suspend.error || roleChange.error ? (
            <p className="mt-2 text-destructive text-sm">
              {adminErrorMessage(suspend.error ?? roleChange.error)}
            </p>
          ) : null}
        </div>
      </Card>
    </div>
  );
}
