import { homePlans } from "@/lib/data/plans";
import { promos } from "@/lib/data/promos";
import { getProvince, getProvinceName, provinces, regencies } from "@/lib/data/regions";
import type { CoverageAvailable, CoverageCity, CoveragePlanned, CoveragePoint, CoverageResult } from "@/lib/types";

const COVERED_CITY_TARGET = 186;
const HOMEPASS_TOTAL = 2636582;
const installationEstimate = "2–4 hari kerja setelah survei";
const featuredPromotion = promos[0];

function selectCoveredRegencies() {
  const selected = new Map<string, (typeof regencies)[number]>();
  const byProvince = new Map<string, (typeof regencies)[number][]>();

  for (const regency of regencies) {
    if (!Number.isFinite(regency.population ?? 0)) continue;
    const list = byProvince.get(regency.provinceCode) ?? [];
    list.push(regency);
    byProvince.set(regency.provinceCode, list);
  }

  for (const province of provinces) {
    const list = byProvince.get(province.code) ?? [];
    list
      .sort((a, b) => (b.population ?? 0) - (a.population ?? 0) || a.code.localeCompare(b.code))
      .slice(0, 2)
      .forEach((regency) => selected.set(regency.code, regency));
  }

  const remaining = regencies
    .filter((regency) => !selected.has(regency.code))
    .filter((regency) => Number.isFinite(regency.population ?? 0))
    .sort((a, b) => (b.population ?? 0) - (a.population ?? 0) || a.code.localeCompare(b.code));

  for (const regency of remaining) {
    if (selected.size >= COVERED_CITY_TARGET) break;
    selected.set(regency.code, regency);
  }

  return Array.from(selected.values());
}

function allocateHomepass(regions: (typeof regencies)[number][]) {
  const weights = regions.map((region) => region.population ?? 1);
  const totalWeight = weights.reduce((total, weight) => total + weight, 0);
  const exact = weights.map((weight) => (weight / totalWeight) * HOMEPASS_TOTAL);
  const allocated = exact.map((value) => Math.floor(value));
  let remainder = HOMEPASS_TOTAL - allocated.reduce((total, value) => total + value, 0);

  const order = exact
    .map((value, index) => ({ index, fraction: value - Math.floor(value) }))
    .sort((a, b) => b.fraction - a.fraction || a.index - b.index);

  for (const item of order) {
    if (remainder <= 0) break;
    allocated[item.index] += 1;
    remainder -= 1;
  }

  return allocated;
}

const coveredRegencies = selectCoveredRegencies();
const homepassAllocation = allocateHomepass(coveredRegencies);
const startingPrice = homePlans[0].price;

export const coverageCities: CoverageCity[] = coveredRegencies
  .map((regency, index) => ({
    code: regency.code,
    name: regency.name,
    shortName: regency.shortName,
    type: regency.type,
    provinceCode: regency.provinceCode,
    provinceName: getProvinceName(regency.provinceCode),
    lat: regency.lat,
    lng: regency.lng,
    homepass: homepassAllocation[index],
    priceFrom: startingPrice
  }))
  .sort((a, b) => b.homepass - a.homepass);

const cityByCode = new Map(coverageCities.map((city) => [city.code, city]));

export const coverageStats = {
  cities: coverageCities.length,
  villages: 3608,
  buildings: 8817,
  homepass: HOMEPASS_TOTAL
};

export const coveragePoints: CoveragePoint[] = coverageCities;

export const majorCoverageCities = coverageCities.slice(0, 12);

export function getCoverageCity(code: string) {
  return cityByCode.get(code) ?? null;
}

export function getCoverageForProvince(provinceCode: string) {
  return coverageCities.filter((city) => city.provinceCode === provinceCode);
}

export function getCoverageCountByProvince() {
  const counts = new Map<string, number>();
  for (const city of coverageCities) {
    counts.set(city.provinceCode, (counts.get(city.provinceCode) ?? 0) + 1);
  }
  return counts;
}

export function findNearestCoverageCity(lat: number, lng: number) {
  let nearest: CoverageCity | null = null;
  let distance = Number.POSITIVE_INFINITY;
  const toRadians = (value: number) => (value * Math.PI) / 180;

  for (const city of coverageCities) {
    const dLat = toRadians(city.lat - lat);
    const dLng = toRadians(city.lng - lng);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRadians(lat)) * Math.cos(toRadians(city.lat)) * Math.sin(dLng / 2) ** 2;
    const km = 2 * 6371 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    if (km < distance) {
      nearest = city;
      distance = km;
    }
  }

  return nearest ? { city: nearest, distanceKm: distance } : null;
}

export function getCoverageResult(provinceCode: string, cityCode: string): CoverageResult | null {
  const province = getProvince(provinceCode);
  const regency = regencies.find((item) => item.code === cityCode);

  if (!province || !regency || regency.provinceCode !== province.code) return null;

  const available = cityByCode.get(regency.code);

  if (available) {
    const result: CoverageAvailable = {
      status: "available",
      city: available,
      plans: homePlans.map((plan) => ({
        id: plan.id,
        name: plan.name,
        speedMbps: plan.speedMbps,
        price: plan.price,
        popular: plan.popular
      })),
      promotion: {
        label: featuredPromotion.title,
        detail: `Gunakan kode ${featuredPromotion.code} saat pendaftaran.`
      },
      installation: installationEstimate
    };

    return result;
  }

  const planned: CoveragePlanned = {
    status: "planned",
    city: {
      code: regency.code,
      name: regency.name,
      shortName: regency.shortName,
      type: regency.type,
      provinceCode: regency.provinceCode,
      provinceName: province.name,
      lat: regency.lat,
      lng: regency.lng
    },
    message:
      "Jalur fiber belum tersedia di area ini. Kami sedang memperluas jaringan dan akan menghubungi Anda saat area siap."
  };

  return planned;
}
