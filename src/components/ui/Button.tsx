import Link from "next/link";
import { clsx } from "clsx";
import type { ComponentPropsWithoutRef } from "react";

type Variant = "primary" | "outline" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide uppercase transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-gold-400 focus-visible:outline-offset-4 disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-b from-gold-400 to-gold-600 text-charcoal-950 shadow-[var(--shadow-gold)] hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0",
  outline:
    "border border-gold-500/50 text-cream-100 hover:border-gold-400 hover:bg-gold-500/10 hover:-translate-y-0.5",
  ghost:
    "text-cream-100 hover:text-gold-400 px-3 py-2 normal-case tracking-normal font-medium",
};

type ButtonProps = {
  variant?: Variant;
  href?: string;
  className?: string;
  children: React.ReactNode;
} & ComponentPropsWithoutRef<"button">;

export default function Button({
  variant = "primary",
  href,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = clsx(base, variants[variant], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
