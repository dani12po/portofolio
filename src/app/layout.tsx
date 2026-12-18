import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { site } from "@/data/site";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

// Variable font (single file, full weight axis) instead of five static
// cuts — Inter is loaded via next/font with font-display: swap.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "IMAM QOLANDANI — Developer / Builder",
    template: "%s · IMAM QOLANDANI",
  },
  description:
    "Portfolio of IMAM QOLANDANI, software developer building language tools, Web3 products, and developer tools — Quand Script, ZEVORA, KORAMP, and more.",
  keywords: [
    "IMAM QOLANDANI",
    "Imam Qolandani",
    "portfolio",
    "developer",
    "Web3",
    "Next.js",
    "Rust",
    "Quand Script",
    "Koramp",
    "GemHunter",
  ],
  authors: [{ name: "IMAM QOLANDANI", url: site.socials.github }],
  creator: "IMAM QOLANDANI",
  publisher: "IMAM QOLANDANI",
  alternates: {
    // Absolute with trailing slash — matches the sitemap root URL exactly.
    canonical: `${site.url}/`,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "IMAM QOLANDANI",
    title: "IMAM QOLANDANI — Building Digital Experiences Through Code",
    description:
      "Personal portfolio of a developer building language tooling, Web3 products, and developer tools.",
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "IMAM QOLANDANI — portfolio", type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@Iq_dani26",
    site: "@Iq_dani26",
    title: "IMAM QOLANDANI — Building Digital Experiences Through Code",
    description:
      "Personal portfolio of a developer building language tooling, Web3 products, and developer tools.",
    images: ["/images/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Verified facts only: name, role, production URL, and the public GitHub/X
// profiles already linked across the site. No employer, location, or metrics.
const personId = `${site.url}/#person`;
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: "IMAM QOLANDANI",
      alternateName: "IQ",
      jobTitle: "Software Developer",
      url: site.url,
      sameAs: [site.socials.github, site.socials.x],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: "IMAM QOLANDANI — Portfolio",
      url: site.url,
      inLanguage: "en",
      author: { "@id": personId },
      publisher: { "@id": personId },
    },
  ],
};

// Escape "<" so embedded JSON can never break out of the script element.
const structuredDataJson = JSON.stringify(structuredData).replace(/</g, "\\u003c");

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredDataJson }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2.5 focus:text-paper"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
