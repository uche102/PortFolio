import { GithubIcon } from "@/components/ui/BrandIcons";
import { ArrowUpRight, Star } from "lucide-react";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { getGitHubSnapshot } from "@/lib/github";

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export async function GitHubSection() {
  const snapshot = await getGitHubSnapshot();
  const isLive = snapshot.source === "live";

  return (
    <section id="github" className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <SectionHeading
        id="github-title"
        index="05"
        label="GitHub Integration"
        title={
          <>
            Code in the <span className="editorial-serif italic text-accent">open</span>.
          </>
        }
        description="Repository data is fetched from the public GitHub API and cached for 30 minutes, with a checked-in snapshot as a fallback when the API is unavailable."
      />

      <div className="border border-[var(--hairline)] bg-surface/50">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline)] px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <GithubIcon className="h-4 w-4 text-accent" aria-hidden="true" />
            <span className="mono-label text-paper">github.com/{snapshot.profile.login}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 border border-[var(--hairline)] px-2.5 py-1 font-mono text-[0.75rem] text-muted">
              <span
                className={`h-1.5 w-1.5 rounded-full ${isLive ? "bg-sage" : "bg-accent"}`}
                aria-hidden="true"
              />
              {isLive ? "LIVE GITHUB API" : "LOCAL SNAPSHOT"}
            </span>
            <a
              href={snapshot.profile.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring mono-label inline-flex items-center gap-1 text-accent transition-colors hover:text-paper"
            >
              Profile <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[var(--hairline)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            {
              label: "Public repositories",
              value: String(snapshot.profile.publicRepos),
            },
            { label: "Followers", value: String(snapshot.profile.followers) },
            {
              label: "GitHub since",
              value: formatDate(snapshot.profile.createdAt),
            },
          ].map((stat) => (
            <div key={stat.label} className="px-5 py-6 sm:px-7">
              <p className="mono-label text-faint">{stat.label}</p>
              <p className="mt-2 font-mono text-2xl font-medium tracking-tight text-paper">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-[var(--hairline)]">
          <div className="flex items-center justify-between border-b border-[var(--hairline)] px-5 py-3 sm:px-7">
            <span className="mono-label text-faint">FEATURED REPOSITORIES</span>
            <span className="mono-label text-faint">ORIGINAL · NON-FORK</span>
          </div>
          <ul className="divide-y divide-[var(--hairline)]">
            {snapshot.repos.map((repo) => (
              <li
                key={repo.fullName}
                className="grid gap-3 px-5 py-4 transition-colors hover:bg-white/[0.04] sm:px-7 lg:grid-cols-[1.4fr_0.55fr_0.55fr_auto] lg:items-center lg:gap-6"
              >
                <div className="min-w-0">
                  <a
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1.5 font-mono text-sm text-paper transition-colors hover:text-accent"
                  >
                    {repo.name}
                    <ArrowUpRight className="h-3.5 w-3.5 text-faint" aria-hidden="true" />
                  </a>
                  {repo.description ? (
                    <p className="mt-1 line-clamp-1 text-[0.8125rem] text-muted">
                      {repo.description}
                    </p>
                  ) : (
                    <p className="mt-1 font-mono text-[0.75rem] text-faint">
                      See repository README for details
                    </p>
                  )}
                </div>
                <span className="font-mono text-[0.8125rem] text-muted">
                  {repo.language ?? "—"}
                </span>
                <div className="flex items-center gap-4 font-mono text-[0.8125rem] text-faint">
                  <span className="inline-flex items-center gap-1" title="Stars">
                    <Star className="h-3 w-3" aria-hidden="true" /> {repo.stars}
                  </span>
                  <span>pushed {formatDate(repo.pushedAt)}</span>
                </div>
                {repo.homepage ? (
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring mono-label inline-flex items-center gap-1 text-accent transition-colors hover:text-paper"
                  >
                    Demo <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="mono-label text-faint">NO DEMO</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-5 font-mono text-[0.75rem] text-faint">
        {isLive
          ? "Live data from api.github.com (cached 30 min). Repository counts are not treated as achievements."
          : "Showing the checked-in snapshot captured on 2027-01-01 because api.github.com is unavailable."}
      </p>
    </section>
  );
}
