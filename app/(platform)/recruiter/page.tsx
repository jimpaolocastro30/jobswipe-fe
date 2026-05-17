import Link from "next/link";
import type { Metadata } from "next";
import { ClipboardList, Search, Users } from "lucide-react";

import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Recruiter tools",
  description: "Shortlists, saved searches, and client accounts.",
};

export default function RecruiterHubPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
          Recruiter workspace
        </h1>
        <p className="mt-1 max-w-2xl text-muted-foreground text-sm">
          Phase 3 recruiter shell: operational views your Nest placement APIs can
          hydrate. Use the tabs above to move between tools.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <ClipboardList className="mb-2 size-8 text-primary" aria-hidden />
            <CardTitle>Shortlists</CardTitle>
            <CardDescription>
              Curated candidates per client with shareable links.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button
              className="w-full"
              variant="outline"
              nativeButton={false}
              render={<Link href="/recruiter/shortlists">View shortlists</Link>}
            />
          </CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <Search className="mb-2 size-8 text-primary" aria-hidden />
            <CardTitle>Saved searches</CardTitle>
            <CardDescription>
              Boolean strings, alert toggles, and last-run timestamps.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button
              className="w-full"
              variant="outline"
              nativeButton={false}
              render={<Link href="/recruiter/searches">Manage searches</Link>}
            />
          </CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <Users className="mb-2 size-8 text-primary" aria-hidden />
            <CardTitle>Clients</CardTitle>
            <CardDescription>
              Seat counts, renewal health, and last touch notes.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button
              className="w-full"
              variant="outline"
              nativeButton={false}
              render={<Link href="/recruiter/clients">Open accounts</Link>}
            />
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
