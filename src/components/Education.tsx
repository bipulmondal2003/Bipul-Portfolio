import { ArrowUpRight, Award } from "lucide-react";
import { certificates, education, training } from "@/data/site";
import { Reveal } from "./motion/Reveal";
import { SplitText } from "./motion/SplitText";
import { Tilt } from "./motion/Tilt";

const year = (period: string) => period.match(/\d{4}/)?.[0] ?? "";

/** Editorial layout: oversized outlined years beside each school, certificates as tilting badges. */
export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="section-y">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-4 sm:mb-16 md:flex-row md:items-end md:justify-between">
          <SplitText
            id="education-title"
            text="Education & certificates"
            className="heading text-[clamp(2.75rem,8vw,5.5rem)]"
          />
          <p className="max-w-sm text-muted md:text-right">Each certificate opens the original file.</p>
        </div>

        <div className="grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <h3 className="heading text-2xl">Education</h3>
            <ul className="mt-5 divide-y divide-line/60 border-y border-line/60">
              {education.map((e, i) => (
                <Reveal as="li" key={e.school} delay={i * 0.06}>
                  <div className="group grid gap-x-8 gap-y-2 py-8 transition-colors sm:grid-cols-[9.5rem_1fr] sm:items-center">
                    <p
                      aria-hidden="true"
                      className="outline-text font-display text-5xl font-extrabold leading-none transition-all duration-500 group-hover:[-webkit-text-stroke:1px_rgb(var(--path))] sm:text-6xl"
                    >
                      {year(e.period)}
                    </p>
                    <div>
                      <p className="font-display text-xl font-semibold leading-snug sm:text-2xl">{e.school}</p>
                      <p className="mt-1 text-muted">{e.degree}</p>
                      <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                        <span>{e.period}</span>
                        <span className="rounded-full border border-path/40 bg-path/10 px-2.5 py-0.5 font-medium text-path">
                          {e.score}
                        </span>
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="heading text-2xl">Certificates</h3>
            <ul className="mt-5 grid gap-4">
              {certificates.map((c, i) => (
                <Reveal as="li" key={c.name} delay={i * 0.07}>
                  <Tilt max={6} className="glass gborder rounded-2xl">
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${c.name}, ${c.issuer}, ${c.date} (opens in a new tab)`}
                      className="group flex items-center gap-4 p-5"
                    >
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-path/20 to-pin/20 text-path">
                        <Award size={22} aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium leading-snug transition group-hover:text-path">{c.name}</span>
                        <span className="text-sm text-muted">
                          {c.issuer}, {c.date}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={18}
                        aria-hidden
                        className="shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-path"
                      />
                    </a>
                  </Tilt>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.1} className="mt-8">
              <h3 className="heading text-2xl">Training</h3>
              <Tilt max={4} className="glass gborder mt-5 rounded-2xl p-6">
                <p className="font-display text-lg font-semibold leading-snug">{training.name}</p>
                <p className="mt-1 text-sm text-muted">{training.period}</p>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{training.summary}</p>
                <a
                  href={training.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link mt-4 inline-flex items-center gap-1 text-sm"
                >
                  View certificate <ArrowUpRight size={14} aria-hidden />
                </a>
              </Tilt>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
