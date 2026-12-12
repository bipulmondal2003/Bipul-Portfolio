import { projects } from "@/data/site";
import { SplitText } from "./motion/SplitText";
import { ProjectCard } from "./ProjectCard";

/**
 * Asymmetric project gallery: the first project gets a full-width editorial
 * panel; the other two sit side by side at a 7:5 split.
 */
export function Projects() {
  const [feature, wide, compact] = projects;

  return (
    <section id="work" aria-labelledby="work-title" className="section-y">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-4 sm:mb-16 md:flex-row md:items-end md:justify-between">
          <SplitText id="work-title" text="Selected work" className="heading text-[clamp(2.75rem,8vw,5.5rem)]" />
          <p className="max-w-sm text-muted md:text-right">
            Three projects, each with its code on GitHub. Two are live, so you can try them.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-6 lg:grid-cols-12">
          <ProjectCard project={feature} variant="feature" className="lg:col-span-12" />
          <ProjectCard project={wide} variant="wide" className="lg:col-span-7" />
          <ProjectCard project={compact} variant="compact" className="lg:col-span-5" />
        </div>
      </div>
    </section>
  );
}
