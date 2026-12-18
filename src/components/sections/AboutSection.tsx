import { Compass, Cpu, Globe2, Hammer } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SocialIcon from "@/components/ui/SocialIcon";
import { socialProfiles } from "@/data/site";

const interests = [
  {
    icon: Hammer,
    title: "Building Products",
    text: "Turning ideas into working software — from language toolchains to Web3 platforms used through a browser.",
  },
  {
    icon: Cpu,
    title: "Emerging Technology",
    text: "Exploring blockchain networks, L2 ecosystems, and tooling that changes how software gets built and shipped.",
  },
  {
    icon: Globe2,
    title: "Open Exploration",
    text: "Commissioning experiments across ecosystems: Solana, EVM chains, Rust systems, and Python automation.",
  },
  {
    icon: Compass,
    title: "Problem Solving",
    text: "Preferring practical outcomes over theory — prototype, measure, refine, and keep what works.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-bg py-24 md:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="About Me" title={"Code,\nCuriosity &\nCraft"} />
          <Reveal delay={0.15}>
            <p className="font-display mt-8 text-[clamp(4rem,10vw,7rem)] leading-none text-ink/45 select-none" aria-hidden="true">
              IQ
            </p>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <p className="text-2xl font-medium leading-snug md:text-[2rem]">
              I&apos;m a developer who enjoys building things, exploring technology, and solving
              problems through creative engineering.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 leading-relaxed text-muted">
              My work sits at the intersection of software engineering and experimentation. One
              week that might mean designing the internals of a programming language toolchain in
              Rust; the next, shipping a wallet-first crypto on-ramp or automating a bridge
              between Ethereum testnets and an L2 network.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-4 leading-relaxed text-muted">
              I care about honest engineering: documenting what actually works, labelling what is
              still in progress, and building systems that behave predictably. This portfolio is a
              growing record of that practice — real projects, real repositories, no inflated
              claims.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <ul
              aria-label="Social profiles"
              className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6 text-sm font-semibold"
            >
              {socialProfiles.map((profile) => (
                <li key={profile.key}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit Imam Qolandani on ${profile.label}`}
                    className="inline-flex items-center gap-2 py-1 text-muted transition-colors hover:text-ink active:opacity-60"
                  >
                    <SocialIcon name={profile.key} className="h-4 w-4" />
                    {profile.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="mt-12 divide-y divide-line border-y border-line">
            {interests.map((area, i) => (
              <Reveal key={area.title} delay={i * 0.06}>
                <article className="group flex gap-5 py-6 transition-colors duration-300">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line-strong bg-paper transition-all duration-300 group-hover:bg-ink group-hover:text-paper">
                    <area.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg tracking-wide uppercase">{area.title}</h3>
                    <p className="mt-1 max-w-md text-sm leading-relaxed text-muted">{area.text}</p>
                  </div>
                  <span className="font-display ml-auto text-sm text-ink/25">0{i + 1}</span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
