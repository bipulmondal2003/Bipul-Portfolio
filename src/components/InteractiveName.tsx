"use client";

import { useEffect, useRef } from "react";
import { useFinePointer } from "@/lib/useFinePointer";

/**
 * The hero name, set in Bricolage Grotesque. Letters rise in one by one on
 * load (CSS, so it works before hydration). With a mouse, letters near the
 * cursor stretch wider along the font's width axis and light up. Touch
 * devices and reduced-motion visitors get the static name.
 */
export function InteractiveName({ lines, label }: { lines: string[]; label: string }) {
  const refs = useRef<HTMLSpanElement[]>([]);
  const enabled = useFinePointer();

  useEffect(() => {
    if (!enabled) return;
    const letters = refs.current.filter(Boolean);
    let raf = 0;
    let px = -9999;
    let py = -9999;

    const apply = () => {
      raf = 0;
      for (const el of letters) {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
        const t = Math.max(0, 1 - d / 240);
        const e = t * t * (3 - 2 * t); // smoothstep
        el.style.fontVariationSettings = `"wdth" ${Math.round(84 + e * 16)}, "wght" 800`;
        el.style.color = e > 0.03 ? `color-mix(in srgb, rgb(var(--path)) ${Math.round(e * 100)}%, rgb(var(--fg)))` : "";
      }
    };
    const move = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const leave = () => {
      px = -9999;
      py = -9999;
      if (!raf) raf = requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      if (raf) cancelAnimationFrame(raf);
      for (const el of letters) {
        el.style.fontVariationSettings = "";
        el.style.color = "";
      }
    };
  }, [enabled]);

  let index = 0;
  return (
    <h1 aria-label={label} className="display-name text-[clamp(4.75rem,15vw,9.5rem)]">
      {lines.map((line) => (
        <span key={line} aria-hidden="true" className="-my-[0.08em] block overflow-hidden py-[0.08em]">
          {line.split("").map((char) => {
            const i = index++;
            return (
              <span
                key={i}
                ref={(el) => {
                  if (el) refs.current[i] = el;
                }}
                className="char-in [transition:font-variation-settings_0.35s_ease,color_0.35s_ease]"
                style={{ "--i": i } as React.CSSProperties}
              >
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
