import { ArrowUpRight, Code2 } from "lucide-react";
import { practicePlatforms, site } from "@/data/site";
import { TechIcon } from "@/lib/icons";
import { GithubCard } from "./GithubActivity";
import { LinkedinIcon } from "./Icons";
import { SplitText } from "./motion/SplitText";
import { ProfileTile } from "./ProfileTile";

/** Professional presence: live GitHub data, LinkedIn, and the coding-practice platforms from the CV. */
export function Presence() {
  return (
    <section id="presence" aria-labelledby="presence-title" className="section-y">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-4 sm:mb-16 md:flex-row md:items-end md:justify-between">
          <SplitText id="presence-title" text="Find me online" className="heading text-[clamp(2.75rem,8vw,5.5rem)]" />
          <p className="max-w-sm text-muted md:text-right">
            GitHub numbers are pulled live from GitHub&apos;s public API and refreshed every hour.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-6 lg:grid-cols-12">
          <ProfileTile className="lg:col-span-7 lg:row-span-2">
            <GithubCard />
          </ProfileTile>

          <ProfileTile className="lg:col-span-5" delay={0.08}>
            <div className="flex items-start justify-between gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-pin to-path text-on">
                <LinkedinIcon size={24} />
              </span>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link inline-flex items-center gap-1 text-sm"
              >
                in/bipul-mondal <ArrowUpRight size={15} aria-hidden />
              </a>
            </div>
            <h3 className="heading mt-6 text-2xl sm:text-3xl">LinkedIn</h3>
            <p className="mt-3 text-muted">Connect with me for roles, internships or project work.</p>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-6">
              View profile <ArrowUpRight size={16} aria-hidden />
            </a>
          </ProfileTile>

          <ProfileTile className="lg:col-span-5" delay={0.14}>
            <div className="flex items-start justify-between gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-glow to-path text-on">
                <Code2 size={24} aria-hidden />
              </span>
            </div>
            <h3 className="heading mt-6 text-2xl sm:text-3xl">Problem solving</h3>
            <p className="mt-3 text-muted">
              250+ competitive programming challenges, with consistent daily practice across three platforms.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Practice platforms">
              {practicePlatforms.map((p) => {
                const inner = (
                  <>
                    <TechIcon name={p.name} size={15} className="text-path" />
                    {p.name}
                    {p.url && <ArrowUpRight size={13} aria-hidden />}
                  </>
                );
                const cls =
                  "inline-flex items-center gap-2 rounded-full border border-line bg-bg/30 px-3.5 py-2 text-sm";
                return (
                  <li key={p.name}>
                    {p.url ? (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${cls} transition hover:border-path/70 hover:text-path`}
                      >
                        {inner}
                      </a>
                    ) : (
                      <span className={cls}>{inner}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </ProfileTile>
        </div>
      </div>
    </section>
  );
}
