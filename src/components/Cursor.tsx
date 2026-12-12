"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useFinePointer } from "@/lib/useFinePointer";

/**
 * A precise dot plus a softly trailing ring that expands over anything
 * clickable. Mouse pointers only, never with reduced motion. The native cursor
 * stays visible, so nothing depends on this component.
 */
export function Cursor() {
  const enabled = useFinePointer();
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const dotX = useSpring(x, { stiffness: 900, damping: 50, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 900, damping: 50, mass: 0.2 });
  const ringX = useSpring(x, { stiffness: 190, damping: 20, mass: 0.55 });
  const ringY = useSpring(y, { stiffness: 190, damping: 20, mass: 0.55 });

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as Element | null;
      setActive(Boolean(t?.closest("a, button, [role='button'], input, textarea, label, summary")));
    };
    const leave = () => {
      x.set(-100);
      y.set(-100);
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true">
      <motion.div style={{ x: ringX, y: ringY }} className="pointer-events-none fixed left-0 top-0 z-[95]">
        <motion.div
          animate={{ scale: pressed ? 0.8 : active ? 2 : 1, opacity: active ? 0.85 : 0.55 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          className="-ml-[17px] -mt-[17px] h-[34px] w-[34px] rounded-full border border-path bg-path/[0.08]"
        />
      </motion.div>
      <motion.div style={{ x: dotX, y: dotY }} className="pointer-events-none fixed left-0 top-0 z-[96]">
        <motion.div
          animate={{ scale: active ? 0.4 : 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 26 }}
          className="-ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full bg-pin"
        />
      </motion.div>
    </div>
  );
}
