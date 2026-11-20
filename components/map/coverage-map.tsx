"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { CoverageCity } from "@/lib/types";

const MapCanvas = dynamic(() => import("@/components/map/coverage-map-canvas"), {
  ssr: false,
  loading: () => <MapSkeleton />
});

function MapSkeleton() {
  return (
    <div className="relative h-full min-h-[26rem] sm:min-h-[32rem] w-full overflow-hidden rounded-[1.75rem] bg-brand-mist">
      <div className="absolute inset-0 dot-grid opacity-40" />
      <div className="absolute left-3 top-3 h-9 w-36 rounded-full bg-white/80" />
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <span className="skeleton mx-auto block size-10 rounded-full" />
          <p className="mt-3 text-xs font-medium text-brand-slate">Menyiapkan peta...</p>
        </div>
      </div>
    </div>
  );
}

export function CoverageMap({
  points,
  selected,
  onSelect
}: {
  points: CoverageCity[];
  selected: CoverageCity | null;
  onSelect: (cityCode: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => setEnabled(true), 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEnabled(true);
          observer.disconnect();
        }
      },
      { rootMargin: "280px 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="h-full">
      {enabled ? <MapCanvas points={points} selected={selected} onSelect={onSelect} /> : <MapSkeleton />}
    </div>
  );
}
