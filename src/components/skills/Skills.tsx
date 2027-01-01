import { SectionHeading } from "@/components/layout/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <SectionHeading
        id="skills-title"
        index="02"
        label="Technical Skills"
        title={
          <>
            Tools mapped to <span className="editorial-serif italic text-accent">real work</span>.
          </>
        }
        description="Technologies verified in public repositories, manifests and deployments. Depth varies by project."
      />

      <div className="grid gap-px border border-[var(--hairline)] bg-[var(--hairline)] sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, i) => (
          <Reveal key={group.id} delayMs={i * 60} className="bg-ink">
            <div className="flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="mono-label text-accent">{group.index}</span>
                <span className="mono-label text-faint">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-8 text-xl font-medium tracking-tight text-paper">{group.title}</h3>
              <p className="mt-1.5 text-[0.8125rem] text-faint">{group.caption}</p>

              <ul className="mt-7 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border border-[var(--hairline)] bg-surface/70 px-2.5 py-1.5 font-mono text-[0.75rem] text-muted transition-colors hover:border-accent/40 hover:text-paper"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <p className="mt-5 font-mono text-[0.75rem] text-faint">
        NOTE: Technologies are listed where they appear in shipped repositories — not as a claim of
        equal proficiency or certification.
      </p>
    </section>
  );
}
