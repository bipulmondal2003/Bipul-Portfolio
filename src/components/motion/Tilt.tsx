"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import { useFinePointer } from "@/lib/useFinePointer";

/**
 * 3D card tilt that follows the pointer, with a soft light sheen. Static on
 * touch devices and with reduced motion.
 */
export function Tilt({
  children,
  className = "",
  max = 7,
  glare = true,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useFinePointer();
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 18, mass: 0.5 });
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 18, mass: 0.5 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const gOpacity = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });
  const sheen = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgb(255 255 255 / 0.10), transparent 60%)`;

  const onMove = (e: React.PointerEvent) => {
    if (!enabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 2 * max);
    rx.set(-(py - 0.5) * 2 * max);
    gx.set(px * 100);
    gy.set(py * 100);
    gOpacity.set(1);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
    gOpacity.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1100, transformStyle: "preserve-3d", ...style }}
      className={`relative ${className}`}
    >
      {children}
      {glare && enabled && (
        <motion.div
          aria-hidden="true"
          style={{ background: sheen, opacity: gOpacity }}
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
        />
      )}
    </motion.div>
  );
}
