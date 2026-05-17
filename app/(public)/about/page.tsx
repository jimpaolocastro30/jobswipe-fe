import type { Metadata } from "next";
import Link from "next/link";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About",
  description: "Why JobSwipe exists and how the platform is structured.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-primary text-sm font-medium uppercase">About JobSwipe</p>
      <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
        Hiring and freelancing, without the inbox overload
      </h1>
      <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
        JobSwipe pairs a fast, mobile-first swipe layer with dashboards for every
        participant: freelancers, job seekers, companies, recruiters, and
        platform admins. The frontend is API-first against NestJS, with
        real-time messaging when your gateway is enabled.
      </p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Product principles</CardTitle>
            <CardDescription>
              Thumb-friendly navigation, progressive enhancement, and accessible
              motion defaults across breakpoints from 320px upward.
            </CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Engineering</CardTitle>
            <CardDescription>
              Next.js App Router on Vercel, TanStack Query for server state, and
              Zustand for lightweight UI and auth context on the client.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
      <p className="mt-10 text-center text-muted-foreground text-sm">
        <Link href="/" className="text-primary underline-offset-4 hover:underline">
          Back to home
        </Link>
      </p>
    </main>
  );
}
