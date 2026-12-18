import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index: number;
  className?: string;
}

export default function ProjectCard({ project, index, className }: ProjectCardProps) {
  const hasDetail = project.detail !== false;
  const cover = (
    <>
      <Image
        src={`/images/${project.slug}.svg`}
        alt={`${project.name} — monochrome cover artwork`}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 620px"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        unoptimized
      />
      <span className="absolute left-5 top-5 rounded-full bg-paper px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em] text-ink uppercase">
        {project.category}
      </span>
      <span className="font-display absolute right-5 top-4 text-lg text-paper/70">
        {String(index + 1).padStart(2, "0")}
      </span>
    </>
  );

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[var(--radius-lg)] bg-ink text-paper shadow-[var(--shadow-soft)]",
        className,
      )}
    >
      {hasDetail ? (
        <Link
          href={`/projects/${project.slug}`}
          className="relative block aspect-[16/10] overflow-hidden"
          aria-label={`${project.name} — view case study`}
        >
          {cover}
        </Link>
      ) : (
        <div className="relative aspect-[16/10] overflow-hidden">{cover}</div>
      )}

      <div className="flex flex-1 flex-col p-7 md:p-8">
        <h3 className="font-display text-3xl tracking-tight uppercase md:text-4xl">
          {hasDetail ? (
            <Link href={`/projects/${project.slug}`} className="transition-colors hover:text-paper/70">
              {project.name}
            </Link>
          ) : (
            project.name
          )}
        </h3>
        <p className="mt-1.5 font-medium text-paper/70">{project.tagline}</p>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-paper/55">{project.description}</p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.name} stack`}>
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-paper/25 px-3 py-1 text-xs font-semibold text-paper/80"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-3 border-t border-paper/15 pt-6">
          {hasDetail && (
            <Link
              href={`/projects/${project.slug}`}
              className="group/case inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper ring-1 ring-paper/35 transition-all duration-300 hover:bg-paper hover:text-ink"
            >
              Case Study
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/case:translate-x-1" />
            </Link>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-paper/35 px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:border-paper hover:bg-paper hover:text-ink"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-sm font-semibold text-ink transition-transform duration-300 hover:scale-[1.03] active:scale-95"
            >
              Live Site
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
