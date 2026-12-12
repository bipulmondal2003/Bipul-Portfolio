"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";
import { useFinePointer } from "@/lib/useFinePointer";

/** Soft light that follows the mouse across the whole page. Desktop pointers only. */
export function Spotlight() {
  const enabled = useFinePointer();
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 90, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 90, damping: 22, mass: 0.6 });
  const background = useMotionTemplate`radial-gradient(520px circle at ${sx}px ${sy}px, rgb(var(--path) / 0.13), rgb(var(--pin) / 0.05) 45%, transparent 70%)`;

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [enabled, x, y]);

  if (!enabled) return null;
  return <motion.div aria-hidden="true" style={{ background }} className="pointer-events-none fixed inset-0 z-[1]" />;
}
