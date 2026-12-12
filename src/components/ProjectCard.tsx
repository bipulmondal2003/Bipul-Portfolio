"use client";

import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/data/site";
import { hasIcon, TechIcon } from "@/lib/icons";
import { GithubIcon } from "./Icons";
import { Magnetic } from "./motion/Magnetic";
import { Reveal } from "./motion/Reveal";
import { Tilt } from "./motion/Tilt";
import { ProjectDiagram } from "./ProjectDiagram";

type Variant = "feature" | "wide" | "compact";

/** Diagram (or a real screenshot, if one is set) inside a tilting frame. */
function Preview({ project }: { project: Project }) {
  return (
    <Tilt max={5} className="group/preview">
      <div className="relative overflow-hidden rounded-2xl border border-line/60 bg-bg/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgb(var(--g1)/0.28),transparent_62%)] opacity-70 transition duration-700 group-hover/preview:opacity-100"
        />
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="relative h-auto w-full transition duration-700 ease-out group-hover/preview:scale-[1.06]"
          />
        ) : (
          <div className="relative p-4 transition duration-700 ease-out group-hover/preview:scale-[1.03] sm:p-6">
            <ProjectDiagram id={project.id} />
          </div>
        )}
      </div>
    </Tilt>
  );
}

function Links({ project }: { project: Project }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <Magnetic>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost"
          aria-label={`View ${project.name} source code on GitHub (opens in a new tab)`}
        >
          <GithubIcon size={16} /> View code
        </a>
      </Magnetic>
      {project.live && (
        <Magnetic>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            aria-label={`Open the live ${project.name} app (opens in a new tab)`}
          >
            Try the live app <ArrowUpRight size={16} aria-hidden />
          </a>
        </Magnetic>
      )}
    </div>
  );
}

function Stack({ project }: { project: Project }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
      {project.stack.map((s) => (
        <li key={s} className="flex items-center gap-1.5 rounded-full border border-line bg-bg/30 px-3 py-1.5 text-xs text-muted">
          {hasIcon(s) && <TechIcon name={s} size={13} className="text-path" />}
          {s}
        </li>
      ))}
    </ul>
  );
}

export function ProjectCard({ project, variant, className = "" }: { project: Project; variant: Variant; className?: string }) {
  const accent = {
    "--g1": `var(--${project.accent[0]})`,
    "--g2": `var(--${project.accent[1]})`,
  } as React.CSSProperties;
  const title = project.name.replace("Ride-Sharing", "Ride‑Sharing");

  const header = (
    <>
      <p className="text-sm text-muted">{project.period}</p>
      <h3
        className={`heading mt-2 ${variant === "feature" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl"}`}
      >
        {title}
      </h3>
      <div
        aria-hidden="true"
        className="mt-4 h-[3px] w-16 rounded-full bg-gradient-to-r from-[rgb(var(--g1))] to-[rgb(var(--g2))] transition-all duration-500 group-hover:w-28"
      />
      <p className="mt-5 leading-relaxed text-muted">{project.summary}</p>
    </>
  );

  if (variant === "feature") {
    return (
      <Reveal className={className}>
        <article
          style={accent}
          className="glass gborder group grid gap-8 overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-12"
        >
          <div>
            {header}
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3 rounded-2xl border border-line/60 bg-bg/30 p-4 text-sm leading-relaxed">
                  <Check size={16} aria-hidden className="mt-0.5 shrink-0 text-[rgb(var(--g1))]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Stack project={project} />
            <Links project={project} />
          </div>
          <Preview project={project} />
        </article>
      </Reveal>
    );
  }

  return (
    <Reveal className={className}>
      <article
        style={accent}
        className="glass gborder group flex h-full flex-col gap-8 overflow-hidden rounded-[2rem] p-6 sm:p-8"
      >
        <Preview project={project} />
        <div className="flex flex-1 flex-col">
          {header}
          <ul className="mt-6 space-y-3">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3 text-[0.95rem] leading-relaxed">
                <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-[rgb(var(--g1))]" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <Stack project={project} />
          <div className="mt-auto">
            <Links project={project} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}
