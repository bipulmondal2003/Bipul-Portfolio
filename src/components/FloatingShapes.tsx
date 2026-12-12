"use client";

import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect } from "react";
import { useFinePointer } from "@/lib/useFinePointer";

function Layer({
  depth,
  mx,
  my,
  className,
  children,
}: {
  depth: number;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  className: string;
  children: React.ReactNode;
}) {
  const x = useTransform(mx, [-0.5, 0.5], [-depth, depth]);
  const y = useTransform(my, [-0.5, 0.5], [-depth, depth]);
  return (
    <motion.div style={{ x, y }} className={className}>
      {children}
    </motion.div>
  );
}

const faceBase =
  "absolute inset-0 border border-path/50 bg-gradient-to-br from-path/25 via-pin/10 to-glow/20";

/**
 * Floating 3D-inspired objects behind the hero: a spinning glass cube, a tilted
 * ring, a shaded sphere and a faceted gem. They drift with the pointer at
 * different depths (parallax). Pure CSS 3D, no WebGL.
 */
export function FloatingShapes() {
  const enabled = useFinePointer();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const mx = useSpring(px, { stiffness: 60, damping: 18 });
  const my = useSpring(py, { stiffness: 60, damping: 18 });

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      px.set(e.clientX / window.innerWidth - 0.5);
      py.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [enabled, px, py]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden [perspective:900px]">
      {/* Glass cube */}
      <Layer depth={46} mx={mx} my={my} className="absolute right-[7%] top-[13%] hidden md:block">
        <div className="relative h-[88px] w-[88px] animate-float [transform-style:preserve-3d]">
          <div className="spin-3d absolute inset-0 [transform-style:preserve-3d]">
            <div className={faceBase} style={{ transform: "translateZ(44px)" }} />
            <div className={faceBase} style={{ transform: "rotateY(180deg) translateZ(44px)" }} />
            <div className={faceBase} style={{ transform: "rotateY(90deg) translateZ(44px)" }} />
            <div className={faceBase} style={{ transform: "rotateY(-90deg) translateZ(44px)" }} />
            <div className={faceBase} style={{ transform: "rotateX(90deg) translateZ(44px)" }} />
            <div className={faceBase} style={{ transform: "rotateX(-90deg) translateZ(44px)" }} />
          </div>
        </div>
      </Layer>

      {/* Tilted ring */}
      <Layer depth={-30} mx={mx} my={my} className="absolute bottom-[8%] left-[46%] hidden md:block">
        <div className="h-[150px] w-[150px] [transform-style:preserve-3d]">
          <div className="spin-ring h-full w-full rounded-full border-2 border-glow/50 shadow-[0_0_30px_rgb(var(--glow)/0.25)]" />
        </div>
      </Layer>

      {/* Shaded sphere */}
      <Layer depth={64} mx={mx} my={my} className="absolute left-[2%] top-[58%] sm:left-[4%]">
        <div
          className="h-12 w-12 animate-float rounded-full opacity-70 sm:h-16 sm:w-16 sm:opacity-90 [animation-delay:-3s]"
          style={{
            background:
              "radial-gradient(circle at 30% 28%, rgb(var(--glow)), rgb(var(--path)) 55%, rgb(var(--pin)))",
            boxShadow: "0 18px 40px -12px rgb(var(--path) / 0.6)",
          }}
        />
      </Layer>

      {/* Faceted gem */}
      <Layer depth={-52} mx={mx} my={my} className="absolute bottom-[16%] right-[3%] sm:right-[5%]">
        <div
          className="h-11 w-11 animate-float opacity-70 sm:h-14 sm:w-14 sm:opacity-90 [animation-delay:-5s]"
          style={{
            clipPath: "polygon(50% 0, 100% 38%, 50% 100%, 0 38%)",
            background: "linear-gradient(135deg, rgb(var(--pin)), rgb(var(--glow)))",
          }}
        />
      </Layer>
    </div>
  );
}
