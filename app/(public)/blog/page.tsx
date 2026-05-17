export const revalidate = 3600;

export default function BlogIndexPage() {
  return (
    <main className="mx-auto max-w-3xl flex-1 px-4 py-12 sm:px-6">
      <h1 className="font-heading text-3xl font-semibold tracking-tight">
        Blog
      </h1>
      <p className="mt-2 text-muted-foreground">
        ISR-friendly shell (`revalidate = 3600`). Replace with MDX or headless
        CMS routes when content is available.
      </p>
    </main>
  );
}
