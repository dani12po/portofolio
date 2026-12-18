const socials = {
  github: "https://github.com/dani12po",
  x: "https://x.com/Iq_dani26",
  linkedin: "https://www.linkedin.com/in/imam-qolandani-070373149/",
  instagram: "https://www.instagram.com/imamqolandanii/",
  facebook: "https://www.facebook.com/Qolandani26",
} as const;

export type SocialKey = keyof typeof socials;

/** Verified profiles listed on github.com/dani12po — order drives every UI surface. */
export const socialProfiles = [
  {
    key: "github",
    label: "GitHub",
    handle: "@dani12po",
    href: socials.github,
    note: "Repositories, experiments, and open work.",
  },
  {
    key: "x",
    label: "X (Twitter)",
    handle: "@Iq_dani26",
    href: socials.x,
    note: "Short updates and things being built.",
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    handle: "Imam Qolandani",
    href: socials.linkedin,
    note: "Professional profile and career updates.",
  },
  {
    key: "instagram",
    label: "Instagram",
    handle: "@imamqolandanii",
    href: socials.instagram,
    note: "Visual notes and day-to-day.",
  },
  {
    key: "facebook",
    label: "Facebook",
    handle: "Qolandani26",
    href: socials.facebook,
    note: "Personal updates and connections.",
  },
] as const;

export type SocialProfile = (typeof socialProfiles)[number];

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
  socials,
  // Personal website linked on the owner's GitHub profile (not a social account).
  website: "https://www.iqdmedia.dpdns.org/",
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
