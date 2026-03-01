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
      className="scroll-mt-24 border-b border-border py-12 md:py-16"
      aria-labelledby={`project-${index}-title`}
    >
      <div className="mx-auto max-w-4xl px-6 lg:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between">
          <h2
            id={`project-${index}-title`}
            className="font-display text-4xl font-normal text-foreground md:text-5xl lg:text-6xl"
          >
            <span className="font-sans text-foreground">{index}</span>
            <span className="text-muted">/{total}</span>
            <span className="text-foreground"> – {title}</span>
          </h2>
          <p className="text-muted md:text-right" aria-hidden>
            {year}
          </p>
        </div>

        <ul className="mt-8 list-none space-y-3" aria-label="Project highlights">
          {bullets.map((bullet, i) => (
            <li key={i} className="flex items-center gap-4">
              <DecorativeDiamond className="shrink-0" />
              <span className="text-lg text-foreground">{bullet}</span>
            </li>
          ))}
        </ul>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          {description}
        </p>

        {ctaText && (
          <p className="mt-4 text-xl text-foreground">{ctaText}</p>
        )}

        <div className="mt-6 flex flex-wrap gap-4">
          {buttons.map(({ label, href }) => (
            <ButtonLink
              key={label}
              href={href}
              variant="primary"
              size="md"
            >
              {label}
            </ButtonLink>
          ))}
        </div>

        {placeholder && (
          <div
            className="mt-8 flex h-64 items-center justify-center rounded border-2 border-dashed border-[var(--color-accent-red)] bg-card md:h-80"
            aria-hidden
          >
            <span className="text-muted">Plaatshouder voor projectafbeelding</span>
          </div>
        )}
      </div>
    </article>
  );
}
