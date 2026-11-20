import type { ReactNode } from "react";
import { cn } from "@/lib/format";

const variants = {
  yellow: "bg-brand-yellow text-brand-navy",
  soft: "bg-brand-yellow/20 text-brand-navy",
  outline: "border border-brand-navy/15 bg-white/70 text-brand-navy",
  white: "border border-brand-navy/15 bg-white text-brand-navy",
  dark: "border border-white/15 bg-white/10 text-brand-mist"
};

export function Badge({
  children,
  variant = "outline",
  className
}: {
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex min-h-7 items-center rounded-full px-3 py-1 text-xs font-medium leading-none",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
