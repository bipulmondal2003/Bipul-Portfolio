import { GraduationCap, Repeat2, Rocket, Telescope } from "lucide-react";
import { about } from "@/data/site";
import { CountUp } from "./motion/CountUp";
import { Reveal } from "./motion/Reveal";
import { SplitText } from "./motion/SplitText";
import { Tilt } from "./motion/Tilt";

const principleIcons = [Repeat2, Rocket, Telescope];

function Tile({
  className = "",
  delay = 0,
  children,
  inner = "",
}: {
  className?: string;
  delay?: number;
  children: React.ReactNode;
  inner?: string;
}) {
  return (
    <Reveal delay={delay} className={className}>
      <Tilt max={4} className={`glass gborder h-full overflow-hidden rounded-3xl p-6 sm:p-8 ${inner}`}>
        {children}
      </Tilt>
    </Reveal>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y">
      <div className="container-x">
        <div className="mb-12 sm:mb-16">
          <SplitText
            id="about-title"
            text="A student who ships."
            className="heading text-[clamp(2.75rem,8vw,5.5rem)]"
          />
        </div>

        <div className="grid gap-4 sm:gap-5 lg:grid-cols-12">
          {/* Story */}
          <Tile className="lg:col-span-7 lg:row-span-2" inner="flex flex-col justify-between gap-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-path/20 blur-3xl"
            />
            <div className="relative">
              <h3 className="heading text-3xl sm:text-4xl">{about.heading}</h3>
              <p className="mt-5 leading-relaxed text-fg/90">{about.intro}</p>
              <p className="mt-4 leading-relaxed text-muted">{about.focus}</p>
            </div>
            <ul className="relative flex flex-wrap gap-2" aria-label="Interests">
              {about.interests.map((interest, i) => (
                <li
                  key={interest}
                  className="animate-float rounded-full border border-line bg-bg/40 px-3.5 py-1.5 text-sm"
                  style={{ animationDelay: `${-i * 1.1}s`, animationDuration: `${6 + (i % 3)}s` }}
                >
                  {interest}
                </li>
              ))}
            </ul>
          </Tile>

          {/* Education */}
          <Tile className="lg:col-span-5" delay={0.08}>
            <div className="flex items-start justify-between gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-path to-pin text-on">
                <GraduationCap size={22} aria-hidden />
              </span>
              <span className="rounded-full border border-path/40 bg-path/10 px-3 py-1 text-sm font-medium text-path">
                {about.education.score}
              </span>
            </div>
            <h3 className="heading mt-6 text-2xl">{about.education.school}</h3>
            <p className="mt-1 text-muted">{about.education.degree}</p>
            <p className="mt-1 text-sm text-muted">{about.education.period}</p>
            <p className="mt-5 border-t border-line/60 pt-4 text-sm text-muted">{about.education.previous}</p>
          </Tile>

          {/* Stats: only numbers that appear in the CV */}
          <div className="grid gap-4 sm:grid-cols-3 sm:gap-5 lg:col-span-5">
            {about.stats.slice(0, 1).map((s) => (
              <Tile key={s.label} className="sm:col-span-3" delay={0.14} inner="flex items-end gap-5">
                <p className="heading bg-gradient-to-br from-glow via-path to-pin bg-clip-text text-6xl text-transparent sm:text-7xl">
                  <CountUp to={s.value} suffix={s.suffix} />
                </p>
                <div className="pb-2">
                  <p className="font-medium leading-snug">{s.label}</p>
                  <p className="mt-0.5 text-sm text-muted">{s.detail}</p>
                </div>
              </Tile>
            ))}
            {about.stats.slice(1).map((s, i) => (
              <Tile key={s.label} className="sm:col-span-3 lg:col-span-3" delay={0.2 + i * 0.06} inner="!p-5 sm:!p-6">
                <p className="heading bg-gradient-to-br from-pin to-glow bg-clip-text text-5xl text-transparent">
                  <CountUp to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm font-medium leading-snug">{s.label}</p>
                <p className="mt-0.5 text-xs text-muted">{s.detail}</p>
              </Tile>
            ))}
          </div>

          {/* Philosophy */}
          <Tile className="lg:col-span-8" delay={0.1}>
            <h3 className="heading text-2xl sm:text-3xl">How I work</h3>
            <ul className="mt-6 grid gap-6 sm:grid-cols-3">
              {about.philosophy.map((p, i) => {
                const Icon = principleIcons[i % principleIcons.length];
                return (
                  <li key={p.title}>
                    <Icon size={22} aria-hidden className="text-path" />
                    <p className="mt-3 font-display text-lg font-semibold leading-snug">{p.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
                  </li>
                );
              })}
            </ul>
          </Tile>

          {/* Goal: the one filled tile */}
          <Reveal delay={0.16} className="lg:col-span-4">
            <Tilt
              max={4}
              className="gborder h-full overflow-hidden rounded-3xl bg-gradient-to-br from-path via-pin to-path p-6 text-on sm:p-8"
            >
              <p className="text-sm font-medium opacity-80">Where I&apos;m headed</p>
              <p className="mt-4 font-display text-xl font-semibold leading-snug sm:text-2xl">{about.goal}</p>
            </Tilt>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
