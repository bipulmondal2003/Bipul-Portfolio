export function SectionHeading({
  title,
  note,
  id,
}: {
  title: string;
  note?: string;
  id?: string;
}) {
  return (
    <div className="mb-12 flex flex-col gap-4 sm:mb-16 md:flex-row md:items-end md:justify-between">
      <h2 id={id} className="heading text-[clamp(2.5rem,7vw,4.75rem)]">
        {title}
      </h2>
      {note && <p className="max-w-sm text-muted md:text-right">{note}</p>}
    </div>
  );
}
