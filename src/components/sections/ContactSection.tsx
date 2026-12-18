import { ArrowUpRight, Globe, Mail } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SocialIcon from "@/components/ui/SocialIcon";
import { site, socialProfiles } from "@/data/site";

const primaryChannels = [
  {
    icon: "github" as const,
    label: "GitHub",
    handle: "@dani12po",
    href: site.socials.github,
    note: "Repositories, experiments, and open work.",
  },
  ...(site.email
    ? [
        {
          icon: "mail" as const,
          label: "Email",
          handle: site.email,
          href: `mailto:${site.email}`,
          note: "For project conversations and collaboration.",
        },
      ]
    : []),
];

// The four social accounts (X, LinkedIn, Instagram, Facebook) live in the
// dedicated Social Connections section so no profile is listed twice.
const socialLinks = socialProfiles.filter((profile) => profile.key !== "github");

export default function ContactSection() {
  return (
    <>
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
              The fastest way to reach me is through GitHub for code and collaboration. Prefer
              social? Every verified profile is listed in the social connections below.
            </p>
          </Reveal>

          <div
            className={`mt-14 grid gap-5 ${
              primaryChannels.length >= 2 ? "md:grid-cols-2" : "md:grid-cols-1"
            }`}
          >
            {primaryChannels.map((channel, i) => (
              <Reveal key={channel.label} delay={i * 0.08} className="h-full">
                <a
                  href={channel.href}
                  {...(channel.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  aria-label={
                    channel.href.startsWith("http")
                      ? `Visit Imam Qolandani on ${channel.label}`
                      : undefined
                  }
                  className="group flex h-full flex-col rounded-[var(--radius-lg)] border border-line bg-bg p-7 transition-all duration-500 hover:-translate-y-1.5 hover:bg-ink hover:text-paper hover:shadow-[var(--shadow-soft)] active:scale-[0.99]"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-ink text-paper transition-colors duration-500 group-hover:bg-paper group-hover:text-ink">
                      {channel.icon === "mail" ? (
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <SocialIcon name={channel.icon} className="h-5 w-5" />
                      )}
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 opacity-40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      aria-hidden="true"
                    />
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

      <section aria-labelledby="social-connections" className="bg-bg py-20 md:py-28">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Elsewhere</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2
              id="social-connections"
              className="font-display mt-4 text-[clamp(2rem,5vw,3.5rem)] leading-[0.95] tracking-tight uppercase"
            >
              Social Connections
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              Verified profiles, listed publicly on GitHub — follow along or reach out on the
              platform you prefer.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {socialLinks.map((profile, i) => (
              <li key={profile.key} className="h-full">
                <Reveal delay={i * 0.06} className="h-full">
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit Imam Qolandani on ${profile.label}`}
                    className="group flex h-full items-center gap-4 rounded-[var(--radius-lg)] border border-line bg-paper p-5 transition-all duration-500 hover:-translate-y-1 hover:bg-ink hover:text-paper hover:shadow-[var(--shadow-soft)] active:scale-[0.99]"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-paper transition-colors duration-500 group-hover:bg-paper group-hover:text-ink">
                      <SocialIcon name={profile.key} className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold tracking-[0.2em] text-muted uppercase transition-colors duration-500 group-hover:text-paper/50">
                        {profile.label}
                      </span>
                      <span className="font-display mt-0.5 block truncate text-xl tracking-tight">
                        {profile.handle}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="ml-auto h-5 w-5 shrink-0 opacity-40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={0.2}>
            <a
              href={site.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Imam Qolandani's personal website (opens in a new tab)"
              className="group mt-8 inline-flex items-center gap-2.5 text-sm font-semibold text-muted transition-colors hover:text-ink"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              Personal website — iqdmedia.dpdns.org
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
