import dataset from "./regions.json";
import type { Province, Regency } from "@/lib/types";

export const provinces = dataset.provinces as Province[];
export const regencies = dataset.regencies as Regency[];

const provinceByCode = new Map(provinces.map((province) => [province.code, province]));
const regencyByCode = new Map(regencies.map((regency) => [regency.code, regency]));

export function getProvince(code: string) {
  return provinceByCode.get(code) ?? null;
}

export function getRegency(code: string) {
  return regencyByCode.get(code) ?? null;
}

export function getProvinceName(code: string) {
  return provinceByCode.get(code)?.name ?? "";
}

export function getRegenciesForProvince(provinceCode: string) {
  return regencies
    .filter((regency) => regency.provinceCode === provinceCode)
    .sort((a, b) => a.name.localeCompare(b.name, "id"));
}

const toRadians = (value: number) => (value * Math.PI) / 180;

export function distanceInKm(
  from: { lat: number; lng: number },
  to: { lat: number; lng: number }
) {
  const earthRadius = 6371;
  const dLat = toRadians(to.lat - from.lat);
  const dLng = toRadians(to.lng - from.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(from.lat)) * Math.cos(toRadians(to.lat)) * Math.sin(dLng / 2) ** 2;

  return 2 * earthRadius * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function findNearestRegency(lat: number, lng: number) {
  let nearest: Regency | null = null;
  let nearestDistance = Number.POSITIVE_INFINITY;

  for (const regency of regencies) {
    const distance = distanceInKm({ lat, lng }, regency);
    if (distance < nearestDistance) {
      nearest = regency;
      nearestDistance = distance;
    }
  }

  return nearest ? { regency: nearest, distanceKm: nearestDistance } : null;
}

export function isInsideIndonesia(lat: number, lng: number) {
  return lat >= -11.5 && lat <= 6.5 && lng >= 94.5 && lng <= 141.5;
}
