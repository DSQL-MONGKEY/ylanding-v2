import type { Metadata } from "next";
import { coveragePoints, coverageStats, majorCoverageCities } from "@/lib/coverage";
import { provinces } from "@/lib/data/regions";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { LocationExplorer } from "@/components/coverage/location-explorer";
import { CtaBand } from "@/components/ui/cta-band";
import { Icon } from "@/components/ui/icon";

export const metadata: Metadata = {
  title: "Lokasi dan jangkauan jaringan",
  description:
    "Jelajahi peta jangkauan Yellow Fiber. Cari kota/kabupaten, lihat homepass, dan temukan area terdekat dari lokasi Anda.",
  alternates: { canonical: "/lokasi" }
};

const provinceOptions = provinces.map((province) => ({
  code: province.code,
  name: province.name
}));

export default function LocationPage() {
  return (
    <>
      <PageHero
        kicker="Lokasi"
        title="Lihat jaringan dari sisi peta."
        description="Cari area, klik titik coverage, dan lihat perkiraan homepass di kota tersebut. Peta memakai data OpenStreetMap dengan tampilan yang disederhanakan agar mudah dibaca."
        breadcrumbs={[{ label: "Beranda", href: "/beranda" }, { label: "Lokasi" }]}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-brand-slate">
          <span className="inline-flex items-center gap-2">
            <span className="size-2 rounded-full bg-brand-yellow ring-2 ring-brand-navy/25" aria-hidden="true" />
            {coverageStats.cities} area tercover
          </span>
          <span className="inline-flex items-center gap-2">
            <Icon name="wifi" className="size-4 text-brand-cyan" />
            {coverageStats.homepass.toLocaleString("id-ID")} homepass
          </span>
          <span className="inline-flex items-center gap-2">
            <Icon name="map-pin" className="size-4 text-brand-cyan" />
            Seluruh 38 provinsi
          </span>
        </div>
      </PageHero>

      <section className="bg-brand-canvas section-shell">
        <Container>
          <LocationExplorer
            points={coveragePoints}
            provinces={provinceOptions}
            stats={coverageStats}
            majorCities={majorCoverageCities.slice(0, 8)}
          />
          <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.68rem] leading-5 text-brand-slate">
            Peta dan data geografis: OpenStreetMap melalui OpenFreeMap dan OpenMapTiles.
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-brand-navy/20 underline-offset-2 transition-colors hover:text-brand-navy"
            >
              Informasi atribusi
            </a>
            . Ketersediaan area dan homepass bersifat ilustratif.
          </p>
        </Container>
      </section>

      <CtaBand
        title="Sudah menemukan area Anda?"
        description="Cek paket yang tersedia di kota/kabupaten pilihan dan lihat estimasi biaya bulanan."
        primary={{ label: "Cek harga", href: "/beranda#cek-lokasi" }}
        secondary={{ label: "Lihat semua paket", href: "/produk" }}
      />
    </>
  );
}
