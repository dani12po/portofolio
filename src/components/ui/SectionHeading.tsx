import Reveal from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  className?: string;
}

export default function SectionHeading({ eyebrow, title, className = "" }: SectionHeadingProps) {
  return (
    <div className={className}>
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-display mt-4 whitespace-pre-line text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.95] tracking-tight uppercase">
          {title}
        </h2>
      </Reveal>
    </div>
  );
}
