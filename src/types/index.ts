export type ProjectCategory = "Web3 & Chain" | "Full-Stack" | "Developer Tooling";

export type VisualVariant = "circuit" | "grid" | "ledger" | "oracle" | "pulse" | "seal" | "vault";

export interface ArchitectureLayer {
  layer: string;
  technology: string;
  role: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  category: ProjectCategory;
  status: string;
  summary: string;
  description: string[];
  highlights: string[];
  stack: string[];
  languages: string[];
  githubUrl: string;
  liveUrl?: string;
  docsUrl?: string;
  visual: VisualVariant;
  visualLabel: string;
  image?: string;
  /** Explicit, source-backed caveats so capabilities are never overstated. */
  verifiedNotes: string[];
  architecture?: ArchitectureLayer[];
  createdAt: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  caption: string;
  items: string[];
}

export interface ExperienceEntry {
  id: string;
  index: string;
  category: string;
  title: string;
  description: string;
  evidenceLabel: string;
  evidenceUrl: string;
  tags: string[];
}

export interface GitHubSnapshot {
  profile: {
    login: string;
    name: string;
    htmlUrl: string;
    publicRepos: number;
    followers: number;
    createdAt: string;
  };
  repos: Array<{
    name: string;
    fullName: string;
    htmlUrl: string;
    description: string | null;
    homepage: string | null;
    language: string | null;
    stars: number;
    pushedAt: string;
    fork: boolean;
  }>;
  source: "live" | "snapshot";
  fetchedAt?: string;
}
