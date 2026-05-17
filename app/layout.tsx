import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { SkipToContent } from "@/components/a11y/skip-to-content";
import { ServiceWorkerRegister } from "@/components/pwa/service-worker-register";
import { AppProviders } from "@/components/providers/app-providers";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3003";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1a4d8c" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(site),
  applicationName: "JobSwipe",
  title: {
    default: "JobSwipe — Swipe-based freelance & hiring",
    template: "%s · JobSwipe",
  },
  description:
    "Mobile-first Next.js platform for freelancers, job seekers, companies, and recruiters with Tinder-style matching.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "JobSwipe",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [{ url: "/icons/pwa-icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icons/pwa-icon.svg", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "JobSwipe",
    title: "JobSwipe",
    description:
      "AI-assisted matching, dashboards, messaging, and billing — optimized for Vercel.",
    url: site,
  },
  twitter: {
    card: "summary_large_image",
    title: "JobSwipe",
    description:
      "Swipe-based hiring and freelancing: dashboards, messaging, and billing in one platform.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SkipToContent />
        <AppProviders>
          <div
            id="content-skip-target"
            tabIndex={-1}
            className="flex min-h-full flex-1 flex-col outline-none"
          >
            {children}
          </div>
        </AppProviders>
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
