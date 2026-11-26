import { cn } from "@/lib/format";

export function HeroOrbit({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 900 500"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <defs>
        <linearGradient id="hero-orbit-yellow" x1="80" y1="360" x2="820" y2="150">
          <stop stopColor="#FFCC03" stopOpacity="0.12" />
          <stop offset="0.35" stopColor="#FFCC03" />
          <stop offset="0.72" stopColor="#FFF6D3" />
          <stop offset="1" stopColor="#FFCC03" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="hero-orbit-cyan" x1="120" y1="400" x2="780" y2="170">
          <stop stopColor="#1BABE2" stopOpacity="0.1" />
          <stop offset="0.4" stopColor="#1BABE2" />
          <stop offset="1" stopColor="#F3F4F6" stopOpacity="0.2" />
        </linearGradient>
        <filter id="hero-orbit-glow" x="-30%" y="-80%" width="160%" height="260%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>

      <g className="hero-orbit-drift">
        <g transform="rotate(-9 450 260)">
        <ellipse
          cx="450"
          cy="260"
          rx="390"
          ry="112"
          stroke="url(#hero-orbit-yellow)"
          strokeWidth="30"
          opacity="0.38"
          filter="url(#hero-orbit-glow)"
        />
        <ellipse
          cx="450"
          cy="260"
          rx="390"
          ry="112"
          stroke="url(#hero-orbit-yellow)"
          strokeWidth="14"
          opacity="0.95"
        />
        <ellipse
          cx="450"
          cy="260"
          rx="316"
          ry="82"
          stroke="url(#hero-orbit-cyan)"
          strokeWidth="18"
          opacity="0.75"
          filter="url(#hero-orbit-glow)"
        />
        <ellipse
          cx="450"
          cy="260"
          rx="316"
          ry="82"
          stroke="url(#hero-orbit-cyan)"
          strokeWidth="5"
          opacity="0.9"
        />
        <ellipse
          cx="450"
          cy="260"
          rx="430"
          ry="136"
          stroke="#FFFFFF"
          strokeWidth="2"
          opacity="0.52"
        />
        <circle cx="109" cy="335" r="7" fill="#FFCC03" />
        <circle cx="782" cy="183" r="6" fill="#1BABE2" />
        </g>
      </g>
    </svg>
  );
}
