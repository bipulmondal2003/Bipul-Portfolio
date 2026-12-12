"use client";

import { Reveal } from "./motion/Reveal";
import { Tilt } from "./motion/Tilt";

/** Frosted, tilting tile used by the "Find me online" section. */
export function ProfileTile({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal className={className} delay={delay}>
      <Tilt max={3.5} className="glass gborder h-full overflow-hidden rounded-3xl p-6 sm:p-8">
        {children}
      </Tilt>
    </Reveal>
  );
}
