import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className = "",
      variant = "primary",
      size = "md",
      children,
      asChild,
      ...props
    },
    ref
  ) => {
    const base =
      "inline-flex items-center justify-center font-sans font-normal transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50";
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

    const combined = [
      base,
      variants[variant],
      sizes[size],
      className,
    ].filter(Boolean).join(" ");

    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children as React.ReactElement<{ className?: string; ref?: React.Ref<unknown> }>, {
        className: combined,
        ref,
      });
    }

    return (
      <button ref={ref} className={combined} type="button" {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
