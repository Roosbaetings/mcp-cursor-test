import { DecorativeDiamond } from "./DecorativeLine";
import { ButtonLink } from "./ButtonLink";

export interface ProjectItem {
  title: string;
  index: number;
  total: number;
  year: string;
  bullets: string[];
  description: string;
  ctaText?: string;
  buttons: { label: string; href: string }[];
  placeholder?: boolean;
}

export function ProjectCard({
  title,
  index,
  total,
  year,
  bullets,
  description,
  ctaText,
  buttons,
  placeholder = true,
}: ProjectItem) {
  return (
    <article
      className="scroll-mt-24 border-b border-border py-[var(--space-block)] sm:py-12 md:py-16"
      aria-labelledby={`project-${index}-title`}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col gap-3 sm:gap-4 md:flex-row md:items-baseline md:justify-between">
          <h2
            id={`project-${index}-title`}
            className="font-display text-fluid-section font-normal text-foreground"
          >
            <span className="font-sans text-foreground">{index}</span>
            <span className="text-muted">/{total}</span>
            <span className="text-foreground"> – {title}</span>
          </h2>
          <p className="text-[var(--text-body)] text-muted md:text-right" aria-hidden>
            {year}
          </p>
        </div>

        <ul className="mt-6 list-none space-y-2 sm:mt-8 sm:space-y-3" aria-label="Project highlights">
          {bullets.map((bullet, i) => (
            <li key={i} className="flex items-start gap-3 sm:gap-4">
              <DecorativeDiamond className="mt-1.5 shrink-0" />
              <span className="text-[var(--text-body)] text-foreground sm:text-lg">{bullet}</span>
            </li>
          ))}
        </ul>

        <p className="mt-4 max-w-2xl text-[var(--text-body)] leading-relaxed text-muted sm:mt-6 sm:text-lg">
          {description}
        </p>

        {ctaText && (
          <p className="mt-4 text-fluid-lead text-foreground">{ctaText}</p>
        )}

        <div className="mt-5 flex flex-wrap gap-3 sm:mt-6 sm:gap-4">
          {buttons.map(({ label, href }) => (
            <ButtonLink key={label} href={href} variant="primary" size="md">
              {label}
            </ButtonLink>
          ))}
        </div>

        {placeholder && (
          <div
            className="mt-6 flex min-h-48 items-center justify-center rounded-2xl border-2 border-dashed border-[var(--color-accent-red)] bg-card px-4 py-8 sm:min-h-64 md:mt-8 md:min-h-80"
            aria-hidden
          >
            <span className="text-center text-sm text-muted sm:text-base">Plaatshouder voor projectafbeelding</span>
          </div>
        )}
      </div>
    </article>
  );
}
