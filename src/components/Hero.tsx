import { Download } from "lucide-react";
import { hero, site } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { RouteGraph } from "./RouteGraph";

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center pb-16 pt-28 sm:pt-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-8">
        <div>
          <p className="hero-in text-base text-muted sm:text-lg" style={delay(0)}>
            {site.role}
          </p>
          <h1
            className="display-name hero-in mt-3 text-[clamp(4.75rem,15vw,9.5rem)]"
            style={delay(0.08)}
          >
            Bipul
            <br />
            Mondal
          </h1>
          <p
            className="hero-in mt-8 max-w-xl font-display text-2xl font-semibold leading-snug sm:text-3xl"
            style={delay(0.22)}
          >
            {hero.headline}
          </p>
          <p className="hero-in mt-5 max-w-xl leading-relaxed text-muted" style={delay(0.34)}>
            {hero.intro}
          </p>

          <div className="hero-in mt-9 flex flex-wrap items-center gap-3" style={delay(0.46)}>
            <a href="#work" className="btn-primary">
              View my projects
            </a>
            <a href={site.resume} download="Bipul_Mondal_CV.pdf" className="btn-ghost">
              <Download size={16} aria-hidden /> Download resume
            </a>
            <a href="#contact" className="btn !px-3 text-fg hover:text-path">
              Contact me
            </a>
          </div>

          <div className="hero-in mt-8 flex items-center gap-3" style={delay(0.56)}>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Bipul's GitHub profile (opens in a new tab)"
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/40 text-fg transition hover:border-path/70 hover:text-path"
            >
              <GithubIcon />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Bipul's LinkedIn profile (opens in a new tab)"
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/40 text-fg transition hover:border-path/70 hover:text-path"
            >
              <LinkedinIcon />
            </a>
          </div>
        </div>

        <div className="hero-in" style={delay(0.3)}>
          <RouteGraph />
        </div>
      </div>
    </section>
  );
}
