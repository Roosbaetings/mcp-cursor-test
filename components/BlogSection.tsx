import Image from "next/image";
import { ASSETS } from "@/app/constants";
import { ButtonLink } from "./ButtonLink";
import { DecorativeLine } from "./DecorativeLine";

export function BlogSection() {
  return (
    <section
      id="blog"
      className="relative py-[var(--space-section)]"
      aria-labelledby="blog-heading"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-12">
        <h2
          id="blog-heading"
          className="font-display text-fluid-section font-normal text-foreground"
        >
          Mijn persoonlijke blog:
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-[var(--text-body)] leading-relaxed text-muted sm:mt-6 sm:text-lg">
          Daarnaast vind ik het ook leuk om over onderwerpen te schrijven die ik
          tegen kom tijdens het ontwikkelen. Benieuwd naar mijn dagelijkse struggles
          en leerpunten? Lees hier meer:
        </p>
        <div className="mt-8">
          <ButtonLink href="#" variant="primary" size="md">
            Blog lezen
          </ButtonLink>
        </div>
      </div>

      {/* Decorative circle and line - right side */}
      <div
        className="absolute right-8 top-1/2 hidden h-24 w-24 -translate-y-1/2 md:block"
        aria-hidden
      >
        <Image
          src={ASSETS.blogCircle}
          alt=""
          width={120}
          height={120}
          className="object-contain"
        />
      </div>
      <div
        className="absolute right-8 top-0 hidden h-64 w-px md:block"
        style={{ transform: "translate(60px, -20%)" }}
      >
        <DecorativeLine orientation="vertical" className="h-full" />
      </div>
    </section>
  );
}
