import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Github, Twitter } from "lucide-react";
import { site } from "@/data/site";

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
            <div className="mt-5 flex gap-3">
              <a
                href={site.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub — dani12po"
                className="grid h-10 w-10 place-items-center rounded-full border border-paper/25 transition-colors hover:border-paper hover:bg-paper hover:text-ink"
              >
                <Github className="h-4.5 w-4.5" />
              </a>
              <a
                href={site.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X — @Iq_dani26"
                className="grid h-10 w-10 place-items-center rounded-full border border-paper/25 transition-colors hover:border-paper hover:bg-paper hover:text-ink"
              >
                <Twitter className="h-4.5 w-4.5" />
              </a>
            </div>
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

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 pt-6 text-xs tracking-wide text-paper/40">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-semibold text-paper/60 transition-colors hover:text-paper"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
