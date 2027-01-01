import type { SkillGroup } from "@/types";

/**
 * Technologies are included only where they appear in public repository
 * manifests, source files or documented deployments. This is a working map,
 * not a claim of equal depth in every item.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    index: "01",
    title: "Frontend",
    caption: "Typed interfaces & design systems",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    id: "backend",
    index: "02",
    title: "Backend",
    caption: "APIs, services & relational data",
    items: ["Node.js", "Express", "Python", "REST APIs", "PostgreSQL", "Prisma"],
  },
  {
    id: "web3",
    index: "03",
    title: "Blockchain & Web3",
    caption: "Contracts, consensus & integrations",
    items: [
      "Solidity",
      "EVM development",
      "GenLayer",
      "Smart contracts",
      "Wallet integration",
      "Stellar / Soroban",
      "Rust (contracts)",
      "X Layer",
    ],
  },
  {
    id: "tools",
    index: "04",
    title: "Tools",
    caption: "Build, test & ship",
    items: ["Git", "GitHub", "Vercel", "Hardhat", "Foundry", "CMake"],
  },
];

export const stackTicker = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Solidity",
  "Rust",
  "GenLayer",
  "Soroban",
];
