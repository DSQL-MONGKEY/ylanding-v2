import { company } from "@/lib/constants";
import { provinces } from "@/lib/data/regions";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
import { CoverageChecker } from "@/components/coverage/coverage-checker";
import { HeroBackdrop } from "@/components/home/hero-backdrop";
import { CoverVisual } from "@/components/ui/cover-visual";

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
    <section className="relative isolate flex bg-brand-canvas text-brand-ink lg:min-h-[min(calc(100svh-var(--header-height)),52rem)] lg:items-center">
      <div className="pointer-events-none absolute inset-0 z-0 select-none">
        <CoverVisual
          variant="band"
          animated
          className="absolute -right-[12%] -bottom-12 aspect-[1254/754] w-[128%] opacity-55 [mask-image:linear-gradient(to_right,transparent,black_28%),linear-gradient(to_bottom,black_68%,transparent_100%)] [mask-composite:intersect] [-webkit-mask-image:linear-gradient(to_right,transparent,black_28%),linear-gradient(to_bottom,black_68%,transparent_100%)] [-webkit-mask-composite:source-in] sm:-right-[8%] sm:-bottom-16 sm:w-[92%] lg:-right-[5%] lg:-bottom-20 lg:w-[68%]"
        />
      </div>
      <Container className="relative z-10 grid gap-10 pb-36 pt-[calc(var(--header-height)+1.75rem)] sm:gap-12 sm:pb-24 sm:pt-[calc(var(--header-height)+2.5rem)] lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-16 lg:pb-20 lg:pt-[calc(var(--header-height)+3rem)]">
        <div className="max-w-[38rem]">
          <div className="hero-rise flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-brand-slate">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-navy/10 bg-white/65 px-3 py-1.5">
              <span className="pulse-dot" aria-hidden="true" />
              Layanan resmi {company.legalName}
            </span>
            <span className="hidden sm:inline">{company.tagline}</span>
          </div>

          <h1 className="hero-rise-delay display-title mt-7 max-w-[15ch] text-balance text-[clamp(2.25rem,6vw,4.5rem)] text-black">
            Internet Fiber Cepat, untuk Hidup Lebih Baik
          </h1>

          <p className="hero-rise-delay mt-7 max-w-[34rem] text-pretty text-base leading-7 text-brand-slate sm:text-lg sm:leading-8">
            Fiber optik simetris, latensi rendah, dan tim yang benar-benar merespons. Cek
            ketersediaan di alamat Anda sebelum memilih paket.
          </p>

          <div className="hero-rise-delay mt-10 grid max-w-lg grid-cols-1 gap-3 border-y border-brand-navy/10 py-4 min-[380px]:grid-cols-3 min-[380px]:gap-0">
            {proofPoints.map((point, index) => (
              <div
                key={point.label}
                className={
                  index > 0
                    ? "border-t border-brand-navy/10 pt-3 min-[380px]:border-l min-[380px]:border-t-0 min-[380px]:pl-4 min-[380px]:pt-0 sm:pl-5"
                    : "min-[380px]:pr-4 sm:pr-5"
                }
              >
                <p className="text-base font-medium text-brand-navy sm:text-lg">{point.value}</p>
                <p className="mt-1 text-[0.68rem] leading-4 text-black font-bold">{point.label}</p>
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

        <div className="hero-rise-delay relative mx-auto w-full max-w-[34rem] lg:mx-0 lg:max-w-none lg:justify-self-end">
          <div className="relative overflow-hidden rounded-[2rem] border border-brand-navy/10 bg-brand-deep p-2 shadow-[0_35px_90px_-55px_rgba(31,61,99,0.65)]">
            <div className="relative overflow-hidden rounded-[1.65rem]">
              <HeroBackdrop />
              <div className="relative z-10 p-3 sm:p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-1.5 sm:gap-4">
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
