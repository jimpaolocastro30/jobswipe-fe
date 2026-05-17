import { analyticsSeries } from "@/lib/demo-admin";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Analytics",
  description: "Engagement and funnel metrics for the platform.",
};

const maxSwipes = Math.max(...analyticsSeries.map((d) => d.swipes));

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight md:text-3xl">
          Analytics
        </h1>
        <p className="mt-1 max-w-2xl text-muted-foreground text-sm">
          Lightweight bar visualization until you plug Recharts or your BI
          embed. Data is static demo JSON from{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">
            lib/demo-admin
          </code>
          .
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Swipes vs signups (7d)</CardTitle>
          <CardDescription>
            Dual-axis style layout: teal bars = swipes, outline bars = signups.
          </CardDescription>
        </CardHeader>
        <div className="grid gap-4 px-4 pb-6 sm:grid-cols-7">
          {analyticsSeries.map((d) => (
            <div
              key={d.label}
              className="flex flex-col items-center gap-2 text-center"
            >
              <div className="flex h-40 w-full max-w-[52px] items-end justify-center gap-1 sm:max-w-none">
                <div
                  className="w-3 rounded-t-md bg-primary/80 sm:w-4"
                  style={{
                    height: `${Math.max(8, (d.swipes / maxSwipes) * 100)}%`,
                  }}
                  title={`${d.swipes} swipes`}
                />
                <div
                  className="w-3 rounded-t-md border border-primary/40 bg-transparent sm:w-4"
                  style={{
                    height: `${Math.max(8, (d.signups / 220) * 100)}%`,
                  }}
                  title={`${d.signups} signups`}
                />
              </div>
              <span className="text-muted-foreground text-xs">{d.label}</span>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { title: "Swipe → match", value: "3.8%", note: "Conversion (demo)" },
          { title: "Message reply SLAs", value: "91%", note: "Under 24h" },
          { title: "NPS (rolling)", value: "44", note: "p50 cohort" },
        ].map((m) => (
          <Card key={m.title}>
            <CardHeader>
              <CardDescription>{m.title}</CardDescription>
              <CardTitle className="text-3xl tabular-nums">{m.value}</CardTitle>
              <p className="text-muted-foreground text-xs">{m.note}</p>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
