import type { Metadata } from "next";
import { addOns, installationSteps } from "@/lib/data/plans";
import { formatCurrency } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { AccordionItem } from "@/components/ui/accordion";
import { CtaBand } from "@/components/ui/cta-band";
import { Icon } from "@/components/ui/icon";
import { ProductCarousel } from "@/components/products/product-carousel";

export const metadata: Metadata = {
  title: "Produk dan paket internet",
  description:
    "Bandingkan paket internet fiber Yellow Fiber. Kecepatan simetris, router WiFi 6, dan proses instalasi yang jelas.",
  alternates: { canonical: "/produk" }
};

const productFaqs = [
  {
    question: "Apakah harga sudah termasuk pajak?",
    answer:
      "Harga yang ditampilkan adalah harga dasar sebelum pajak yang berlaku. Rincian akhir akan ditampilkan pada konfirmasi pendaftaran."
  },
  {
    question: "Apakah kecepatan benar-benar simetris?",
    answer:
      "Ya. Semua paket Yellow Fiber menggunakan koneksi simetris, sehingga kecepatan upload mengikuti kecepatan download. Hasil aktual dapat dipengaruhi perangkat dan kondisi WiFi di rumah."
  },
  {
    question: "Bisakah saya menambah mesh WiFi nanti?",
    answer:
      "Bisa. Mesh WiFi dapat ditambahkan kapan saja sebagai add-on bulanan. Tim kami akan menyesuaikan jumlah unit dengan luas area."
  }
];

export default function ProductsPage() {
  return (
    <>
      <ProductCarousel />

      <section className="bg-brand-canvas section-shell">
        <Container>
          <SectionHeading
            kicker="Tambahan"
            title="Sesuaikan dengan bentuk rumah dan cara Anda bekerja."
            description="Tambahan perangkat dan layanan yang bisa dipasang bersama paket utama."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {addOns.map((addon) => (
              <div
                key={addon.name}
                className="rounded-[1.5rem] border border-brand-navy/10 bg-white p-6 shadow-[0_20px_50px_-38px_rgba(15,39,64,0.35)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold tracking-[-0.03em] text-brand-navy">
                    {addon.name}
                  </h3>
                  <span className="shrink-0 text-sm font-medium text-brand-blue-strong">
                    +{formatCurrency(addon.price)}/bln
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-brand-slate">{addon.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-canvas section-shell">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
            <SectionHeading
              kicker="Instalasi"
              title="Empat langkah. Tanpa kejutan di tengah jalan."
              description="Kami menjelaskan apa yang terjadi di setiap tahap, termasuk biaya dan jadwal, sebelum pekerjaan dimulai."
            />
            <div className="grid gap-px overflow-hidden rounded-[1.5rem] border border-brand-navy/10 bg-brand-navy/10 sm:grid-cols-2">
              {installationSteps.map((step, index) => (
                <div key={step.title} className="bg-white/60 p-6">
                  <span className="text-xs font-medium text-brand-blue-strong">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-brand-navy">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-brand-slate">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-brand-canvas section-shell">
        <Container>
          <SectionHeading
            kicker="Pertanyaan"
            title="Hal yang sering ditanyakan sebelum memilih."
            description="Masih ada yang belum terjawab? Tim kami siap membantu tanpa memaksa Anda langsung berlangganan."
          />
          <div className="mt-8 max-w-3xl">
            {productFaqs.map((faq) => (
              <AccordionItem key={faq.question} question={faq.question}>
                {faq.answer}
              </AccordionItem>
            ))}
          </div>
          <div className="mt-7">
            <ButtonLink href="/faq" variant="ghost" size="sm" icon="arrow-right">
              Lihat semua FAQ
            </ButtonLink>
          </div>
          <div className="mt-14 grid gap-4 rounded-[1.5rem] border border-brand-navy/10 bg-white/60 p-6 sm:grid-cols-3 sm:p-8">
            {[
              ["Fiber simetris", "Upload dan download seimbang."],
              ["Tanpa FUP", "Pemakaian wajar tanpa batas kuota."],
              ["Support 24/7", "Tim jaringan siap membantu."]
            ].map(([title, description]) => (
              <div key={title} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-brand-yellow/20 text-brand-blue-strong">
                  <Icon name="check" className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand-navy">{title}</p>
                  <p className="mt-1 text-xs leading-5 text-brand-slate">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand
        title="Belum yakin paket mana yang tepat? Mulai dari alamat Anda."
        description="Cek ketersediaan dan lihat paket yang benar-benar tersedia di area Anda. Gratis, tanpa komitmen."
        primary={{ label: "Cek ketersediaan", href: "/beranda#cek-lokasi" }}
        secondary={{ label: "Hubungi kami", href: "/kontak" }}
      />
    </>
  );
}
