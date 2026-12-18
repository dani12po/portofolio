import type { ArchitectureStep } from "@/data/projects";

/**
 * Numbered architecture flow (top-to-bottom data path), derived from each
 * project's own README/source. Reads identically on desktop and mobile.
 */
export default function ArchitectureFlow({ steps }: { steps: ArchitectureStep[] }) {
  return (
    <ol className="grid gap-3" aria-label="Architecture flow">
      {steps.map((step, i) => (
        <li
          key={step.title}
          className="flex gap-4 rounded-[var(--radius-md)] border border-line bg-paper p-5 sm:items-center sm:gap-6"
        >
          <span className="font-display shrink-0 text-sm text-ink/35">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="font-display text-base tracking-wide uppercase">{step.title}</h3>
            <p className="mt-0.5 text-sm leading-relaxed text-muted">{step.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
