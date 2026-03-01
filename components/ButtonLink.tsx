import Link from "next/link";

type ButtonLinkProps = Readonly<{
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
}>;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
}: ButtonLinkProps) {
  const base =
    "inline-flex items-center justify-center font-sans font-normal rounded-xl transition-all duration-250 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 hover:transition-all active:scale-[0.98]";
  const variants = {
    primary:
      "bg-accent text-accent-foreground shadow-soft hover:opacity-90 hover:shadow-soft-lg",
    secondary:
      "border-2 border-foreground text-foreground hover:bg-foreground/5",
    ghost: "text-foreground hover:bg-foreground/5",
  };
  const sizes = {
    sm: "h-9 px-4 text-sm min-w-[2.25rem]",
    md: "h-12 min-h-12 px-5 text-base sm:h-14 sm:min-h-14 sm:px-6 sm:text-lg",
    lg: "h-14 px-6 text-lg sm:h-16 sm:px-8 sm:text-xl",
  };

  return (
    <Link
      href={href}
      className={[base, variants[variant], sizes[size], className]
        .filter(Boolean)
        .join(" ")}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}
