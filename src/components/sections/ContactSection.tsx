import { ArrowUpRight, Github, Mail, Twitter } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/data/site";

const channels = [
  {
    icon: Github,
    label: "GitHub",
    handle: "@dani12po",
    href: site.socials.github,
    note: "Repositories, experiments, and open work.",
  },
  {
    icon: Twitter,
    label: "X (Twitter)",
    handle: "@Iq_dani26",
    href: site.socials.x,
    note: "Short updates and things being built.",
  },
  ...(site.email
    ? [
        {
          icon: Mail,
          label: "Email",
          handle: site.email,
          href: `mailto:${site.email}`,
          note: "For project conversations and collaboration.",
        },
      ]
    : []),
];

export default function ContactSection() {
  return (
    <section id="contact" className="bg-paper py-24 md:py-36">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Contact</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display mt-5 max-w-4xl text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] tracking-tight uppercase">
            Have an Idea?
            <br />
            <span className="text-stroke-dark">Let&apos;s Build</span> Something.
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-6 max-w-xl leading-relaxed text-muted">
            The fastest way to reach me is through the channels below — GitHub for code and
            collaboration, X for everything else.
          </p>
        </Reveal>

        <div
          className={`mt-14 grid gap-5 ${
            channels.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"
          }`}
        >
          {channels.map((channel, i) => (
            <Reveal key={channel.label} delay={i * 0.08} className="h-full">
              <a
                href={channel.href}
                {...(channel.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group flex h-full flex-col rounded-[var(--radius-lg)] border border-line bg-bg p-7 transition-all duration-500 hover:-translate-y-1.5 hover:bg-ink hover:text-paper hover:shadow-[var(--shadow-soft)]"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-paper transition-colors duration-500 group-hover:bg-paper group-hover:text-ink">
                    <channel.icon className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 opacity-40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </div>
                <p className="mt-8 text-xs font-bold tracking-[0.2em] text-muted uppercase transition-colors duration-500 group-hover:text-paper/50">
                  {channel.label}
                </p>
                <p className="font-display mt-1 text-2xl tracking-tight">{channel.handle}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted transition-colors duration-500 group-hover:text-paper/60">
                  {channel.note}
                </p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
