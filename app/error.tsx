"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";

export default function ErrorPage({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="relative flex min-h-svh flex-col bg-brand-canvas">
      <header className="container-page relative pt-5">
        <div className="header-glass flex h-16 items-center justify-between gap-4 rounded-full border border-brand-mist px-4 sm:px-5">
          <Logo className="h-6 w-auto sm:h-7" eager />
          <Link href="/beranda" className="text-xs font-medium text-brand-slate hover:text-brand-navy sm:text-sm">
            Kembali ke beranda
          </Link>
        </div>
      </header>
      <main id="main" className="container-page relative flex flex-1 items-center py-16">
        <div className="max-w-2xl">
          <span className="grid size-11 place-items-center rounded-full bg-brand-mist text-brand-navy">
            <Icon name="signal" className="size-5" />
          </span>
          <p className="mt-6 text-sm font-medium text-brand-blue-strong">Koneksi terputus sebentar</p>
          <h1 className="mt-4 text-balance text-[clamp(2.4rem,6vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-brand-navy">
            Ada yang tidak selesai dimuat.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-brand-slate">
            Coba muat ulang bagian ini. Jika masih terjadi, kembali ke beranda atau hubungi Pusat
            Kontak agar kami bisa membantu.
          </p>
          {error.digest ? <p className="mt-3 text-xs text-brand-slate">Referensi: {error.digest}</p> : null}
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="md" onClick={reset}>Coba lagi</Button>
            <Link
              href="/beranda"
              className="inline-flex min-h-12 items-center rounded-full border border-brand-navy/15 px-5 text-sm font-medium text-brand-navy transition-colors hover:bg-brand-cloud"
            >
              Kembali ke beranda
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
