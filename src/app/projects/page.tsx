import type { Metadata } from "next";
import ProjectsSection from "@/components/sections/ProjectsSection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by IMAM QOLANDANI — Quand Script language toolchain, Koramp crypto on/off-ramp, GemHunter Solana platform, and GIWA Bridge automation.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-[72px]">
      <h1 className="sr-only">Projects by IMAM QOLANDANI</h1>
      <ProjectsSection />
    </div>
  );
}
