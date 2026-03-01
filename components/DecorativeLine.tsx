export function DecorativeLine({
  orientation = "horizontal",
  className = "",
}: {
  orientation?: "horizontal" | "vertical";
  className?: string;
}) {
  return (
    <div
      className={orientation === "vertical" ? "h-full w-px" : "h-px w-full"}
      style={{ backgroundColor: "var(--color-decorative-line)" }}
      role="presentation"
      aria-hidden
    />
  );
}

export function DecorativeDiamond({ className = "" }: { className?: string }) {
  return (
    <div
      className={`size-3 shrink-0 rotate-45 rounded-sm bg-[var(--color-accent-green)] sm:size-[0.8125rem] ${className}`}
      role="presentation"
      aria-hidden
    />
  );
}

export function DecorativeSquare({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={`aspect-square w-[min(18rem,25vw)] rotate-45 rounded-[2rem] border-2 border-[var(--color-accent-green)] border-solid md:rounded-[33px] ${className}`}
      role="presentation"
      aria-hidden
    />
  );
}
