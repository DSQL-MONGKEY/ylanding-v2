import type { Metadata } from "next";
import Link from "next/link";
import { featuredNews, news } from "@/lib/data/news";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { CoverArt } from "@/components/ui/cover-art";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { NewsExplorer } from "@/components/news/news-explorer";

export const metadata: Metadata = {
  title: "Berita dan acara",
  description:
    "Kabar terbaru dari Yellow Fiber: perluasan jaringan, kegiatan komunitas, pengumuman layanan, dan panduan pelanggan.",
  alternates: { canonical: "/berita" }
};

export default function NewsPage() {
  const remaining = news.filter((article) => article.slug !== featuredNews.slug);

  return (
    <>
      <PageHero
        kicker="Berita & Acara"
        title="Kabar dari jaringan, dan dari orang-orang di sekitarnya."
        description="Perluasan area, kegiatan komunitas, pengumuman produk, dan catatan kecil yang membantu Anda memakai koneksi dengan lebih baik."
        breadcrumbs={[{ label: "Beranda", href: "/beranda" }, { label: "Berita & Acara" }]}
      />

      <section className="bg-brand-canvas section-shell">
        <Container>
          <Link
            href={`/berita/${featuredNews.slug}`}
            className="group grid gap-7 rounded-[2rem] border border-brand-navy/10 bg-white/60 p-4 sm:p-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-10"
          >
            <CoverArt
              variant={featuredNews.cover}
              className="rounded-[1.5rem] transition-transform duration-500 group-hover:scale-[1.01]"
            />
            <div className="px-2 pb-4 lg:px-4 lg:pb-0">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="yellow">{featuredNews.category}</Badge>
                <span className="text-xs text-brand-slate">{featuredNews.date}</span>
                <span className="text-xs text-brand-slate">·</span>
                <span className="text-xs text-brand-slate">{featuredNews.readingTime} menit baca</span>
              </div>
              <h2 className="mt-5 text-balance text-[clamp(1.8rem,3.5vw,3rem)] font-semibold leading-[1.06] tracking-[-0.045em] text-brand-navy">
                {featuredNews.title}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-brand-slate">{featuredNews.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-navy">
                Baca selengkapnya
                <Icon name="arrow-right" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>

          <div className="mt-14">
            <NewsExplorer articles={remaining} />
          </div>
        </Container>
      </section>
    </>
  );
}
