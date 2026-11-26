import { provinces } from "@/lib/data/regions";
import { Container } from "@/components/ui/container";
import { CoverageChecker } from "@/components/coverage/coverage-checker";

const provinceOptions = provinces.map((province) => ({
  code: province.code,
  name: province.name
}));

export function AvailabilitySection() {
  return (
    <section className="relative bg-brand-canvas pb-16 pt-10 sm:pb-20 sm:pt-12">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-14">
          <div className="max-w-md">
            <p className="text-sm font-medium text-brand-blue-strong">Ketersediaan</p>
            <h2 className="mt-4 text-balance text-[clamp(2rem,4vw,3.35rem)] font-semibold leading-[1.03] tracking-[-0.045em] text-brand-navy">
              Satu alamat. Paket yang benar-benar tersedia.
            </h2>
            <p className="mt-5 text-sm leading-7 text-brand-slate sm:text-base">
              Masukkan provinsi dan kota/kabupaten. Kami tampilkan paket dan estimasi harga
              untuk area Anda sebelum Anda memilih.
            </p>
          </div>
          <CoverageChecker provinces={provinceOptions} />
        </div>
      </Container>
    </section>
  );
}
