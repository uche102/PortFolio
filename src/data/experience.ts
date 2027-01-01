import type { ExperienceEntry } from "@/types";

/**
 * Only verifiable public activity is listed here: no employment history,
 * academic qualifications, prizes or grants are claimed.
 */
export const experienceEntries: ExperienceEntry[] = [
  {
    id: "hackathons",
    index: "01",
    category: "Hackathon participation",
    title: "Hackathon submissions & testnet demonstrations",
    description:
      "LockedIn is an entry for the X Layer × Pump.fun Post-Quantum Season hackathon, with a live read-only ML-DSA-65 precompile check on X Layer mainnet and contracts on testnet. PowerCircle includes a dated Stellar Testnet hackathon demonstration report documenting offline test and build checks without claiming live transactions. PactFi carries a Drips Stellar Wave designation in its repository.",
    evidenceLabel: "LockedIn README · PowerCircle hackathon report",
    evidenceUrl: "https://github.com/uche102/LockedIn#status",
    tags: ["X Layer", "Stellar Testnet", "Post-quantum", "PactFi"],
  },
  {
    id: "ecosystems",
    index: "02",
    category: "Blockchain ecosystem work",
    title: "GenLayer, Stellar/Soroban & EVM prototypes",
    description:
      "Public repositories explore GenLayer Intelligent Contracts (ComputeMesh, NexusFi, Insurance Evaluator), Stellar/Soroban applications (Stellar Sentinel, PowerCircle, PactFi), and EVM security tooling (LockedIn). These are independent prototypes with documented architecture and explicit testnet or deployment-preparation boundaries.",
    evidenceLabel: "ComputeMesh · NexusFi · Stellar Sentinel",
    evidenceUrl: "https://github.com/uche102/stellar-sentinel",
    tags: ["GenLayer", "Soroban", "Solidity", "Stellar"],
  },
  {
    id: "independent",
    index: "03",
    category: "Independent software projects",
    title: "Full-stack applications built end to end",
    description:
      "Original repositories span React/Vite and Next.js frontends, TypeScript and Node/Express APIs, PostgreSQL/Prisma persistence, and smart contracts — with deployment guides, test suites and live demos where noted on each project page.",
    evidenceLabel: "All public repositories",
    evidenceUrl: "https://github.com/uche102?tab=repositories",
    tags: ["Full-stack", "TypeScript", "PostgreSQL", "Next.js"],
  },
  {
    id: "open-source",
    index: "04",
    category: "Open-source & documentation",
    title: "Public code, specs and engineering runbooks",
    description:
      "PactFi is MIT-licensed and Stellar Sentinel is ISC-licensed. Several repositories include architecture specifications, threat boundaries, deployment runbooks and honest status reports that state what has and has not been verified.",
    evidenceLabel: "PactFi · PowerCircle docs",
    evidenceUrl: "https://github.com/uche102/pactfi#readme",
    tags: ["MIT", "ISC", "Architecture docs", "Runbooks"],
  },
];
