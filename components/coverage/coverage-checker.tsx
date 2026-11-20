"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import type { CoverageResult, Regency } from "@/lib/types";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Skeleton } from "@/components/ui/skeleton";
import SpecularButton from "@/components/reactbits/SpecularButton/SpecularButton";

type ProvinceOption = { code: string; name: string };
type Status = "idle" | "loading" | "success" | "error";

export function CoverageChecker({ provinces }: { provinces: ProvinceOption[] }) {
  const [provinceCode, setProvinceCode] = useState("");
  const [cityCode, setCityCode] = useState("");
  const [cities, setCities] = useState<Regency[]>([]);
  const [loadingCities, setLoadingCities] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<CoverageResult | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldError, setFieldError] = useState("");
  const [geoMessage, setGeoMessage] = useState("");
  const [geoState, setGeoState] = useState<"idle" | "locating" | "done" | "error">("idle");
  const requestRef = useRef<AbortController | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => requestRef.current?.abort();
  }, []);

  const loadRegions = useCallback(async () => {
    return import("@/lib/data/regions");
  }, []);

  const checkCoverage = useCallback(async (nextProvince: string, nextCity: string) => {
    requestRef.current?.abort();
    const controller = new AbortController();
    requestRef.current = controller;

    setStatus("loading");
    setErrorMessage("");
    setResult(null);

    try {
      const response = await fetch(
        `/api/coverage?province=${encodeURIComponent(nextProvince)}&city=${encodeURIComponent(nextCity)}`,
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error("Coverage request failed");
      }

      const data = (await response.json()) as CoverageResult;
      setResult(data);
      setStatus("success");
      window.setTimeout(() => resultRef.current?.focus(), 80);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus("error");
      setErrorMessage(
        "Pemeriksaan belum berhasil. Periksa koneksi Anda, lalu coba lagi."
      );
    }
  }, []);

  async function handleProvinceChange(nextProvince: string) {
    requestRef.current?.abort();
    setProvinceCode(nextProvince);
    setCityCode("");
    setCities([]);
    setResult(null);
    setStatus("idle");
    setFieldError("");
    setGeoMessage("");
    setGeoState("idle");

    if (!nextProvince) return;

    setLoadingCities(true);
    try {
      const regions = await loadRegions();
      setCities(regions.getRegenciesForProvince(nextProvince));
    } catch {
      setErrorMessage("Daftar kota belum bisa dimuat. Coba pilih ulang provinsi.");
    } finally {
      setLoadingCities(false);
    }
  }

  function handleCityChange(nextCity: string) {
    requestRef.current?.abort();
    setCityCode(nextCity);
    setResult(null);
    setStatus("idle");
    setFieldError("");
    setGeoMessage("");
    setGeoState("idle");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!provinceCode || !cityCode) {
      setFieldError("Pilih provinsi dan kota/kabupaten terlebih dahulu.");
      return;
    }

    setFieldError("");
    await checkCoverage(provinceCode, cityCode);
  }

  function handleGeolocation() {
    setFieldError("");
    setGeoMessage("");

    if (!navigator.geolocation) {
      setGeoState("error");
      setGeoMessage("Browser ini tidak mendukung akses lokasi. Silakan pilih lokasi secara manual.");
      return;
    }

    setGeoState("locating");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const regions = await loadRegions();
          const { latitude, longitude } = position.coords;

          if (!regions.isInsideIndonesia(latitude, longitude)) {
            setGeoState("error");
            setGeoMessage("Lokasi Anda berada di luar jangkauan layanan Yellow Fiber di Indonesia.");
            return;
          }

          const nearest = regions.findNearestRegency(latitude, longitude);
          if (!nearest) {
            setGeoState("error");
            setGeoMessage("Kami belum bisa menentukan kota terdekat. Silakan pilih manual.");
            return;
          }

          const nextProvince = nearest.regency.provinceCode;
          const nextCity = nearest.regency.code;
          setProvinceCode(nextProvince);
          setCityCode(nextCity);
          setCities(regions.getRegenciesForProvince(nextProvince));
          setGeoState("done");
          setGeoMessage(
            `Perkiraan lokasi: ${nearest.regency.name}. Anda dapat mengganti pilihan di bawah.`
          );

          await checkCoverage(nextProvince, nextCity);
        } catch {
          setGeoState("error");
          setGeoMessage("Lokasi ditemukan, tetapi data kota belum bisa dimuat. Coba lagi.");
        }
      },
      (error) => {
        setGeoState("error");
        if (error.code === error.PERMISSION_DENIED) {
          setGeoMessage("Izin lokasi ditolak. Pilih provinsi dan kota secara manual.");
        } else if (error.code === error.TIMEOUT) {
          setGeoMessage("Pencarian lokasi terlalu lama. Coba lagi atau pilih manual.");
        } else {
          setGeoMessage("Lokasi tidak tersedia saat ini. Pilih provinsi dan kota secara manual.");
        }
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  }

  return (
    <div
      id="cek-lokasi"
      className="@container glass-light-strong scroll-mt-28 rounded-[1.65rem] p-5 sm:p-6"
    >
      <div className="contents">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.95rem] font-medium text-brand-navy">Cek ketersediaan & harga</p>
            <p className="mt-1 text-xs leading-5 text-brand-slate">
              Pilih domisili. Kami tampilkan paket yang tersedia di area tersebut.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-brand-navy/10 bg-white/70 px-2.5 py-1.5 text-[0.65rem] font-medium text-brand-navy">
            <span className="pulse-dot" aria-hidden="true" />
            ± 30 detik
          </span>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3" noValidate>
          <div className="grid gap-3 @min-[21rem]:grid-cols-2">
            <div>
              <label
                htmlFor="province"
                className="mb-1.5 block text-[0.7rem] font-medium text-brand-navy/75"
              >
                Pilih provinsi
              </label>
              <select
                id="province"
                value={provinceCode}
                onChange={(event) => void handleProvinceChange(event.target.value)}
                onFocus={() => void loadRegions()}
                className="field-select min-h-12 w-full rounded-xl border border-brand-navy/10 bg-white px-3.5 pr-10 text-sm text-brand-ink outline-hidden transition-colors focus:border-brand-cyan"
              >
                <option value="">Pilih provinsi</option>
                {provinces.map((province) => (
                  <option key={province.code} value={province.code}>
                    {province.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="city"
                className="mb-1.5 block text-[0.7rem] font-medium text-brand-navy/75"
              >
                Pilih kota/kabupaten
              </label>
              <select
                id="city"
                value={cityCode}
                onChange={(event) => handleCityChange(event.target.value)}
                disabled={!provinceCode || loadingCities}
                className="field-select min-h-12 w-full rounded-xl border border-brand-navy/10 bg-white px-3.5 pr-10 text-sm text-brand-ink outline-hidden transition-colors focus:border-brand-cyan disabled:cursor-not-allowed disabled:opacity-55"
              >
                <option value="">
                  {loadingCities ? "Memuat kota..." : "Pilih kota/kabupaten"}
                </option>
                {cities.map((city) => (
                  <option key={city.code} value={city.code}>
                    {city.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {fieldError ? (
            <p className="text-xs font-medium text-brand-navy" role="alert">
              {fieldError}
            </p>
          ) : null}

          <div className="grid gap-2.5 @min-[21rem]:grid-cols-[1.1fr_1fr]">
            <SpecularButton
              type="submit"
              size="md"
              radius={999}
              tint="#FFCC03"
              tintOpacity={1}
              textColor="#1F3D63"
              lineColor="#DBE8F1"
              baseColor="#FFCC03"
              intensity={0.55}
              idleIntensity={0.25}
              shineSize={38}
              glow={0.15}
              className="w-full"
              disabled={status === "loading"}
            >
              <span className="inline-flex items-center justify-center gap-2">
                <Icon name="search" className="size-4" />
                {status === "loading" ? "Memeriksa..." : "Cek harga"}
              </span>
            </SpecularButton>

            <Button
              type="button"
              variant="outline"
              size="md"
              icon="locate"
              onClick={handleGeolocation}
              disabled={geoState === "locating" || status === "loading"}
              className="w-full"
            >
              {geoState === "locating" ? "Mendeteksi..." : "Lokasi saya"}
            </Button>
          </div>

          <p className="flex items-center gap-2 text-[0.68rem] leading-5 text-brand-slate">
            <Icon name="map-pin" className="size-3.5 shrink-0" />
            Lokasi hanya dipakai di perangkat Anda dan tidak disimpan.
          </p>
        </form>

        <div aria-live="polite" className="mt-1">
          {geoMessage ? (
            <p
              className={cn(
                "mt-3 rounded-xl border px-3 py-2 text-xs leading-5",
                geoState === "error"
                  ? "border-brand-yellow/40 bg-brand-yellow/15 text-brand-navy"
                  : "border-brand-cyan/25 bg-brand-mist/50 text-brand-navy"
              )}
            >
              {geoMessage}
            </p>
          ) : null}

          {status === "loading" ? (
            <div className="mt-4 rounded-2xl border border-brand-navy/10 bg-white p-4">
              <div className="flex items-center justify-between gap-3">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>
              <Skeleton className="mt-4 h-8 w-44" />
              <div className="mt-4 space-y-2">
                <Skeleton className="h-9 w-full" />
                <Skeleton className="h-9 w-full" />
                <Skeleton className="h-9 w-full" />
              </div>
            </div>
          ) : null}

          {status === "error" ? (
            <div className="mt-4 rounded-2xl border border-brand-yellow/40 bg-brand-yellow/15 p-4 text-sm leading-6 text-brand-navy">
              {errorMessage}
            </div>
          ) : null}

          {status === "success" && result ? (
            <div
              ref={resultRef}
              tabIndex={-1}
              className="mt-4 rounded-2xl border border-brand-navy/10 bg-white p-4 text-brand-ink outline-hidden"
            >
              {result.status === "available" ? (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-brand-navy">
                        {result.city.type} {result.city.shortName}
                      </p>
                      <p className="mt-0.5 text-xs text-brand-slate">
                        {result.city.provinceName} · {result.city.homepass.toLocaleString("id-ID")} homepass
                      </p>
                    </div>
                    <Badge variant="yellow" className="shrink-0">Tersedia</Badge>
                  </div>

                  <p className="mt-4 text-xs text-brand-slate">Harga mulai dari</p>
                  <p className="mt-0.5 text-2xl font-semibold tracking-[-0.04em] text-brand-navy">
                    {formatCurrency(result.city.priceFrom)}
                    <span className="text-sm font-normal text-brand-slate">/bulan</span>
                  </p>

                  <div className="mt-3 divide-y divide-brand-navy/10 border-y border-brand-navy/10">
                    {result.plans.map((plan) => (
                      <div key={plan.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                        <span className="flex min-w-0 items-center gap-2 text-brand-ink">
                          {plan.name}
                          {plan.popular ? <Badge variant="soft">Populer</Badge> : null}
                        </span>
                        <span className="shrink-0 font-medium text-brand-navy">
                          {formatCurrency(plan.price)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="mt-3 text-xs leading-5 text-brand-slate">
                    {result.promotion.label}. {result.promotion.detail}
                  </p>

                  <Link
                    href="/produk#paket"
                    className="mt-3 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-brand-yellow px-4 text-xs font-medium text-brand-navy transition-[filter] hover:brightness-95"
                  >
                    Lihat detail paket
                    <Icon name="arrow-right" className="size-3.5" />
                  </Link>
                </>
              ) : (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-brand-navy">
                        {result.city.type} {result.city.shortName}
                      </p>
                      <p className="mt-0.5 text-xs text-brand-slate">{result.city.provinceName}</p>
                    </div>
                    <Badge variant="soft" className="shrink-0">Segera hadir</Badge>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-brand-slate">{result.message}</p>
                  <Link
                    href="/kontak"
                    className="mt-3 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-full border border-brand-navy/15 px-4 text-xs font-medium text-brand-navy transition-colors hover:bg-brand-cloud"
                  >
                    Hubungi tim kami
                    <Icon name="arrow-up-right" className="size-3.5" />
                  </Link>
                </>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
