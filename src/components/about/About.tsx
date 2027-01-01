import { SectionHeading } from "@/components/layout/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const focusAreas = [
  {
    index: "A",
    title: "Full-stack engineering",
    detail:
      "Typed React and Next.js interfaces, Node/Express and Python services, REST APIs, and PostgreSQL/Prisma data layers.",
  },
  {
    index: "B",
    title: "Smart contracts & EVM",
    detail:
      "Solidity contracts, Hardhat and Foundry test workflows, and wallet-connected applications across testnets.",
  },
  {
    index: "C",
    title: "Blockchain architecture",
    detail:
      "GenLayer Intelligent Contract decision layers, Stellar/Soroban applications, and honest separation of on-chain and off-chain state.",
  },
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <SectionHeading
        id="about-title"
        index="01"
        label="About"
        title={
          <>
            Engineering across the <span className="editorial-serif italic text-accent">stack</span>{" "}
            and the chain.
          </>
        }
        description="A concise introduction to how I build, and what the public work actually demonstrates."
      />

      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Reveal>
          <p className="editorial-serif text-[clamp(1.7rem,2.8vw,2.5rem)] leading-[1.22] text-paper">
            I build complete applications — from typed interfaces and backend infrastructure to
            smart contracts and consensus-backed decision layers.
          </p>
          <p className="mt-6 border-l border-accent/50 pl-5 text-sm leading-relaxed text-muted">
            No employment history, qualifications or awards are claimed on this site. The sections
            below document public repositories, architecture decisions and clearly scoped project
            status.
          </p>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="space-y-5 text-[1.02rem] leading-[1.85] text-muted">
            <p>
              My work centres on full-stack software development with a focus on blockchain and Web3
              systems. On the web layer I build responsive React and Next.js frontends backed by
              TypeScript APIs, Express services, Python tooling and PostgreSQL with Prisma.
            </p>
            <p>
              On the chain layer I write Solidity and Rust smart contracts, integrate browser
              wallets, and design applications around EVM, GenLayer and Stellar/Soroban execution
              models. That includes separating deterministic on-chain custody from consensus-derived
              decisions, and indexing ledger events into queryable infrastructure.
            </p>
            <p>
              I develop practical solutions through independent projects and hackathon submissions,
              with an emphasis on documented architecture, reproducible test suites, and explicit
              statements about what has — and has not — been deployed or verified.
            </p>
          </div>

          <div className="mt-10 grid gap-px border border-[var(--hairline)] bg-[var(--hairline)] sm:grid-cols-3">
            {focusAreas.map((area) => (
              <div key={area.index} className="bg-ink p-5">
                <span className="mono-label text-accent">{area.index} /</span>
                <h3 className="mt-3 text-sm font-medium text-paper">{area.title}</h3>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">{area.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
