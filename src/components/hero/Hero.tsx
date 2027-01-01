import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { site } from "@/data/site";
import { stackTicker } from "@/data/skills";
import { SignalField } from "./SignalField";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      <div className="bg-architecture pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <div className="mb-8 inline-flex items-center gap-3 border border-[var(--hairline)] bg-surface/60 px-3.5 py-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-node absolute inline-flex h-2 w-2 rounded-full bg-sage" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
              </span>
              <span className="mono-label text-muted">{site.availability}</span>
            </div>

            <p className="mono-label mb-4 text-accent">PORTFOLIO / 2027</p>
            <h1 className="text-[clamp(3.3rem,8.2vw,7.4rem)] font-medium leading-[0.94] tracking-[-0.05em] text-paper">
              Nwakor
              <br />
              <span className="editorial-serif italic text-accent">Uche</span>
              <span className="text-accent">.</span>
            </h1>

            <div className="mt-7 flex items-center gap-4">
              <span className="h-px w-10 bg-accent/60" aria-hidden="true" />
              <p className="mono-label text-paper sm:text-[0.8125rem]">{site.title}</p>
            </div>

            <p className="mt-7 max-w-xl text-[1.0625rem] leading-[1.75] text-muted sm:text-[1.2rem]">
              {site.intro}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="#projects"
                className="focus-ring mono-label inline-flex h-12 items-center gap-2.5 bg-accent px-6 font-medium text-ink transition-colors hover:bg-paper"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={site.cvUrl}
                download="Nwakor-Uche-CV.pdf"
                className="focus-ring mono-label inline-flex h-12 items-center gap-2.5 border border-[var(--hairline-strong)] px-5 text-paper transition-colors hover:border-accent hover:text-accent"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <SocialLinks />
              <a
                href="#about"
                className="focus-ring mono-label inline-flex items-center gap-1 text-faint transition-colors hover:text-paper"
              >
                About me <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <SignalField />
          </div>
        </div>

        <div className="mt-16 border-t border-[var(--hairline)] pt-6 lg:mt-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <span className="mono-label text-faint">VERIFIED STACK / PUBLIC REPOS</span>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {stackTicker.map((item) => (
                <li key={item} className="font-mono text-[0.8125rem] text-muted">
                  <span className="mr-2 text-accent/70">·</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
