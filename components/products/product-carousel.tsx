"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { businessPlans, homePlans } from "@/lib/data/plans";
import type { Plan } from "@/lib/types";
import { formatCurrency, formatSpeed } from "@/lib/format";
import { cn } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

const AUTOPLAY_MS = 2500;
const plans: Plan[] = [...homePlans, ...businessPlans];

const slideTones: Record<string, string> = {
  "home-100": "bg-[linear-gradient(110deg,#FFFFFF_0%,#F3F4F6_100%)]",
  "home-300": "bg-[linear-gradient(110deg,#FFFFFF_0%,#FFF6D3_100%)]",
  "home-1000": "bg-[linear-gradient(110deg,#FFFFFF_0%,#F3F4F6_100%)]",
  "business-300": "bg-[linear-gradient(110deg,#FFFFFF_0%,#F3F4F6_100%)]"
};

function slideBadge(plan: Plan) {
  if (plan.popular) return <Badge variant="yellow">Populer</Badge>;
  if (plan.audience === "business") return <Badge variant="soft">Segera hadir</Badge>;
  return <Badge variant="soft">Fiber simetris</Badge>;
}

export function ProductCarousel() {
  const frameRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollFrame = useRef(0);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(true);
  const [documentVisible, setDocumentVisible] = useState(true);

  const goTo = useCallback(
    (index: number, manual = true) => {
      const track = trackRef.current;
      if (!track) return;

      const next = (index + plans.length) % plans.length;
      if (manual) setPlaying(false);
      setActive(next);
      track.scrollTo({ left: track.clientWidth * next, behavior: reduced ? "auto" : "smooth" });
    },
    [reduced]
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(query.matches);
      if (query.matches) setPlaying(false);
    };

    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const element = frameRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.2
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => setDocumentVisible(!document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const sync = () => {
      if (scrollFrame.current) return;
      scrollFrame.current = window.requestAnimationFrame(() => {
        scrollFrame.current = 0;
        const next = Math.round(track.scrollLeft / track.clientWidth);
        setActive((current) => (current === next ? current : next));
      });
    };

    track.addEventListener("scroll", sync, { passive: true });
    return () => {
      track.removeEventListener("scroll", sync);
      if (scrollFrame.current) window.cancelAnimationFrame(scrollFrame.current);
    };
  }, []);

  useEffect(() => {
    if (!playing || reduced || !inView || !documentVisible || hovered || focused) return;

    const timer = window.setTimeout(() => goTo(active + 1, false), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [active, documentVisible, focused, goTo, hovered, inView, playing, reduced]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    }
  }

  return (
    <section className="relative overflow-hidden bg-brand-canvas pb-16 pt-[calc(var(--header-height)+2rem)] sm:pb-20 lg:pt-[calc(var(--header-height)+3rem)]">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-brand-blue-strong">Produk</p>
            <h1 className="mt-4 text-balance text-[clamp(2.3rem,4vw,3.6rem)] font-semibold leading-[1.03] tracking-[-0.05em] text-brand-navy">
              Pilih koneksi yang tepat untuk cara Anda terhubung.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-brand-slate sm:text-base">
              Satu halaman, semua paket. Geser untuk membandingkan, atau biarkan carousel
              menampilkan pilihan yang tersedia.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((current) => !current)}
              aria-label={playing ? "Hentikan putar otomatis" : "Mulai putar otomatis"}
              className="glass-control-light inline-flex size-10 items-center justify-center rounded-full text-brand-navy transition-colors hover:bg-white"
            >
              <Icon name={playing ? "pause" : "play"} className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              aria-label="Paket sebelumnya"
              className="glass-control-light inline-flex size-10 items-center justify-center rounded-full text-brand-navy transition-colors hover:bg-white"
            >
              <Icon name="chevron-left" className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              aria-label="Paket berikutnya"
              className="glass-control-light inline-flex size-10 items-center justify-center rounded-full text-brand-navy transition-colors hover:bg-white"
            >
              <Icon name="chevron-left" className="size-4 rotate-180" />
            </button>
          </div>
        </div>

        <div
          ref={frameRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Paket internet Yellow Fiber"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setFocused(false);
            }
          }}
          className="mt-9 rounded-[2rem] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-navy"
        >
          <div className="mb-4 flex items-center justify-between gap-4 px-1">
            <div className="flex items-center gap-1.5">
              {plans.map((plan, index) => (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Tampilkan ${plan.name}`}
                  aria-current={active === index ? "true" : undefined}
                  className="grid size-8 place-items-center rounded-full"
                >
                  <span
                    className={cn(
                      "h-1 rounded-full transition-[width,background-color] duration-300",
                      active === index ? "w-7 bg-brand-yellow" : "w-2.5 bg-brand-navy/20 hover:bg-brand-yellow/60"
                    )}
                  />
                </button>
              ))}
            </div>
            <span className="text-[0.68rem] tabular-nums text-brand-slate">
              {String(active + 1).padStart(2, "0")} / {String(plans.length).padStart(2, "0")}
            </span>
          </div>

          <div
            ref={trackRef}
            className="no-scrollbar relative flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth rounded-[1.75rem]"
          >
            {plans.map((plan, index) => (
              <article
                key={plan.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} dari ${plans.length}: ${plan.name}`}
                className={cn(
                  "relative flex w-full shrink-0 snap-start overflow-hidden rounded-[1.75rem] border border-brand-navy/10",
                  slideTones[plan.id] ?? "bg-white"
                )}
              >
                <div className="relative grid w-full gap-8 p-6 sm:p-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:p-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      {slideBadge(plan)}
                      <span className="text-xs text-brand-slate">{formatSpeed(plan.speedMbps)} simetris</span>
                    </div>
                    <h2 className="mt-5 text-[clamp(1.8rem,3vw,2.8rem)] font-semibold tracking-[-0.05em] text-brand-navy">
                      {plan.name}
                    </h2>
                    <p className="mt-3 max-w-md text-sm leading-6 text-brand-slate sm:text-base">
                      {plan.tagline}
                    </p>

                    <div className="mt-7 flex items-end gap-2">
                      <p className="text-[clamp(2.4rem,5vw,3.8rem)] font-semibold leading-none tracking-[-0.06em] text-brand-navy">
                        {formatCurrency(plan.price)}
                      </p>
                      <span className="pb-1 text-sm text-brand-slate">/bulan</span>
                    </div>
                    {plan.originalPrice ? (
                      <p className="mt-1 text-xs text-brand-slate line-through">
                        {formatCurrency(plan.originalPrice)}
                      </p>
                    ) : null}

                    <div className="mt-7 flex flex-wrap gap-3">
                      <ButtonLink href="/beranda#cek-lokasi" size="md" icon="arrow-right">
                        Cek ketersediaan
                      </ButtonLink>
                      <ButtonLink href="/kontak" variant="outline" size="md">
                        Tanya paket
                      </ButtonLink>
                    </div>
                  </div>

                  <div className="relative rounded-[1.5rem] border border-white/80 bg-white/55 p-5 backdrop-blur-sm sm:p-6">
                    <div className="flex items-end justify-between gap-4 border-b border-brand-navy/10 pb-5">
                      <div>
                        <p className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-brand-slate">
                          Kecepatan
                        </p>
                        <p className="mt-1 text-[clamp(2.8rem,5.5vw,4.5rem)] font-semibold leading-none tracking-[-0.07em] text-brand-navy">
                          {plan.speedMbps === 1000 ? "1" : plan.speedMbps}
                          <span className="ml-1 text-sm font-medium tracking-normal text-brand-slate">
                            {plan.speedMbps === 1000 ? "Gbps" : "Mbps"}
                          </span>
                        </p>
                      </div>
                      <Icon name="wifi" className="size-7 text-brand-cyan" />
                    </div>

                    <ul className="mt-5 space-y-3 text-sm text-brand-ink">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <Icon name="check" className="mt-0.5 size-4 shrink-0 text-brand-blue-strong" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
