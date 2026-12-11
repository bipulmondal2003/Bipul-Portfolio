/** Fixed, decorative backdrop: two slow-drifting glows over a faint dot grid. */
export function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-[15%] -top-[20%] h-[60vmax] w-[60vmax] animate-drift rounded-full bg-path/[0.11] blur-[120px]" />
      <div className="absolute -bottom-[25%] -right-[15%] h-[55vmax] w-[55vmax] animate-drift rounded-full bg-pin/[0.07] blur-[130px] [animation-delay:-11s]" />
      <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgb(var(--line))_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_30%_15%,black,transparent_72%)]" />
    </div>
  );
}
