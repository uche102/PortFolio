import { GithubIcon } from "@/components/ui/BrandIcons";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, ShieldAlert } from "lucide-react";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { projectBySlug, projects } from "@/data/projects";
import { site } from "@/data/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} · ${site.name}`,
      description: project.summary,
      url: `${site.siteUrl}/projects/${project.slug}`,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="pt-28 sm:pt-36">
      <div className="mx-auto max-w-[1280px] px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline)] pb-6">
          <Link
            href="/#projects"
            className="focus-ring mono-label inline-flex items-center gap-2 text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to projects
          </Link>
          <span className="mono-label text-faint">
            PROJECT {String(index + 1).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        <header className="mt-12 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <p className="mono-label text-sage">{project.status}</p>
            <h1 className="mt-4 text-[clamp(2.8rem,6.5vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.045em] text-paper">
              {project.name}
              <span className="text-accent">.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-accent/90">
              {project.tagline}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring mono-label inline-flex h-11 items-center gap-2 bg-accent px-5 font-medium text-ink transition-colors hover:bg-paper"
            >
              <GithubIcon className="h-4 w-4" aria-hidden="true" />
              View repository
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring mono-label inline-flex h-11 items-center gap-2 border border-[var(--hairline-strong)] px-5 text-paper transition-colors hover:border-accent hover:text-accent"
              >
                Live demo
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </header>

        <div className="mt-12 border border-[var(--hairline)]">
          <ProjectVisual
            variant={project.visual}
            label={project.visualLabel}
            image={project.image}
            screenshot={project.screenshot}
            name={project.name}
            compact={false}
          />
        </div>

        {project.gallery?.length ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {project.gallery.map((src) => (
              <div key={src} className="relative aspect-[16/10] border border-[var(--hairline)]">
                <Image
                  src={src}
                  alt={`${project.name} additional screenshot`}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
            ))}
          </div>
        ) : null}

        <div className="mt-14 grid gap-14 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20">
          <div>
            <section>
              <p className="mono-label text-accent">OVERVIEW</p>
              <div className="mt-6 space-y-5 text-[1.02rem] leading-[1.85] text-muted">
                {project.description.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </section>

            {project.caseStudy ? (
              <section className="mt-14 border-t border-[var(--hairline)] pt-10">
                <p className="mono-label text-accent">CASE STUDY / ENGINEERING NOTES</p>
                <div className="mt-6 space-y-8">
                  <div>
                    <h3 className="font-mono text-[0.75rem] uppercase tracking-[0.12em] text-paper">
                      01 · The problem
                    </h3>
                    <p className="mt-2 text-[0.95rem] leading-[1.8] text-muted">
                      {project.caseStudy.problem}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[0.75rem] uppercase tracking-[0.12em] text-paper">
                      02 · Architecture decision
                    </h3>
                    <p className="mt-2 text-[0.95rem] leading-[1.8] text-muted">
                      {project.caseStudy.architectureDecision}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[0.75rem] uppercase tracking-[0.12em] text-paper">
                      03 · What was built
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {project.caseStudy.implementation.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-[0.9375rem] leading-relaxed text-muted"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 bg-accent" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-mono text-[0.75rem] uppercase tracking-[0.12em] text-paper">
                      04 · Trade-offs &amp; limits
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {project.caseStudy.tradeoffs.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-[0.9375rem] leading-relaxed text-muted"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 bg-faint" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="border-l border-accent/50 pl-5">
                    <h3 className="font-mono text-[0.75rem] uppercase tracking-[0.12em] text-accent">
                      05 · Current status
                    </h3>
                    <p className="mt-2 text-[0.9375rem] leading-[1.8] text-paper">
                      {project.caseStudy.status}
                    </p>
                  </div>
                </div>
              </section>
            ) : null}

            <section className="mt-14">
              <p className="mono-label text-accent">WHAT IT DOES</p>
              <ul className="mt-6 divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
                {project.highlights.map((item, i) => (
                  <li key={item} className="flex gap-5 py-4 text-[0.95rem] text-paper">
                    <span className="font-mono text-[0.8125rem] text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="leading-relaxed text-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {project.architecture ? (
              <section className="mt-14">
                <p className="mono-label text-accent">ARCHITECTURE</p>
                <div className="mt-6 overflow-x-auto border border-[var(--hairline)]">
                  <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[var(--hairline)] bg-surface/60">
                        <th className="mono-label px-4 py-3 font-normal text-faint">Layer</th>
                        <th className="mono-label px-4 py-3 font-normal text-faint">Technology</th>
                        <th className="mono-label px-4 py-3 font-normal text-faint">Role</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--hairline)]">
                      {project.architecture.map((row) => (
                        <tr key={row.layer}>
                          <td className="px-4 py-3.5 font-medium text-paper">{row.layer}</td>
                          <td className="px-4 py-3.5 font-mono text-[0.8125rem] text-accent">
                            {row.technology}
                          </td>
                          <td className="px-4 py-3.5 text-[0.8125rem] leading-relaxed text-muted">
                            {row.role}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ) : null}

            <section className="mt-14 border border-accent/30 bg-accent/[0.05] p-6">
              <div className="flex items-center gap-2 text-accent">
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                <p className="mono-label">VERIFIED SCOPE &amp; LIMITS</p>
              </div>
              <ul className="mt-4 space-y-3">
                {project.verifiedNotes.map((note) => (
                  <li key={note} className="flex gap-3 text-[0.8125rem] leading-relaxed text-muted">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-accent" aria-hidden="true" />
                    {note}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
            <div className="border border-[var(--hairline)] p-6">
              <p className="mono-label text-accent">PROJECT FACTS</p>
              <dl className="mt-5 divide-y divide-[var(--hairline)] text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="mono-label text-faint">Category</dt>
                  <dd className="text-right text-paper">{project.category}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="mono-label text-faint">Status</dt>
                  <dd className="text-right text-sage">{project.status}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="mono-label text-faint">Repository created</dt>
                  <dd className="text-right font-mono text-[0.8125rem] text-paper">
                    {project.createdAt}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="mono-label text-faint">Languages</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.languages.map((lang) => (
                      <span
                        key={lang}
                        className="border border-[var(--hairline)] px-2 py-1 font-mono text-[0.75rem] text-muted"
                      >
                        {lang}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="border border-[var(--hairline)] p-6">
              <p className="mono-label text-accent">STACK</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="border border-[var(--hairline)] bg-surface/60 px-2.5 py-1.5 font-mono text-[0.75rem] text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[var(--hairline)] p-6">
              <p className="mono-label text-accent">LINKS</p>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring mono-label inline-flex items-center gap-1.5 text-paper hover:text-accent"
                  >
                    Source code <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
                {project.liveUrl ? (
                  <li>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring mono-label inline-flex items-center gap-1.5 text-paper hover:text-accent"
                    >
                      Live deployment <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ) : null}
                {project.docsUrl ? (
                  <li>
                    <a
                      href={project.docsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring mono-label inline-flex items-center gap-1.5 text-paper hover:text-accent"
                    >
                      Documentation <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          </aside>
        </div>

        <nav
          aria-label="Project navigation"
          className="mt-20 grid gap-px border border-[var(--hairline)] bg-[var(--hairline)] sm:grid-cols-2"
        >
          <Link
            href={`/projects/${previous.slug}`}
            className="focus-ring group bg-ink p-6 transition-colors hover:bg-surface"
          >
            <span className="mono-label inline-flex items-center gap-2 text-faint">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> Previous
            </span>
            <span className="mt-2 block text-xl font-medium text-paper group-hover:text-accent">
              {previous.name}
            </span>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="focus-ring group bg-ink p-6 text-right transition-colors hover:bg-surface"
          >
            <span className="mono-label inline-flex items-center justify-end gap-2 text-faint">
              Next <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="mt-2 block text-xl font-medium text-paper group-hover:text-accent">
              {next.name}
            </span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
