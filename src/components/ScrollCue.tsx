"use client";

import { motion, useScroll, useTransform } from "framer-motion";

/** Animated "scroll" hint at the bottom of the hero; fades away once the page moves. */
export function ScrollCue() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 160], [1, 0]);

  return (
    <motion.div style={{ opacity }} className="hero-in absolute inset-x-0 bottom-6 hidden justify-center sm:flex [--d:1.3s]">
      <a href="#work" aria-label="Scroll to my projects" className="group flex flex-col items-center gap-2 text-sm text-muted transition hover:text-fg">
        <span className="relative h-10 w-6 rounded-full border border-muted/60 transition group-hover:border-path">
          <span className="scroll-dot absolute left-1/2 top-2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-path" />
        </span>
        Scroll
      </a>
    </motion.div>
  );
}
