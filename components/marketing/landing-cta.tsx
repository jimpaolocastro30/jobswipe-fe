import Link from "next/link";

import { Button } from "@/components/ui/button";

export function LandingCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="rounded-2xl border bg-gradient-to-br from-primary/10 via-background to-background p-8 text-center shadow-sm ring-1 ring-foreground/10 sm:p-12">
        <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
          Ready to wire your NestJS data?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Swap demo cards and mock threads for TanStack Query hooks against{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">/api/nest</code>{" "}
          when your endpoints go live.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button nativeButton={false} render={<Link href="/login" />}>
            Sign in
          </Button>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/dashboard" />}
          >
            Explore dashboard
          </Button>
        </div>
      </div>
    </section>
  );
}
