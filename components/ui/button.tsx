import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/format";
import { Icon } from "@/components/ui/icon";

type Variant = "primary" | "outline" | "white" | "glass" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium leading-none transition-[background-color,color,border-color,transform,box-shadow] duration-200 ease-out focus-visible:outline-offset-3 disabled:pointer-events-none disabled:opacity-50 active:translate-y-px";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-yellow text-brand-deep shadow-[0_16px_35px_-22px_rgba(255,204,3,0.9)] hover:brightness-95",
  outline:
    "border border-brand-navy/15 bg-white/80 text-brand-navy backdrop-blur-sm hover:border-brand-cyan/40 hover:bg-white",
  white:
    "border border-brand-navy/15 bg-white text-brand-navy shadow-[0_10px_24px_-18px_rgba(15,39,64,0.28)] hover:bg-brand-cloud",
  glass:
    "glass-control text-white hover:bg-white/15 hover:border-white/30 focus-visible:outline-brand-yellow",
  ghost: "text-brand-navy hover:bg-brand-navy/[0.06]"
};

const sizes: Record<Size, string> = {
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-12 px-6 text-[0.95rem]",
  lg: "min-h-14 px-7 text-base"
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  icon?: "arrow-right" | "arrow-up-right" | "search" | "locate" | null;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  icon,
  onClick
}: CommonProps & { href: string; onClick?: () => void }) {
  return (
    <Link href={href} onClick={onClick} className={cn(base, variants[variant], sizes[size], className)}>
      <span>{children}</span>
      {icon ? <Icon name={icon} className="size-4" /> : null}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  icon,
  ...props
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      <span>{children}</span>
      {icon ? <Icon name={icon} className="size-4" /> : null}
    </button>
  );
}
