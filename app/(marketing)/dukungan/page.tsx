import type { Metadata } from "next";
import Link from "next/link";
import { supportArticles } from "@/lib/data/support";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { CtaBand } from "@/components/ui/cta-band";

export const metadata: Metadata = {
  title: "Dukungan pelanggan",
  description:
    "Panduan pembayaran, manajemen akun, registrasi dan instalasi, penggunaan perangkat, serta kode etik pelanggan Yellow Fiber.",
  alternates: { canonical: "/dukungan" }
};

export default function SupportPage() {
  return (
    <>
      <PageHero
        kicker="Dukungan"
        title="Bantuan yang tidak membuat Anda berputar-putar."
        description="Pilih topik yang paling dekat dengan kebutuhan Anda. Kalau belum menemukan jawabannya, tim kami bisa dihubungi lewat beberapa kanal."
        breadcrumbs={[{ label: "Beranda", href: "/beranda" }, { label: "Dukungan" }]}
      >
        <ButtonLink href="/kontak" size="md" icon="arrow-right">
          Hubungi Pusat Kontak
        </ButtonLink>
      </PageHero>

      <section className="bg-brand-canvas section-shell">
        <Container>
          <SectionHeading
            title="Mulai dari topik yang paling sering dibutuhkan."
            description="Panduan singkat dengan langkah yang bisa langsung dicoba, tanpa harus menunggu antrean."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {supportArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/dukungan/${article.slug}`}
                className="group flex min-h-52 flex-col justify-between rounded-[1.5rem] border border-brand-navy/10 bg-white/65 p-6 transition-colors hover:border-brand-navy/20 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-brand-blue-strong">{article.category}</span>
                    <Icon
                      name="arrow-up-right"
                      className="size-4 text-brand-slate transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                  <h2 className="mt-4 text-xl font-semibold tracking-[-0.035em] text-brand-navy">
                    {article.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-brand-slate">{article.description}</p>
                </div>
                <p className="mt-6 text-[0.68rem] text-brand-slate">
                  {article.readingTime} menit baca · diperbarui {article.updatedAt}
                </p>
              </Link>
            ))}

            <div className="glass-light flex min-h-52 flex-col justify-between rounded-[1.5rem] p-6">
              <div>
                <p className="text-xs font-medium text-brand-blue-strong">Butuh respons cepat?</p>
                <h2 className="mt-4 text-xl font-semibold tracking-[-0.035em] text-brand-navy">
                  Pusat Kontak siap membantu.
                </h2>
                <p className="mt-2 text-sm leading-6 text-brand-slate">
                  Pilih kanal yang paling nyaman. Untuk gangguan jaringan, kami merespons 24 jam.
                </p>
              </div>
              <ButtonLink href="/kontak" variant="outline" size="sm" className="mt-6 w-fit" icon="arrow-right">
                Buka Pusat Kontak
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand
        title="Tidak menemukan jawaban yang Anda cari?"
        description="Tim dukungan kami dapat membantu memeriksa akun, tagihan, atau kualitas koneksi di rumah Anda."
        primary={{ label: "Hubungi kami", href: "/kontak" }}
        secondary={{ label: "Lihat FAQ", href: "/faq" }}
      />
    </>
  );
}
