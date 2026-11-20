import { company } from "@/lib/constants";
import { provinces } from "@/lib/data/regions";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
import { CoverageChecker } from "@/components/coverage/coverage-checker";
import { HeroBackdrop } from "@/components/home/hero-backdrop";

const provinceOptions = provinces.map((province) => ({
  code: province.code,
  name: province.name
}));

const proofPoints = [
  { value: "1:1", label: "kecepatan simetris" },
  { value: "24/7", label: "support jaringan" },
  { value: "Tanpa FUP", label: "pemakaian wajar" }
];

export function Hero() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden bg-brand-canvas text-brand-ink">
      <Container className="relative z-10 grid gap-12 pb-16 pt-28 sm:pt-32 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-16 lg:pb-20 lg:pt-32">
        <div className="max-w-[38rem]">
          <div className="hero-rise flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-brand-slate">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-navy/10 bg-white/65 px-3 py-1.5">
              <span className="pulse-dot" aria-hidden="true" />
              Layanan resmi {company.legalName}
            </span>
            <span className="hidden sm:inline">{company.tagline}</span>
          </div>

          <h1 className="hero-rise-delay display-title mt-7 max-w-[14ch] text-[clamp(2.9rem,6vw,5.2rem)] text-brand-navy">
            Internet rumah yang serius.
            <span className="mt-1 block text-brand-slate">Sampai ke setiap sudut.</span>
          </h1>

          <p className="hero-rise-delay mt-7 max-w-[34rem] text-pretty text-base leading-7 text-brand-slate sm:text-lg sm:leading-8">
            Fiber optik simetris, latensi rendah, dan tim yang benar-benar merespons. Cek
            ketersediaan di alamat Anda sebelum memilih paket.
          </p>

          <div className="hero-rise-delay mt-10 grid max-w-lg grid-cols-3 border-y border-brand-navy/10 py-4">
            {proofPoints.map((point, index) => (
              <div
                key={point.label}
                className={index > 0 ? "border-l border-brand-navy/10 pl-4 sm:pl-5" : "pr-4 sm:pr-5"}
              >
                <p className="text-base font-medium text-brand-navy sm:text-lg">{point.value}</p>
                <p className="mt-1 text-[0.68rem] leading-4 text-brand-slate">{point.label}</p>
              </div>
            ))}
          </div>

          <div className="hero-rise-delay mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-brand-slate">
            <span className="inline-flex items-center gap-2">
              <Icon name="wifi" className="size-4 text-brand-blue-strong" />
              Fiber sampai ke rumah
            </span>
            <span className="inline-flex items-center gap-2">
              <Icon name="clock" className="size-4 text-brand-blue-strong" />
              Instalasi 2–4 hari kerja
            </span>
          </div>
        </div>

        <div className="hero-rise-delay relative lg:justify-self-end">
          <div className="relative overflow-hidden rounded-[2rem] border border-brand-navy/10 bg-brand-deep p-2 shadow-[0_35px_90px_-55px_rgba(31,61,99,0.65)]">
            <div className="relative overflow-hidden rounded-[1.65rem]">
              <HeroBackdrop />
              <div className="relative z-10 p-3 sm:p-4">
                <div className="mb-3 flex items-center justify-between gap-4 px-1.5">
                  <Logo asLink={false} className="h-5 w-auto" />
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[0.62rem] font-medium text-white/85">
                    <span className="pulse-dot" aria-hidden="true" />
                    Jaringan aktif
                  </span>
                </div>
                <CoverageChecker provinces={provinceOptions} />
              </div>
            </div>
          </div>
          <p className="mt-3 text-center text-[0.68rem] text-brand-slate">
            Estimasi harga dan ketersediaan diverifikasi saat survei alamat.
          </p>
        </div>
      </Container>
    </section>
  );
}
