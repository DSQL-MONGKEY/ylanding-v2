"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const GhostFibers = dynamic(
  () => import("@/components/reactbits/GhostFibers/GhostFibers"),
  { ssr: false }
);

function supportsWebGl() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

export function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 768) return;
    if (!supportsWebGl()) return;

    const timer = window.setTimeout(() => setEnabled(true), 260);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const element = ref.current;
    if (!element || !enabled) return;

    const observer = new IntersectionObserver(
      ([entry]) => setPaused(!entry.isIntersecting),
      { threshold: 0.05 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [enabled]);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgba(0,171,228,0.22),transparent_42%),radial-gradient(circle_at_14%_76%,rgba(255,204,3,0.16),transparent_38%)] bg-brand-deep" />
      <div className="absolute inset-0 fiber-grid opacity-30" />

      <div className="absolute inset-x-0 top-0 h-px signal-line opacity-60" />

      <svg
        className="absolute inset-x-0 bottom-0 h-[48%] w-full opacity-70"
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M-60 410C190 210 390 210 620 340C850 470 1090 430 1500 170"
          stroke="#FFCC03"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d="M-60 455C190 255 390 255 620 385C850 515 1090 475 1500 215"
          stroke="#00ABE4"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          d="M-60 360C190 160 390 160 620 290C850 420 1090 380 1500 120"
          stroke="#DBE8F1"
          strokeWidth="0.8"
          strokeLinecap="round"
          opacity="0.12"
        />
      </svg>

      {enabled ? (
        <div className="absolute inset-0 opacity-75">
          <GhostFibers
            glowColor="#FFCC03"
            lineColor="#00ABE4"
            secondaryColor="#3D8AC9"
            gradient="along"
            speed={0.3}
            scale={1.05}
            layers={3}
            waves={0.8}
            twist={0.7}
            density={0.7}
            thickness={0.9}
            flow={0.35}
            fiberStyle="lines"
            tips={0.6}
            foldGlow={0.5}
            particles={36}
            sparkle={0.35}
            glow={0.9}
            brightness={0.85}
            vignette={0.6}
            grain={0.05}
            mouseInteraction={false}
            hoverEffect="none"
            dpr={1.5}
            paused={paused}
          />
        </div>
      ) : null}

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(31,61,99,0.3)_0%,transparent_38%,rgba(31,61,99,0.55)_100%)]" />
      <div className="grain absolute inset-0" />
    </div>
  );
}
