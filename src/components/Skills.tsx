"use client";

import { LayoutGroup, motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useState } from "react";
import { otherSkills, projectNames, skillGroups, type ProjectId } from "@/data/site";
import { TechIcon } from "@/lib/icons";
import { Reveal } from "./motion/Reveal";
import { SplitText } from "./motion/SplitText";

type Filter = "all" | ProjectId | "dsa";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "rag", label: "Chat with your Document" },
  { id: "rideshare", label: "Ride-Sharing" },
  { id: "analyzer", label: "Performance Analyzer" },
  { id: "dsa", label: "DSA boot camp" },
];

const idleHint = "Choose a project to light up its stack, or hover a skill to see where I've used it.";

function SkillTile({
  name,
  usedIn,
  dimmed,
  onHover,
}: {
  name: string;
  usedIn: Filter[];
  dimmed: boolean;
  onHover: (text: string | null) => void;
}) {
  const where = usedIn.length ? usedIn.map((u) => projectNames[u as ProjectId | "dsa"]).join(", ") : "";
  const text = where ? `${name}: used in ${where}.` : `${name}: listed on my CV.`;

  return (
    <li>
      <div
        tabIndex={0}
        onPointerEnter={() => onHover(text)}
        onPointerLeave={() => onHover(null)}
        onFocus={() => onHover(text)}
        onBlur={() => onHover(null)}
        className={`group flex items-center gap-3 rounded-2xl border px-3.5 py-3 transition duration-300 ${
          dimmed
            ? "scale-[0.97] border-line/40 opacity-30 grayscale"
            : "border-line/70 bg-bg/40 hover:-translate-y-0.5 hover:border-path/60 hover:bg-path/[0.07]"
        }`}
      >
        <TechIcon
          name={name}
          size={22}
          className="shrink-0 text-muted transition duration-300 group-hover:rotate-[-8deg] group-hover:scale-125 group-hover:text-path"
        />
        <span className="text-sm leading-tight">{name}</span>
        <span className="sr-only">. {text}</span>
      </div>
    </li>
  );
}

export function Skills() {
  const reduce = useReducedMotionSafe();
  const [filter, setFilter] = useState<Filter>("all");
  const [hint, setHint] = useState<string | null>(null);

  const matches = (usedIn: Filter[]) => filter === "all" || usedIn.includes(filter);

  return (
    <section id="skills" aria-labelledby="skills-title" className="section-y">
      <div className="container-x">
        <div className="mb-10 flex flex-col gap-4 sm:mb-12 md:flex-row md:items-end md:justify-between">
          <SplitText id="skills-title" text="What I build with" className="heading text-[clamp(2.75rem,8vw,5.5rem)]" />
          <p className="max-w-sm text-muted md:text-right">
            Every skill here comes from a project or course on my CV. Filter by project to see its stack.
          </p>
        </div>

        {/* Project filter */}
        <LayoutGroup>
          <div role="group" aria-label="Filter skills by project" className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const on = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(f.id)}
                  className={`relative rounded-full border px-4 py-2 text-sm transition-colors ${
                    on ? "border-transparent text-on" : "border-line bg-surface/40 text-muted hover:text-fg"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="skill-filter"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-path to-pin"
                    />
                  )}
                  <span className="relative">{f.label}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        <p aria-live="polite" className="mt-5 min-h-6 text-sm text-muted">
          {hint ?? idleHint}
        </p>

        <div className="mt-6 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.title} delay={(gi % 3) * 0.07}>
              <div className="glass h-full rounded-3xl p-5 sm:p-6">
                <h3 className="heading text-xl">{group.title}</h3>
                <ul className="mt-4 grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
                  {group.skills.map((skill) => (
                    <SkillTile
                      key={skill.name}
                      name={skill.name}
                      usedIn={skill.usedIn}
                      dimmed={!matches(skill.usedIn)}
                      onHover={setHint}
                    />
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}

          <Reveal className="md:col-span-2 lg:col-span-3" delay={0.1}>
            <div className="glass rounded-3xl p-5 sm:p-6">
              <h3 className="heading text-xl">Also on my CV</h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                {otherSkills.map((name) => (
                  <SkillTile key={name} name={name} usedIn={[]} dimmed={filter !== "all"} onHover={setHint} />
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
