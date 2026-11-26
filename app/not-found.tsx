import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { Tagline } from "@/components/ui/tagline";
import { CoverVisual } from "@/components/ui/cover-visual";
import { company } from "@/lib/constants";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="relative flex min-h-svh flex-col overflow-hidden bg-brand-canvas">
      <header className="container-page relative pt-5">
        <div className="header-glass flex h-16 items-center justify-between gap-4 rounded-full border border-brand-mist px-4 sm:px-5">
          <Logo className="h-6 w-auto sm:h-7" eager />
          <Link
            href="/beranda"
            className="text-xs font-medium text-brand-slate transition-colors hover:text-brand-navy sm:text-sm"
          >
            Kembali ke beranda
          </Link>
        </div>
      </header>

      <main id="main" className="container-page relative flex flex-1 items-center py-16">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="text-sm font-medium text-brand-blue-strong">404 · Sinyal tidak ditemukan</p>
            <h1 className="mt-5 max-w-2xl text-balance text-[clamp(2.8rem,7vw,6rem)] font-semibold leading-[0.94] tracking-[-0.06em] text-brand-navy">
              Halaman ini tidak ada di jalur kami.
            </h1>
            <p className="mt-6 max-w-lg text-pretty text-base leading-7 text-brand-slate">
              Mungkin tautannya berubah, atau ada salah ketik. Koneksi Anda tetap baik. Kembali ke
              beranda atau cek area layanan dari halaman lokasi.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/beranda" size="md" icon="arrow-right">
                Ke beranda
              </ButtonLink>
              <ButtonLink href="/lokasi" variant="outline" size="md">
                Lihat peta jangkauan
              </ButtonLink>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative min-h-[24rem] overflow-hidden rounded-[2.25rem] border border-brand-navy/10 bg-brand-deep p-8 shadow-[0_35px_80px_-55px_rgba(15,39,64,0.35)]">
              <CoverVisual variant="corner" className="absolute -bottom-32 -right-24 h-[22rem] w-[22rem]" />
              <div className="relative flex min-h-[20rem] flex-col">
                <span className="h-1 w-14 rounded-full bg-brand-yellow" aria-hidden="true" />
                <Logo asLink={false} className="mt-12 h-auto w-[12rem] sm:w-[14rem]" eager />
                <Tagline tone="dark" className="mt-10 text-[0.95rem]" />
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="container-page relative flex items-center justify-between border-t border-brand-navy/10 py-6 text-xs text-brand-slate">
        <span>Yellow Fiber · {company.tagline}</span>
        <Link href="/kontak" className="transition-colors hover:text-brand-navy">
          Pusat Kontak
        </Link>
      </footer>
    </div>
  );
}
