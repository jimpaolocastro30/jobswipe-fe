"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const sub = [
  { href: "/recruiter", label: "Hub", exact: true },
  { href: "/recruiter/applications", label: "Applications" },
  { href: "/recruiter/shortlists", label: "Shortlists" },
  { href: "/recruiter/searches", label: "Saved searches" },
  { href: "/recruiter/clients", label: "Clients" },
];

export function RecruiterSubnav() {
  const pathname = usePathname();

  return (
    <nav
      className="-mx-1 flex gap-1 overflow-x-auto pb-1"
      aria-label="Recruiter tools"
    >
      {sub.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "shrink-0 rounded-lg px-3 py-2 text-sm transition-colors",
              active
                ? "bg-muted font-medium text-foreground"
                : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
