import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/format";
import { Container } from "@/components/ui/container";

type Crumb = { label: string; href?: string };

export function PageHero({
  kicker,
  title,
  description,
  breadcrumbs,
  children,
  className
}: {
  kicker?: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumbs?: Crumb[];
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-brand-navy/10 bg-brand-canvas pb-[clamp(3.5rem,7vw,5rem)] pt-[calc(var(--header-height)+clamp(2rem,5vw,4rem))]",
        className
      )}
    >
      <Container className="relative">
        {breadcrumbs?.length ? (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-brand-slate">
              {breadcrumbs.map((crumb, index) => (
                <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                  {index > 0 ? <span className="text-brand-navy/25">/</span> : null}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="rounded-sm transition-colors hover:text-brand-navy"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-brand-navy">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        {kicker ? (
          <p className="mb-4 text-sm font-medium text-brand-blue-strong">{kicker}</p>
        ) : null}
        <h1 className="max-w-4xl text-balance text-[clamp(2.3rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-brand-navy">
          {title}
        </h1>
        {description ? (
          <p className="mt-6 max-w-2xl text-pretty text-base leading-7 text-brand-slate sm:text-lg sm:leading-8">
            {description}
          </p>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </Container>
    </section>
  );
}
