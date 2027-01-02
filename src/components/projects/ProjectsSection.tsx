"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { projectCategories, projects } from "@/data/projects";

type Filter = (typeof projectCategories)[number];

export function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible =
    filter === "All" ? projects : projects.filter((project) => project.category === filter);

  return (
    <section id="projects" className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <SectionHeading
        id="projects-title"
        index="03"
        label="Featured Projects"
        title={
          <>
            Selected <span className="editorial-serif italic text-accent">work</span>.
          </>
        }
        description="Seven original repositories with documented architecture. Each card links to source code and a full project page with verified scope and current status."
      />

      <div
        className="mb-8 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter projects by category"
      >
        {projectCategories.map((category) => {
          const active = filter === category;
          const count =
            category === "All"
              ? projects.length
              : projects.filter((p) => p.category === category).length;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(category)}
              className={`focus-ring mono-label inline-flex items-center gap-2 border px-3.5 py-2.5 transition-colors ${
                active
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-[var(--hairline)] text-muted hover:border-[var(--hairline-strong)] hover:text-paper"
              }`}
            >
              {category}
              <span className="text-faint">{String(count).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={projects.findIndex((p) => p.slug === project.slug)}
          />
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--hairline)] pt-6">
        <p className="text-[0.8125rem] leading-relaxed text-faint">
          {projects.some((project) => project.screenshot)
            ? "Project visuals use real captures where available, with architectural schematics as fallback."
            : "Visuals above are architectural schematics, not screenshots. Run npm run screenshots to capture real deployments; verified logos are used where supplied."}
        </p>
        <a
          href="https://github.com/uche102?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring mono-label inline-flex items-center gap-2 text-accent transition-colors hover:text-paper"
        >
          All repositories <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
