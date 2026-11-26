"use client";

import { useEffect, useState } from "react";

const TARGET = new Date("2027-11-25T00:00:00+07:00").getTime();

type Remaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

function getRemaining(): Remaining {
  const distance = Math.max(0, TARGET - Date.now());
  const days = Math.floor(distance / 86_400_000);
  const hours = Math.floor((distance % 86_400_000) / 3_600_000);
  const minutes = Math.floor((distance % 3_600_000) / 60_000);
  const seconds = Math.floor((distance % 60_000) / 1000);

  return { days, hours, minutes, seconds, done: distance === 0 };
}

const units = [
  { key: "days", label: "Hari" },
  { key: "hours", label: "Jam" },
  { key: "minutes", label: "Menit" },
  { key: "seconds", label: "Detik" }
] as const;

export function CountdownTimer() {
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    const update = () => setRemaining(getRemaining());
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      role="timer"
      aria-label="Hitung mundur menuju 25 November 2027"
      className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
    >
      {units.map((unit) => {
        const value = remaining?.[unit.key] ?? 0;
        return (
          <div
            key={unit.key}
            className="rounded-[1.5rem] border border-white/80 bg-white/70 px-4 py-5 text-center shadow-[0_24px_60px_-42px_rgba(15,39,64,0.45)] backdrop-blur-xl sm:px-5 sm:py-6"
          >
            <p className="text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-none tracking-[-0.06em] tabular-nums text-brand-navy">
              {remaining ? String(value).padStart(2, "0") : "--"}
            </p>
            <p className="mt-3 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-brand-slate">
              {unit.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}
