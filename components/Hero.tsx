import Image from "next/image";
import { ASSETS } from "@/app/constants";
import { DecorativeSquare } from "./DecorativeLine";

export function Hero() {
  return (
    <section
      className="relative flex min-h-[80vh] flex-col justify-center gap-[var(--space-block)] px-4 py-12 sm:px-6 sm:py-16 md:flex-row md:items-center md:gap-12 md:px-8 lg:px-12"
      aria-labelledby="hero-heading"
    >
      <div className="relative z-10 max-w-xl">
        <h1
          id="hero-heading"
          className="font-display font-normal tracking-tight text-foreground text-fluid-hero"
        >
          Hi, ik ben Roos.
        </h1>
        <p className="mt-4 text-fluid-lead text-foreground">
          Creative frontend developer & ....
        </p>
        <p className="mt-4 text-[var(--text-body)] leading-relaxed text-muted lg:text-lg">
          Benieuwd waar ik me de afgelopen jaren mee bezig heb gehouden?
        </p>
        <div className="mt-6 flex items-center gap-4" aria-hidden>
          <div
            className="h-12 w-px shrink-0 sm:h-16"
            style={{ backgroundColor: "var(--color-decorative-line)" }}
          />
          <span className="inline-block h-4 w-0.5 animate-pulse rounded-full bg-foreground sm:h-5" />
        </div>
      </div>

      <div className="relative flex shrink-0 justify-center md:max-w-[min(500px,45vw)] lg:max-w-[min(600px,40vw)]">
        <div className="relative aspect-[699/846] w-full max-w-[min(100%,20rem)] sm:max-w-md">
          <Image
            src={ASSETS.heroImage}
            alt="Portret van Roos, creative frontend developer"
            fill
            className="rounded-2xl object-cover shadow-soft-lg"
            sizes="(max-width: 640px) 20rem, (max-width: 768px) 28rem, 500px"
            priority
          />
        </div>
        <div className="absolute -bottom-6 right-0 hidden h-8 w-8 md:block md:h-10 md:w-10" aria-hidden>
          <Image
            src={ASSETS.avatarCircle}
            alt=""
            width={40}
            height={40}
            className="h-full w-full object-contain"
          />
        </div>
      </div>

      <div
        className="pointer-events-none absolute bottom-0 left-0 hidden opacity-20 md:block"
        style={{ transform: "translate(-20%, 10%) rotate(45deg)" }}
      >
        <DecorativeSquare />
      </div>
    </section>
  );
}
