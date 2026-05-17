import {
  MessageCircle,
  Shield,
  Sparkles,
  Zap,
} from "lucide-react";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const items = [
  {
    title: "Swipe & shortlist",
    body: "Gesture and keyboard-friendly cards with pass/like, undo, and filters wired for your recommendation API.",
    icon: Sparkles,
  },
  {
    title: "Role-native dashboards",
    body: "Freelancers, job seekers, companies, and recruiters each land on widgets that match how they work.",
    icon: Zap,
  },
  {
    title: "Messenger-grade chat",
    body: "Split inbox on desktop, stacked navigation on mobile, Socket.IO-ready for presence and typing.",
    icon: MessageCircle,
  },
  {
    title: "Session-aware BFF",
    body: "httpOnly cookies, refresh rotation, and admin routing gates align with your NestJS auth model.",
    icon: Shield,
  },
];

export function LandingFeatures() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          Everything in Phase 2, shipping incrementally
        </h2>
        <p className="mt-3 text-muted-foreground">
          Landing, swipe, dashboards, and messaging share one design language
          and responsive grid system.
        </p>
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {items.map(({ title, body, icon: Icon }) => (
          <Card key={title} className="overflow-hidden">
            <CardHeader>
              <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-5" aria-hidden />
              </div>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{body}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
