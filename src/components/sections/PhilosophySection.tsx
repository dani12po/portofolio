import Reveal from "@/components/ui/Reveal";

const principles = [
  {
    word: "Think",
    text: "Start with the problem, not the tech. Understand the constraints before writing a single line.",
  },
  {
    word: "Build",
    text: "Theory only goes so far. Working software — even imperfect — teaches more than planning forever.",
  },
  {
    word: "Experiment",
    text: "New ecosystems move fast. Prototyping across chains, languages, and stacks keeps the craft sharp.",
  },
  {
    word: "Improve",
    text: "Ship, measure, refine. Documented limitations are a feature of honest engineering, not a flaw.",
  },
];

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="relative overflow-hidden bg-ink py-24 text-paper md:py-36">
      <div aria-hidden="true" className="bg-grid-dark absolute inset-0 opacity-60" />
      <div className="wrap relative">
        <Reveal>
          <p className="eyebrow text-paper/50">Personal Philosophy</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display mt-5 max-w-4xl text-[clamp(2.4rem,6vw,4.75rem)] leading-[0.95] tracking-tight uppercase">
            Think. Build. <span className="text-stroke">Experiment.</span> Improve.
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-6 max-w-2xl leading-relaxed text-paper/60">
            Curiosity about how systems work, a bias toward building practical things, and a habit
            of continuous learning — that is the whole approach, applied to everything from a
            language compiler to a cross-chain bridge script.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius-lg)] border border-paper/15 bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => (
            <Reveal key={p.word} delay={i * 0.08} className="h-full">
              <article className="group flex h-full flex-col bg-ink p-7 transition-colors duration-500 hover:bg-paper hover:text-ink">
                <span className="font-display text-sm text-paper/40 transition-colors duration-500 group-hover:text-ink/40">
                  0{i + 1}
                </span>
                <h3 className="font-display mt-10 text-3xl tracking-tight uppercase">{p.word}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/55 transition-colors duration-500 group-hover:text-ink/60">
                  {p.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
