import type { Metadata } from "next";
import Link from "next/link";
import { promos } from "@/lib/data/promos";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { CtaBand } from "@/components/ui/cta-band";

export const metadata: Metadata = {
  title: "Promo internet rumah dan bisnis",
  description:
    "Promo pemasangan, upgrade kecepatan, mesh WiFi, dan referral Yellow Fiber. Cek syarat dan ketersediaan di area Anda.",
  alternates: { canonical: "/promo" }
};

const claimSteps = [
  {
    title: "Cek alamat",
    description: "Pastikan area Anda tercover dan lihat paket yang tersedia."
  },
  {
    title: "Daftar dengan kode",
    description: "Sebutkan kode promo saat tim kami menghubungi atau saat pendaftaran."
  },
  {
    title: "Nikmati manfaatnya",
    description: "Promo diterapkan setelah aktivasi dan verifikasi sesuai syarat."
  }
];

export default function PromoPage() {
  const [featured, ...rest] = promos;

  return (
    <>
      <PageHero
        kicker="Promo"
        title="Penawaran yang masuk akal, bukan sekadar angka besar."
        description="Kami menampilkan syarat dengan jelas sejak awal. Tidak ada biaya tersembunyi, tidak ada kejutan di tagihan pertama."
        breadcrumbs={[{ label: "Beranda", href: "/" }, { label: "Promo" }]}
      >
        <ButtonLink href="/#cek-lokasi" size="md" icon="arrow-right">
          Cek ketersediaan
        </ButtonLink>
      </PageHero>

      <section className="bg-brand-canvas section-shell">
        <Container>
          <article className="relative overflow-hidden rounded-[2rem] bg-brand-yellow p-7 text-brand-deep sm:p-10 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
            <div className="pointer-events-none absolute inset-0 fiber-grid opacity-[0.12]" />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="!bg-white">{featured.highlight}</Badge>
                <span className="text-xs font-medium">{featured.validity}</span>
              </div>
              <h2 className="mt-6 max-w-2xl text-balance text-[clamp(2.3rem,5vw,4.3rem)] font-semibold leading-[0.96] tracking-[-0.06em]">
                {featured.title}
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-brand-deep/75 sm:text-base">
                {featured.description}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ButtonLink href="/#cek-lokasi" variant="outline" size="md" icon="arrow-right" className="!bg-white">
                  Klaim promo
                </ButtonLink>
                <span className="rounded-full border border-brand-deep/15 px-4 py-2 text-xs font-medium">
                  Kode: {featured.code}
                </span>
              </div>
            </div>

            <div className="relative mt-9 lg:mt-0">
              <div className="rounded-[1.75rem] border border-brand-deep/10 bg-white/65 p-6 backdrop-blur-sm">
                <p className="text-xs font-medium text-brand-deep/60">Yang Anda dapatkan</p>
                <p className="mt-3 text-4xl font-semibold tracking-[-0.06em]">1 bulan</p>
                <p className="mt-1 text-sm text-brand-deep/70">gratis langganan untuk aktivasi baru.</p>
                <div className="mt-6 space-y-2 text-xs leading-5 text-brand-deep/65">
                  {featured.terms.map((term) => (
                    <p key={term} className="flex gap-2">
                      <span className="mt-2 h-px w-3 shrink-0 bg-brand-deep/40" aria-hidden="true" />
                      {term}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </article>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {rest.map((promo) => (
              <article
                key={promo.slug}
                className="group flex flex-col rounded-[1.5rem] border border-brand-navy/10 bg-white/65 p-6 transition-colors hover:border-brand-navy/20 hover:bg-white"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-brand-slate">{promo.validity}</span>
                  <Badge variant={promo.accent === "yellow" ? "yellow" : "soft"}>
                    {promo.audience}
                  </Badge>
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-[-0.035em] text-brand-navy">
                  {promo.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-brand-slate">{promo.description}</p>
                <div className="mt-5 flex items-center justify-between gap-4 border-t border-brand-navy/10 pt-4">
                  <span className="rounded-lg border border-dashed border-brand-navy/20 bg-white px-3 py-2 text-xs font-semibold tracking-[0.08em] text-brand-navy">
                    {promo.code}
                  </span>
                  <Link
                    href="/#cek-lokasi"
                    className="inline-flex min-h-10 items-center gap-2 text-xs font-medium text-brand-navy transition-colors hover:text-brand-blue-strong"
                  >
                    Cek area
                    <Icon name="arrow-right" className="size-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-canvas section-shell">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="text-sm font-medium text-brand-blue-strong">Cara klaim</p>
              <h2 className="mt-4 text-balance text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-brand-navy">
                Tiga langkah, tanpa pusing membaca syarat.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-brand-slate">
                Syarat lengkap tetap berlaku. Kami hanya memastikan Anda tahu apa yang perlu
                dilakukan sebelum mulai.
              </p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-[1.5rem] border border-brand-navy/10 bg-brand-navy/10 sm:grid-cols-3">
              {claimSteps.map((step, index) => (
                <div key={step.title} className="bg-white p-6">
                  <span className="text-xs font-medium text-brand-blue-strong">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-brand-navy">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-brand-slate">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-10 max-w-4xl text-xs leading-5 text-brand-slate">
            Promo berlaku selama periode yang tertera dan tidak dapat digabung dengan promo lain
            kecuali dinyatakan berbeda. Yellow Fiber dapat menghentikan promo jika kuota atau kondisi
            jaringan tidak memungkinkan. Semua penawaran bersifat ilustratif.
          </p>
        </Container>
      </section>

      <CtaBand
        title="Sudah menemukan promo yang cocok?"
        description="Cek alamat Anda dulu. Setelah area terkonfirmasi, tim kami akan membantu menerapkan promo yang berlaku."
        primary={{ label: "Cek ketersediaan", href: "/#cek-lokasi" }}
        secondary={{ label: "Tanya lewat Pusat Kontak", href: "/kontak" }}
      />
    </>
  );
}
