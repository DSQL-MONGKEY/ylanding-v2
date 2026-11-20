import { type NextRequest, NextResponse } from "next/server";
import { cacheLife } from "next/cache";
import { getCoverageResult } from "@/lib/coverage";

async function readCoverage(province: string, city: string) {
  "use cache";
  cacheLife("days");
  return getCoverageResult(province, city);
}

export async function GET(request: NextRequest) {
  const province = request.nextUrl.searchParams.get("province")?.trim();
  const city = request.nextUrl.searchParams.get("city")?.trim();

  if (!province || !city) {
    return NextResponse.json(
      { error: "Parameter province dan city wajib diisi." },
      { status: 400 }
    );
  }

  const result = await readCoverage(province, city);

  if (!result) {
    return NextResponse.json(
      { error: "Kota/kabupaten tidak ditemukan atau bukan bagian dari provinsi tersebut." },
      { status: 404 }
    );
  }

  return NextResponse.json(result, {
    headers: {
      "Cache-Control": "public, max-age=300, s-maxage=86400, stale-while-revalidate=604800"
    }
  });
}
