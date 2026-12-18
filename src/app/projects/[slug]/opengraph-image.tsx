import { ImageResponse } from "next/og";
import { getProject } from "@/data/projects";

// Per-project 1200×630 social card, generated at build time (SSG) in the
// site's monochrome identity. Projects with an authentic screenshot
// (KORAMP, NexLink) override this via metadata images instead.
export const alt = "Project by IMAM QOLANDANI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function Image({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  const name = project?.name ?? "IMAM QOLANDANI";
  const monogram = project?.monogram ?? "IQ";
  const category = project?.category ?? "Portfolio";
  const tagline = project?.tagline ?? "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0b0b0b",
          color: "#ececec",
          padding: "64px 80px",
          fontFamily: "sans-serif",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 20, letterSpacing: 6, color: "rgba(236,236,236,0.55)", fontWeight: 700 }}>
            {category.toUpperCase()}
          </div>
          <div style={{ fontSize: 20, letterSpacing: 6, color: "rgba(236,236,236,0.55)", fontWeight: 700 }}>
            IMAM QOLANDANI
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 56 }}>
          <div
            style={{
              width: 220,
              height: 220,
              borderRadius: 220,
              border: "2px solid rgba(255,255,255,0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 92,
              fontWeight: 900,
              color: "#ffffff",
            }}
          >
            {monogram}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ fontSize: 84, fontWeight: 900, lineHeight: 1, letterSpacing: 1 }}>{name}</div>
            <div style={{ fontSize: 28, color: "rgba(236,236,236,0.7)", lineHeight: 1.3 }}>{tagline}</div>
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 20, letterSpacing: 6, color: "rgba(236,236,236,0.45)", fontWeight: 700 }}>
          DEVELOPER — BUILDER — TECHNOLOGY ENTHUSIAST
        </div>
      </div>
    ),
    size,
  );
}
