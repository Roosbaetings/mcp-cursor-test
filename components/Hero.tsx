import Image from "next/image";
import { ASSETS } from "@/app/constants";
import { DecorativeSquare } from "./DecorativeLine";

export function Hero() {
  return (
    <section
      className="relative flex min-h-[80vh] flex-col justify-center gap-6 px-6 py-16 md:flex-row md:items-center md:gap-12 lg:px-12"
      aria-labelledby="hero-heading"
    >
      <div className="relative z-10 max-w-xl">
        <h1
          id="hero-heading"
          className="font-display text-5xl font-normal tracking-tight text-foreground md:text-6xl lg:text-7xl"
        >
          Hi, ik ben Roos.
        </h1>
        <p className="mt-4 text-2xl text-foreground">
          Creative frontend developer & ....
        </p>
        <p className="mt-4 text-xl leading-relaxed text-muted">
          Benieuwd waar ik me de afgelopen jaren mee bezig heb gehouden?
        </p>
        <div className="mt-6 flex items-center gap-4" aria-hidden>
          <div
            className="h-16 w-px shrink-0"
            style={{ backgroundColor: "var(--color-decorative-line)" }}
          />
          <span className="inline-block h-5 w-0.5 animate-pulse bg-foreground" />
        </div>
      </div>

      <div className="relative flex shrink-0 justify-center md:max-w-[500px] lg:max-w-[600px]">
        <div className="relative aspect-[699/846] w-full max-w-md">
          <Image
            src={ASSETS.heroImage}
            alt="Portret van Roos, creative frontend developer"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 500px"
            priority
          />
        </div>
        <div className="absolute -bottom-8 right-0 hidden h-10 w-10 md:block" aria-hidden>
          <Image
            src={ASSETS.avatarCircle}
            alt=""
            width={40}
            height={40}
            className="object-contain"
          />
        </div>
      </div>

      {/* Decorative green square - desktop */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 hidden opacity-30 md:block"
        style={{ transform: "translate(-20%, 10%) rotate(45deg)" }}
      >
        <DecorativeSquare size={320} />
      </div>
    </section>
  );
}
