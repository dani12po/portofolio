import type { Metadata } from "next";
import AboutSection from "@/components/sections/AboutSection";
import ExpertiseSection from "@/components/sections/ExpertiseSection";
import PhilosophySection from "@/components/sections/PhilosophySection";

const description =
  "About IMAM QOLANDANI — software developer building a Rust language toolchain, Web3 products, and AI developer tools. Interests and engineering principles.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "website",
    url: "/about",
    siteName: "IMAM QOLANDANI",
    title: "About · IMAM QOLANDANI",
    description,
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "IMAM QOLANDANI — portfolio", type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@Iq_dani26",
    site: "@Iq_dani26",
    title: "About · IMAM QOLANDANI",
    description,
    images: ["/images/og.png"],
  },
};

export default function AboutPage() {
  return (
    <div className="pt-[72px]">
      <h1 className="sr-only">About IMAM QOLANDANI</h1>
      <AboutSection />
      <ExpertiseSection />
      <PhilosophySection />
    </div>
  );
}
