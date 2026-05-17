const steps = [
  {
    step: "01",
    title: "Create a profile",
    body: "Resumes, portfolios, company pages, and recruiter seats plug into the same Nest-backed profile service.",
  },
  {
    step: "02",
    title: "Swipe matches",
    body: "Candidates shortlist roles; companies shortlist talent — the same motion layer, different data feeds.",
  },
  {
    step: "03",
    title: "Message & close",
    body: "Threads open from matches with real-time delivery when your gateway is online.",
  },
];

export function LandingHowItWorks() {
  return (
    <section className="border-y bg-muted/15 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-heading text-center text-3xl font-semibold tracking-tight sm:text-4xl">
          How it works
        </h2>
        <ol className="mt-12 grid gap-8 sm:grid-cols-3">
          {steps.map((s) => (
            <li key={s.step} className="relative rounded-xl border bg-card p-6 shadow-sm">
              <span className="font-heading text-muted-foreground text-xs font-semibold tracking-widest">
                {s.step}
              </span>
              <h3 className="mt-2 font-heading text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
