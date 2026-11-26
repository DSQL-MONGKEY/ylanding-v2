import Image from "next/image";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { HeroOrbit } from "@/components/home/hero-orbit";
import { HeroBadge } from "@/components/home/hero-badge";

export function Hero() {
  return (
    <section data-site-hero className="relative isolate min-h-[42rem] overflow-hidden bg-[#F3F4F6] text-brand-navy lg:min-h-[min(calc(100svh-var(--header-height)),50rem)]">
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src="/hero/sky.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_36%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#FFFFFF_0%,rgba(255,255,255,0.94)_30%,rgba(255,255,255,0.62)_52%,rgba(255,255,255,0.08)_74%,transparent_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.15)_0%,transparent_44%,rgba(255,255,255,0.92)_100%)]" />

        <div className="absolute bottom-[7%] right-0 hidden h-[58%] w-[63%] opacity-25 [mask-image:linear-gradient(to_right,transparent,black_28%),linear-gradient(to_bottom,black_72%,transparent_100%)] [mask-composite:intersect] [-webkit-mask-image:linear-gradient(to_right,transparent,black_28%),linear-gradient(to_bottom,black_72%,transparent_100%)] [-webkit-mask-composite:source-in] lg:block">
          <Image
            src="/hero/city.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 63vw, 70vw"
            quality={75}
            loading="eager"
            fetchPriority="low"
            className="object-cover object-[center_66%] saturate-75"
          />
        </div>

        <div className="absolute bottom-0 right-[-8%] hidden h-[84%] w-[72%] opacity-80 [mask-image:linear-gradient(to_right,transparent,black_20%),linear-gradient(to_bottom,black_78%,transparent_100%)] [mask-composite:intersect] [-webkit-mask-image:linear-gradient(to_right,transparent,black_20%),linear-gradient(to_bottom,black_78%,transparent_100%)] [-webkit-mask-composite:source-in] lg:block lg:h-[86%] lg:w-[46%] lg:opacity-100 lg:right-[2%] lg:bottom-[2%]">
          <Image
            src="/hero/woman.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 46vw, (min-width: 640px) 72vw, 105vw"
            quality={75}
            loading="eager"
            fetchPriority="high"
            className="object-cover object-[54%_18%]"
          />
        </div>

        <HeroOrbit className="absolute right-[2%] bottom-[4%] hidden w-[52%] max-w-[780px] opacity-85 lg:block" />

        <HeroBadge
          icon="wifi"
          title="WiFi 6"
          subtitle="Siap di rumah"
          className="absolute right-[7%] top-[20%] hidden lg:grid"
          style={{ animationDelay: "-2.2s" }}
        />
        <HeroBadge
          icon="bolt"
          title="Super"
          subtitle="Fast"
          className="absolute right-[3%] top-[46%] hidden lg:grid"
          style={{ animationDelay: "-4.6s" }}
        />
      </div>

      <Container className="relative z-10 flex min-h-[42rem] flex-col justify-center pb-24 pt-[calc(var(--header-height)+2rem)] sm:pb-28 lg:min-h-[min(calc(100svh-var(--header-height)),50rem)] lg:pb-28 lg:pt-[calc(var(--header-height)+3rem)]">
        <div className="relative max-w-[42rem]">
          <div className="pointer-events-none absolute -inset-x-4 -inset-y-10 rounded-[3rem] bg-[radial-gradient(ellipse_at_left,#FFFFFF_0%,rgba(255,255,255,0.94)_48%,transparent_82%)] blur-2xl lg:hidden" />
          <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/65 px-3 py-2 text-[0.72rem] font-medium text-brand-navy shadow-[0_12px_30px_-22px_rgba(15,39,64,0.5)] backdrop-blur-md">
            <span className="grid size-6 place-items-center rounded-full bg-brand-yellow text-brand-navy">
              <Icon name="bolt" className="size-3.5" />
            </span>
            Produk Unggulan
          </span>

          <h1 className="hero-rise-delay mt-6 max-w-[42rem] text-balance text-[clamp(2.4rem,4vw,3.3rem)] font-semibold leading-[0.96] tracking-[-0.055em] text-brand-navy">
            Solusi Internet Fiber
            <span className="mt-1 block">
              untuk Semua <span className="text-brand-cyan">Kebutuhan</span>
            </span>
          </h1>

          <p className="hero-rise-delay mt-6 max-w-[32rem] text-pretty text-base leading-7 text-brand-slate sm:text-lg sm:leading-8">
            Nikmati koneksi cepat, stabil, dan luas dengan teknologi fiber terbaik dari
            Yellow Fiber.
          </p>

          <div className="hero-rise-delay mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/produk" size="lg" icon="arrow-right">
              Pilih Paket Sekarang
            </ButtonLink>
            <ButtonLink href="#cek-lokasi" variant="outline" size="lg" icon="locate">
              Cek Lokasi
            </ButtonLink>
          </div>
          </div>
        </div>

        <div className="relative mt-10 h-[14rem] w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%),linear-gradient(to_top,transparent,black_16%)] [mask-composite:intersect] [-webkit-mask-image:linear-gradient(to_right,transparent,black_12%),linear-gradient(to_top,transparent,black_16%)] [-webkit-mask-composite:source-in] sm:h-[18rem] lg:hidden">
          <Image
            src="/hero/woman.webp"
            alt=""
            fill
            sizes="(min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
            quality={75}
            loading="eager"
            className="object-cover object-[54%_22%]"
          />
        </div>
      </Container>
    </section>
  );
}
