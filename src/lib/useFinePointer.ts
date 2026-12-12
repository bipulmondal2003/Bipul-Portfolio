"use client";

import { useEffect, useState } from "react";

/**
 * True only for mouse-like pointers when the visitor has not asked for reduced
 * motion. Desktop-only effects (tilt, magnetic buttons, cursor, particles
 * interaction) check this, so touch devices and reduced-motion users get the
 * plain, static version. Starts false so server and client markup match.
 */
export function useFinePointer(): boolean {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduce.matches);
    update();
    fine.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  return enabled;
}
