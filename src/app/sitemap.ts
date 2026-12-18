import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { detailProjects } from "@/data/projects";

// No lastModified: this static portfolio has no per-page change tracking, so
// stamping a fresh date on every build would be inaccurate. Add a genuine
// date here only when a page's content actually changes.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/projects`, changeFrequency: "monthly", priority: 0.9 },
    ...detailProjects.map((p) => ({
      url: `${site.url}/projects/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${site.url}/contact`, changeFrequency: "yearly", priority: 0.6 },
  ];
}
