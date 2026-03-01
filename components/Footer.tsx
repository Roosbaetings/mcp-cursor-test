import { ButtonLink } from "./ButtonLink";
import { DecorativeSquare } from "./DecorativeLine";

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative py-16 md:py-24"
      role="contentinfo"
      aria-labelledby="footer-heading"
    >
      <div className="mx-auto max-w-4xl px-6 lg:px-12">
        <div className="flex items-center gap-3">
          <span
            className="h-3 w-3 rounded-full bg-[var(--color-accent-red)]"
            aria-hidden
          />
          <h2
            id="footer-heading"
            className="font-display text-4xl font-normal text-foreground md:text-5xl lg:text-6xl"
          >
            Eind!
          </h2>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-muted">
          Je hebt het einde van mijn portfolio website bereikt! Als je vragen hebt,
          feedback wilt delen of geïnteresseerd bent in een samenwerking, neem dan
          gerust contact met me op.
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href="mailto:contact@example.com" variant="primary" size="md">
            Mailen
          </ButtonLink>
        </div>
      </div>

      {/* Decorative green square - bottom left */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 hidden opacity-30 md:block"
        style={{ transform: "translate(-15%, 20%) rotate(45deg)" }}
      >
        <DecorativeSquare size={280} />
      </div>
    </footer>
  );
}
