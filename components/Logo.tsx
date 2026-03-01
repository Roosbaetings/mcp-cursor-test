/**
 * Logo from assets/logo.svg — red circle + green diamond.
 * Uses CSS variables for theme; scales via className (e.g. h-8 md:h-10).
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-block shrink-0 ${className}`}>
      <svg
        viewBox="0 0 88 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden
      >
        <circle cx="20" cy="20" r="20" fill="var(--color-accent-red)" />
        <rect
          x="68"
          width="28.2843"
          height="28.2843"
          rx="2"
          transform="rotate(45 68 0)"
          fill="var(--color-accent-green)"
        />
      </svg>
    </span>
  );
}
