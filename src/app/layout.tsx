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

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://imamqolandani.vercel.app"),
  title: {
    default: "IMAM QOLANDANI — Developer / Builder",
    template: "%s · IMAM QOLANDANI",
  },
  description:
    "Personal portfolio of IMAM QOLANDANI — developer and technology enthusiast building digital experiences through code: language tooling, Web3 products, and developer tools.",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "IMAM QOLANDANI",
    title: "IMAM QOLANDANI — Building Digital Experiences Through Code",
    description:
      "Personal portfolio of a developer building language tooling, Web3 products, and developer tools.",
    images: [{ url: "/images/og.svg", width: 1200, height: 630, alt: "IMAM QOLANDANI — portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IMAM QOLANDANI — Building Digital Experiences Through Code",
    description:
      "Personal portfolio of a developer building language tooling, Web3 products, and developer tools.",
    images: ["/images/og.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "IMAM QOLANDANI",
  alternateName: "IQ",
  jobTitle: "Developer / Builder / Technology Enthusiast",
  url: "https://imamqolandani.vercel.app",
  sameAs: [site.socials.github, site.socials.x],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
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
