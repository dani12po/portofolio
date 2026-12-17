import { Blocks, Bot, Coins, Cpu, Layers, Wrench } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const areas = [
  {
    icon: Layers,
    title: "Frontend Development",
    text: "Modern web platforms with typed, component-driven interfaces and wallet-native flows.",
    chips: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
  },
  {
    icon: Blocks,
    title: "Backend Development",
    text: "Application logic, payment orchestration, and database-backed services.",
    chips: ["PostgreSQL", "Prisma", "Neon", "REST APIs"],
  },
  {
    icon: Coins,
    title: "Web3 & Blockchain",
    text: "On-chain products across Solana and EVM ecosystems — swaps, liquidity, bridges, token tooling.",
    chips: ["Solana Web3.js", "Wagmi", "Jupiter", "Raydium"],
  },
  {
    icon: Cpu,
    title: "Software Engineering",
    text: "Systems-level work: a statically typed language, its compiler, interpreter, and installer.",
    chips: ["Rust", "Compilers", "CLI Tooling"],
  },
  {
    icon: Wrench,
    title: "Developer Tools",
    text: "Automation scripts and utilities that remove repetitive operational work.",
    chips: ["Python", "Web3.py", "Automation"],
  },
  {
    icon: Bot,
    title: "AI Exploration",
    text: "Experimenting with AI agents and automation workflows alongside traditional software.",
    chips: ["AI Agents", "Workflow Automation"],
  },
];

export default function ExpertiseSection() {
  return (
    <section id="expertise" className="bg-paper py-24 md:py-36">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Expertise" title={"What I\nWork With"} />
          <Reveal delay={0.15}>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              No percentage bars, no invented proficiency scores — just the technologies evidenced
              by shipped projects and public repositories.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((area, i) => (
            <Reveal key={area.title} delay={(i % 3) * 0.08} className="h-full">
              <article className="group flex h-full flex-col rounded-[var(--radius-lg)] border border-line bg-bg p-7 transition-all duration-500 hover:-translate-y-1.5 hover:bg-ink hover:text-paper hover:shadow-[var(--shadow-soft)]">
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-paper transition-colors duration-500 group-hover:bg-paper group-hover:text-ink">
                    <area.icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-sm text-ink/25 transition-colors duration-500 group-hover:text-paper/40">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="font-display mt-6 text-xl tracking-wide uppercase">{area.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted transition-colors duration-500 group-hover:text-paper/60">
                  {area.text}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${area.title} technologies`}>
                  {area.chips.map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full border border-line-strong px-3 py-1 text-xs font-semibold transition-colors duration-500 group-hover:border-paper/30"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
