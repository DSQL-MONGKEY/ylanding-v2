import Link from "next/link";
import { company, footerColumns, legalLinks } from "@/lib/constants";
import { Logo } from "@/components/ui/logo";
import { Tagline } from "@/components/ui/tagline";
import { Icon } from "@/components/ui/icon";
import { Container } from "@/components/ui/container";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-brand-navy/10 bg-brand-canvas text-brand-slate">
      <Container className="relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_2fr]">
          <div>
            <Logo className="h-auto w-[13rem] sm:w-[16rem]" />
            <Tagline className="mt-10 text-[0.95rem] sm:text-[1.02rem]" />
            <p className="mt-8 max-w-md text-sm leading-7 text-brand-slate">
              Internet fiber optik untuk rumah dan bisnis, dikelola oleh {company.legalName}.
              Koneksi yang cepat, stabil, dan didukung tim yang benar-benar merespons.
            </p>

            <div className="mt-8 space-y-3 text-sm">
              <a
                href={`tel:${company.phone.replace(/[^\d]/g, "")}`}
                className="flex items-center gap-3 text-brand-ink transition-colors hover:text-brand-navy"
              >
                <Icon name="phone" className="size-4 text-brand-blue-strong" />
                {company.phone}
                <span className="text-brand-navy/25">·</span>
                <span className="text-xs text-brand-slate">{company.hours}</span>
              </a>
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-3 text-brand-ink transition-colors hover:text-brand-navy"
              >
                <Icon name="mail" className="size-4 text-brand-blue-strong" />
                {company.email}
              </a>
              <p className="flex max-w-sm items-start gap-3 text-brand-slate">
                <Icon name="map-pin" className="mt-0.5 size-4 shrink-0 text-brand-blue-strong" />
                {company.address}
              </p>
            </div>

            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-brand-navy/10 bg-white/60 px-3.5 py-2 text-xs text-brand-navy">
              <span className="pulse-dot" aria-hidden="true" />
              Jaringan normal · support 24/7
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h2 className="text-sm font-medium text-brand-navy">{column.title}</h2>
                <ul className="mt-4 space-y-1">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="flex min-h-9 items-center text-sm text-brand-slate transition-colors hover:text-brand-navy"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-brand-navy/10 pt-6">
          <div className="flex flex-col gap-5 text-xs text-brand-slate sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 {company.legalName}. Seluruh hak dilindungi.</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-brand-navy"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-[0.68rem] leading-5 text-brand-slate">
            Paket, harga, promosi, dan ketersediaan pada situs ini bersifat ilustratif. Data wilayah
            bersumber dari Kepmendagri 2025 melalui cahyadsn/wilayah (MIT). Peta menggunakan data
            OpenStreetMap melalui OpenFreeMap dan OpenMapTiles.
          </p>
        </div>
      </Container>
    </footer>
  );
}
