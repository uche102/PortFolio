import type { Project } from "@/types";

/**
 * Every statement here is drawn from the repository READMEs, package manifests,
 * language statistics, or the live deployments checked when this site was built.
 * Status caveats are intentionally explicit — nothing is inflated into a claim
 * of live payments, production deployments, awards, or employment.
 *
 * Real screenshots: run `npm run screenshots` on a machine with Playwright
 * installed to capture live deployments into public/images/screenshots/ and
 * automatically populate `screenshot` fields here.
 */
export const projects: Project[] = [
  {
    slug: "powercircle",
    name: "PowerCircle",
    tagline: "Household electricity planning with an optional Testnet proof",
    category: "Full-Stack",
    status: "Active · Planner-first (payments paused)",
    summary:
      "A browser-based household energy planner: model appliance use, test what-if changes, compare with whole-home meter readings, and optionally anchor a salted SHA-256 plan fingerprint on Stellar Testnet.",
    description: [
      "PowerCircle is an anonymous planning loop for households. Users add appliance presets or custom entries with editable wattage, hours and quantity, explore what-if changes, enter their own tariff, and compare estimates against two whole-home meter readings.",
      "Planner data stays in browser storage. An optional wallet flow on Stellar Testnet signs a single Manage Data operation containing a salted SHA-256 fingerprint of the plan — no raw appliance data, no payment, and no token transfer.",
      "The repository also contains a TypeScript/Express API with Zod validation, a Prisma 7 + PostgreSQL persistence layer, and a Soroban/Rust audit contract for the earlier marketplace design. Public provider discovery and payment flows are currently paused; payment-mutating APIs return HTTP 503 by default.",
    ],
    highlights: [
      "Appliance presets, editable usage estimates and what-if scenario planning",
      "Whole-home meter comparison using two readings and elapsed days",
      "Optional Stellar Testnet plan anchoring via a salted SHA-256 Manage Data operation",
      "Validated Express REST API with Prisma 7 / PostgreSQL and an explicit in-memory demo store",
    ],
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Zod",
      "PostgreSQL",
      "Prisma",
      "Stellar Testnet",
      "Soroban / Rust (legacy)",
    ],
    languages: ["TypeScript", "Rust", "CSS"],
    githubUrl: "https://github.com/uche102/Powercircle",
    liveUrl: "https://powercircle.vercel.app/",
    docsUrl: "https://github.com/uche102/Powercircle#readme",
    visual: "grid",
    visualLabel: "ENERGY / PLAN",
    image: "/images/powercircle-logo.png",
    createdAt: "2026-12-21",
    caseStudy: {
      problem:
        "Households need a practical way to understand estimated appliance use and compare it with whole-home meter readings — without creating an account or relying on assumed live tariffs. An earlier provider-marketplace and payment direction was paused, so the public product needed an honest, self-contained loop.",
      architectureDecision:
        "Keep planner data browser-local and anonymous: appliance entries, tariff and meter readings stay in browser storage. Where a verifiable commitment is useful, anchor only a salted SHA-256 plan fingerprint via one Stellar Testnet Manage Data operation (100 stroops base fee; 0.5 XLM reserve on first entry), never raw household data or payments. On the server, a repository interface separates business rules from persistence so the Express + Zod API runs against PostgreSQL/Prisma in production or an explicitly labelled in-memory demo store.",
      implementation: [
        "Appliance presets with editable wattage, hours and quantity; untouched legacy 100 W placeholders are migrated to 'unknown' rather than treated as real values",
        "What-if scenario planning, user-entered tariff calculations, two-reading meter comparison, and rough solar/battery starting points with installer caveats",
        "Optional VARIAL Testnet anchoring that produces a local salted proof file and a Stellar Expert transaction link",
        "Payment-mutating API endpoints gated to HTTP 503 by default while legacy provider, wallet, Stellar and Soroban code remains dormant",
      ],
      tradeoffs: [
        "Planner figures are estimates from user-provided inputs — not live measurements, live tariffs, guaranteed supply or engineering-grade equipment sizing",
        "The optional Testnet anchor makes the wallet address and fingerprint public; losing the local salt prevents independent verification of the plan",
        "Provider discovery, accounts and payment flows are paused, so the repository contains more code than the current public product exposes",
      ],
      status:
        "Public planner is live at powercircle.vercel.app. The checked-in hackathon report explicitly states that Soroban contract compilation and live Testnet execution were not claimed.",
    },
    verifiedNotes: [
      "Public provider discovery, consumer/provider accounts and all payment flows are paused. No payment is available in the current public product.",
      "Planner figures are estimates from user-provided inputs, not live measurements, live tariffs or engineering-grade equipment sizing.",
      "Stellar Testnet anchoring stores only a salted plan fingerprint; losing the local salt prevents independent verification of the commitment.",
    ],
    architecture: [
      {
        layer: "Frontend",
        technology: "React · TypeScript · Vite · Tailwind CSS",
        role: "Public energy planner and restricted internal reviewer UI",
      },
      {
        layer: "API",
        technology: "Node.js · Express · TypeScript · Zod",
        role: "Validated REST API, authorization and workflow rules",
      },
      {
        layer: "Persistence",
        technology: "Prisma 7 · PostgreSQL · PrismaPg",
        role: "Relational storage; explicit in-memory demo repository when DATABASE_URL is unset",
      },
      {
        layer: "Chain (legacy / optional)",
        technology: "Stellar Testnet · Horizon · VARIAL · Soroban/Rust",
        role: "Optional salted plan fingerprint anchor; paused payment audit layer",
      },
    ],
  },
  {
    slug: "computemesh",
    name: "ComputeMesh",
    tagline: "Deterministic C++20 circuit engine with GenLayer verification",
    category: "Web3 & Chain",
    status: "Studionet verifier deployed · Local tests passing",
    summary:
      "A deterministic C++20 TAP-02 circuit execution engine with SHA-256 commitments and a GenLayer Intelligent Contract that recomputes commitments and executes circuits instead of trusting submitted outputs.",
    description: [
      "ComputeMesh parses and serialises canonical TAP-02 NAND, LATCH and REF circuit records, validates signal references and resource limits, resolves nested references with cycle and depth protection, computes SHA-256 circuit commitments, and emits execution evidence.",
      "The GenLayer verifier uses consensus-based interpretation for specification approval and deterministically re-executes approved vectors before accepting a claimed execution. A Vite/React frontend uses genlayer-js to register circuits and run verification reads with an EIP-1193 wallet.",
      "A read-only C++ integration also compares local evaluation against X Layer TapeOut circuit data on chain ID 196 without requiring a private key.",
    ],
    highlights: [
      "C++20 evaluator for ordered NAND, LATCH and REF circuit records",
      "SHA-256 circuit commitments and differential test vectors",
      "GenLayer Intelligent Contract verifier with consensus-gated specification approval",
      "Read-only X Layer TapeOut differential check and React/wallet frontend",
    ],
    stack: [
      "C++20",
      "CMake",
      "OpenSSL",
      "Python",
      "GenLayer",
      "React",
      "TypeScript",
      "Vite",
      "X Layer TapeOut (read-only)",
    ],
    languages: ["C++", "Python", "TypeScript"],
    githubUrl: "https://github.com/uche102/ComputeMesh",
    liveUrl: "https://frontend-five-lake-66.vercel.app",
    docsUrl: "https://github.com/uche102/ComputeMesh#readme",
    visual: "circuit",
    visualLabel: "TAP-02 / NAND",
    createdAt: "2026-10-31",
    caseStudy: {
      problem:
        "On-chain verification of deterministic circuit execution usually means trusting a submitted output or rewriting the evaluator inside a contract. ComputeMesh needed a GenLayer Intelligent Contract to validate commitments and execution for ordered TAP-02 NAND, LATCH and REF records, including nested child circuits.",
      architectureDecision:
        "Put deterministic evaluation in a C++20 engine that parses and validates canonical TAP-02 records, resolves REF children with cycle/depth protection, and computes SHA-256 commitments. The GenLayer verifier recomputes the commitment and deterministically re-executes approved vectors rather than trusting claims. Consensus-based interpretation is confined to specification approval via gl.nondet.exec_prompt with validators independently repeating the interpretation.",
      implementation: [
        "C++20 engine with CMake build, OpenSSL SHA-256, differential test vectors and reusable headers under include/",
        "GenLayer Intelligent Contract with approve_specification, verify_execution and constrained recovery for incompatible approvals — recomputes commitments and never offers an unrestricted reset",
        "React/Vite frontend using genlayer-js for circuit registration and verification reads with an EIP-1193 wallet, plus a review-gated AI Circuit Builder that only feeds the deterministic verifier",
        "Read-only C++ X Layer TapeOut differential client comparing local eval results against the pinned processor and circuit 1 on chain 196",
      ],
      tradeoffs: [
        "REF vectors are rejected at approval time because child definitions are not part of the approval call; REF execution is checked by verify_execution once registered children are supplied",
        "The live consensus approval path requires a GenLayer network with nondeterministic execution configured and cannot be proven by the local deterministic test suite alone",
        "Storage schema and approval ABI changes require a new deployment rather than an in-place upgrade of the existing Studionet verifier",
      ],
      status:
        "Studionet verifier deployed at 0x3Dc90F4fEd216d0156c2B7c5608ae848DaA94AE9. Local C++ and differential checks pass; live consensus approval still requires a funded GenLayer wallet and RPC credentials.",
    },
    verifiedNotes: [
      "The live consensus approval path requires a GenLayer network with configured nondeterministic execution and cannot be proven by the local deterministic test suite alone.",
      "The deployer script has not been run against a live network from the repository because no wallet or RPC credentials are present.",
      "Circuit registration and specification approval on the deployed Studionet verifier require the recorded administrator wallet.",
    ],
    architecture: [
      {
        layer: "Execution engine",
        technology: "C++20 · CMake · OpenSSL",
        role: "Canonical TAP-02 parsing, validation, nested REF resolution, SHA-256 commitments and evidence",
      },
      {
        layer: "Verification",
        technology: "Python · GenLayer Intelligent Contracts",
        role: "Recomputes commitments, consensus-checks specifications, executes approved vectors",
      },
      {
        layer: "Interface",
        technology: "React · TypeScript · Vite · genlayer-js",
        role: "Circuit registration and verification reads with an EIP-1193 browser wallet",
      },
      {
        layer: "Differential check",
        technology: "C++ JSON-RPC client",
        role: "Read-only comparison against X Layer TapeOut eval results",
      },
    ],
  },
  {
    slug: "nexusfi",
    name: "NexusFi",
    tagline: "GenLayer-governed lending protocol prototype",
    category: "Web3 & Chain",
    status: "Testnet prototype · Phase 1 implemented",
    summary:
      "A testnet-only DeFi prototype where deterministic Solidity contracts retain custody and accounting, while GenLayer produces bounded, expiring decision records that Solidity verifies before sensitive workflows proceed.",
    description: [
      "NexusFi separates deterministic financial state from consensus-derived decisions. Solidity contracts hold assets and enforce accounting rules; a GenLayer Intelligent Contract produces time-bounded assessment records that the EVM layer verifies before allow-listed actions run.",
      "The repository includes Hardhat contracts and tests, a Python Intelligent Contract, a TypeScript server-side bridge targeting Studionet evaluators, a Sepolia deployment script, and a React/Vite dashboard with live contract reads.",
      "Phase 1 foundation and the lending workflow are implemented and locally tested. Live end-to-end verification still requires configured, funded testnet accounts.",
    ],
    highlights: [
      "Two-layer design: deterministic Solidity custody plus GenLayer decision records",
      "Lending workflow with supplied, collateral and borrow capacity views",
      "Hardhat test suite, Sepolia deployment scripts and server-side GenLayer bridge",
      "Registered assessment browser example with explicit fixture vs. live modes",
    ],
    stack: [
      "Solidity",
      "TypeScript",
      "Hardhat",
      "GenLayer",
      "viem",
      "OpenZeppelin",
      "React",
      "Vite",
    ],
    languages: ["TypeScript", "Python", "Solidity"],
    githubUrl: "https://github.com/uche102/NexusFi",
    liveUrl: "https://nexus-fi-navy.vercel.app",
    docsUrl: "https://github.com/uche102/NexusFi#readme",
    visual: "ledger",
    visualLabel: "LEND / DECISION",
    createdAt: "2026-12-10",
    verifiedNotes: [
      "Testnet-only prototype. No production deployment or real funds are supported.",
      "Live end-to-end verification requires configured, funded testnet accounts; the dashboard shows honest empty states without a wallet.",
      "Contract addresses are not copied into the frontend until deployment verification succeeds.",
    ],
    architecture: [
      {
        layer: "Custody & accounting",
        technology: "Solidity · OpenZeppelin · Hardhat",
        role: "Deterministic lending state, Sepolia-targeted deployment",
      },
      {
        layer: "Decision layer",
        technology: "Python · GenLayer Intelligent Contracts",
        role: "Bounded, expiring assessment records",
      },
      {
        layer: "Bridge",
        technology: "TypeScript · genlayer-js · viem",
        role: "Server-side submission and registry verification",
      },
      {
        layer: "Interface",
        technology: "React · TypeScript · Vite",
        role: "Protocol position dashboard and wallet-gated actions",
      },
    ],
  },
  {
    slug: "insurance-evaluator",
    name: "Insurance Evaluator",
    tagline: "Parametric crop insurance with GenLayer claim evaluation",
    category: "Web3 & Chain",
    status: "Deployment-preparation build · Payouts disabled",
    summary:
      "An end-to-end MVP for parametric crop insurance where a GenLayer Intelligent Contract decides claims from consensus-critical web evidence and Solidity contracts hold policy and payout logic.",
    description: [
      "A farmer-facing React dashboard submits a claim through a TypeScript API/relayer. The backend supplies evaluation arguments to a GenLayer Intelligent Contract, waits for finalisation, and reads the stored decision before any EVM settlement step.",
      "The EVM layer comprises PolicyManager, ClaimsRegistry and PayoutVault contracts tested with Foundry. Studionet is used for evaluation-only operation; it does not implement the EVM contract interface or Ghost delivery needed for payout settlement.",
    ],
    highlights: [
      "GenLayer Intelligent Contract for consensus-critical external evidence",
      "Solidity PolicyManager, ClaimsRegistry and PayoutVault with Foundry tests",
      "TypeScript API/relayer coordinating claim evaluation and finalisation",
      "Deployment preflight validation without simulated payouts",
    ],
    stack: ["Solidity", "TypeScript", "Python", "GenLayer", "Foundry", "React", "Vite", "viem"],
    languages: ["TypeScript", "Solidity", "Python"],
    githubUrl: "https://github.com/uche102/insurance-evaluator",
    liveUrl: "https://frontend-9ajd.vercel.app",
    docsUrl: "https://github.com/uche102/insurance-evaluator#readme",
    visual: "oracle",
    visualLabel: "CLAIM / EVIDENCE",
    createdAt: "2026-12-19",
    verifiedNotes: [
      "Deployment-preparation build: the repository performs no network deployment or transaction.",
      "Studionet is evaluation-only; payout execution is disabled and claims cannot be shown as paid.",
      "Production payout authorisation remains blocked until the pinned GenLayer release exposes an authenticated protocol decision identifier.",
    ],
    architecture: [
      {
        layer: "Client",
        technology: "React · TypeScript · Vite · viem",
        role: "Farmer dashboard",
      },
      {
        layer: "Relayer",
        technology: "TypeScript · genlayer-js",
        role: "Submits evaluation arguments, waits for finalisation, reads stored decision",
      },
      {
        layer: "Evidence consensus",
        technology: "Python · GenLayer Intelligent Contract",
        role: "Evaluates consensus-critical web evidence on Studionet",
      },
      {
        layer: "Settlement",
        technology: "Solidity · Foundry",
        role: "PolicyManager, ClaimsRegistry, PayoutVault; ghost-only decision receiver",
      },
    ],
  },
  {
    slug: "stellar-sentinel",
    name: "Stellar Sentinel",
    tagline: "Open-source Soroban observability and security monitoring",
    category: "Developer Tooling",
    status: "Open-source · Live dashboard",
    summary:
      "An open-source observability and security monitoring platform for Stellar Soroban smart contracts, combining a checkpointed Testnet event indexer with a live network dashboard.",
    description: [
      "The TypeScript indexer connects to PostgreSQL, reads the latest Stellar Testnet ledger, fetches contract events across a ledger range, normalises them, and persists them with a checkpoint that only advances after successful processing.",
      "The deployed dashboard surfaces Network Pulse data from Horizon and Soroban RPC — latest ledger, close times, transaction success rate, an XLM/USD oracle price guard, transactions per ledger, recent ledgers — plus an Explorer and a Soroban event Sentinel view.",
    ],
    highlights: [
      "Checkpointed Stellar Testnet ledger and event indexer into PostgreSQL",
      "Live Network Pulse: ledger metrics, RPC health, transaction success rate",
      "Multi-oracle XLM/USD median price guard with staleness and divergence flags",
      "Explorer and Soroban event Sentinel views in the live deployment",
    ],
    stack: ["TypeScript", "Node.js", "PostgreSQL", "@stellar/stellar-sdk", "pg", "Soroban RPC"],
    languages: ["TypeScript"],
    githubUrl: "https://github.com/uche102/stellar-sentinel",
    liveUrl: "https://stellar-sentinel.vercel.app",
    visual: "pulse",
    visualLabel: "LEDGER / PULSE",
    createdAt: "2026-09-12",
    caseStudy: {
      problem:
        "Soroban developers need visibility into what is happening on Stellar Testnet — ledger health, transaction outcomes, oracle price sanity and contract events — without stitching together raw RPC calls and manual queries.",
      architectureDecision:
        "Split the system into two complementary surfaces: a checkpointed indexer that fetches Testnet ledgers and events through @stellar/stellar-sdk, normalises them, and persists rows into PostgreSQL, advancing the last-processed-ledger checkpoint only after every event is saved; and a live dashboard reading Horizon and Soroban RPC directly for real-time network metrics.",
      implementation: [
        "TypeScript indexer under src/stellar and src/database with ledger-range fetching, event normalisation, checkpoint state and an explicit DATABASE_URL requirement",
        "PostgreSQL persistence via pg for event records and indexer state",
        "Live dashboard with Network Pulse (latest ledger, close times, transaction success rate, RPC health), transactions-per-ledger bars and a recent ledgers table",
        "Multi-oracle XLM/USD median price guard that flags divergence or staleness, plus Explorer and Soroban event Sentinel views",
      ],
      tradeoffs: [
        "The repository README is minimal, so behaviour is documented from the checked-in source and the live deployment rather than from marketing copy",
        "The indexer requires a configured PostgreSQL connection and targets Stellar Testnet; the hosted dashboard reads public RPC endpoints and refreshes periodically",
      ],
      status:
        "Open-source (ISC) with a live dashboard at stellar-sentinel.vercel.app and repository at github.com/uche102/stellar-sentinel.",
    },
    verifiedNotes: [
      "The repository README is minimal; capabilities above are verified from the checked-in indexer source and the live dashboard.",
      "The indexer requires DATABASE_URL to be configured; it is scoped to Stellar Testnet.",
    ],
    architecture: [
      {
        layer: "Indexer",
        technology: "TypeScript · @stellar/stellar-sdk",
        role: "Fetch, normalise and store Testnet contract events",
      },
      {
        layer: "Persistence",
        technology: "PostgreSQL · pg",
        role: "Event records and last-processed-ledger checkpoints",
      },
      {
        layer: "Dashboard",
        technology: "Live web deployment (Horizon + Soroban RPC)",
        role: "Network Pulse, Explorer and Soroban event views",
      },
    ],
  },
  {
    slug: "lockedin",
    name: "LockedIn",
    tagline: "Post-quantum creator seal & token-lock checks on X Layer",
    category: "Web3 & Chain",
    status: "Hackathon entry · Testnet contracts, frontend MVP",
    summary:
      "An entry for the X Layer × Pump.fun Post-Quantum Season hackathon: check in seconds whether a memecoin creator published an ML-DSA-65 seal and actually locked tokens in a timelocked vault. Factual verdicts only.",
    description: [
      "Traders tap a token to get one factual verdict — Sealed + locked, Sealed only, or No seal found — with the locked amount and unlock date where applicable. Creators use a 3-tap wizard to seal their intent with ML-DSA-65 in the browser and transfer tokens into a timelocked vault.",
      "X Layer mainnet verifies the ML-DSA-65 signature through its native post-quantum precompile. The repository includes PQCreatorRegistry and LaunchLockVault Solidity contracts, a live read-only precompile verification script with dated evidence, and a React/Vite frontend MVP.",
    ],
    highlights: [
      "Browser-side ML-DSA-65 sealing verified by X Layer's native PQ precompile",
      "PQCreatorRegistry and timelocked ERC20 LaunchLockVault contracts",
      "Factual verdict model with no trust scores or safety claims",
      "Reproducible read-only mainnet precompile check with dated evidence",
    ],
    stack: ["Solidity", "JavaScript", "React", "Vite", "@noble/post-quantum", "ethers", "X Layer"],
    languages: ["JavaScript", "Solidity", "CSS"],
    githubUrl: "https://github.com/uche102/LockedIn",
    docsUrl: "https://github.com/uche102/LockedIn#status",
    visual: "seal",
    visualLabel: "ML-DSA-65 / SEAL",
    createdAt: "2026-12-31",
    verifiedNotes: [
      "Unaudited hackathon code; contracts are live on testnet and mainnet deployment is a later milestone.",
      "X Layer account transactions are still ECDSA-signed: LockedIn adds post-quantum creator intent verification, not quantum-proof accounts.",
      "Locks cover only tokens actually transferred into the vault; a seal is a factual record, not a promise of future behaviour.",
      "No live frontend deployment is listed yet; the README notes Vercel deploy and mainnet wiring are pending.",
    ],
    architecture: [
      {
        layer: "Crypto",
        technology: "@noble/post-quantum · ML-DSA-65",
        role: "Browser-side seal generation and signing",
      },
      {
        layer: "On-chain verification",
        technology: "X Layer mainnet PQ precompile (chain 196)",
        role: "Native staticcall verification of ML-DSA-65 signatures",
      },
      {
        layer: "Contracts",
        technology: "Solidity · PQCreatorRegistry · LaunchLockVault",
        role: "Seal registry and timelocked ERC20 custody",
      },
      {
        layer: "Interface",
        technology: "React · Vite · ethers",
        role: "5-second trader check and 3-tap creator wizard",
      },
    ],
  },
  {
    slug: "pactfi",
    name: "PactFi",
    tagline: "Open-source cooperative savings protocol on Stellar/Soroban",
    category: "Web3 & Chain",
    status: "Testnet only · Active development",
    summary:
      "An open-source rotating savings protocol built on Stellar Soroban: members contribute testnet USDC per cycle and receive the pot in a fixed order enforced by Rust contracts rather than a central organiser.",
    description: [
      "PactFi modernises rotating savings traditions (Ajo, Esusu, Adashe, Chama, Stokvel) with Soroban smart contracts as the source of truth for contributions, payouts, membership order, defaults and refunds. Payout executes inside contribute() when a cycle is fully funded; no privileged key can move pooled funds.",
      "The web application uses Next.js App Router with Stellar Wallets Kit and a typed Soroban SDK, while Supabase stores profiles, invitation capabilities, notifications and an indexed cache of on-chain events — never authoritative balances.",
    ],
    highlights: [
      "Factory and Savings Circle Soroban contracts in Rust with no custodian withdrawal",
      "Explicit default, cancellation and refund rules defined before joining",
      "Next.js App Router frontend with Stellar Wallets Kit (Freighter / xBull / Lobstr)",
      "Honest empty states rather than simulated balances or activity",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Rust",
      "Soroban",
      "Stellar Wallets Kit",
      "Supabase",
      "Tailwind CSS",
      "pnpm",
    ],
    languages: ["TypeScript", "Rust"],
    githubUrl: "https://github.com/uche102/pactfi",
    liveUrl: "https://pactfi-three.vercel.app",
    docsUrl: "https://github.com/uche102/pactfi#readme",
    visual: "vault",
    visualLabel: "SOROBAN / CIRCLE",
    image: "/images/pactfi-mark.svg",
    createdAt: "2026-12-31",
    verifiedNotes: [
      "Testnet only. Never send real funds: this is financial infrastructure under active development without an independent security audit.",
      "Supabase is an indexed cache, not the source of truth for balances.",
    ],
    architecture: [
      {
        layer: "Client",
        technology: "Next.js App Router · Stellar Wallets Kit · TypeScript",
        role: "Landing, dashboard and circle flows",
      },
      {
        layer: "Chain",
        technology: "Soroban / Rust · Testnet USDC",
        role: "Factory and circle contracts enforcing custody and rotation",
      },
      {
        layer: "Indexing",
        technology: "Supabase · TypeScript SDK",
        role: "Profiles, unlisted invitations, notifications and event cache",
      },
    ],
  },
];

export const projectBySlug = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);

export const projectCategories = [
  "All",
  "Web3 & Chain",
  "Full-Stack",
  "Developer Tooling",
] as const;
