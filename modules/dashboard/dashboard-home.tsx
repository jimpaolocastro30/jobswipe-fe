"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ApplicationsBoard } from "@/components/applications/applications-board";
import { MatchesPanel } from "@/components/matches/matches-panel";
import { Button } from "@/components/ui/button";
import { useAuthStore, type UserRole } from "@/store/auth-store";

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border bg-muted/30 px-3 py-2">
      <p className="text-muted-foreground text-xs">{label}</p>
      <p className="font-heading font-semibold">{value}</p>
    </div>
  );
}

function FreelancerPanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>Active proposals</CardTitle>
            <CardDescription>
              Replace with TanStack Query table — sort by client, rate, and
              response SLA.
            </CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Deliverables this week</CardTitle>
            <CardDescription>
              Milestones pulled from your Nest project service.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
      <div className="space-y-4">
        <Stat label="Win rate (30d)" value="42%" />
        <Stat label="Pipeline" value="$18.4k" />
        <Stat label="Avg. reply" value="6h" />
      </div>
    </div>
  );
}

function JobSeekerPanel() {
  return (
    <div className="space-y-4">
      <ApplicationsBoard mode="applicant" />
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Interview pipeline</CardTitle>
          <CardDescription>
            Stages sync from GET /applications/me on the API.
          </CardDescription>
        </CardHeader>
      </Card>
      <div className="space-y-4">
        <Stat label="Saved roles" value="12" />
        <Stat label="Responses" value="5" />
        <Stat label="Offers out" value="1" />
      </div>
    </div>
    </div>
  );
}

function CompanyPanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Open reqs</CardTitle>
          <CardDescription>
            Job posts, spend caps, and recruiter assignments per department.
          </CardDescription>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Candidate pipeline</CardTitle>
          <CardDescription>
            Swipe matches and inbound applicants in one funnel view.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/billing">Manage billing & seats</Link>}
          />
        </CardContent>
      </Card>
    </div>
  );
}

function RecruiterPanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Searches & shortlists</CardTitle>
          <CardDescription>
            Saved boolean searches, client-specific shortlists, and compliance
            notes.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            nativeButton={false}
            render={<Link href="/recruiter">Open recruiter tools</Link>}
          />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Client activity</CardTitle>
          <CardDescription>
            Last logins, interview load, and SLA breaches across accounts you
            support.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}

function AdminPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Platform administration</CardTitle>
        <CardDescription>
          Open the{" "}
          <Link
            href="/admin"
            className="text-primary font-medium underline-offset-4 hover:underline"
          >
            admin console
          </Link>{" "}
          for moderation, subscriptions, and analytics. Middleware already
          restricts this route to JWTs with an admin role claim.
        </CardDescription>
      </CardHeader>
    </Card>
  );
}

const roleTabs: { value: UserRole; label: string }[] = [
  { value: "freelancer", label: "Freelancer" },
  { value: "job_seeker", label: "Job seeker" },
  { value: "company", label: "Company" },
  { value: "recruiter", label: "Recruiter" },
  { value: "admin", label: "Admin" },
];

function panelForRole(role: UserRole) {
  switch (role) {
    case "freelancer":
      return <FreelancerPanel />;
    case "job_seeker":
      return <JobSeekerPanel />;
    case "company":
      return <CompanyPanel />;
    case "recruiter":
      return <RecruiterPanel />;
    case "admin":
      return <AdminPanel />;
    default:
      return <FreelancerPanel />;
  }
}

export function DashboardHome() {
  const user = useAuthStore((s) => s.user);
  const [activeTab, setActiveTab] = useState<UserRole>("freelancer");

  useEffect(() => {
    if (user?.role) setActiveTab(user.role);
  }, [user?.role]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Dashboard
          </h1>
          <p className="mt-1 max-w-2xl text-muted-foreground text-sm">
            {user ? (
              <>
                Signed in as{" "}
                <span className="text-foreground font-medium">
                  {user.displayName || user.email}
                </span>{" "}
                · default workspace matches your{" "}
                <span className="text-foreground font-medium">{user.role}</span>{" "}
                role.
              </>
            ) : (
              <>
                Preview each workspace layout. Sign in to bind tabs to your JWT
                role from NestJS.
              </>
            )}
          </p>
        </div>
        <Link
          href="/swipe"
          className="text-primary text-sm font-medium underline-offset-4 hover:underline"
        >
          Go to swipe →
        </Link>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={(value) => setActiveTab(value as UserRole)}
        className="gap-4"
      >
        <TabsList variant="line" className="w-full max-w-2xl flex-wrap justify-start">
          {roleTabs.map((t) => (
            <TabsTrigger key={t.value} value={t.value}>
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {roleTabs.map((t) => (
          <TabsContent key={t.value} value={t.value} className="mt-4">
            {panelForRole(t.value)}
          </TabsContent>
        ))}
      </Tabs>

      <MatchesPanel />
    </div>
  );
}
