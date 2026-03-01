import { ButtonLink } from "./ButtonLink";
import { DecorativeSquare } from "./DecorativeLine";

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative py-[var(--space-section)]"
      role="contentinfo"
      aria-labelledby="footer-heading"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-center gap-3">
          <span
            className="size-3 shrink-0 rounded-full bg-[var(--color-accent-red)]"
            aria-hidden
          />
          <h2
            id="footer-heading"
            className="font-display text-fluid-section font-normal text-foreground"
          >
            Eind!
          </h2>
        </div>
        <p className="mx-auto mt-4 max-w-2xl text-center text-[var(--text-body)] leading-relaxed text-muted sm:mt-6 sm:text-lg">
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

      <div
        className="pointer-events-none absolute bottom-0 left-0 hidden opacity-20 md:block"
        style={{ transform: "translate(-15%, 20%) rotate(45deg)" }}
      >
        <DecorativeSquare className="w-[min(16rem,22vw)] h-[min(16rem,22vw)]" />
      </div>
    </footer>
  );
}
