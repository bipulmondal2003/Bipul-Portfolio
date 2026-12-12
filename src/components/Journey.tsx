"use client";

import { motion, useInView, useScroll, useSpring } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { Award, BookOpen, GraduationCap, Hammer, type LucideIcon } from "lucide-react";
import { useRef } from "react";
import { journey, type JourneyItem } from "@/data/site";
import { SplitText } from "./motion/SplitText";

const kindIcon: Record<JourneyItem["kind"], LucideIcon> = {
  education: GraduationCap,
  cert: Award,
  project: Hammer,
  training: BookOpen,
};

function Card({ item, align }: { item: JourneyItem; align: "left" | "right" }) {
  return (
    <div className={`glass rounded-2xl p-5 ${align === "left" ? "md:text-right" : ""}`}>
      <p className="text-sm text-muted">{item.date}</p>
      <h3 className="mt-1 font-display text-lg font-semibold leading-snug sm:text-xl">{item.title}</h3>
      <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{item.detail}</p>
    </div>
  );
}

function Row({ item, index }: { item: JourneyItem; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotionSafe();
  const lit = useInView(ref, { margin: "-42% 0px -42% 0px", once: true });
  const Icon = kindIcon[item.kind];
  const left = index % 2 === 0; // desktop: even rows put the card on the left

  return (
    <motion.li
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
      className="relative pl-14 md:grid md:grid-cols-[1fr_3.5rem_1fr] md:items-center md:pl-0"
    >
      {/* Mobile: one column, card beside the node */}
      <div className="md:hidden">
        <Card item={item} align="right" />
      </div>

      {/* Desktop: left cell, node on the line, right cell. Rows alternate sides. */}
      <div className="hidden md:block">{left && <Card item={item} align="left" />}</div>

      {/* Node on the line: fills with colour once the row reaches the middle of the screen */}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-4 grid h-10 w-10 place-items-center rounded-full border-2 transition-all duration-700 md:static md:justify-self-center ${
          lit
            ? "border-transparent bg-gradient-to-br from-path to-pin text-on shadow-[0_0_28px_rgb(var(--path)/0.55)]"
            : "border-line bg-bg text-muted"
        }`}
      >
        <Icon size={17} />
      </span>

      <div className="hidden md:block">{!left && <Card item={item} align="right" />}</div>
    </motion.li>
  );
}

export function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <section id="journey" aria-labelledby="journey-title" className="section-y">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-4 sm:mb-16 md:flex-row md:items-end md:justify-between">
          <SplitText id="journey-title" text="The journey so far" className="heading text-[clamp(2.75rem,8vw,5.5rem)]" />
          <p className="max-w-sm text-muted md:text-right">
            From school to the projects above, in the order it happened. No work experience yet: this is the real path.
          </p>
        </div>

        <div className="relative">
          {/* Track, and the gradient line that fills as you scroll */}
          <div aria-hidden="true" className="absolute bottom-4 left-5 top-4 w-px bg-line md:left-1/2" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reduce ? 1 : progress }}
            className="absolute bottom-4 left-5 top-4 w-px origin-top bg-gradient-to-b from-glow via-path to-pin md:left-1/2"
          />

          <ol ref={listRef} className="space-y-8 md:space-y-6">
            {journey.map((item, i) => (
              <Row key={item.date + item.title} item={item} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
