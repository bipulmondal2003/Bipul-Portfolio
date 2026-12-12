/**
 * Fixed ambient backdrop: three slow-drifting aurora glows (blue, violet, cyan),
 * a faint dot grid and a static film grain. Decorative only.
 */
export function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-[18%] -top-[22%] h-[62vmax] w-[62vmax] animate-drift rounded-full bg-path/[0.15] blur-[130px] dark:bg-path/[0.22]" />
      <div className="absolute -right-[20%] top-[18%] h-[52vmax] w-[52vmax] animate-drift rounded-full bg-pin/[0.12] blur-[130px] [animation-delay:-9s] dark:bg-pin/[0.2]" />
      <div className="absolute -bottom-[26%] left-[18%] h-[48vmax] w-[48vmax] animate-drift rounded-full bg-glow/[0.12] blur-[130px] [animation-delay:-17s] dark:bg-glow/[0.13]" />
      <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(rgb(var(--line))_1px,transparent_1px)] [background-size:30px_30px] [mask-image:radial-gradient(ellipse_at_40%_10%,black,transparent_70%)]" />
      <div className="grain absolute inset-0 opacity-[0.05] dark:opacity-[0.07]" />
    </div>
  );
}
