"use client";

import { useState } from "react";
import Link from "next/link";
import { ButtonLink } from "./ButtonLink";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { href: "#projecten", label: "Projecten" },
  { href: "#blog", label: "Blog" },
  { href: "#contact", label: "CV" },
] as const;

const linkClass =
  "text-lg text-foreground underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-green)]";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 flex w-full items-center justify-between border-b border-border/50 bg-background/95 px-6 py-4 backdrop-blur supports-[backdrop-filter]:bg-background/80"
      role="banner"
    >
      <div className="flex items-center gap-4">
        <Link
          href="#"
          className="flex items-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-green)]"
          aria-label="Naar begin van de pagina"
        >
          <span
            className="h-3 w-3 rounded-full bg-[var(--color-accent-red)]"
            aria-hidden
          />
          <span
            className="h-3 w-3 rounded-full bg-[var(--color-accent-green)]"
            aria-hidden
          />
        </Link>
        <ThemeToggle />
      </div>

      <nav
        className="flex items-center gap-8 max-md:hidden"
        aria-label="Hoofdnavigatie"
      >
        {navItems.map(({ href, label }) => (
          <Link key={href} href={href} className={linkClass}>
            {label}
          </Link>
        ))}
        <ButtonLink href="#contact" variant="primary" size="md">
          Contact
        </ButtonLink>
      </nav>

      <div className="flex items-center gap-2 md:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Menu sluiten" : "Menu openen"}
          className="rounded p-2 text-foreground hover:bg-foreground/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-green)]"
        >
          <span aria-hidden>{mobileOpen ? "✕" : "☰"}</span>
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`absolute left-0 right-0 top-full border-b border-border bg-background px-6 py-4 md:hidden ${mobileOpen ? "block" : "hidden"}`}
        hidden={!mobileOpen}
      >
        <nav className="flex flex-col gap-4" aria-label="Hoofdnavigatie">
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={linkClass}
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </Link>
          ))}
          <ButtonLink
            href="#contact"
            variant="primary"
            size="md"
            className="w-fit"
            onClick={() => setMobileOpen(false)}
          >
            Contact
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
