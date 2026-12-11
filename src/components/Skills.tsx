"use client";

import { motion, useReducedMotion } from "framer-motion";
import { otherSkills, projectNames, skillGroups, type Skill } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

const PROJECT_TOTAL = 3;

function SkillRow({ skill, index }: { skill: Skill; index: number }) {
  const reduce = useReducedMotion();
  const projectCount = skill.usedIn.filter((u) => u !== "dsa").length;
  const inBootcamp = skill.usedIn.includes("dsa");
  const where = skill.usedIn.map((u) => projectNames[u]).join(", ");

  return (
    <li className="flex items-center justify-between gap-4 py-2.5" title={`Used in: ${where}`}>
      <span>
        {skill.name}
        <span className="sr-only">. Used in {where}.</span>
      </span>
      {/* The wrapper is observed (it keeps its size); the bars inside scale in. */}
      <motion.span
        aria-hidden="true"
        className="flex shrink-0 items-center gap-1.5"
        initial={reduce ? "show" : "hidden"}
        whileInView="show"
        viewport={{ once: true, margin: "-40px" }}
      >
        {Array.from({ length: PROJECT_TOTAL }).map((_, i) => (
          <span key={i} className="relative h-1.5 w-6 overflow-hidden rounded-full bg-line/80">
            {i < projectCount && (
              <motion.span
                className="absolute inset-0 origin-left rounded-full bg-path"
                variants={{
                  hidden: { scaleX: 0 },
                  show: {
                    scaleX: 1,
                    transition: { duration: 0.6, delay: 0.1 + index * 0.06 + i * 0.12, ease: "easeOut" },
                  },
                }}
              />
            )}
          </span>
        ))}
        {inBootcamp && <span className="ml-1 h-2 w-2 rounded-full bg-pin" />}
      </motion.span>
    </li>
  );
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-y">
      <div className="container-x">
        <SectionHeading
          id="skills-title"
          title="What I work with"
          note="Each bar is a project that uses the skill, not a self-rating. The amber dot marks the DSA boot camp."
        />

        <div className="grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="heading text-xl">{group.title}</h3>
              <ul className="mt-3 divide-y divide-line/60 border-t border-line/60">
                {group.skills.map((s, i) => (
                  <SkillRow key={s.name} skill={s} index={i} />
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-line/60 pt-8">
          <h3 className="heading text-xl">Also on my CV</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {otherSkills.map((s) => (
              <li key={s} className="rounded-full border border-line px-3.5 py-1.5 text-sm text-muted">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
