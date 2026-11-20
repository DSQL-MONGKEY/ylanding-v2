import { cn } from "@/lib/format";

const palettes = {
  light: {
    primary: "#FFCC03",
    secondary: "#00ABE4",
    separator: "#FFFFFF",
    accent: "#DBE8F1"
  },
  dark: {
    primary: "#FFCC03",
    secondary: "#00ABE4",
    separator: "#FFFFFF",
    accent: "#DBE8F1"
  },
  cyan: {
    primary: "#FFFFFF",
    secondary: "#FFCC03",
    separator: "#00ABE4",
    accent: "#FFFFFF"
  }
} as const;

export function BrandCurves({
  tone = "light",
  className
}: {
  tone?: "light" | "dark" | "cyan";
  className?: string;
}) {
  const palette = palettes[tone];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 720"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className={cn("pointer-events-none [mask-image:linear-gradient(to_right,transparent,black_30%)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_30%)]", className)}
    >
      <path
        d="M-160 710C120 470 380 440 640 590C880 728 1060 660 1370 380"
        stroke={palette.secondary}
        strokeWidth="224"
        strokeLinecap="round"
        opacity="0.95"
      />
      <path
        d="M-160 612C120 372 380 342 640 492C880 630 1060 562 1370 282"
        stroke={palette.separator}
        strokeWidth="28"
        strokeLinecap="round"
      />
      <path
        d="M-160 552C120 312 380 282 640 432C880 570 1060 502 1370 222"
        stroke={palette.primary}
        strokeWidth="116"
        strokeLinecap="round"
        opacity="0.98"
      />
      <path
        d="M-160 472C120 232 380 202 640 352C880 490 1060 422 1370 142"
        stroke={palette.separator}
        strokeWidth="20"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M-160 430C120 190 380 160 640 310C880 448 1060 380 1370 100"
        stroke={palette.accent}
        strokeWidth="42"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M-160 366C120 126 380 96 640 246C880 384 1060 316 1370 36"
        stroke={palette.accent}
        strokeWidth="8"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}
