import { Link } from "@tanstack/react-router";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-medium tracking-wide transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  solid:
    "bg-[image:var(--gradient-gold)] text-primary-foreground hover:-translate-y-0.5 hover:shadow-[var(--glow-gold)]",
  outline:
    "border border-border text-gold-light hover:border-gold hover:bg-gold/10 hover:-translate-y-0.5",
  ghost: "text-foreground/80 hover:text-gold",
} as const;

export type GoldVariant = keyof typeof variants;

export function buttonClasses(variant: GoldVariant = "solid", className?: string) {
  return cn(base, variants[variant], className);
}

export function GoldLink({
  to,
  search,
  variant = "solid",
  className,
  children,
}: {
  to: string;
  search?: Record<string, string>;
  variant?: GoldVariant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      to={to as never}
      {...(search ? { search: search as never } : {})}
      className={buttonClasses(variant, className)}
    >
      {children}
    </Link>
  );
}

export function GoldAnchor({
  variant = "solid",
  className,
  children,
  ...props
}: ComponentProps<"a"> & { variant?: GoldVariant }) {
  return (
    <a className={buttonClasses(variant, className)} {...props}>
      {children}
    </a>
  );
}

export function GoldButton({
  variant = "solid",
  className,
  children,
  ...props
}: ComponentProps<"button"> & { variant?: GoldVariant }) {
  return (
    <button className={buttonClasses(variant, className)} {...props}>
      {children}
    </button>
  );
}
