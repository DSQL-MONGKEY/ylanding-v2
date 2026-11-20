"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { NewsArticle, NewsCategory } from "@/lib/types";
import { CoverArt } from "@/components/ui/cover-art";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";

const categories: Array<NewsCategory | "Semua"> = ["Semua", "Berita", "Acara", "Pengumuman"];

export function NewsExplorer({ articles }: { articles: NewsArticle[] }) {
  const [category, setCategory] = useState<(typeof categories)[number]>("Semua");

  const filtered = useMemo(() => {
    if (category === "Semua") return articles;
    return articles.filter((article) => article.category === category);
  }, [articles, category]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
            className={
              category === item
                ? "min-h-10 rounded-full bg-brand-yellow px-4 text-xs font-medium text-brand-navy transition-colors hover:brightness-95"
                : "min-h-10 rounded-full border border-brand-navy/15 bg-white px-4 text-xs font-medium text-brand-slate transition-colors hover:border-brand-navy/30 hover:text-brand-navy"
            }
          >
            {item}
          </button>
        ))}
        <span className="ml-auto text-xs text-brand-slate">
          {filtered.length} artikel
        </span>
      </div>

      {filtered.length ? (
        <div className="mt-7 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <Link key={article.slug} href={`/berita/${article.slug}`} className="group block">
              <CoverArt variant={article.cover} className="transition-transform duration-500 group-hover:scale-[1.015]" />
              <div className="mt-4 flex items-center gap-2 text-xs text-brand-slate">
                <Badge variant="outline">{article.category}</Badge>
                <span>{article.date}</span>
              </div>
              <h3 className="mt-3 text-pretty text-lg font-semibold leading-6 tracking-[-0.03em] text-brand-navy transition-colors group-hover:text-brand-blue-strong">
                {article.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm leading-6 text-brand-slate">{article.excerpt}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-brand-navy">
                Baca
                <Icon name="arrow-right" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mt-7 rounded-[1.5rem] border border-brand-navy/10 bg-white p-8 text-sm text-brand-slate">
          Belum ada artikel pada kategori ini.
        </div>
      )}
    </div>
  );
}
