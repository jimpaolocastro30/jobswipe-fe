import Link from "next/link";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteJsonLd } from "@/components/seo/site-json-ld";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-full flex-col">
      <SiteJsonLd />
      <SiteHeader />
      <div className="flex flex-1 flex-col">{children}</div>
      <footer className="border-t py-8 text-center text-muted-foreground text-sm">
        <p>
          © {new Date().getFullYear()} JobSwipe ·{" "}
          <Link className="underline-offset-4 hover:underline" href="/pricing">
            Plans
          </Link>
        </p>
      </footer>
    </div>
  );
}
