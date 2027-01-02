import { GithubIcon } from "@/components/ui/BrandIcons";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/types";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col border border-[var(--hairline)] bg-ink transition-colors duration-300 hover:border-accent/40">
      <ProjectVisual
        variant={project.visual}
        label={`${String(index + 1).padStart(2, "0")} / ${project.category.toUpperCase()}`}
        image={project.image}
        screenshot={project.screenshot}
        name={project.name}
      />

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="mono-label text-sage">{project.status}</p>
        <h3 className="mt-3 text-[1.55rem] font-medium tracking-[-0.025em] text-paper">
          {project.name}
        </h3>
        <p className="mt-1 text-[0.95rem] text-accent">{project.tagline}</p>
        <p className="mt-4 flex-1 text-[0.9375rem] leading-[1.7] text-muted">{project.summary}</p>

        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={`${project.name} technologies`}>
          {project.stack.slice(0, 6).map((tech) => (
            <li
              key={tech}
              className="border border-[var(--hairline)] px-2 py-1 font-mono text-[0.75rem] text-muted"
            >
              {tech}
            </li>
          ))}
          {project.stack.length > 6 ? (
            <li className="px-2 py-1 font-mono text-[0.75rem] text-faint">
              +{project.stack.length - 6}
            </li>
          ) : null}
        </ul>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline)] pt-5">
          <Link
            href={`/projects/${project.slug}`}
            className="focus-ring mono-label inline-flex items-center gap-2 text-paper transition-colors hover:text-accent"
          >
            Explore project
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} source code on GitHub (opens in a new tab)`}
              className="focus-ring text-muted transition-colors hover:text-paper"
              title="GitHub repository"
            >
              <GithubIcon className="h-4 w-4" aria-hidden="true" />
            </a>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} live demo (opens in a new tab)`}
                className="focus-ring text-muted transition-colors hover:text-accent"
                title="Live demo"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
