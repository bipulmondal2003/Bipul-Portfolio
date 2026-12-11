"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { journey } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <section id="journey" aria-labelledby="journey-title" className="section-y">
      <div className="container-x">
        <SectionHeading
          id="journey-title"
          title="Journey"
          note="From school to the projects above, in the order it happened. No work experience yet; this is the real path."
        />

        <div className="relative">
          {/* Track and the line that fills as you scroll */}
          <div aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-line md:left-[11.5rem]" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reduce ? 1 : progress }}
            className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-path to-pin md:left-[11.5rem]"
          />

          <ol ref={ref} className="space-y-10">
            {journey.map((item) => (
              <li key={item.date + item.title} className="relative pl-9 md:grid md:grid-cols-[11rem_1fr] md:gap-12 md:pl-0">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[0.4rem] h-[15px] w-[15px] rounded-full border-2 border-path bg-bg md:left-[calc(11.5rem-7px)]"
                />
                <p className="text-sm text-muted md:pr-5 md:pt-1 md:text-right">{item.date}</p>
                <div className="md:pl-6">
                  <h3 className="font-display text-xl font-semibold leading-snug">{item.title}</h3>
                  <p className="mt-1 text-muted">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
