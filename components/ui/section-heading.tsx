import type { ReactNode } from "react";
import { cn } from "@/lib/format";

export function SectionHeading({
  title,
  description,
  kicker,
  action,
  align = "left",
  theme = "light",
  className
}: {
  title: ReactNode;
  description?: ReactNode;
  kicker?: ReactNode;
  action?: ReactNode;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        align === "center" && "md:flex-col md:items-center md:text-center",
        className
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {kicker ? (
          <p
            className={cn(
              "mb-4 text-sm font-medium",
              theme === "dark" ? "text-brand-cyan" : "text-brand-blue-strong"
            )}
          >
            {kicker}
          </p>
        ) : null}
        <h2
          className={cn(
            "text-balance text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.04] tracking-[-0.045em]",
            theme === "dark" ? "text-white" : "text-brand-navy"
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              "mt-5 max-w-xl text-pretty text-base leading-7 sm:text-lg",
              theme === "dark" ? "text-brand-mist/75" : "text-brand-slate"
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
