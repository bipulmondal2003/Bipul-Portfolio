import { ArrowUpRight } from "lucide-react";
import { certificates, education, training } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="section-y">
      <div className="container-x">
        <SectionHeading
          id="education-title"
          title="Education and certificates"
          note="Each certificate opens the original file."
        />

        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <h3 className="heading text-2xl">Education</h3>
            <ul className="mt-4 divide-y divide-line/70 border-y border-line/70">
              {education.map((e) => (
                <li key={e.school} className="grid gap-1 py-6 sm:grid-cols-[1fr_auto] sm:gap-8">
                  <div>
                    <p className="font-display text-xl font-semibold">{e.school}</p>
                    <p className="mt-1 text-muted">{e.degree}</p>
                    <p className="text-sm text-muted">{e.place}</p>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-sm text-muted">{e.period}</p>
                    <p className="mt-1 font-medium text-path">{e.score}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-12">
            <div>
              <h3 className="heading text-2xl">Certificates</h3>
              <ul className="mt-4 divide-y divide-line/70 border-y border-line/70">
                {certificates.map((c) => (
                  <li key={c.name}>
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${c.name}, ${c.issuer}, ${c.date} (opens in a new tab)`}
                      className="group flex items-start justify-between gap-4 py-5"
                    >
                      <span>
                        <span className="block font-medium transition group-hover:text-path">{c.name}</span>
                        <span className="text-sm text-muted">
                          {c.issuer}, {c.date}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={18}
                        aria-hidden
                        className="mt-1 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-path"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="heading text-2xl">Training</h3>
              <div className="glass mt-4 rounded-2xl p-6">
                <p className="font-display text-lg font-semibold">{training.name}</p>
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
