/** Skip link: first tab stop; moves focus into the main app region. */
export function SkipToContent() {
  return (
    <a
      href="#content-skip-target"
      className="sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:m-0 focus:inline-flex focus:h-auto focus:w-auto focus:overflow-visible focus:whitespace-normal focus:rounded-md focus:border focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring"
    >
      Skip to main content
    </a>
  );
}
