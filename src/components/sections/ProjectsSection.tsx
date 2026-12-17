import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "./ProjectCard";
import { featuredProjects } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectsSectionProps {
  /** Trim to the featured set with a link to the full archive. */
  preview?: boolean;
}

export default function ProjectsSection({ preview = false }: ProjectsSectionProps) {
  const list = preview ? featuredProjects : featuredProjects;

  return (
    <section id="projects" className="bg-bg bg-grid-light py-24 md:py-36">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Selected Work" title={"Featured\nProjects"} />
          {preview && (
            <Reveal delay={0.15}>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-full border border-line-strong bg-paper px-6 py-3 text-sm font-semibold transition-all duration-300 hover:bg-ink hover:text-paper"
              >
                All Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          )}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {list.map((project, i) => (
            <Reveal
              key={project.slug}
              delay={(i % 2) * 0.1}
              className={cn(i % 2 === 1 && "md:translate-y-12")}
            >
              <ProjectCard project={project} index={i} className="h-full" />
            </Reveal>
          ))}
        </div>
        {/* Spacer to compensate the staggered offset on desktop */}
        <div aria-hidden="true" className="hidden md:block md:h-12" />
      </div>
    </section>
  );
}
