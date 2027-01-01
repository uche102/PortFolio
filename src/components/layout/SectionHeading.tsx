interface SectionHeadingProps {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: string;
  id: string;
}

export function SectionHeading({ index, label, title, description, id }: SectionHeadingProps) {
  return (
    <div className="mb-12 border-t border-[var(--hairline)] pt-6 md:mb-16">
      <div className="flex items-center justify-between gap-4">
        <p className="mono-label text-accent">
          <span className="text-faint">{index}</span> / {label}
        </p>
        <span className="mono-label hidden text-faint sm:inline">NU — 2027</span>
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <h2
          id={id}
          className="text-[clamp(2rem,4.4vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.035em] text-paper"
        >
          {title}
        </h2>
        {description ? (
          <p className="max-w-md text-[0.95rem] leading-relaxed text-muted md:text-base">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
