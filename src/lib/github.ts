import { githubFallback } from "@/data/github-fallback";
import type { GitHubSnapshot } from "@/types";

const GITHUB_USERNAME = "uche102";

interface RawGitHubUser {
  login: string;
  name: string | null;
  html_url: string;
  public_repos: number;
  followers: number;
  created_at: string;
}

interface RawGitHubRepo {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
}

function headers(): HeadersInit {
  const token = process.env.GITHUB_TOKEN;
  return {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "nwakor-uche-portfolio",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

/** Server-side GitHub read with a static snapshot fallback. Never throws. */
export async function getGitHubSnapshot(): Promise<GitHubSnapshot> {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers: headers(),
        next: { revalidate: 1800 },
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed&type=owner`,
        { headers: headers(), next: { revalidate: 1800 } },
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return { ...githubFallback, fetchedAt: new Date().toISOString() };
    }

    const [user, repos] = (await Promise.all([userRes.json(), reposRes.json()])) as [
      RawGitHubUser,
      RawGitHubRepo[],
    ];

    if (!user?.login || !Array.isArray(repos)) {
      return { ...githubFallback, fetchedAt: new Date().toISOString() };
    }

    const liveByName = new Map(repos.map((repo) => [repo.name, repo]));
    const featured = githubFallback.repos.map((fallback) => {
      const live = liveByName.get(fallback.name);
      if (!live) return fallback;
      return {
        name: live.name,
        fullName: live.full_name,
        htmlUrl: live.html_url,
        description: live.description,
        homepage: live.homepage,
        language: live.language,
        stars: live.stargazers_count,
        pushedAt: live.pushed_at,
        fork: live.fork,
      };
    });

    return {
      profile: {
        login: user.login,
        name: user.name ?? GITHUB_USERNAME,
        htmlUrl: user.html_url,
        publicRepos: user.public_repos,
        followers: user.followers,
        createdAt: user.created_at,
      },
      repos: featured,
      source: "live",
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    return githubFallback;
  }
}
