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
    "inline-flex items-center justify-center font-sans font-normal transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
  const variants = {
    primary:
      "bg-accent text-accent-foreground hover:opacity-90 active:opacity-95",
    secondary:
      "border-2 border-foreground text-foreground hover:bg-foreground/5",
    ghost: "text-foreground hover:bg-foreground/5",
  };
  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-14 px-6 text-lg",
    lg: "h-16 px-8 text-xl",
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
