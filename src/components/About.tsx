import { about } from "@/data/site";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div>
          <h2 id="about-title" className="heading text-[clamp(2.5rem,6vw,4.25rem)] lg:sticky lg:top-28">
            {about.heading}
          </h2>
        </div>

        <div>
          <div className="space-y-5 text-[1.05rem] leading-relaxed text-muted">
            {about.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? "text-fg" : undefined}>
                {p}
              </p>
            ))}
          </div>

          <dl className="mt-10 divide-y divide-line/70 border-y border-line/70">
            {about.facts.map((f) => (
              <div key={f.label} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="text-sm text-muted">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
