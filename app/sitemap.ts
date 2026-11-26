import type { MetadataRoute } from "next";
import { news } from "@/lib/data/news";
import { supportArticles } from "@/lib/data/support";
import { legalDocuments } from "@/lib/data/legal";
import { siteUrl } from "@/lib/constants";

const updated = new Date("2026-11-18");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/beranda",
    "/produk",
    "/promo",
    "/berita",
    "/lokasi",
    "/dukungan",
    "/faq",
    "/kontak",
    "/my-yellowfiber"
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route}`,
      lastModified: updated,
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : route === "/produk" || route === "/lokasi" ? 0.8 : 0.6
    })),
    ...news.map((article) => ({
      url: `${siteUrl}/berita/${article.slug}`,
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority: 0.6
    })),
    ...supportArticles.map((article) => ({
      url: `${siteUrl}/dukungan/${article.slug}`,
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority: 0.5
    })),
    ...legalDocuments.map((document) => ({
      url: `${siteUrl}/legal/${document.slug}`,
      lastModified: updated,
      changeFrequency: "yearly" as const,
      priority: 0.3
    }))
  ];
}
