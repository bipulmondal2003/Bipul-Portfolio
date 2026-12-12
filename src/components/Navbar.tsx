"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import { Magnetic } from "./motion/Magnetic";
import { ThemeToggle } from "./ThemeToggle";

/**
 * Floating glass navbar. It starts wide and transparent, then condenses into a
 * compact frosted pill once you scroll. A sliding highlight follows the section
 * you're reading.
 */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const elements = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const condensed = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto rounded-[1.6rem] border backdrop-blur-2xl transition-[max-width,background-color,border-color,box-shadow] duration-500 ease-out ${
          condensed
            ? "max-w-4xl border-line/70 bg-surface/60 shadow-[0_18px_50px_-20px_rgb(var(--path)/0.45)]"
            : "max-w-6xl border-transparent bg-transparent shadow-none"
        }`}
      >
        <nav aria-label="Main" className="flex h-14 items-center justify-between gap-3 px-3 sm:px-4">
          <Magnetic strength={0.2}>
            <a href="#top" aria-label="Back to top" className="group flex items-center gap-2.5">
              <span className="rounded-xl bg-gradient-to-br from-glow via-path to-pin p-[1.5px] transition-transform duration-500 group-hover:rotate-[-8deg]">
                <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-bg font-display text-sm font-extrabold tracking-tight">
                  BM
                </span>
              </span>
              <span className="hidden font-display text-base font-bold tracking-tight md:inline">Bipul Mondal</span>
            </a>
          </Magnetic>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((l) => (
              <li key={l.id}>
                <Magnetic strength={0.25}>
                  <a
                    href={`#${l.id}`}
                    aria-current={active === l.id ? "location" : undefined}
                    className={`relative block rounded-full px-3.5 py-2 text-sm transition-colors ${
                      active === l.id ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {active === l.id && (
                      <motion.span
                        layoutId="nav-active"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 -z-10 rounded-full border border-path/30 bg-path/10"
                      />
                    )}
                    {l.label}
                  </a>
                </Magnetic>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Magnetic strength={0.25}>
              <a
                href={site.resume}
                download="Bipul_Mondal_CV.pdf"
                className="btn-ghost hidden !px-4 !py-2 sm:inline-flex"
              >
                <Download size={15} aria-hidden /> Resume
              </a>
            </Magnetic>
            <Magnetic strength={0.3}>
              <ThemeToggle />
            </Magnetic>
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface/50 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
            </button>
          </div>
        </nav>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="overflow-hidden lg:hidden"
            >
              <ul className="flex flex-col gap-1 border-t border-line/60 p-3">
                {navLinks.map((l, i) => (
                  <motion.li
                    key={l.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04 }}
                  >
                    <a
                      href={`#${l.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === l.id ? "location" : undefined}
                      className={`block rounded-xl px-4 py-3 font-display text-lg ${
                        active === l.id ? "bg-path/10 text-fg" : "text-muted"
                      }`}
                    >
                      {l.label}
                    </a>
                  </motion.li>
                ))}
                <li>
                  <a
                    href={site.resume}
                    download="Bipul_Mondal_CV.pdf"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-4 py-3 text-base text-path"
                  >
                    <Download size={16} aria-hidden /> Download resume
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
