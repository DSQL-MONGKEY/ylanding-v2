import { cn } from "@/lib/format";
import type { NewsArticle } from "@/lib/types";

const themes: Record<NewsArticle["cover"], string> = {
  wave: "bg-brand-deep",
  grid: "bg-brand-mist",
  orbit: "bg-[#1F3D63]",
  signal: "bg-[#1F3D63]",
  city: "bg-[#F3F4F6]",
  dawn: "bg-[linear-gradient(135deg,#FFCC03_0%,#DBE8F1_52%,#FFFFFF_100%)]"
};

function Pattern({ variant }: { variant: NewsArticle["cover"] }) {
  if (variant === "wave") {
    return (
      <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        <path d="M-40 300C80 150 190 130 310 230C430 330 530 310 700 140" stroke="#FFCC03" strokeWidth="14" strokeLinecap="round" opacity="0.9" />
        <path d="M-40 220C80 350 190 380 310 280C430 180 530 190 700 330" stroke="#00ABE4" strokeWidth="8" strokeLinecap="round" opacity="0.85" />
        <circle cx="505" cy="104" r="3" fill="#DBE8F1" />
        <circle cx="90" cy="92" r="2" fill="#00ABE4" />
      </svg>
    );
  }

  if (variant === "grid") {
    return (
      <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        <defs>
          <pattern id="cover-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" stroke="#1F3D63" strokeOpacity="0.13" />
          </pattern>
        </defs>
        <rect width="640" height="400" fill="url(#cover-grid)" />
        <path d="M-30 330C130 210 270 190 390 270C500 344 590 316 690 196" stroke="#FFCC03" strokeWidth="58" strokeLinecap="round" opacity="0.92" />
        <path d="M-30 376C140 254 290 238 408 312C520 382 610 356 690 262" stroke="#00ABE4" strokeWidth="30" strokeLinecap="round" opacity="0.7" />
        <path d="M80 320H560" stroke="#1F3D63" strokeWidth="2" strokeDasharray="6 10" opacity="0.35" />
      </svg>
    );
  }

  if (variant === "orbit") {
    return (
      <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        <path d="M-60 310C120 130 280 120 412 236C542 350 620 320 710 150" stroke="#FFCC03" strokeWidth="74" strokeLinecap="round" opacity="0.9" />
        <path d="M-60 382C128 206 288 184 424 292C550 390 636 360 710 224" stroke="#00ABE4" strokeWidth="46" strokeLinecap="round" opacity="0.8" />
        <path d="M-60 218C112 60 270 54 402 158C532 260 620 238 710 90" stroke="#DBE8F1" strokeWidth="14" strokeLinecap="round" opacity="0.55" />
      </svg>
    );
  }

  if (variant === "signal") {
    return (
      <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        {[110, 170, 230, 290, 350, 410, 470, 530].map((x, index) => (
          <rect
            key={x}
            x={x}
            y={160 - (index % 4) * 28}
            width="10"
            height={90 + (index % 4) * 28}
            rx="5"
            fill={index % 3 === 0 ? "#FFCC03" : "#00ABE4"}
            opacity={index % 3 === 0 ? 0.9 : 0.45}
          />
        ))}
        <path d="M40 315H600" stroke="#DBE8F1" strokeOpacity="0.18" />
      </svg>
    );
  }

  if (variant === "city") {
    return (
      <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        <path d="M-40 250C120 100 280 96 410 200C530 296 620 274 700 142" stroke="#FFCC03" strokeWidth="52" strokeLinecap="round" opacity="0.78" />
        <path d="M0 330H640" stroke="#1F3D63" strokeOpacity="0.16" />
        {[
          [40, 210, 70, 120],
          [128, 166, 52, 164],
          [198, 238, 84, 92],
          [304, 130, 46, 200],
          [370, 190, 70, 140],
          [460, 156, 58, 174],
          [544, 224, 64, 106]
        ].map(([x, y, width, height], index) => (
          <rect
            key={x}
            x={x}
            y={y}
            width={width}
            height={height}
            rx="4"
            fill={index % 2 === 0 ? "#1F3D63" : "#5B6675"}
            opacity={index % 2 === 0 ? 0.26 : 0.16}
          />
        ))}
        <path d="M20 280C120 220 190 250 280 210C390 160 480 196 620 128" stroke="#00ABE4" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
      <path d="M40 330C140 240 220 240 320 300C420 360 520 330 640 230" stroke="#FFFFFF" strokeWidth="16" strokeLinecap="round" opacity="0.55" />
      <path d="M40 250C160 160 250 160 340 230C430 300 520 260 640 170" stroke="#1F3D63" strokeWidth="2" strokeLinecap="round" opacity="0.25" />
      <path d="M-40 180C130 40 270 60 390 160C500 250 590 230 700 90" stroke="#FFCC03" strokeWidth="32" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

export function CoverArt({
  variant,
  className
}: {
  variant: NewsArticle["cover"];
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "grain relative isolate aspect-[16/10] overflow-hidden rounded-[1.4rem]",
        themes[variant],
        className
      )}
    >
      <Pattern variant={variant} />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-brand-deep/20 to-transparent" />
    </div>
  );
}
