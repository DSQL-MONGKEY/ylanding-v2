import type { CSSProperties } from "react";
import type { Plan } from "@/lib/types";
import { formatCurrency, formatSpeed } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { ButtonLink } from "@/components/ui/button";
import SpotlightCard from "@/components/reactbits/SpotlightCard/SpotlightCard";

const popularSurface = {
  "--spotlight-card-surface": "rgba(255, 255, 255, 0.95)",
  "--spotlight-card-border": "rgba(255, 204, 3, 0.55)",
  "--spotlight-card-shadow": "0 24px 60px -42px rgba(31, 61, 99, 0.34)"
} as CSSProperties;

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <SpotlightCard
      theme="light"
      style={plan.popular ? popularSurface : undefined}
      spotlightColor={plan.popular ? "#FFCC03" : "#00ABE4"}
      intensity={0.16}
      borderGlow={0.5}
      className="flex h-full flex-col"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-brand-slate">
            {formatSpeed(plan.speedMbps)} simetris
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-brand-navy">
            {plan.name}
          </h3>
        </div>
        {plan.popular ? <Badge variant="yellow">Populer</Badge> : null}
      </div>

      <p className="mt-4 min-h-12 text-sm leading-6 text-brand-slate">
        {plan.tagline}
      </p>

      <div className="mt-7 flex items-end gap-2">
        <p className="text-[2.7rem] font-semibold leading-none tracking-[-0.055em] text-brand-navy">
          {formatCurrency(plan.price)}
        </p>
        <span className="pb-1 text-xs text-brand-slate">/bulan</span>
      </div>
      {plan.originalPrice ? (
        <p className="mt-1 text-xs text-brand-slate line-through">
          {formatCurrency(plan.originalPrice)}
        </p>
      ) : null}

      <ul className="mt-7 space-y-3 text-sm text-brand-ink">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <Icon name="check" className="mt-0.5 size-4 shrink-0 text-brand-blue-strong" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-8">
        <ButtonLink
          href="/#cek-lokasi"
          variant={plan.popular ? "primary" : "outline"}
          size="md"
          className="w-full"
        >
          Cek ketersediaan
        </ButtonLink>
      </div>
    </SpotlightCard>
  );
}
