"use client";

import { motion } from "framer-motion";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

/**
 * Word-by-word text reveal for headings: each word slides up from behind a
 * mask when the heading scrolls into view. The full text stays available to
 * screen readers through aria-label.
 */
export function SplitText({
  text,
  className,
  as: Tag = "h2",
  id,
  delay = 0,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  id?: string;
  delay?: number;
}) {
  const reduce = useReducedMotionSafe();
  const words = text.split(" ");

  return (
    <Tag id={id} aria-label={text} className={className}>
      {words.map((word, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: "110%", rotate: 4 }}
            whileInView={{ y: "0%", rotate: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85, delay: delay + i * 0.07, ease: [0.16, 0.9, 0.2, 1] }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
