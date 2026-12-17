import type { Metadata } from "next";
import AboutSection from "@/components/sections/AboutSection";
import ExpertiseSection from "@/components/sections/ExpertiseSection";
import PhilosophySection from "@/components/sections/PhilosophySection";

export const metadata: Metadata = {
  title: "About",
  description:
    "About IMAM QOLANDANI — a developer who enjoys building things, exploring technology, and solving problems through creative engineering.",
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
