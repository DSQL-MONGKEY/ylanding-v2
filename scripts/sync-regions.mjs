import { writeFile } from "node:fs/promises";
import path from "node:path";

const SOURCE_URL = "https://raw.githubusercontent.com/cahyadsn/wilayah/master/db/wilayah_level_1_2.sql";
const OUT_FILE = path.join(process.cwd(), "lib", "data", "regions.json");

const PROVINCE_ALIASES = {
  "Daerah Khusus Ibukota Jakarta": "DKI Jakarta",
  "Daerah Istimewa Yogyakarta": "DI Yogyakarta"
};

const ROW_PATTERN =
  /^\('((?:[^']|'')*)','((?:[^']|'')*)','((?:[^']|'')*)',\s*(NULL|[-\d.]+),\s*(NULL|[-\d.]+),\s*(NULL|[-\d.]+),\s*(NULL|[-\d.]+),\s*(NULL|[-\d.]+),\s*(NULL|[-\d.]+),/;

function unquote(value) {
  return value.replaceAll("''", "'").replace(/\s+/g, " ").trim();
}

function toNumber(value) {
  if (!value || value === "NULL") return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function normalizedType(name) {
  if (name.startsWith("Kota ")) return "Kota";
  return "Kabupaten";
}

function shortName(name) {
  return name.replace(/^Kota Administrasi /, "").replace(/^Kabupaten /, "").replace(/^Kota /, "");
}

const response = await fetch(SOURCE_URL);
if (!response.ok) {
  throw new Error(`Failed to download regions dataset: ${response.status}`);
}

const sql = await response.text();
const rows = [];

for (const line of sql.split(/\r?\n/)) {
  if (!line.startsWith("('")) continue;
  const match = line.match(ROW_PATTERN);
  if (!match) continue;
  const [, code, name, capital, lat, lng, , , , population] = match;
  rows.push({
    code: unquote(code),
    name: unquote(name),
    capital: unquote(capital),
    lat: toNumber(lat),
    lng: toNumber(lng),
    population: toNumber(population)
  });
}

const provinces = rows
  .filter((row) => !row.code.includes("."))
  .map((row) => ({
    code: row.code,
    name: PROVINCE_ALIASES[row.name] ?? row.name,
    capital: row.capital,
    lat: row.lat,
    lng: row.lng
  }))
  .sort((a, b) => a.name.localeCompare(b.name, "id"));

const provinceCodes = new Set(provinces.map((province) => province.code));
const regencies = rows
  .filter((row) => row.code.includes("."))
  .map((row) => ({
    code: row.code,
    provinceCode: row.code.split(".")[0],
    name: row.name,
    shortName: shortName(row.name),
    type: normalizedType(row.name),
    lat: row.lat,
    lng: row.lng,
    population: row.population
  }))
  .filter((row) => provinceCodes.has(row.provinceCode))
  .sort((a, b) => a.name.localeCompare(b.name, "id"));

if (provinces.length !== 38) {
  throw new Error(`Expected 38 provinces, received ${provinces.length}`);
}

if (regencies.length !== 514) {
  throw new Error(`Expected 514 regencies, received ${regencies.length}`);
}

const missingCoordinates = regencies.filter((row) => row.lat === null || row.lng === null);
if (missingCoordinates.length) {
  throw new Error(`Missing coordinates for ${missingCoordinates.length} regencies`);
}

const dataset = {
  source: {
    name: "Kepmendagri 2025 via cahyadsn/wilayah",
    url: "https://github.com/cahyadsn/wilayah",
    license: "MIT",
    retrievedAt: new Date().toISOString()
  },
  provinces,
  regencies
};

await writeFile(OUT_FILE, `${JSON.stringify(dataset)}\n`, "utf8");

console.log(`Wrote ${provinces.length} provinces and ${regencies.length} regencies to ${OUT_FILE}`);
