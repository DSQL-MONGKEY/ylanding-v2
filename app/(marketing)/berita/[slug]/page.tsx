import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNewsBySlug, news } from "@/lib/data/news";
import { siteUrl } from "@/lib/constants";
import type { ContentBlock } from "@/lib/types";
import { Container } from "@/components/ui/container";
import { CoverArt } from "@/components/ui/cover-art";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { CtaBand } from "@/components/ui/cta-band";

export function generateStaticParams() {
  return news.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsBySlug(slug);

  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/berita/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      url: `/berita/${article.slug}`
    }
  };
}

function Block({ block }: { block: ContentBlock }) {
  if (block.type === "heading") return <h2>{block.text}</h2>;
  if (block.type === "list") {
    return (
      <ul>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  if (block.type === "quote") {
    return (
      <blockquote>
        <p>{block.text}</p>
        {block.attribution ? (
          <footer className="mt-3 text-sm text-brand-slate">— {block.attribution}</footer>
        ) : null}
      </blockquote>
    );
  }
  return <p>{block.text}</p>;
}

export default async function NewsArticlePage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getNewsBySlug(slug);

  if (!article) notFound();

  const related = news
    .filter((item) => item.slug !== article.slug)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    author: { "@type": "Organization", name: article.author },
    publisher: { "@type": "Organization", name: "Yellow Fiber" },
    mainEntityOfPage: `${siteUrl}/berita/${article.slug}`,
    inLanguage: "id-ID"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="bg-brand-canvas pb-16 pt-[calc(var(--header-height)+2rem)] sm:pt-[calc(var(--header-height)+2.5rem)]">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-brand-slate">
              <li>
                <Link href="/beranda" className="transition-colors hover:text-brand-navy">Beranda</Link>
              </li>
              <li className="text-brand-navy/25" aria-hidden="true">/</li>
              <li>
                <Link href="/berita" className="transition-colors hover:text-brand-navy">Berita & Acara</Link>
              </li>
              <li className="text-brand-navy/25" aria-hidden="true">/</li>
              <li className="text-brand-navy">{article.category}</li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="soft">{article.category}</Badge>
              <span className="text-xs text-brand-slate">{article.date}</span>
              <span className="text-xs text-brand-slate">·</span>
              <span className="text-xs text-brand-slate">{article.readingTime} menit baca</span>
            </div>
            <h1 className="mt-5 text-balance text-[clamp(2.4rem,5.5vw,4.8rem)] font-semibold leading-[0.99] tracking-[-0.055em] text-brand-navy">
              {article.title}
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-7 text-brand-slate sm:text-lg">
              {article.excerpt}
            </p>
            <p className="mt-5 text-xs text-brand-slate">Oleh {article.author}</p>
          </div>

          <CoverArt variant={article.cover} className="mt-10 sm:mt-12" />

          <div className="mx-auto mt-12 grid max-w-5xl gap-12 lg:grid-cols-[minmax(0,1fr)_14rem]">
            <div className="prose-brand max-w-3xl">
              {article.content.map((block, index) => (
                <Block key={`${block.type}-${index}`} block={block} />
              ))}
            </div>
            <aside className="hidden lg:block">
              <div className="sticky top-32 border-t border-brand-navy/10 pt-5">
                <p className="text-xs font-medium text-brand-navy">Dalam artikel ini</p>
                <ul className="mt-3 space-y-2 text-xs leading-5 text-brand-slate">
                  {article.content
                    .filter((block) => block.type === "heading")
                    .map((block) => (
                      <li key={block.text}>{block.text}</li>
                    ))}
                </ul>
              </div>
            </aside>
          </div>

          <div className="mt-16 border-t border-brand-navy/10 pt-9">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold tracking-[-0.03em] text-brand-navy">Baca juga</h2>
              <Link
                href="/berita"
                className="inline-flex items-center gap-2 text-xs font-medium text-brand-navy transition-colors hover:text-brand-blue-strong"
              >
                Semua artikel
                <Icon name="arrow-right" className="size-3.5" />
              </Link>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {related.map((item) => (
                <Link key={item.slug} href={`/berita/${item.slug}`} className="group grid gap-4 sm:grid-cols-[9rem_1fr] sm:items-center">
                  <CoverArt variant={item.cover} className="aspect-[4/3] rounded-xl" />
                  <div>
                    <p className="text-[0.68rem] text-brand-slate">{item.category} · {item.date}</p>
                    <h3 className="mt-2 text-sm font-medium leading-5 text-brand-navy transition-colors group-hover:text-brand-blue-strong">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </article>

      <CtaBand
        title="Koneksi yang lebih dekat ke rumah Anda."
        description="Cek ketersediaan Yellow Fiber di alamat Anda dan lihat paket yang tersedia."
        primary={{ label: "Cek ketersediaan", href: "/beranda#cek-lokasi" }}
        secondary={{ label: "Lihat peta jangkauan", href: "/lokasi" }}
      />
    </>
  );
}
