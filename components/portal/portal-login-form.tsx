"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";

export function PortalLoginForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "demo">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const identity = String(data.get("identity") ?? "").trim();
    const password = String(data.get("password") ?? "");

    if (!identity || !password) {
      setError("Masukkan ID pelanggan/email dan kata sandi.");
      return;
    }

    setError("");
    setStatus("loading");
    await new Promise((resolve) => window.setTimeout(resolve, 700));
    setStatus("demo");
  }

  return (
    <div className="rounded-[1.75rem] border border-brand-navy/10 bg-white p-6 shadow-[0_30px_80px_-50px_rgba(15,39,64,0.5)] sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-brand-blue-strong">Portal pelanggan</p>
          <h1 className="mt-2 text-[clamp(1.8rem,3vw,2.4rem)] font-semibold leading-none tracking-[-0.045em] text-brand-navy">
            Masuk ke MyYellowFiber
          </h1>
        </div>
        <span className="rounded-full bg-brand-yellow px-3 py-1.5 text-[0.65rem] font-medium text-brand-deep">
          Demo
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 text-brand-slate">
        Lihat tagihan, status layanan, dan riwayat dukungan dalam satu tempat.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        <div>
          <label htmlFor="identity" className="mb-1.5 block text-xs font-medium text-brand-navy">
            ID pelanggan atau email
          </label>
          <input
            id="identity"
            name="identity"
            autoComplete="username"
            className="min-h-12 w-full rounded-xl border border-brand-navy/15 bg-white px-3.5 text-sm text-brand-ink outline-hidden transition-colors focus:border-brand-cyan"
            placeholder="Contoh: YF-00123456"
          />
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-3">
            <label htmlFor="password" className="block text-xs font-medium text-brand-navy">
              Kata sandi
            </label>
            <Link
              href="/dukungan/manajemen-akun"
              className="text-[0.68rem] font-medium text-brand-blue-strong hover:text-brand-navy"
            >
              Lupa kata sandi?
            </Link>
          </div>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            className="min-h-12 w-full rounded-xl border border-brand-navy/15 bg-white px-3.5 text-sm text-brand-ink outline-hidden transition-colors focus:border-brand-cyan"
            placeholder="Masukkan kata sandi"
          />
        </div>

        <label className="flex min-h-10 items-center gap-2.5 text-xs text-brand-slate">
          <input
            type="checkbox"
            name="remember"
            className="size-4 rounded border-brand-navy/20 accent-brand-blue"
          />
          Ingat perangkat ini
        </label>

        {error ? (
          <p role="alert" className="rounded-xl border border-brand-yellow/40 bg-brand-yellow/15 px-3 py-2 text-xs text-brand-navy">
            {error}
          </p>
        ) : null}

        {status === "demo" ? (
          <div role="status" className="rounded-xl border border-brand-cyan/25 bg-brand-mist/45 p-3 text-xs leading-5 text-brand-navy">
            <strong className="font-medium">Portal demo.</strong> Autentikasi belum terhubung. Untuk
            bantuan akun, gunakan halaman manajemen akun atau Pusat Kontak.
          </div>
        ) : null}

        <Button
          type="submit"
          size="md"
          className="w-full"
          disabled={status === "loading"}
          icon={status === "loading" ? null : "arrow-right"}
        >
          {status === "loading" ? "Memeriksa..." : "Masuk"}
        </Button>
      </form>

      <div className="mt-6 border-t border-brand-navy/10 pt-5 text-center text-xs leading-5 text-brand-slate">
        Belum punya akun?{" "}
        <Link href="/dukungan/registrasi-instalasi" className="font-medium text-brand-blue-strong hover:text-brand-navy">
          Lihat proses registrasi
        </Link>
      </div>
    </div>
  );
}
