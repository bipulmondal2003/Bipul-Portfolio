import { ArrowDownRight, Download } from "lucide-react";
import { availability, hero, roleWords, site } from "@/data/site";
import { FloatingShapes } from "./FloatingShapes";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { InteractiveName } from "./InteractiveName";
import { Magnetic } from "./motion/Magnetic";
import { Tilt } from "./motion/Tilt";
import { ParticleField } from "./ParticleField";
import { RotatingWords } from "./RotatingWords";
import { RouteGraph } from "./RouteGraph";
import { ScrollCue } from "./ScrollCue";
import { TechIcon } from "@/lib/icons";

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

const chips = [
  { name: "React", pos: "-left-3 top-[12%] sm:-left-8", z: 90, d: "0s" },
  { name: "Next.js", pos: "-right-2 top-[28%] sm:-right-8", z: 60, d: "-2s" },
  { name: "MongoDB", pos: "-left-2 bottom-[22%] sm:-left-10", z: 70, d: "-4s" },
  { name: "Node.js", pos: "-right-1 bottom-[8%] sm:-right-6", z: 100, d: "-6s" },
];

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-24 lg:pt-28">
      {/* Interactive background layers */}
      <ParticleField className="[mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
      <FloatingShapes />

      <div className="container-x relative z-10 grid items-center gap-14 lg:grid-cols-[1fr_1.02fr] lg:gap-8">
        <div>
          {availability.show && (
            <div
              className="hero-in inline-flex items-center gap-2.5 rounded-full border border-line/70 bg-surface/50 px-4 py-2 text-sm backdrop-blur"
              style={delay(0)}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="status-ping absolute inset-0 rounded-full bg-emerald-400/70" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              {availability.label}
            </div>
          )}

          <div className="mt-6">
            <InteractiveName lines={["Bipul", "Mondal"]} label={site.name} />
          </div>

          <div className="hero-in mt-8 font-display text-2xl font-semibold leading-tight sm:text-3xl" style={delay(0.3)}>
            <p>{site.role} building</p>
            <RotatingWords words={roleWords} />
          </div>

          <p className="hero-in mt-5 max-w-xl leading-relaxed text-muted" style={delay(0.42)}>
            {hero.intro}
          </p>

          <div className="hero-in mt-9 flex flex-wrap items-center gap-3" style={delay(0.54)}>
            <Magnetic>
              <a href="#work" className="btn-primary">
                View my projects <ArrowDownRight size={16} aria-hidden />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={site.resume} download="Bipul_Mondal_CV.pdf" className="btn-ghost">
                <Download size={16} aria-hidden /> Download resume
              </a>
            </Magnetic>
            <Magnetic strength={0.4}>
              <a href="#contact" className="btn !px-4 text-fg hover:text-path">
                Contact me
              </a>
            </Magnetic>
          </div>

          <div className="hero-in mt-8 flex items-center gap-3" style={delay(0.64)}>
            <Magnetic strength={0.45}>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bipul's GitHub profile (opens in a new tab)"
                className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/50 text-fg backdrop-blur transition hover:border-path/70 hover:text-path"
              >
                <GithubIcon />
              </a>
            </Magnetic>
            <Magnetic strength={0.45}>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bipul's LinkedIn profile (opens in a new tab)"
                className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/50 text-fg backdrop-blur transition hover:border-path/70 hover:text-path"
              >
                <LinkedinIcon />
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="hero-in relative" style={delay(0.35)}>
          <Tilt max={6} glare={false}>
            <RouteGraph />
            {/* Chips sit in front of the card; with a mouse they gain real depth as the card tilts */}
            {chips.map((c) => (
              <div
                key={c.name}
                className={`absolute hidden items-center gap-2 rounded-full border border-line/70 bg-surface/70 px-3.5 py-2 text-sm shadow-lg backdrop-blur-md sm:flex animate-float ${c.pos}`}
                style={{ transform: `translateZ(${c.z}px)`, animationDelay: c.d }}
              >
                <TechIcon name={c.name} size={16} className="text-path" />
                {c.name}
              </div>
            ))}
          </Tilt>
        </div>
      </div>

      <ScrollCue />
    </section>
  );
}
