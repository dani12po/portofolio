import type { Metadata } from "next";
import ProjectsSection from "@/components/sections/ProjectsSection";

const description =
  "Projects by IMAM QOLANDANI — a Rust language toolchain, self-hosted AI workspace, Web3 products, and developer tools, featured and experimental.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    url: "/projects",
    siteName: "IMAM QOLANDANI",
    title: "Projects · IMAM QOLANDANI",
    description,
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "IMAM QOLANDANI — portfolio", type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@Iq_dani26",
    site: "@Iq_dani26",
    title: "Projects · IMAM QOLANDANI",
    description,
    images: ["/images/og.png"],
  },
};

export default function ProjectsPage() {
  return (
    <div className="pt-[72px]">
      <h1 className="sr-only">Projects by IMAM QOLANDANI</h1>
      <ProjectsSection />
    </div>
  );
}
