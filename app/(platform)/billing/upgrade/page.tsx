import Link from "next/link";
import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Upgrade plan",
  description: "Compare plans and start checkout.",
};

type PlanCard = {
  name: string;
  price: string;
  note: string;
  features: string[];
  href: string;
  featured?: boolean;
};

const plans: PlanCard[] = [
  {
    name: "Starter",
    price: "$0",
    note: "per seat · core swipe",
    features: ["1 job post", "Community support", "Basic analytics"],
    href: "/billing/checkout?plan=starter",
  },
  {
    name: "Growth",
    price: "$149",
    note: "per recruiter seat",
    features: ["Unlimited shortlists", "Priority messaging", "Billing portal"],
    featured: true,
    href: "/billing/checkout?plan=growth",
  },
  {
    name: "Enterprise",
    price: "Custom",
    note: "annual · SSO",
    features: ["Dedicated CSM", "Custom contracts", "Data residency options"],
    href: "/billing/checkout?plan=enterprise",
  },
];

export default function BillingUpgradePage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Upgrade plan
          </h1>
          <p className="mt-1 max-w-2xl text-muted-foreground text-sm">
            Selecting a plan deep-links to a checkout shell. Wire{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">plan</code>{" "}
            query to Stripe price IDs on the server.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          nativeButton={false}
          render={<Link href="/billing">Back to billing</Link>}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((p) => (
          <Card
            key={p.name}
            className={
              p.featured ? "border-primary/40 ring-2 ring-primary/15" : ""
            }
          >
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>{p.name}</CardTitle>
                {p.featured ? <Badge variant="secondary">Popular</Badge> : null}
              </div>
              <p className="font-heading text-3xl font-semibold">{p.price}</p>
              <CardDescription>{p.note}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-inside list-disc space-y-1 text-muted-foreground text-sm">
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full"
                variant={p.featured ? "default" : "outline"}
                nativeButton={false}
                render={<Link href={p.href}>Continue</Link>}
              />
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
