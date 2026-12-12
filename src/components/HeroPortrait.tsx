"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useFinePointer } from "@/lib/useFinePointer";
import { TechIcon } from "@/lib/icons";

const technologies = [
  { name: "TypeScript", className: "portrait-tech portrait-tech--typescript", delay: 0 },
  { name: "React", className: "portrait-tech portrait-tech--react", delay: 0.12 },
  { name: "Next.js", className: "portrait-tech portrait-tech--next", delay: 0.24 },
  { name: "Node.js", className: "portrait-tech portrait-tech--node", delay: 0.36 },
  { name: "MongoDB", className: "portrait-tech portrait-tech--mongo", delay: 0.48 },
  { name: "JavaScript", className: "portrait-tech portrait-tech--javascript", delay: 0.6 },
];

function FloatingTechnology({
  name,
  className,
  delay,
  pointerX,
  pointerY,
}: (typeof technologies)[number] & {
  pointerX: ReturnType<typeof useMotionValue<number>>;
  pointerY: ReturnType<typeof useMotionValue<number>>;
}) {
  const x = useTransform(pointerX, [-0.5, 0.5], [-12, 12]);
  const y = useTransform(pointerY, [-0.5, 0.5], [-10, 10]);

  return (
    <motion.div
      className={className}
      aria-hidden="true"
      initial={{ opacity: 0, y: 14, scale: 0.86 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.6 + delay, ease: [0.2, 0.7, 0.2, 1] }}
      style={{ x, y }}
    >
      <div className="portrait-tech-face">
        <TechIcon name={name} size={27} />
      </div>
    </motion.div>
  );
}

/** A lightweight CSS 3D scene around the supplied, already composited portrait. */
export default function HeroPortrait() {
  const finePointer = useFinePointer();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 22, mass: 0.7 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 22, mass: 0.7 });
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!finePointer) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const onPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      className="portrait-scene"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      aria-label="Bipul Mondal surrounded by the technologies he builds with"
    >
      <div className="portrait-aura" aria-hidden="true" />
      <div className="portrait-orbit portrait-orbit--back" aria-hidden="true" />
      <div className="portrait-orbit portrait-orbit--mid" aria-hidden="true" />
      <div className="portrait-orbit portrait-orbit--front" aria-hidden="true" />

      <motion.div className="portrait-art" style={{ x: portraitX, y: portraitY }}>
        <Image
          src="/images/bipul-3d.png"
          alt="Bipul Mondal, Full Stack Web Developer"
          fill
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 65vw, 50vw"
          className="portrait-art-image"
        />
      </motion.div>

      <div className="portrait-platform" aria-hidden="true">
        <span className="portrait-platform-top" />
        <span className="portrait-platform-light" />
      </div>

      {technologies.map((technology) => (
        <FloatingTechnology
          key={technology.name}
          {...technology}
          pointerX={smoothX}
          pointerY={smoothY}
        />
      ))}
    </div>
  );
}
