"use client";

import {
  AlertTriangle,
  CreditCard,
  LayoutDashboard,
  LineChart,
  Menu,
  PanelLeft,
  Shield,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links: {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  match: "exact" | "prefix";
}[] = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, match: "exact" },
  { href: "/admin/analytics", label: "Analytics", icon: LineChart, match: "prefix" },
  { href: "/admin/moderation", label: "Audit logs", icon: Shield, match: "prefix" },
  {
    href: "/admin/subscriptions",
    label: "Subscriptions",
    icon: CreditCard,
    match: "prefix",
  },
  {
    href: "/admin/fraud",
    label: "Fraud monitoring",
    icon: AlertTriangle,
    match: "prefix",
  },
  { href: "/admin/users", label: "Users", icon: Users, match: "prefix" },
];

function navActive(pathname: string, href: string, match: "exact" | "prefix") {
  if (match === "exact") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const sidebar = (
    <>
      <div className="flex h-14 items-center gap-2 border-b px-4">
        <PanelLeft className="size-4 text-muted-foreground" aria-hidden />
        <span className="font-heading font-semibold">Admin</span>
      </div>
      <nav className="flex flex-1 flex-col gap-0.5 p-2" aria-label="Admin">
        {links.map(({ href, label, icon: Icon, match }) => {
          const active = navActive(pathname, href, match);
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-muted font-medium text-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto border-t p-3">
        <Button
          variant="outline"
          size="sm"
          className="w-full"
          nativeButton={false}
          render={<Link href="/dashboard">Exit to app</Link>}
        />
      </div>
    </>
  );

  return (
    <div className="flex min-h-full flex-col md:flex-row">
      <header className="flex h-14 items-center justify-between border-b px-4 md:hidden">
        <span className="font-heading font-semibold">Admin console</span>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </Button>
      </header>

      {open ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r bg-background shadow-lg">
            <div className="flex justify-end border-b p-2">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                <X className="size-5" />
              </Button>
            </div>
            {sidebar}
          </aside>
        </div>
      ) : null}

      <aside className="sticky top-0 hidden h-[100dvh] w-56 shrink-0 flex-col border-r bg-muted/15 md:flex lg:w-60">
        {sidebar}
      </aside>

      <div className="min-w-0 flex-1">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</div>
      </div>
    </div>
  );
}
