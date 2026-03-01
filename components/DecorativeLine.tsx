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
      className={`rotate-45 rounded-sm bg-[var(--color-accent-green)] ${className}`}
      style={{ width: 12, height: 12 }}
      role="presentation"
      aria-hidden
    />
  );
}

export function DecorativeSquare({
  className = "",
  size = 469,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <div
      className={`rotate-45 rounded-[33px] border-2 border-[var(--color-accent-green)] border-solid ${className}`}
      style={{ width: size, height: size }}
      role="presentation"
      aria-hidden
    />
  );
}
