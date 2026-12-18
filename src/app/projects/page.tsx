import type { Metadata } from "next";
import ProjectsSection from "@/components/sections/ProjectsSection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by IMAM QOLANDANI — Quand Script language toolchain, ZEVORA self-hosted AI workspace, Koramp crypto on/off-ramp, GemHunter Solana platform, Singkt publishing toolkit, Shelby Drop explorer, NexLink stablecoin DApp, and smaller experiments.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-[72px]">
      <h1 className="sr-only">Projects by IMAM QOLANDANI</h1>
      <ProjectsSection />
    </div>
  );
}
