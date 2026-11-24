import type { CSSProperties } from "react";
import { cn } from "@/lib/format";

export type CoverVisualVariant = "band" | "corner" | "compact";

const variants: Record<CoverVisualVariant, CSSProperties> = {
  band: {
    backgroundSize: "cover",
    backgroundPosition: "center bottom"
  },
  corner: {
    backgroundSize: "150% auto",
    backgroundPosition: "100% 100%"
  },
  compact: {
    backgroundSize: "190% auto",
    backgroundPosition: "100% 100%"
  }
};

export function CoverVisual({
  variant = "corner",
  animated = false,
  className
}: {
  variant?: CoverVisualVariant;
  animated?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      style={{
        backgroundImage: "url('/brand/cover-visual.svg')",
        backgroundRepeat: "no-repeat",
        ...variants[variant]
      }}
      className={cn("pointer-events-none select-none", animated && "cover-visual-drift", className)}
    />
  );
}
