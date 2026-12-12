"use client";

import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; vx: number; vy: number; r: number; tint: number };

/**
 * A constellation of drifting points joined by faint lines, which gently
 * scatter away from the cursor. It echoes the route graph. Pauses when it is
 * off screen or the tab is hidden, caps resolution, and shows a single still
 * frame for visitors who prefer reduced motion.
 */
export function ParticleField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let particles: Particle[] = [];
    const mouse = { x: -9999, y: -9999 };
    let colorA = [96, 160, 255];
    let colorB = [167, 139, 250];

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      const parse = (name: string) => cs.getPropertyValue(name).trim().split(/\s+/).map(Number);
      const a = parse("--path");
      const b = parse("--pin");
      if (a.length === 3 && !a.some(Number.isNaN)) colorA = a;
      if (b.length === 3 && !b.some(Number.isNaN)) colorB = b;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(80, Math.max(24, (w * h) / 17000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: 1 + Math.random() * 1.6,
        tint: Math.random(),
      }));
      if (reduce) draw();
    };

    const rgba = (c: number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const LINK = 120;
      const REACH = 150;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reduce) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < REACH && dist > 0.01) {
            const push = ((REACH - dist) / REACH) * 0.9;
            p.vx += (dx / dist) * push * 0.05;
            p.vy += (dy / dist) * push * 0.05;
          }
          p.vx *= 0.985;
          p.vy *= 0.985;
          // keep a minimum drift so the field never freezes
          if (Math.abs(p.vx) < 0.06) p.vx += (Math.random() - 0.5) * 0.02;
          if (Math.abs(p.vy) < 0.06) p.vy += (Math.random() - 0.5) * 0.02;
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;
          if (p.y < -10) p.y = h + 10;
          if (p.y > h + 10) p.y = -10;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = rgba(p.tint > 0.5 ? colorA : colorB, 0.7);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < LINK) {
            ctx.strokeStyle = rgba(colorA, (1 - d / LINK) * 0.22);
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (md < 190) {
          ctx.strokeStyle = rgba(colorB, (1 - md / 190) * 0.5);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    };

    const loop = () => {
      if (visible && !document.hidden) draw();
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    readColors();
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0 });
    io.observe(canvas);
    const themeObserver = new MutationObserver(() => {
      readColors();
      if (reduce) draw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    if (!reduce) {
      raf = requestAnimationFrame(loop);
      if (finePointer) {
        window.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("pointerleave", onLeave);
      }
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
