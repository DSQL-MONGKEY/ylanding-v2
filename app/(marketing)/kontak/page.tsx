import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/lib/constants";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactForm } from "@/components/support/contact-form";
import { Icon } from "@/components/ui/icon";

export const metadata: Metadata = {
  title: "Pusat kontak",
  description:
    "Hubungi Yellow Fiber melalui telepon, WhatsApp, email, atau formulir. Tim dukungan siap membantu kebutuhan pemasangan, tagihan, dan teknis.",
  alternates: { canonical: "/kontak" }
};

const channels = [
  {
    icon: "phone" as const,
    label: "Telepon",
    value: company.phone,
    detail: "Senin–Minggu, 07.00–23.00 WIB",
    href: `tel:${company.phone.replace(/[^\d]/g, "")}`
  },
  {
    icon: "chat" as const,
    label: "WhatsApp",
    value: company.whatsapp,
    detail: "Respons awal biasanya di bawah 15 menit",
    href: `https://wa.me/${company.whatsapp.replace(/[^\d]/g, "")}`
  },
  {
    icon: "mail" as const,
    label: "Email",
    value: company.email,
    detail: "Untuk pertanyaan non-darurat",
    href: `mailto:${company.email}`
  }
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Pusat Kontak"
        title="Ada yang bisa kami bantu?"
        description="Pilih kanal yang paling nyaman. Untuk gangguan jaringan, tim teknis tersedia 24 jam. Untuk pertanyaan lain, kami merespons pada jam operasional."
        breadcrumbs={[{ label: "Beranda", href: "/beranda" }, { label: "Pusat Kontak" }]}
      />

      <section className="bg-brand-canvas section-shell">
        <Container>
          <div className="grid gap-4 md:grid-cols-3">
            {channels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                className="group rounded-[1.5rem] border border-brand-navy/10 bg-white/65 p-6 transition-colors hover:border-brand-navy/20 hover:bg-white"
                target={channel.label === "WhatsApp" ? "_blank" : undefined}
                rel={channel.label === "WhatsApp" ? "noreferrer" : undefined}
              >
                <span className="grid size-10 place-items-center rounded-full bg-brand-mist text-brand-navy">
                  <Icon name={channel.icon} className="size-4" />
                </span>
                <p className="mt-5 text-xs font-medium text-brand-slate">{channel.label}</p>
                <p className="mt-1 text-lg font-semibold tracking-[-0.03em] text-brand-navy group-hover:text-brand-blue-strong">
                  {channel.value}
                </p>
                <p className="mt-2 text-xs leading-5 text-brand-slate">{channel.detail}</p>
              </a>
            ))}
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-14">
            <div>
              <SectionHeading
                title="Kirim pesan tanpa harus menunggu di telepon."
                description="Isi detail singkat kebutuhan Anda. Kami akan menghubungi kembali melalui email."
              />
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>

            <aside className="space-y-4">
              <div className="glass-light rounded-[1.5rem] p-6">
                <Icon name="map-pin" className="size-5 text-brand-blue-strong" />
                <h2 className="mt-4 text-base font-semibold text-brand-navy">Kantor pusat</h2>
                <p className="mt-2 text-sm leading-6 text-brand-slate">{company.address}</p>
                <p className="mt-4 border-t border-brand-navy/10 pt-4 text-xs leading-5 text-brand-slate">
                  Kunjungan kantor hanya dengan janji temu. Untuk pemasangan, tim akan datang ke
                  alamat Anda.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-brand-navy/10 bg-white/65 p-6">
                <h2 className="text-base font-semibold text-brand-navy">Jam operasional</h2>
                <dl className="mt-3 space-y-3 text-sm">
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-brand-slate">Layanan pelanggan</dt>
                    <dd className="text-right font-medium text-brand-navy">{company.hours}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-brand-slate">Gangguan jaringan</dt>
                    <dd className="text-right font-medium text-brand-navy">24 jam</dd>
                  </div>
                </dl>
                <div className="mt-5 border-t border-brand-navy/10 pt-4">
                  <Link href="/dukungan/kode-etik-pelanggan" className="text-xs font-medium text-brand-navy underline decoration-brand-yellow decoration-2 underline-offset-4">
                    Baca kode etik pelanggan
                  </Link>
                </div>
              </div>
              <div className="rounded-[1.5rem] border border-brand-navy/10 bg-white p-6">
                <p className="text-sm font-medium text-brand-navy">Butuh jawaban cepat?</p>
                <p className="mt-2 text-xs leading-5 text-brand-slate">
                  Sebagian besar pertanyaan sudah dijawab di FAQ dan panduan pengguna.
                </p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium">
                  <Link href="/faq" className="text-brand-blue-strong hover:text-brand-navy">FAQ</Link>
                  <Link href="/dukungan/panduan-pengguna" className="text-brand-blue-strong hover:text-brand-navy">Panduan pengguna</Link>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
