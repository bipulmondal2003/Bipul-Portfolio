import { ArrowUp } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { Magnetic } from "./motion/Magnetic";

export function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-line/60">
      <div className="container-x pt-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-bold tracking-tight">{site.name}</p>
            <p className="mt-3 max-w-xs text-muted">
              {site.role}. B.Tech CSE student at {site.university}.
            </p>
            <a href={`mailto:${site.email}`} className="link mt-5 inline-block break-all">
              {site.email}
            </a>
          </div>

          <nav aria-label="Footer">
            <p className="text-sm text-muted">Navigate</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 md:grid-cols-1">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="inline-block py-1 transition hover:translate-x-1 hover:text-path">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm text-muted">Elsewhere</p>
            <div className="mt-4 flex items-center gap-3">
              <Magnetic strength={0.4}>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                  className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/50 transition hover:border-path/70 hover:text-path"
                >
                  <GithubIcon />
                </a>
              </Magnetic>
              <Magnetic strength={0.4}>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab)"
                  className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/50 transition hover:border-path/70 hover:text-path"
                >
                  <LinkedinIcon />
                </a>
              </Magnetic>
            </div>

            <Magnetic strength={0.35} className="mt-8 inline-block">
              <a href="#top" className="btn-ghost group">
                Back to top
                <ArrowUp size={16} aria-hidden className="transition-transform duration-300 group-hover:-translate-y-1" />
              </a>
            </Magnetic>
          </div>
        </div>

        <p className="mt-14 text-sm text-muted">
          &copy; {new Date().getFullYear()} {site.name}. Built with Next.js, Tailwind CSS and Framer Motion.
        </p>
      </div>

      {/* Oversized wordmark, cropped by the bottom edge */}
      <p
        aria-hidden="true"
        className="display-name pointer-events-none mt-6 select-none whitespace-nowrap px-4 text-center text-[clamp(3rem,15.5vw,13rem)] leading-[0.82] [mask-image:linear-gradient(to_bottom,black_35%,transparent_95%)]"
      >
        <span className="bg-gradient-to-r from-glow via-path to-pin bg-clip-text text-transparent opacity-70">
          {site.name}
        </span>
      </p>
    </footer>
  );
}
