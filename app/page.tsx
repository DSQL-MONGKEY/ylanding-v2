import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { CountdownTimer } from "@/components/countdown/countdown-timer";
import { WaitlistForm } from "@/components/countdown/waitlist-form";

export const metadata: Metadata = {
  title: "Coming Soon",
  description:
    "Hitung mundur menuju babak baru Yellow Fiber pada 25 November 2027.",
  alternates: { canonical: "/" }
};

export default function CountdownPage() {
  return (
    <main
      id="main"
      className="relative isolate min-h-svh overflow-hidden bg-[#F3F4F6] text-brand-navy"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_50%,rgba(27,171,226,0.1),transparent_38%),linear-gradient(135deg,#FFFFFF_0%,#F3F4F6_100%)]" />
        <div className="absolute right-0 top-1/2 hidden h-[88%] w-[52%] -translate-y-1/2 lg:block">
          <Image
            src="/hero/countdown-ribbon.webp"
            alt=""
            fill
            priority
            sizes="52vw"
            className="object-contain object-right"
          />
        </div>
      </div>

      <Container className="relative z-10 flex min-h-svh flex-col">
        <div className="pt-7 sm:pt-8">
          <Logo className="h-6 w-auto sm:h-8" eager preload />
        </div>

        <div className="flex flex-1 items-center py-10 sm:py-12 lg:py-16">
          <div className="max-w-[39rem]">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-white/70 px-3 py-2 text-[0.72rem] font-medium text-brand-navy shadow-[0_12px_30px_-25px_rgba(15,39,64,0.4)]">
              <span className="size-2 rounded-full bg-brand-yellow" />
              Satu tahun lagi
            </span>

            <h1 className="mt-7 max-w-[12ch] text-balance text-[clamp(2.7rem,6vw,5.2rem)] font-semibold leading-[0.94] tracking-[-0.06em] text-brand-navy">
              Coming Soon
            </h1>
            <p className="mt-5 max-w-md text-pretty text-base leading-7 text-brand-slate sm:text-lg sm:leading-8">
              A new era of connectivity is coming. Hitung mundur menuju babak baru
              Yellow Fiber pada 25 November 2027.
            </p>

            <div className="mt-9 max-w-xl">
              <CountdownTimer />
            </div>

            <div className="mt-9 max-w-xl">
              <WaitlistForm />
            </div>
          </div>
        </div>

        <div className="relative mb-5 h-[16rem] w-full overflow-hidden sm:h-[20rem] lg:hidden">
          <Image
            src="/hero/countdown-ribbon.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-contain object-right"
          />
        </div>
      </Container>
    </main>
  );
}
