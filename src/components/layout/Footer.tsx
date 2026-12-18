import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import SocialIcon from "@/components/ui/SocialIcon";
import { site, socialProfiles } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper">
      <div className="wrap py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src={site.logo}
                alt="IQ monogram logo of IMAM QOLANDANI"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover ring-1 ring-paper/30"
              />
              <p className="font-display text-2xl tracking-[0.08em] uppercase">{site.name}</p>
            </div>
            <p className="mt-2 text-sm text-paper/50">{site.role}</p>
            <ul className="mt-6 flex flex-wrap gap-3" aria-label="Social profiles">
              {socialProfiles.map((profile) => (
                <li key={profile.key}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit Imam Qolandani on ${profile.label}`}
                    title={`${profile.label} — ${profile.handle}`}
                    className="grid h-10 w-10 place-items-center rounded-full border border-paper/25 transition-all duration-300 hover:border-paper hover:bg-paper hover:text-ink active:scale-95"
                  >
                    <SocialIcon name={profile.key} className="h-4.5 w-4.5" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={site.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Imam Qolandani's personal website (opens in a new tab)"
              className="mt-5 inline-flex items-center gap-1.5 text-sm text-paper/50 transition-colors hover:text-paper"
            >
              Personal website
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-3 text-sm md:items-end">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-paper/60 transition-colors hover:text-paper"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 pt-6 text-xs tracking-wide text-paper/70">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-semibold text-paper/60 transition-colors hover:text-paper"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
