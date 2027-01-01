import { ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { site } from "@/data/site";

interface SocialLinksProps {
  variant?: "hero" | "contact";
}

const links = [
  { label: "GitHub", href: site.github, Icon: GithubIcon },
  ...(site.linkedin ? [{ label: "LinkedIn", href: site.linkedin, Icon: LinkedinIcon }] : []),
];

export function SocialLinks({ variant = "hero" }: SocialLinksProps) {
  const isContact = variant === "contact";

  return (
    <div className="flex flex-wrap items-center gap-3">
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} profile (opens in a new tab)`}
          className={`focus-ring inline-flex items-center gap-2 border transition-colors ${
            isContact
              ? "border-[var(--hairline-strong)] px-4 py-2.5 text-sm text-paper hover:border-accent hover:text-accent"
              : "mono-label h-11 border-[var(--hairline-strong)] px-4 text-muted hover:border-paper/40 hover:text-paper"
          }`}
        >
          <Icon className="h-4 w-4" />
          {label}
          <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
