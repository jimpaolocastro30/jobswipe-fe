import Link from "next/link";
import {
  CreditCard,
  LayoutGrid,
  MessageCircle,
  Sparkles,
  Settings,
  UserSearch,
} from "lucide-react";

import { LogoutButton } from "@/components/auth/logout-button";
import { NotificationsMenu } from "@/components/notifications/notifications-menu";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "Home", icon: LayoutGrid },
  { href: "/swipe", label: "Swipe", icon: Sparkles },
  { href: "/messages", label: "Messages", icon: MessageCircle },
  { href: "/billing", label: "Billing", icon: CreditCard },
  { href: "/recruiter", label: "Recruiter", icon: UserSearch },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-full flex-col pb-20 md:pb-0">
      <header className="border-b bg-background/90 px-4 py-3 backdrop-blur md:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <Link href="/dashboard" className="shrink-0 font-heading font-bold tracking-tight">
            <span className="text-brand-blue">Job</span>
            <span className="bg-gradient-to-r from-brand-magenta to-brand-coral bg-clip-text text-transparent">
              Swipe
            </span>
          </Link>
          <div className="flex items-center gap-1 md:hidden">
            <NotificationsMenu />
            <LogoutButton />
          </div>
          <nav className="hidden gap-0.5 overflow-x-auto md:flex md:items-center md:justify-end">
            {items.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="shrink-0 rounded-lg px-2.5 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground lg:px-3"
              >
                {label}
              </Link>
            ))}
            <NotificationsMenu />
            <LogoutButton />
          </nav>
        </div>
      </header>
      <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 md:px-6">
        {children}
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-50 flex overflow-x-auto border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        {items.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex min-w-[4.25rem] shrink-0 flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] text-muted-foreground sm:text-xs",
              "hover:text-foreground",
            )}
          >
            <Icon className="size-5" aria-hidden />
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
