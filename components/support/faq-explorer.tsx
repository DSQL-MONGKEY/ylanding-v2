"use client";

import { useDeferredValue, useMemo, useState } from "react";
import type { FaqItem } from "@/lib/types";
import { faqCategories, type FaqCategory } from "@/lib/data/faqs";
import { AccordionItem } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export function FaqExplorer({ faqs }: { faqs: FaqItem[] }) {
  const [category, setCategory] = useState<FaqCategory>("Semua");
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);

  const filtered = useMemo(() => {
    const normalized = deferredQuery.trim().toLowerCase();
    return faqs.filter((faq) => {
      const matchesCategory = category === "Semua" || faq.category === category;
      const matchesQuery =
        !normalized ||
        faq.question.toLowerCase().includes(normalized) ||
        faq.answer.toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [category, deferredQuery, faqs]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-md">
          <label htmlFor="faq-search" className="sr-only">
            Cari pertanyaan
          </label>
          <Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-brand-slate" />
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari topik, misalnya tagihan atau WiFi"
            className="min-h-11 w-full rounded-full border border-brand-navy/15 bg-white pl-10 pr-4 text-sm text-brand-ink outline-none transition-colors placeholder:text-brand-slate/70 focus:border-brand-cyan"
          />
        </div>

        <div className="flex flex-wrap gap-2 lg:flex-nowrap">
          {faqCategories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={
                category === item
                  ? "min-h-10 rounded-full bg-brand-yellow px-4 text-xs font-medium text-brand-navy transition-colors hover:brightness-95"
                  : "min-h-10 rounded-full border border-brand-navy/15 bg-white px-4 text-xs font-medium text-brand-slate transition-colors hover:border-brand-navy/25 hover:text-brand-navy"
              }
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-5 text-xs text-brand-slate">
        {filtered.length} pertanyaan{query ? ` untuk “${query}”` : ""}
      </p>

      <div className="mt-4 border-t border-brand-navy/10">
        {filtered.map((faq) => (
          <AccordionItem
            key={faq.id}
            question={
              <span className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">{faq.category}</Badge>
                <span>{faq.question}</span>
              </span>
            }
          >
            {faq.answer}
          </AccordionItem>
        ))}
      </div>

      {!filtered.length ? (
        <div className="mt-6 rounded-[1.5rem] border border-brand-navy/10 bg-white/65 p-8">
          <p className="text-sm font-medium text-brand-navy">Belum ada pertanyaan yang cocok.</p>
          <p className="mt-2 max-w-lg text-sm leading-6 text-brand-slate">
            Coba kata kunci lain, atau tanyakan langsung ke tim kami. Kami akan membantu mencari
            jawabannya.
          </p>
          <ButtonLink href="/kontak" size="sm" className="mt-4" icon="arrow-right">
            Hubungi Pusat Kontak
          </ButtonLink>
        </div>
      ) : null}
    </div>
  );
}
