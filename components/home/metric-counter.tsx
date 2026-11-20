"use client";

import { useEffect, useRef, useState } from "react";
import CountUp from "@/components/reactbits/CountUp/CountUp";
import { formatNumber } from "@/lib/format";

export function MetricCounter({
  value,
  className
}: {
  value: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => setAnimate(true), 0);
      return () => window.clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{formatNumber(value)}</span>
      <span aria-hidden="true">
        {animate ? (
          <CountUp
            from={0}
            to={value}
            duration={1.7}
            separator="."
            easing="expo"
            trigger="load"
            className="tabular-nums"
          />
        ) : (
          formatNumber(value)
        )}
      </span>
    </span>
  );
}
