import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Github } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import ArchitectureFlow from "@/components/sections/ArchitectureFlow";
import { getProject, detailProjects, type CapabilityStatus } from "@/data/projects";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Only slugs from generateStaticParams (full case studies) exist; experiment
// cards without detail pages must 404 instead of rendering on demand.
export const dynamicParams = false;

export function generateStaticParams() {
  return detailProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  const description = project.seoDescription ?? project.tagline;
  const socialTitle = `${project.name} — IMAM QOLANDANI`;
  return {
    title: project.name,
    description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      type: "website",
      title: socialTitle,
      description,
      url: `/projects/${project.slug}`,
      // Authentic screenshot when one exists; otherwise the segment's
      // opengraph-image.tsx convention generates a per-project 1200×630 card.
      ...(project.screenshot
        ? {
            images: [
              { url: project.screenshot, width: 1440, height: 900, alt: `${project.name} — screenshot` },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      creator: "@Iq_dani26",
      site: "@Iq_dani26",
      title: socialTitle,
      description,
    },
  };
}

const statusStyles: Record<CapabilityStatus, string> = {
  Implemented: "bg-ink text-paper",
  Partial: "border border-line-strong text-ink",
  Beta: "border border-dashed border-line-strong text-ink",
  "Testnet tooling": "bg-muted text-paper",
};

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = detailProjects.findIndex((p) => p.slug === slug);
  const next = detailProjects[(index + 1) % detailProjects.length];

  const canonical = `${site.url}/projects/${project.slug}`;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${site.url}/projects` },
      { "@type": "ListItem", position: 3, name: project.name, item: canonical },
    ],
  };
  const projectSchema = {
    "@context": "https://schema.org",
    "@type": project.schemaType,
    name: project.name,
    description: project.seoDescription ?? project.description,
    url: canonical,
    applicationCategory: project.category,
    ...(project.github ? { codeRepository: project.github } : {}),
    ...(project.schemaType === "SoftwareSourceCode"
      ? { programmingLanguage: project.stack.join(", ") }
      : {}),
    author: { "@id": `${site.url}/#person` },
  };
  const structuredDataJson = JSON.stringify([breadcrumbSchema, projectSchema]).replace(/</g, "\\u003c");

  return (
    <div className="pt-[72px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredDataJson }}
      />
      {/* Header */}
      <section className="bg-ink text-paper">
        <div className="wrap py-16 md:py-24">
          <Reveal>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-paper/60 transition-colors hover:text-paper"
            >
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              All Projects
            </Link>
          </Reveal>

          <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
            <div>
              <Reveal delay={0.05}>
                <p className="flex flex-wrap items-center gap-3 text-xs font-bold tracking-[0.2em] text-paper/50 uppercase">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>Started {project.startedYear}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.role}</span>
                </p>
              </Reveal>
              <Reveal delay={0.12}>
                <h1 className="font-display mt-4 text-[clamp(3rem,9vw,7rem)] leading-[0.9] tracking-tight uppercase">
                  {project.name}
                </h1>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-4 max-w-xl text-lg text-paper/70">{project.tagline}</p>
              </Reveal>
            </div>

            <Reveal delay={0.25}>
              <div className="flex flex-wrap gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-paper/35 px-6 py-3 text-sm font-semibold transition-all duration-300 hover:border-paper hover:bg-paper hover:text-ink"
                  >
                    <Github className="h-4 w-4" /> Source Code
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-semibold text-ink transition-transform duration-300 hover:scale-[1.03] active:scale-95"
                  >
                    Live Site
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
                {project.docs && (
                  <a
                    href={project.docs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border border-paper/35 px-6 py-3 text-sm font-semibold transition-all duration-300 hover:border-paper hover:bg-paper hover:text-ink"
                  >
                    <BookOpen className="h-4 w-4" /> Documentation
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.3}>
            <ul className="mt-10 flex flex-wrap gap-2" aria-label={`${project.name} technology stack`}>
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-paper/25 px-3.5 py-1.5 text-xs font-semibold text-paper/80"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Visual */}
      <section className="bg-bg py-14 md:py-20">
        <div className="wrap">
          <Reveal>
            <div className="relative overflow-hidden rounded-[var(--radius-lg)] shadow-[var(--shadow-soft)]">
              {project.screenshot ? (
                <Image
                  src={project.screenshot}
                  alt={`${project.name} — screenshot of the live application`}
                  width={1440}
                  height={900}
                  className="h-auto w-full"
                  priority
                />
              ) : (
                <Image
                  src={`/images/${project.slug}.svg`}
                  alt={`${project.name} — monochrome cover artwork`}
                  width={1600}
                  height={900}
                  className="h-auto w-full"
                  unoptimized
                  priority
                />
              )}
            </div>
          </Reveal>
          {project.liveNote && (
            <Reveal delay={0.1}>
              <p className="mt-4 text-sm text-muted">{project.liveNote}</p>
            </Reveal>
          )}
        </div>
      </section>

      {/* Overview + problem */}
      <section className="bg-bg pb-4">
        <div className="wrap grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div>
              <p className="eyebrow">Overview</p>
              <p className="mt-4 text-lg leading-relaxed">{project.description}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <p className="eyebrow">The Problem</p>
              <p className="mt-4 leading-relaxed text-muted">{project.problem}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Architecture */}
      <section className="bg-bg py-14 md:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <p className="eyebrow">Architecture</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display mt-4 text-4xl leading-[0.95] tracking-tight uppercase md:text-5xl">
                How It&apos;s<br />Built
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                Flow derived from the project&apos;s own documentation and source structure.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <ArchitectureFlow steps={project.architecture} />
          </Reveal>
        </div>
      </section>

      {/* Capability status */}
      <section className="bg-paper py-14 md:py-20">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Capability Status</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display mt-4 text-4xl leading-[0.95] tracking-tight uppercase md:text-5xl">
              What Actually Works
            </h2>
          </Reveal>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {project.capabilities.map((cap, i) => (
              <Reveal key={cap.label} delay={i * 0.05}>
                <article className="flex flex-wrap items-center gap-x-6 gap-y-3 py-5">
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.12em] uppercase",
                      statusStyles[cap.status],
                    )}
                  >
                    {cap.status}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold">{cap.label}</h3>
                    {cap.note && <p className="mt-0.5 text-sm text-muted">{cap.note}</p>}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <p className="mt-4 text-xs text-muted">
              Status labels mirror each project&apos;s own README. Planned work is labelled as
              partial/beta — never presented as finished.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Next project */}
      <section className="bg-ink text-paper">
        <div className="wrap py-14 md:py-20">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.2em] text-paper/50 uppercase">Next Project</p>
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              href={`/projects/${next.slug}`}
              className="group mt-4 flex flex-wrap items-center justify-between gap-6"
            >
              <h2 className="font-display text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.9] tracking-tight uppercase transition-colors group-hover:text-paper/70">
                {next.name}
              </h2>
              <span className="grid h-16 w-16 place-items-center rounded-full border border-paper/35 transition-all duration-300 group-hover:bg-paper group-hover:text-ink">
                <ArrowRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
