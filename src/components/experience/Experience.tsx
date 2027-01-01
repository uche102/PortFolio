import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { experienceEntries } from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <SectionHeading
        id="experience-title"
        index="04"
        label="Experience & Achievements"
        title={
          <>
            Verifiable <span className="editorial-serif italic text-accent">activity</span>.
          </>
        }
        description="Hackathon participation, ecosystem prototypes, independent projects and open-source work — sourced directly from public repositories."
      />

      <div className="border-t border-[var(--hairline)]">
        {experienceEntries.map((entry, i) => (
          <Reveal key={entry.id} delayMs={i * 50}>
            <div className="grid gap-6 border-b border-[var(--hairline)] py-9 lg:grid-cols-[0.38fr_1fr_0.32fr] lg:gap-10">
              <div>
                <span className="mono-label text-accent">{entry.index}</span>
                <p className="mono-label mt-3 text-muted">{entry.category}</p>
              </div>

              <div>
                <h3 className="text-xl font-medium tracking-[-0.02em] text-paper sm:text-2xl">
                  {entry.title}
                </h3>
                <p className="mt-3 max-w-2xl text-[0.95rem] leading-[1.85] text-muted">
                  {entry.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border border-[var(--hairline)] px-2.5 py-1 font-mono text-[0.75rem] text-faint"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:text-right">
                <a
                  href={entry.evidenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring mono-label inline-flex items-center gap-1.5 text-accent transition-colors hover:text-paper"
                >
                  {entry.evidenceLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <p className="mt-6 font-mono text-[0.75rem] leading-relaxed text-faint">
        SCOPE NOTE: No employment history, academic qualifications, awards, grants or follower
        counts are presented as achievements. Forked repositories are not claimed as original work.
      </p>
    </section>
  );
}
