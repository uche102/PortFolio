"use client";

import { useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { site } from "@/data/site";

interface SocialLinksProps {
  variant?: "hero" | "contact";
}

export function SocialLinks({ variant = "hero" }: SocialLinksProps) {
  const [showLinkedInNote, setShowLinkedInNote] = useState(false);
  const isContact = variant === "contact";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={site.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile (opens in a new tab)"
        className={`focus-ring inline-flex items-center gap-2 border transition-colors ${
          isContact
            ? "border-[var(--hairline-strong)] px-4 py-2.5 text-sm text-paper hover:border-accent hover:text-accent"
            : "mono-label h-11 border-[var(--hairline-strong)] px-4 text-muted hover:border-paper/40 hover:text-paper"
        }`}
      >
        <GithubIcon className="h-4 w-4" aria-hidden="true" />
        GitHub
        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
      </a>

      {site.linkedin ? (
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile (opens in a new tab)"
          className={`focus-ring inline-flex items-center gap-2 border transition-colors ${
            isContact
              ? "border-[var(--hairline-strong)] px-4 py-2.5 text-sm text-paper hover:border-accent hover:text-accent"
              : "mono-label h-11 border-[var(--hairline-strong)] px-4 text-muted hover:border-paper/40 hover:text-paper"
          }`}
        >
          <LinkedinIcon className="h-4 w-4" aria-hidden="true" />
          LinkedIn
          <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
        </a>
      ) : (
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowLinkedInNote((open) => !open)}
            aria-expanded={showLinkedInNote}
            title="No public LinkedIn profile URL has been supplied yet"
            className={`focus-ring inline-flex items-center gap-2 border border-dashed border-[var(--hairline-strong)] text-faint transition-colors hover:border-muted hover:text-muted ${
              isContact ? "px-4 py-2.5 text-sm" : "mono-label h-11 px-4"
            }`}
          >
            <LinkedinIcon className="h-4 w-4" aria-hidden="true" />
            LinkedIn
            <span className="text-[0.6rem] uppercase tracking-widest">pending</span>
          </button>
          {showLinkedInNote ? (
            <div
              role="status"
              className="glass absolute left-0 top-[calc(100%+0.6rem)] z-30 w-72 p-4 text-xs leading-relaxed text-muted shadow-2xl"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="mono-label text-accent">Profile not linked</span>
                <button
                  type="button"
                  onClick={() => setShowLinkedInNote(false)}
                  className="focus-ring text-faint hover:text-paper"
                  aria-label="Dismiss note"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              No LinkedIn URL has been publicly verified. Set{" "}
              <code className="font-mono text-paper">NEXT_PUBLIC_LINKEDIN_URL</code> to enable this
              link.
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
