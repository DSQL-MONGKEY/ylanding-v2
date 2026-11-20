"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { campaigns, type Campaign } from "@/lib/data/campaigns";
import { cn } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { BrandCurves } from "@/components/ui/brand-curves";

const AUTOPLAY_MS = 6500;

const tones: Record<Campaign["tone"], string> = {
  yellow:
    "bg-[radial-gradient(circle_at_88%_34%,rgba(255,204,3,0.16),transparent_36%),linear-gradient(112deg,#FFFFFF_0%,#FFFFFF_58%,rgba(255,204,3,0.12)_100%)]",
  cyan:
    "bg-[radial-gradient(circle_at_88%_34%,rgba(0,171,228,0.13),transparent_36%),linear-gradient(112deg,#FFFFFF_0%,#FFFFFF_52%,#DBE8F1_100%)]",
  mist: "bg-[linear-gradient(112deg,#FFFFFF_0%,#FFFFFF_54%,#F3F4F6_100%)]"
};

export function CampaignCarousel() {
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

      const next = (index + campaigns.length) % campaigns.length;
      if (manual) setPlaying(false);
      setActive(next);
      track.scrollTo({
        left: track.clientWidth * next,
        behavior: reduced ? "auto" : "smooth"
      });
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
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );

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

    const handleScroll = () => {
      if (scrollFrame.current) return;
      scrollFrame.current = window.requestAnimationFrame(() => {
        scrollFrame.current = 0;
        const next = Math.round(track.scrollLeft / track.clientWidth);
        setActive((current) => (current === next ? current : next));
      });
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", handleScroll);
      if (scrollFrame.current) window.cancelAnimationFrame(scrollFrame.current);
    };
  }, []);

  useEffect(() => {
    if (!playing || reduced || !inView || !documentVisible || hovered || focused) return;

    const timer = window.setTimeout(() => {
      goTo(active + 1, false);
    }, AUTOPLAY_MS);

    return () => window.clearTimeout(timer);
  }, [active, documentVisible, focused, goTo, hovered, inView, playing, reduced]);

  function handleTogglePlayback() {
    if (playing) {
      setPlaying(false);
      return;
    }

    setHovered(false);
    setFocused(false);
    setPlaying(true);
  }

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
    <section id="penawaran" className="relative overflow-hidden bg-brand-canvas py-8 sm:py-10">
      <Container className="relative">
        <div
          ref={frameRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Kampanye dan penawaran Yellow Fiber"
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
          className="@container glass-light rounded-[2rem] p-2 outline-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-navy sm:p-3"
        >
          <div className="flex items-center justify-between gap-3 px-2 pb-2.5 pt-1 sm:px-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="truncate text-[0.7rem] font-medium text-brand-slate">Penawaran</span>
              <div className="flex items-center">
                {campaigns.map((campaign, index) => (
                  <button
                    key={campaign.id}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Tampilkan slide ${index + 1}: ${campaign.title}`}
                    aria-current={active === index ? "true" : undefined}
                    className="grid size-8 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-yellow"
                  >
                    <span
                      className={cn(
                        "h-0.5 rounded-full transition-[width,background-color] duration-300",
                        active === index ? "w-5 bg-brand-yellow" : "w-2.5 bg-brand-yellow/30 hover:bg-brand-yellow/60"
                      )}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {!reduced ? (
                <button
                  type="button"
                  onClick={handleTogglePlayback}
                  aria-label={playing ? "Hentikan putar otomatis" : "Mulai putar otomatis"}
                  className="glass-control-light inline-flex size-10 items-center justify-center rounded-full text-brand-navy transition-colors hover:bg-white focus-visible:outline-brand-navy"
                >
                  <Icon name={playing ? "pause" : "play"} className="size-4" />
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => goTo(active - 1)}
                aria-label="Slide sebelumnya"
                className="glass-control-light hidden size-10 items-center justify-center rounded-full text-brand-navy transition-colors hover:bg-white focus-visible:outline-brand-navy min-[400px]:inline-flex"
              >
                <Icon name="chevron-left" className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => goTo(active + 1)}
                aria-label="Slide berikutnya"
                className="glass-control-light hidden size-10 items-center justify-center rounded-full text-brand-navy transition-colors hover:bg-white focus-visible:outline-brand-navy min-[400px]:inline-flex"
              >
                <Icon name="chevron-left" className="size-4 rotate-180" />
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            onPointerDown={() => setPlaying(false)}
            className="no-scrollbar relative flex h-[clamp(13rem,25svh,17rem)] snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth rounded-[1.5rem]"
          >
            {campaigns.map((campaign, index) => (
              <div
                key={campaign.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} dari ${campaigns.length}: ${campaign.title}`}
                className={cn(
                  "relative flex h-full w-full shrink-0 snap-start overflow-hidden rounded-[1.5rem] border border-brand-navy/10",
                  tones[campaign.tone]
                )}
              >
                <BrandCurves
                  tone="light"
                  className="absolute -bottom-24 -right-16 hidden h-[21rem] w-[31rem] opacity-80 @min-[36rem]:block @min-[36rem]:-bottom-28 @min-[36rem]:-right-20 @min-[36rem]:h-[25rem] @min-[36rem]:w-[38rem]"
                />

                <div className="relative z-10 flex h-full w-full items-center justify-between gap-6 p-4 sm:p-6 lg:p-8">
                  <div className="max-w-[38rem]">
                    <p className="text-[0.68rem] font-medium text-brand-blue-strong">{campaign.eyebrow}</p>
                    <h2 className="mt-1 text-balance text-[clamp(1.3rem,2.6vw,2.35rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-brand-navy">
                      {campaign.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 max-w-xl text-xs leading-5 text-brand-slate sm:text-sm sm:leading-6">
                      {campaign.description}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <ButtonLink
                        href={campaign.cta.href}
                        size="sm"
                        className="min-h-11"
                        icon="arrow-right"
                      >
                        {campaign.cta.label}
                      </ButtonLink>
                      {campaign.note ? (
                        <span className="hidden text-[0.65rem] leading-4 text-brand-slate md:inline">
                          {campaign.note}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <div className="relative hidden shrink-0 @min-[56rem]:block">
                    <div className="flex h-28 w-36 flex-col items-center justify-center rounded-[1.35rem] border border-brand-mist bg-white/75 px-4 text-center shadow-[0_18px_40px_-28px_rgba(31,61,99,0.4)] backdrop-blur-sm">
                      <p className="text-[2.4rem] font-semibold leading-none tracking-[-0.06em] text-brand-navy">
                        {campaign.metric}
                      </p>
                      <p className="mt-2 text-[0.62rem] leading-4 text-brand-slate">{campaign.metricLabel}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
