const logos = ["Northwind", "Aurora", "Signal", "Vertex", "Lumen"];

export function LandingSocialProof() {
  return (
    <section className="border-b bg-muted/20 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-center text-muted-foreground text-sm">
          Built for teams hiring globally and talent working across time zones
        </p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-70">
          {logos.map((name) => (
            <li
              key={name}
              className="font-heading text-foreground/80 text-sm font-semibold tracking-wide"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
