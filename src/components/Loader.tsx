"use client";

import { useEffect, useState } from "react";

/**
 * A short route-drawing intro. It plays once per browser tab; an inline script
 * in the layout hides it instantly on later page loads in the same session.
 */
export function Loader() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    try {
      sessionStorage.setItem("bm-loaded", "1");
    } catch {
      /* storage can be blocked; the loader simply plays again next time */
    }
    const timer = setTimeout(() => setGone(true), 1900);
    return () => clearTimeout(timer);
  }, []);

  if (gone) return null;

  return (
    <div className="loader fixed inset-0 z-[90] grid place-items-center bg-bg" aria-hidden="true">
      <svg viewBox="0 0 240 110" className="w-60 overflow-visible">
        <defs>
          <linearGradient id="loader-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgb(var(--glow))" />
            <stop offset="55%" stopColor="rgb(var(--path))" />
            <stop offset="100%" stopColor="rgb(var(--pin))" />
          </linearGradient>
        </defs>
        <path
          className="loader-line"
          pathLength={1}
          d="M8 86 L78 86 L116 26 L182 26 L232 66"
          fill="none"
          stroke="url(#loader-grad)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="8" cy="86" r="6" fill="rgb(var(--glow))" />
        <circle cx="232" cy="66" r="6" fill="rgb(var(--pin))" />
        <text
          x="120"
          y="68"
          textAnchor="middle"
          fill="rgb(var(--fg))"
          fontSize="30"
          fontWeight="800"
          style={{ fontFamily: '"Bricolage Grotesque Variable", sans-serif', letterSpacing: "-0.04em" }}
        >
          BM
        </text>
      </svg>
    </div>
  );
}
