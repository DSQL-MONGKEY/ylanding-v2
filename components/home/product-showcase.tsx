import Link from "next/link";
import type { CSSProperties } from "react";
import { homePlans, businessFeatures } from "@/lib/data/plans";
import { formatCurrency, formatSpeed } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import SpotlightCard from "@/components/reactbits/SpotlightCard/SpotlightCard";
import { CoverVisual } from "@/components/ui/cover-visual";

const homeSurface = {
  "--spotlight-card-surface": "rgba(255, 255, 255, 0.82)",
  "--spotlight-card-border": "rgba(219, 232, 241, 0.95)",
  "--spotlight-card-shadow": "0 30px 80px -44px rgba(31, 61, 99, 0.24)"
} as CSSProperties;

const businessSurface = {
  "--spotlight-card-surface": "rgba(243, 244, 246, 0.86)",
  "--spotlight-card-border": "rgba(219, 232, 241, 0.95)",
  "--spotlight-card-shadow": "0 22px 60px -42px rgba(31, 61, 99, 0.22)"
} as CSSProperties;

export function ProductShowcase() {
  const popular = homePlans.find((plan) => plan.popular) ?? homePlans[1];

  return (
    <section id="produk" className="relative overflow-hidden bg-brand-canvas section-shell">
      <Container className="relative">
        <SectionHeading
          kicker="Pilih koneksi"
          title="Satu jaringan fiber. Dua kebutuhan yang berbeda."
          description="Mulai dari kamar yang selalu terhubung sampai operasional bisnis yang tidak boleh berhenti. Pilih jalur yang paling sesuai, lalu cek ketersediaannya di alamat Anda."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <SpotlightCard
            theme="light"
            style={homeSurface}
            spotlightColor="#00ABE4"
            intensity={0.2}
            borderGlow={0.55}
            spotlightSize={320}
            className="flex min-h-[30rem] flex-col md:backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between gap-4">
              <Badge variant="soft">Untuk rumah</Badge>
              <span className="text-xs font-medium text-brand-slate">Mulai dari</span>
            </div>

            <div className="mt-7">
              <h3 className="text-[clamp(1.8rem,3vw,2.5rem)] font-semibold tracking-[-0.045em] text-brand-navy">
                YellowFiber Home
              </h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-brand-slate">
                Internet yang mengikuti ritme rumah: kerja, sekolah, streaming, dan semua
                perangkat yang menyala bersamaan.
              </p>
            </div>

            <div className="mt-7 flex items-end gap-2">
              <p className="text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-none tracking-[-0.06em] text-brand-navy">
                {formatCurrency(homePlans[0].price)}
              </p>
              <span className="pb-1 text-sm text-brand-slate">/bulan</span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {homePlans.map((plan) => (
                <span
                  key={plan.id}
                  className={
                    plan.popular
                      ? "rounded-full bg-brand-yellow px-3 py-1.5 text-xs font-medium text-brand-deep"
                      : "rounded-full border border-brand-navy/10 bg-brand-cloud px-3 py-1.5 text-xs font-medium text-brand-slate"
                  }
                >
                  {formatSpeed(plan.speedMbps)}
                </span>
              ))}
            </div>

            <ul className="mt-6 grid gap-2.5 text-sm text-brand-ink sm:grid-cols-2">
              {popular.features.slice(0, 4).map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <Icon name="check" className="mt-0.5 size-4 shrink-0 text-brand-blue-strong" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
              <ButtonLink href="/produk#home" variant="primary" size="md" icon="arrow-right">
                Lihat paket Home
              </ButtonLink>
              <Link
                href="/#cek-lokasi"
                className="inline-flex min-h-11 items-center rounded-full px-2 text-sm font-medium text-brand-navy underline decoration-brand-yellow decoration-2 underline-offset-4 transition-colors hover:text-brand-blue-strong"
              >
                Cek alamat saya
              </Link>
            </div>
          </SpotlightCard>

          <SpotlightCard
            theme="light"
            style={businessSurface}
            spotlightColor="#00ABE4"
            intensity={0.16}
            borderGlow={0.5}
            spotlightSize={300}
            className="flex min-h-[30rem] flex-col md:backdrop-blur-2xl"
          >
            <CoverVisual
              variant="corner"
              className="absolute -bottom-32 -right-24 hidden h-[18rem] w-[18rem] opacity-25 sm:block"
            />

            <div className="relative flex items-center justify-between gap-4">
              <Badge variant="soft">Untuk bisnis</Badge>
              <Badge variant="yellow">Segera hadir</Badge>
            </div>

            <div className="relative mt-7">
              <h3 className="text-[clamp(1.8rem,3vw,2.5rem)] font-semibold tracking-[-0.045em] text-brand-navy">
                YellowFiber Business
              </h3>
              <p className="mt-3 max-w-md text-sm leading-6 text-brand-slate">
                Jalur yang lebih terukur untuk operasional, kantor kecil, dan tim yang bergantung
                pada koneksi setiap hari.
              </p>
            </div>

            <ul className="relative mt-7 space-y-3 text-sm text-brand-ink">
              {businessFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span className="mt-2 h-px w-4 shrink-0 bg-brand-yellow" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="relative mt-auto grid gap-3 pt-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <ButtonLink href="/produk#business" variant="outline" size="md" icon="arrow-right">
                Pelajari Business
              </ButtonLink>
              <Link
                href="/kontak"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-brand-navy/15 px-5 text-sm font-medium text-brand-navy transition-colors hover:bg-white/70"
              >
                Daftar minat
                <Icon name="arrow-up-right" className="size-4" />
              </Link>
            </div>
          </SpotlightCard>
        </div>

      </Container>
    </section>
  );
}
