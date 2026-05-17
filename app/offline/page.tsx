import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Offline",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center gap-6 bg-muted/30 px-6 py-16 text-center">
      <div className="max-w-md space-y-2">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          You are offline
        </h1>
        <p className="text-muted-foreground text-sm leading-relaxed">
          JobSwipe needs a network connection for live swipe data, messaging, and
          billing. Cached marketing pages may still be available once the service
          worker has warmed.
        </p>
      </div>
      <Button nativeButton={false} render={<Link href="/">Try again</Link>} />
    </div>
  );
}
