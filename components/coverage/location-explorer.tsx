"use client";

import Link from "next/link";
import { useCallback, useMemo, useRef, useState, type FormEvent } from "react";
import type { CoverageCity, Regency } from "@/lib/types";
import { formatCurrency, formatNumber } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { CoverageMap } from "@/components/map/coverage-map";

type ProvinceOption = { code: string; name: string };
type Stats = { cities: number; villages: number; buildings: number; homepass: number };

function haversine(from: { lat: number; lng: number }, to: { lat: number; lng: number }) {
  const toRadians = (value: number) => (value * Math.PI) / 180;
  const dLat = toRadians(to.lat - from.lat);
  const dLng = toRadians(to.lng - from.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(from.lat)) * Math.cos(toRadians(to.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function nearestCovered(points: CoverageCity[], target: { lat: number; lng: number }) {
  let nearest: CoverageCity | null = null;
  let distance = Number.POSITIVE_INFINITY;

  for (const point of points) {
    const km = haversine(target, point);
    if (km < distance) {
      nearest = point;
      distance = km;
    }
  }

  return nearest ? { city: nearest, distanceKm: distance } : null;
}

function CityDetail({ city }: { city: CoverageCity }) {
  return (
    <div>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-brand-navy">
            {city.type} {city.shortName}
          </p>
          <p className="mt-1 text-xs text-brand-slate">{city.provinceName}</p>
        </div>
        <Badge variant="yellow">Tersedia</Badge>
      </div>

      <div className="mt-3 flex items-end justify-between gap-3">
        <div>
          <p className="text-[0.68rem] text-brand-slate">Homepass</p>
          <p className="mt-0.5 text-sm font-medium text-brand-navy">{formatNumber(city.homepass)}</p>
        </div>
        <div>
          <p className="text-[0.68rem] text-brand-slate">Mulai dari</p>
          <p className="mt-0.5 text-sm font-medium text-brand-navy">{formatCurrency(city.priceFrom)}</p>
        </div>
      </div>

      <div className="mt-3 flex gap-2">
        <ButtonLink href="/produk" size="sm" className="flex-1">
          Lihat paket
        </ButtonLink>
        <Link
          href="/beranda#cek-lokasi"
          className="inline-flex min-h-10 flex-1 items-center justify-center rounded-full border border-brand-navy/15 px-3 text-xs font-medium text-brand-navy transition-colors hover:bg-white"
        >
          Cek alamat
        </Link>
      </div>
    </div>
  );
}

export function LocationExplorer({
  points,
  provinces,
  stats,
  majorCities
}: {
  points: CoverageCity[];
  provinces: ProvinceOption[];
  stats: Stats;
  majorCities: CoverageCity[];
}) {
  const [provinceCode, setProvinceCode] = useState("");
  const [cityCode, setCityCode] = useState("");
  const [cities, setCities] = useState<Regency[]>([]);
  const [selected, setSelected] = useState<CoverageCity | null>(null);
  const [loadingCities, setLoadingCities] = useState(false);
  const [geoState, setGeoState] = useState<"idle" | "locating" | "done" | "error">("idle");
  const [geoMessage, setGeoMessage] = useState("");
  const [searchMessage, setSearchMessage] = useState("");
  const mapSectionRef = useRef<HTMLDivElement>(null);

  const pointsByCode = useMemo(() => new Map(points.map((point) => [point.code, point])), [points]);

  const loadRegions = useCallback(async () => {
    return import("@/lib/data/regions");
  }, []);

  const selectCity = useCallback(
    (code: string) => {
      const city = pointsByCode.get(code);
      if (city) {
        setSelected(city);
        setSearchMessage("");
      }
    },
    [pointsByCode]
  );

  const handleMapSelect = useCallback(
    (code: string) => {
      const city = pointsByCode.get(code);
      if (!city) return;

      setSelected(city);
      setProvinceCode(city.provinceCode);
      setCityCode(city.code);
      setSearchMessage("");

      void loadRegions().then((regions) => {
        setCities(regions.getRegenciesForProvince(city.provinceCode));
      });
    },
    [loadRegions, pointsByCode]
  );

  const handleHubSelect = useCallback(
    (code: string) => {
      handleMapSelect(code);
      if (window.matchMedia("(max-width: 1023px)").matches) {
        window.setTimeout(() => {
          mapSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 60);
      }
    },
    [handleMapSelect]
  );

  async function handleProvinceChange(nextProvince: string) {
    setProvinceCode(nextProvince);
    setCityCode("");
    setCities([]);
    setSearchMessage("");

    if (!nextProvince) return;

    setLoadingCities(true);
    try {
      const regions = await loadRegions();
      setCities(regions.getRegenciesForProvince(nextProvince));
    } finally {
      setLoadingCities(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!cityCode) {
      setSearchMessage("Pilih kota/kabupaten terlebih dahulu.");
      return;
    }

    const covered = pointsByCode.get(cityCode);
    if (covered) {
      selectCity(cityCode);
      return;
    }

    try {
      const regions = await loadRegions();
      const regency = regions.getRegency(cityCode);
      if (!regency) {
        setSearchMessage("Kota/kabupaten tidak ditemukan.");
        return;
      }
      const nearest = nearestCovered(points, regency);
      setSearchMessage(
        nearest
          ? `${regency.name} belum tersedia. Area tercover terdekat: ${nearest.city.shortName} (${Math.round(nearest.distanceKm)} km).`
          : `${regency.name} belum tersedia dan belum ada area tercover di sekitarnya.`
      );
    } catch {
      setSearchMessage("Data kota belum bisa dimuat. Coba lagi.");
    }
  }

  function handleGeolocation() {
    setGeoMessage("");
    setGeoState("locating");

    if (!navigator.geolocation) {
      setGeoState("error");
      setGeoMessage("Browser ini tidak mendukung akses lokasi. Pilih kota secara manual.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const regions = await loadRegions();
          const { latitude, longitude } = position.coords;

          if (!regions.isInsideIndonesia(latitude, longitude)) {
            setGeoState("error");
            setGeoMessage("Lokasi Anda berada di luar jangkauan layanan di Indonesia.");
            return;
          }

          const nearest = nearestCovered(points, { lat: latitude, lng: longitude });
          if (!nearest) {
            setGeoState("error");
            setGeoMessage("Belum ada area tercover di sekitar lokasi Anda.");
            return;
          }

          if (nearest.distanceKm > 150) {
            setGeoState("error");
            setGeoMessage(
              `Area tercover terdekat adalah ${nearest.city.shortName}, sekitar ${Math.round(nearest.distanceKm)} km dari lokasi Anda.`
            );
            return;
          }

          setProvinceCode(nearest.city.provinceCode);
          setCityCode(nearest.city.code);
          setSelected(nearest.city);
          setCities(regions.getRegenciesForProvince(nearest.city.provinceCode));
          setGeoState("done");
          setGeoMessage(
            `Area terdekat dari lokasi Anda: ${nearest.city.shortName}, ${nearest.city.provinceName}.`
          );
        } catch {
          setGeoState("error");
          setGeoMessage("Lokasi ditemukan, tetapi data area belum bisa dimuat.");
        }
      },
      (error) => {
        setGeoState("error");
        if (error.code === error.PERMISSION_DENIED) {
          setGeoMessage("Izin lokasi ditolak. Pilih kota secara manual.");
        } else if (error.code === error.TIMEOUT) {
          setGeoMessage("Pencarian lokasi terlalu lama. Coba lagi atau pilih manual.");
        } else {
          setGeoMessage("Lokasi tidak tersedia. Pilih kota secara manual.");
        }
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[22rem_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
      <div className="rounded-[1.75rem] border border-brand-navy/10 bg-white p-5 shadow-[0_24px_60px_-46px_rgba(15,39,64,0.4)] lg:col-start-1 lg:row-start-1">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-brand-navy">Cari area</p>
            <p className="mt-1 text-xs text-brand-slate">Pilih domisili untuk melihat detail.</p>
          </div>
          <Icon name="map-pin" className="size-5 text-brand-blue-strong" />
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div>
            <label htmlFor="map-province" className="mb-1.5 block text-[0.7rem] font-medium text-brand-slate">
              Provinsi
            </label>
            <select
              id="map-province"
              value={provinceCode}
              onChange={(event) => void handleProvinceChange(event.target.value)}
              className="field-select min-h-11 w-full rounded-xl border border-brand-navy/15 bg-white px-3 pr-9 text-sm text-brand-ink outline-hidden focus:border-brand-cyan"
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
            <label htmlFor="map-city" className="mb-1.5 block text-[0.7rem] font-medium text-brand-slate">
              Kota/kabupaten
            </label>
            <select
              id="map-city"
              value={cityCode}
              onChange={(event) => {
                setCityCode(event.target.value);
                setSearchMessage("");
              }}
              disabled={!provinceCode || loadingCities}
              className="field-select min-h-11 w-full rounded-xl border border-brand-navy/15 bg-white px-3 pr-9 text-sm text-brand-ink outline-hidden focus:border-brand-cyan disabled:cursor-not-allowed disabled:opacity-55"
            >
              <option value="">{loadingCities ? "Memuat kota..." : "Pilih kota/kabupaten"}</option>
              {cities.map((city) => (
                <option key={city.code} value={city.code}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button type="submit" variant="primary" size="sm" icon="search" className="w-full">
              Tampilkan
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              icon="locate"
              className="w-full"
              onClick={handleGeolocation}
              disabled={geoState === "locating"}
            >
              {geoState === "locating" ? "Mencari..." : "Lokasi saya"}
            </Button>
          </div>
        </form>

        <div aria-live="polite">
          {searchMessage ? (
            <p className="mt-3 rounded-xl border border-brand-yellow/40 bg-brand-yellow/15 px-3 py-2 text-xs leading-5 text-brand-navy">
              {searchMessage}
            </p>
          ) : null}
          {geoMessage ? (
            <p
              className={
                geoState === "error"
                  ? "mt-3 rounded-xl border border-brand-navy/10 bg-brand-cloud px-3 py-2 text-xs leading-5 text-brand-slate"
                  : "mt-3 rounded-xl border border-brand-cyan/25 bg-brand-mist/50 px-3 py-2 text-xs leading-5 text-brand-navy"
              }
            >
              {geoMessage}
            </p>
          ) : null}
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 border-t border-brand-navy/10 pt-4">
          <div>
            <p className="text-base font-semibold tracking-[-0.04em] tabular-nums text-brand-navy sm:text-lg">{stats.cities}</p>
            <p className="mt-0.5 text-[0.62rem] leading-4 text-brand-slate">Kota/kabupaten</p>
          </div>
          <div>
            <p className="text-base font-semibold tracking-[-0.04em] tabular-nums text-brand-navy sm:text-lg">38</p>
            <p className="mt-0.5 text-[0.62rem] leading-4 text-brand-slate">Provinsi</p>
          </div>
          <div>
            <p className="text-base font-semibold tracking-[-0.04em] tabular-nums text-brand-navy sm:text-lg">
              {formatNumber(stats.homepass)}
            </p>
            <p className="mt-0.5 text-[0.62rem] leading-4 text-brand-slate">Homepass</p>
          </div>
        </div>
      </div>

      <div ref={mapSectionRef} className="relative min-h-[26rem] sm:min-h-[32rem] lg:col-start-2 lg:row-start-1 lg:row-span-2">
        <CoverageMap points={points} selected={selected} onSelect={handleMapSelect} />
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 hidden items-center gap-2 rounded-full border border-brand-navy/10 bg-white/90 px-3 py-1.5 text-[0.68rem] font-medium text-brand-slate shadow-xs backdrop-blur sm:flex">
          <span className="size-2 rounded-full bg-brand-yellow ring-2 ring-brand-navy/20" aria-hidden="true" />
          Area tercover
        </div>
        {selected ? (
          <div className="absolute inset-x-3 bottom-3 z-10 rounded-[1.25rem] border border-brand-navy/10 bg-white/95 p-3 shadow-xl backdrop-blur lg:hidden">
            <CityDetail city={selected} />
          </div>
        ) : null}
        {selected ? (
          <div className="absolute right-4 top-16 z-10 hidden w-[19.5rem] rounded-[1.25rem] border border-brand-navy/10 bg-white/95 p-3 shadow-xl backdrop-blur lg:block">
            <CityDetail city={selected} />
          </div>
        ) : null}
      </div>

      <div className="rounded-[1.75rem] border border-brand-navy/10 bg-white p-5 lg:col-start-1 lg:row-start-2 lg:self-start">
        <p className="text-sm font-semibold text-brand-navy">Area dengan homepass terbesar</p>
        <div className="mt-3 space-y-1">
          {majorCities.map((city) => (
            <button
              key={city.code}
              type="button"
              onClick={() => handleHubSelect(city.code)}
              className={
                selected?.code === city.code
                  ? "flex min-h-11 w-full items-center justify-between rounded-xl bg-brand-cloud px-3 text-left text-sm text-brand-navy"
                  : "flex min-h-11 w-full items-center justify-between rounded-xl px-3 text-left text-sm text-brand-slate transition-colors hover:bg-brand-cloud hover:text-brand-navy"
              }
            >
              <span>
                {city.shortName}
                <span className="ml-2 text-[0.68rem] text-brand-slate">{city.provinceName}</span>
              </span>
              <span className="text-[0.68rem] tabular-nums text-brand-slate">
                {formatNumber(city.homepass)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
