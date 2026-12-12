"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { useEffect, useState } from "react";

/**
 * Cycles through the things Bipul builds. The full list is always available to
 * screen readers, and the rotation stops for reduced-motion visitors.
 */
export function RotatingWords({ words }: { words: string[] }) {
  const reduce = useReducedMotionSafe();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, [reduce, words.length]);

  return (
    <span className="relative block h-[1.35em] overflow-hidden">
      <span className="sr-only">{words.join(", ")}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[index]}
          aria-hidden="true"
          initial={{ y: "70%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-70%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 0.9, 0.2, 1] }}
          className="absolute inset-x-0 top-0 block whitespace-nowrap bg-gradient-to-r from-path via-pin to-glow bg-clip-text pb-[0.1em] text-transparent"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
