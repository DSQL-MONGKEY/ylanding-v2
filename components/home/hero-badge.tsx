import type { CSSProperties } from "react";
import { cn } from "@/lib/format";
import { Icon, type IconName } from "@/components/ui/icon";

export function HeroBadge({
  icon,
  title,
  subtitle,
  className,
  style
}: {
  icon: IconName;
  title: string;
  subtitle: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      aria-hidden="true"
      style={style}
      className={cn(
        "hero-badge-float pointer-events-none grid size-24 place-items-center rounded-full border border-white/70 bg-white/30 text-center text-brand-navy shadow-[0_18px_50px_-24px_rgba(15,39,64,0.45)] backdrop-blur-xl",
        className
      )}
    >
      <div>
        <span className="mx-auto grid size-8 place-items-center rounded-full bg-white/70 text-brand-cyan">
          <Icon name={icon} className="size-4" />
        </span>
        <p className="mt-1.5 text-[0.68rem] font-semibold leading-4">{title}</p>
        <p className="text-[0.58rem] leading-3 text-brand-slate">{subtitle}</p>
      </div>
    </div>
  );
}
