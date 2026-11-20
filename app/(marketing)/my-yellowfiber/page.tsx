import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/lib/constants";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { Tagline } from "@/components/ui/tagline";
import { Icon } from "@/components/ui/icon";
import { PortalLoginForm } from "@/components/portal/portal-login-form";

export const metadata: Metadata = {
  title: "MyYellowFiber — portal pelanggan",
  description:
    "Masuk ke portal pelanggan Yellow Fiber untuk melihat tagihan, status layanan, dan riwayat dukungan.",
  alternates: { canonical: "/my-yellowfiber" }
};

const benefits = [
  "Lihat tagihan dan riwayat pembayaran.",
  "Pantau status layanan dan jadwal instalasi.",
  "Temukan panduan mandiri tanpa antre.",
  "Kelola data akun dan add-on."
];

export default function PortalPage() {
  return (
    <section className="relative overflow-hidden bg-brand-canvas pb-20 pt-[calc(var(--header-height)+2rem)] sm:pt-[calc(var(--header-height)+2.5rem)]">
      <Container className="relative">
        <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
          <div className="glass-light relative overflow-hidden rounded-[2rem] p-7 sm:p-10">
            <span className="absolute left-0 top-0 h-full w-1 bg-brand-yellow" aria-hidden="true" />
            <div className="relative flex h-full flex-col">
              <Logo className="h-auto w-[12rem] self-start sm:w-[15rem]" />
              <Tagline className="mt-10 text-[0.95rem] sm:text-[1.02rem]" />
              <div className="mt-12 max-w-md">
                <p className="text-sm font-medium text-brand-blue-strong">Satu akun untuk layanan Anda</p>
                <h2 className="mt-4 text-balance text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-brand-navy">
                  Rumah terhubung. Akun tetap terkendali.
                </h2>
                <p className="mt-4 text-sm leading-7 text-brand-slate">
                  Portal pelanggan Yellow Fiber membantu Anda mengurus layanan tanpa harus
                  menelepon setiap kali.
                </p>
              </div>

              <ul className="mt-8 grid gap-3 text-sm text-brand-ink sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <Icon name="check" className="mt-0.5 size-4 shrink-0 text-brand-blue-strong" />
                    {benefit}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-10 text-xs leading-6 text-brand-slate">
                Butuh bantuan akses? Hubungi{" "}
                <a href={`tel:${company.phone.replace(/[^\d]/g, "")}`} className="text-brand-navy underline decoration-brand-yellow/60 underline-offset-4">
                  {company.phone}
                </a>{" "}
                atau{" "}
                <Link href="/kontak" className="text-brand-navy underline decoration-brand-yellow/60 underline-offset-4">
                  Pusat Kontak
                </Link>
                .
              </div>
            </div>
          </div>

          <div className="flex items-center">
            <div className="w-full">
              <PortalLoginForm />
              <p className="mx-auto mt-4 max-w-md text-center text-[0.68rem] leading-5 text-brand-slate">
                Halaman ini merupakan demo portal. Jangan memasukkan kata sandi asli. Untuk bantuan
                akun, lihat{" "}
                <Link href="/dukungan/manajemen-akun" className="underline underline-offset-2 hover:text-brand-navy">
                  Manajemen akun
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
