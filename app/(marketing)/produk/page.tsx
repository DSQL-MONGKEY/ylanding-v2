import type { Metadata } from "next";
import { addOns, businessFeatures, homePlans, installationSteps } from "@/lib/data/plans";
import { formatCurrency } from "@/lib/format";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlanCard } from "@/components/products/plan-card";
import { AccordionItem } from "@/components/ui/accordion";
import { CtaBand } from "@/components/ui/cta-band";
import { Icon } from "@/components/ui/icon";

export const metadata: Metadata = {
  title: "Produk dan paket internet",
  description:
    "Bandingkan paket YellowFiber Home dan YellowFiber Business. Kecepatan simetris, router WiFi 6, dan proses instalasi yang jelas.",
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
      "Ya. Paket Home dan Business menggunakan koneksi simetris, sehingga kecepatan upload mengikuti kecepatan download. Hasil aktual dapat dipengaruhi perangkat dan kondisi WiFi di rumah."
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
      <PageHero
        kicker="Produk"
        title="Internet yang mengikuti cara Anda memakai rumah."
        description="Kecepatan bukan satu-satunya hal yang penting. Yang kami bangun adalah koneksi simetris, perangkat yang tepat, dan proses yang tidak berbelit."
        breadcrumbs={[{ label: "Beranda", href: "/" }, { label: "Produk" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/#cek-lokasi" size="md" icon="arrow-right">
            Cek ketersediaan
          </ButtonLink>
          <ButtonLink href="/kontak" variant="outline" size="md">
            Bicara dengan tim
          </ButtonLink>
        </div>
      </PageHero>

      <section id="home" className="scroll-mt-32 bg-brand-canvas section-shell">
        <Container>
          <SectionHeading
            kicker="YellowFiber Home"
            title="Untuk rumah yang tidak pernah benar-benar offline."
            description="Tiga pilihan kecepatan dengan pengalaman fiber yang sama: simetris, unlimited, dan didukung router WiFi 6."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {homePlans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-xs leading-5 text-brand-slate">
            Harga belum termasuk pajak. Ketersediaan paket dan add-on mengikuti hasil survei
            jaringan di alamat Anda. Promo dapat berubah tanpa pemberitahuan sebelumnya.
          </p>
        </Container>
      </section>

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
                className="rounded-[1.5rem] border border-brand-navy/10 bg-white p-6 shadow-[0_20px_50px_-38px_rgba(31,61,99,0.35)]"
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

      <section id="business" className="scroll-mt-32 bg-brand-canvas py-16 sm:py-20">
        <Container>
          <div className="glass-light relative overflow-hidden rounded-[2rem] p-7 sm:p-10 lg:grid lg:grid-cols-[1fr_0.9fr] lg:gap-14">
            <span className="absolute left-0 top-0 h-full w-1 bg-brand-yellow" aria-hidden="true" />
            <div className="relative">
              <Badge variant="soft">YellowFiber Business</Badge>
              <h2 className="mt-6 max-w-xl text-balance text-[clamp(2.2rem,4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-brand-navy">
                Koneksi yang siap untuk operasional, bukan hanya untuk browsing.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-brand-slate sm:text-base">
                Layanan bisnis Yellow Fiber sedang disiapkan. Kami membuka pendaftaran minat untuk
                kantor kecil, kafe, studio, dan tim yang membutuhkan jalur lebih terukur.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/kontak" size="md" icon="arrow-right">
                  Daftar minat
                </ButtonLink>
                <ButtonLink href="/#cek-lokasi" variant="outline" size="md">
                  Cek area bisnis
                </ButtonLink>
              </div>
            </div>
            <ul className="relative mt-10 space-y-4 border-t border-brand-navy/10 pt-7 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              {businessFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-brand-ink">
                  <Icon name="check" className="mt-0.5 size-4 shrink-0 text-brand-blue-strong" />
                  {feature}
                </li>
              ))}
            </ul>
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
        </Container>
      </section>

      <CtaBand
        title="Belum yakin paket mana yang tepat? Mulai dari alamat Anda."
        description="Cek ketersediaan dan lihat paket yang benar-benar tersedia di area Anda. Gratis, tanpa komitmen."
        primary={{ label: "Cek ketersediaan", href: "/#cek-lokasi" }}
        secondary={{ label: "Hubungi kami", href: "/kontak" }}
      />
    </>
  );
}
