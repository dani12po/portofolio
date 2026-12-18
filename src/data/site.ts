/**
 * Single source of truth for personal branding & contact information.
 * Only verified links belong here. Add an email once it is confirmed public.
 */
export const site = {
  // Production domain — single source of truth for metadataBase, canonical
  // URLs, sitemap, robots, and structured data. Change it here only.
  url: "https://imamqolandani.vercel.app",
  name: "IMAM QOLANDANI",
  initials: "IQ",
  role: "Developer / Builder / Technology Enthusiast",
  headline: "Software Developer Building Language Tools, Web3 Products & Developer Tools.",
  intro:
    "I build digital products, explore emerging technologies, and turn ideas into functional experiences.",
  // TODO: set once a public email is confirmed. Empty string = not rendered.
  email: "",
  socials: {
    github: "https://github.com/dani12po",
    x: "https://x.com/Iq_dani26",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ],
  // Hero clip (aku2.mp4 — man looking at laptop screen, 1280×720) copied to public/videos/.
  heroVideo: "/videos/hero.mp4",
  heroVideoWebm: "/videos/hero.webm",
  heroPoster: "/images/hero-poster.jpg",
  logo: "/images/logo-mark.jpg",
} as const;

export type SocialKey = keyof typeof site.socials;
