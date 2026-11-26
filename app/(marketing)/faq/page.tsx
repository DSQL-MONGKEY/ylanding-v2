import type { Metadata } from "next";
import { faqs } from "@/lib/data/faqs";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { FaqExplorer } from "@/components/support/faq-explorer";
import { CtaBand } from "@/components/ui/cta-band";

export const metadata: Metadata = {
  title: "Pertanyaan yang sering diajukan",
  description:
    "Jawaban tentang pemasangan, tagihan, gangguan teknis, dan akun Yellow Fiber. Cari pertanyaan atau hubungi Pusat Kontak.",
  alternates: { canonical: "/faq" }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer
    }
  }))
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        kicker="FAQ"
        title="Jawaban yang bisa Anda baca sebelum menghubungi kami."
        description="Kami mengumpulkan pertanyaan yang paling sering muncul. Kalau topik Anda belum ada, Pusat Kontak tetap terbuka."
        breadcrumbs={[{ label: "Beranda", href: "/beranda" }, { label: "FAQ" }]}
      />

      <section className="bg-brand-canvas section-shell">
        <Container>
          <div className="max-w-4xl">
            <FaqExplorer faqs={faqs} />
          </div>
        </Container>
      </section>

      <CtaBand
        title="Butuh jawaban yang lebih spesifik?"
        description="Tim kami dapat memeriksa akun, tagihan, atau koneksi Anda. Tidak perlu menebak-nebak."
        primary={{ label: "Hubungi Pusat Kontak", href: "/kontak" }}
        secondary={{ label: "Panduan pengguna", href: "/dukungan/panduan-pengguna" }}
      />
    </>
  );
}
