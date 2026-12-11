import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/site";
import { GithubIcon } from "./Icons";
import { ProjectDiagram } from "./ProjectDiagram";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="section-y">
      <div className="container-x">
        <SectionHeading
          id="work-title"
          title="Selected work"
          note="Three projects with their code on GitHub. Two are live, so you can try them."
        />

        <div className="flex flex-col gap-8 sm:gap-10">
          {projects.map((p, i) => (
            <article
              key={p.id}
              className="glass group relative grid gap-8 overflow-hidden rounded-[2rem] p-6 transition-colors duration-300 hover:border-path/50 sm:p-10 lg:grid-cols-[1fr_1.12fr] lg:gap-10"
            >
              {/* Faint top highlight that brightens on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-path/0 to-transparent transition-all duration-500 group-hover:via-path/80"
              />

              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <p className="text-sm text-muted">{p.period}</p>
                <h3 className="heading mt-2 text-3xl sm:text-4xl">{p.name.replace("Ride-Sharing", "Ride‑Sharing")}</h3>
                <p className="mt-4 leading-relaxed text-muted">{p.summary}</p>

                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[0.95rem] leading-relaxed">
                      <span aria-hidden="true" className="mt-[0.6em] h-px w-4 shrink-0 bg-path" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${p.name} technologies`}>
                  {p.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-line px-3 py-1 text-xs text-muted transition group-hover:border-line"
                    >
                      {s}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                    aria-label={`View ${p.name} source code on GitHub (opens in a new tab)`}
                  >
                    <GithubIcon size={16} /> View code
                  </a>
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      aria-label={`Open the live ${p.name} app (opens in a new tab)`}
                    >
                      Try the live app <ArrowUpRight size={16} aria-hidden />
                    </a>
                  )}
                </div>
              </div>

              <div
                className={`rounded-2xl border border-line/60 bg-bg/40 p-4 sm:p-5 lg:self-center ${
                  i % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <ProjectDiagram id={p.id} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
