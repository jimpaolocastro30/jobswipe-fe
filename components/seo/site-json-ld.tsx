const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3003";

/** JSON-LD for public marketing pages (Phase 4 SEO). */
export function SiteJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}#organization`,
        name: "JobSwipe",
        url: siteUrl,
        description:
          "Swipe-based freelance and hiring platform with dashboards, messaging, and billing.",
      },
      {
        "@type": "WebSite",
        name: "JobSwipe",
        url: siteUrl,
        publisher: { "@id": `${siteUrl}#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${siteUrl}/swipe?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd),
      }}
    />
  );
}
