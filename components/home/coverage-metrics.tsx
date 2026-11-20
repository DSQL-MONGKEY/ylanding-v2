import { coverageStats } from "@/lib/coverage";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { MetricCounter } from "@/components/home/metric-counter";

const secondaryMetrics = [
  {
    value: coverageStats.cities,
    label: "Kota/kabupaten",
    description: "Area yang sudah dapat dicek dan dipasang."
  },
  {
    value: coverageStats.villages,
    label: "Kelurahan",
    description: "Titik lingkungan yang terhubung ke jaringan."
  },
  {
    value: coverageStats.buildings,
    label: "Gedung/Area",
    description: "Gedung dan kawasan dengan akses fiber."
  }
];

export function CoverageMetrics() {
  return (
    <section id="jangkauan" className="relative overflow-hidden bg-brand-canvas section-shell">
      <Container className="relative">
        <SectionHeading
          kicker="Jangkauan"
          title="Bukan janji peta. Ini jaringan yang bisa dicek."
          description="Angka di bawah adalah rumah, lingkungan, dan gedung yang sudah terhubung ke jalur fiber Yellow Fiber. Mulai dari kota besar sampai area yang jarang disebut di iklan."
          action={
            <ButtonLink href="/lokasi" variant="outline" size="md" icon="arrow-up-right">
              Buka peta jangkauan
            </ButtonLink>
          }
        />

        <div className="mt-14 overflow-hidden rounded-[1.75rem] border border-brand-navy/10 bg-white/60 shadow-[0_24px_70px_-55px_rgba(31,61,99,0.35)] backdrop-blur-sm">
          <div className="grid lg:grid-cols-[1.12fr_1.4fr]">
            <div className="relative overflow-hidden border-b border-brand-navy/10 p-7 sm:p-9 lg:border-b-0 lg:border-r">
              <span className="absolute left-0 top-0 h-full w-1 bg-brand-yellow" aria-hidden="true" />
              <p className="text-sm font-medium text-brand-slate">Homepass terpasang</p>
              <p className="mt-2 text-[clamp(2.6rem,7vw,5.7rem)] font-semibold leading-none tracking-[-0.07em] tabular-nums text-brand-navy">
                <MetricCounter value={coverageStats.homepass} />
              </p>
              <p className="mt-4 max-w-sm text-sm leading-6 text-brand-slate">
                Titik rumah yang sudah melewati jalur fiber. Bukan estimasi pasar,
                melainkan infrastruktur yang benar-benar dibangun.
              </p>
              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-brand-navy/10 bg-brand-canvas px-3 py-1.5 text-xs text-brand-navy">
                <span className="pulse-dot" aria-hidden="true" />
                Diperbarui dari data jaringan internal
              </div>
            </div>

            <div className="grid sm:grid-cols-3 lg:grid-cols-1">
              {secondaryMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="border-b border-brand-navy/10 px-7 py-6 last:border-b-0 sm:border-b-0 sm:border-l sm:first:border-l-0 sm:px-6 sm:py-7 lg:border-b lg:border-l-0 lg:px-8 lg:first:border-b"
                >
                  <p className="text-[clamp(1.8rem,3.2vw,2.7rem)] font-semibold leading-none tracking-[-0.055em] tabular-nums text-brand-navy">
                    <MetricCounter value={metric.value} />
                  </p>
                  <p className="mt-3 text-sm font-medium text-brand-navy">{metric.label}</p>
                  <p className="mt-1 text-xs leading-5 text-brand-slate">{metric.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
