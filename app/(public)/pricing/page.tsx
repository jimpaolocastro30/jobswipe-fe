import type { Metadata } from "next";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Plans for freelancers, teams, and hiring at scale.",
};

const tiers = [
  {
    name: "Starter",
    price: "$0",
    cadence: "per seat / mo",
    badge: "Try the product",
    bullets: ["Swipe deck access", "1 active job post", "Email support"],
    cta: "Start free",
    href: "/login",
    featured: false,
  },
  {
    name: "Growth",
    price: "$149",
    cadence: "per recruiter / mo",
    badge: "Most teams",
    bullets: [
      "Unlimited shortlists",
      "Pipeline dashboard",
      "Priority messaging",
    ],
    cta: "Talk to sales",
    href: "/login",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "annual contract",
    badge: "Compliance",
    bullets: ["SSO & SCIM", "Dedicated success", "Custom data retention"],
    cta: "Book a demo",
    href: "/login",
    featured: false,
  },
];

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-6xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          Simple plans that scale with hiring
        </h1>
        <p className="mt-3 text-muted-foreground">
          Wire these tiers to Stripe Checkout and your Nest billing module. Table
          scrolls horizontally on small screens.
        </p>
      </div>

      <div className="mt-10 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="grid min-w-[640px] gap-6 sm:min-w-0 sm:grid-cols-3">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className={
                tier.featured
                  ? "border-primary/40 shadow-md ring-2 ring-primary/20"
                  : ""
              }
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-xl">{tier.name}</CardTitle>
                  <Badge variant="secondary">{tier.badge}</Badge>
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-heading text-3xl font-semibold">
                    {tier.price}
                  </span>
                  <span className="text-muted-foreground text-sm">{tier.cadence}</span>
                </div>
                <CardDescription className="mt-2">
                  Includes core platform access for this tier.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-inside list-disc space-y-2 text-foreground/90 text-sm">
                  {tier.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  variant={tier.featured ? "default" : "outline"}
                  nativeButton={false}
                  render={<Link href={tier.href}>{tier.cta}</Link>}
                />
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      <p className="mt-10 text-center text-muted-foreground text-xs">
        Taxes and currency localization ship in Phase 3 with billing UI.
      </p>
    </main>
  );
}
