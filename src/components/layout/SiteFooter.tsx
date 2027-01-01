import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--hairline)] bg-surface/40">
      <div className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <Link href="/" className="focus-ring font-mono text-2xl font-medium tracking-tight">
              {site.name.split(" ")[0]}
              <span className="text-accent"> {site.name.split(" ")[1]}</span>
              <span className="text-accent">.</span>
            </Link>
            <p className="mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-muted">
              Full-stack software development and blockchain systems. Every project description here
              is grounded in public source code and clearly states its current status.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring mono-label inline-flex items-center gap-1 text-muted transition-colors hover:text-paper"
            >
              GitHub <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${site.email}`}
              className="focus-ring mono-label inline-flex items-center gap-1 text-muted transition-colors hover:text-paper"
            >
              Email <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <Link
              href="/#projects"
              className="focus-ring mono-label text-muted transition-colors hover:text-paper"
            >
              Projects
            </Link>
            <Link
              href="/#contact"
              className="focus-ring mono-label text-muted transition-colors hover:text-paper"
            >
              Contact
            </Link>
            <a
              href="#top"
              className="focus-ring mono-label inline-flex items-center gap-1.5 text-accent transition-colors hover:text-paper"
              aria-label="Back to top"
            >
              Top <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[var(--hairline)] pt-6 text-[0.8125rem] text-faint sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. Built with Next.js, TypeScript &amp; Tailwind
            CSS.
          </p>
          <p className="font-mono">NO INVENTED CREDENTIALS · VERIFIED SOURCES ONLY</p>
        </div>
      </div>
    </footer>
  );
}
