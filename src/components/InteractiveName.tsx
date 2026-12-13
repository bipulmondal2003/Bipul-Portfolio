"use client";

import { useEffect, useRef } from "react";
import { useFinePointer } from "@/lib/useFinePointer";

/** Responsive gradient name with a staggered entrance and subtle pointer response. */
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
        const rect = el.getBoundingClientRect();
        const distance = Math.hypot(
          px - (rect.left + rect.width / 2),
          py - (rect.top + rect.height / 2),
        );
        const t = Math.max(0, 1 - distance / 240);
        const ease = t * t * (3 - 2 * t);
        el.style.fontVariationSettings = `"wdth" ${Math.round(84 + ease * 16)}, "wght" 800`;
      }
    };

    const move = (event: PointerEvent) => {
      px = event.clientX;
      py = event.clientY;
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
      for (const el of letters) el.style.fontVariationSettings = "";
    };
  }, [enabled]);

  let index = 0;
  return (
    <h1
      aria-label={label}
      className="display-name text-gradient text-[clamp(3.75rem,14vw,9.5rem)] leading-[0.95]"
    >
      {lines.map((line) => (
        <span
          key={line}
          aria-hidden="true"
          className="block overflow-hidden whitespace-nowrap py-[0.04em] leading-[0.95]"
        >
          {line.split("").map((char) => {
            const i = index++;
            return (
              <span
                key={i}
                ref={(el) => {
                  if (el) refs.current[i] = el;
                }}
                className="name-letter char-in inline-block align-baseline [transition:font-variation-settings_0.35s_ease]"
                style={{
                  "--i": i,
                  "--color-delay": `${i * -110}ms`,
                  fontVariationSettings: '"wdth" 84, "wght" 800',
                } as React.CSSProperties}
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
