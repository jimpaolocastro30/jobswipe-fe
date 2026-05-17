import Link from "next/link";
import { Heart, MapPin, X } from "lucide-react";

import { Button } from "@/components/ui/button";

export function LandingHero() {
  return (
    <section className="relative overflow-hidden border-b swipe-ambient">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 30%, oklch(0.68 0.19 25 / 0.2), transparent 42%), radial-gradient(circle at 85% 15%, oklch(0.42 0.14 252 / 0.18), transparent 40%)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 py-16 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-24 lg:py-28">
        <div className="max-w-xl space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-blue/20 bg-brand-blue/5 px-3 py-1 font-medium text-brand-blue text-xs uppercase tracking-wider">
            Tinder-speed · JobStreet depth
          </p>
          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
            Swipe into your next role —{" "}
            <span className="bg-gradient-to-r from-brand-blue via-brand-magenta to-brand-coral bg-clip-text text-transparent">
              in seconds
            </span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Full-screen discovery with salary-forward cards, one-tap shortlists,
            and recruiter messaging when you match — built for thumbs on the go.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              nativeButton={false}
              render={<Link href="/swipe" />}
              className="bg-brand-blue shadow-lg shadow-brand-blue/25 hover:bg-brand-blue/90"
            >
              Start swiping
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href="/pricing" />}
            >
              View plans
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[300px] sm:mx-0 sm:shrink-0">
          <div className="swipe-card-shadow relative overflow-hidden rounded-3xl border border-border/60 bg-card">
            <div
              className="px-4 pt-4 pb-3"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.92 0.06 252) 0%, oklch(0.98 0.01 252) 70%)",
              }}
            >
              <div className="flex items-start gap-3">
                <div className="flex size-12 items-center justify-center rounded-xl bg-brand-blue/15 font-heading font-bold text-brand-blue">
                  NL
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-foreground/70 text-xs">Northwind Labs</p>
                  <p className="font-heading font-semibold text-base leading-snug">
                    Senior Full-Stack Engineer
                  </p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-brand-blue px-2.5 py-0.5 font-semibold text-primary-foreground text-xs">
                  $90–120/hr
                </span>
                <span className="inline-flex items-center gap-0.5 rounded-full border bg-card/90 px-2 py-0.5 text-[10px]">
                  <MapPin className="size-3 text-brand-blue" aria-hidden />
                  Remote · EU
                </span>
              </div>
            </div>
            <div className="space-y-2 px-4 pb-4">
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                Ship swipe-first hiring, own the web stack, pair with design on
                matching flows.
              </p>
              <div className="flex flex-wrap gap-1">
                {["Next.js", "NestJS", "PostgreSQL"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-brand-blue/15 bg-brand-blue/5 px-2 py-0.5 font-medium text-[10px] text-brand-blue"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <span className="stamp-apply pointer-events-none absolute top-6 right-3 rounded px-2 py-0.5 font-bold text-lg opacity-90">
              Apply
            </span>
          </div>
          <div className="mt-6 flex justify-center gap-5">
            <span className="flex size-12 items-center justify-center rounded-full border-[3px] border-swipe-pass/60 bg-card text-swipe-pass shadow-md">
              <X className="size-6 stroke-[2.5]" aria-hidden />
            </span>
            <span className="flex size-12 items-center justify-center rounded-full border-[3px] border-swipe-like/60 bg-card text-swipe-like shadow-md">
              <Heart className="size-6 fill-current" aria-hidden />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
