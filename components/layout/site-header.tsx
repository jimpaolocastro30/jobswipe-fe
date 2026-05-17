import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/login", label: "Sign in" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="font-heading text-lg font-bold tracking-tight">
          <span className="text-brand-blue">Job</span>
          <span className="bg-gradient-to-r from-brand-magenta to-brand-coral bg-clip-text text-transparent">
            Swipe
          </span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/swipe"
            className={cn(
              buttonVariants({ variant: "default", size: "sm" }),
              "bg-brand-blue shadow-md shadow-brand-blue/20 hover:bg-brand-blue/90",
            )}
          >
            Try swipe
          </Link>
        </nav>
      </div>
    </header>
  );
}
