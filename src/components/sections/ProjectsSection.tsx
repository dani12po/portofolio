import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "./ProjectCard";
import {
  additionalProjects,
  experimentProjects,
  featuredProjects,
  type Project,
} from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectsSectionProps {
  /** Trim to the featured set with a link to the full archive. */
  preview?: boolean;
}

function ProjectGrid({ list, startIndex = 0 }: { list: Project[]; startIndex?: number }) {
  return (
    <>
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {list.map((project, i) => (
          <Reveal
            key={project.slug}
            delay={(i % 2) * 0.1}
            className={cn(i % 2 === 1 && "md:translate-y-12")}
          >
            <ProjectCard project={project} index={startIndex + i} className="h-full" />
          </Reveal>
        ))}
      </div>
      {/* Spacer to compensate the staggered offset on desktop */}
      <div aria-hidden="true" className="hidden md:block md:h-12" />
    </>
  );
}

export default function ProjectsSection({ preview = false }: ProjectsSectionProps) {
  if (preview) {
    return (
      <section id="projects" className="bg-bg bg-grid-light py-24 md:py-36">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Selected Work" title={"Featured\nProjects"} />
            <Reveal delay={0.15}>
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-full border border-line-strong bg-paper px-6 py-3 text-sm font-semibold transition-all duration-300 hover:bg-ink hover:text-paper"
              >
                All Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <ProjectGrid list={featuredProjects} />
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="bg-bg bg-grid-light py-24 md:py-36">
      <div className="wrap">
        <SectionHeading eyebrow="Selected Work" title={"Featured\nProjects"} />
        <ProjectGrid list={featuredProjects} />

        <div className="mt-20 md:mt-28">
          <SectionHeading eyebrow="More Work" title={"Additional\nProjects"} />
          <ProjectGrid list={additionalProjects} startIndex={featuredProjects.length} />
        </div>

        <div className="mt-20 md:mt-28">
          <SectionHeading eyebrow="Smaller Builds" title={"Experiments\n& Tools"} />
          <ProjectGrid
            list={experimentProjects}
            startIndex={featuredProjects.length + additionalProjects.length}
          />
        </div>
      </div>
    </section>
  );
}
