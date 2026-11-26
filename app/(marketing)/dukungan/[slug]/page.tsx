import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSupportArticle, supportArticles } from "@/lib/data/support";
import { company, siteUrl } from "@/lib/constants";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { AccordionItem } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { CtaBand } from "@/components/ui/cta-band";

export function generateStaticParams() {
  return supportArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getSupportArticle(slug);

  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/dukungan/${article.slug}` }
  };
}

export default async function SupportArticlePage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getSupportArticle(slug);

  if (!article) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: article.title,
    description: article.description,
    dateModified: article.updatedAt,
    author: { "@type": "Organization", name: "Yellow Fiber" },
    publisher: { "@type": "Organization", name: "Yellow Fiber" },
    mainEntityOfPage: `${siteUrl}/dukungan/${article.slug}`,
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
              <li><Link href="/beranda" className="transition-colors hover:text-brand-navy">Beranda</Link></li>
              <li className="text-brand-navy/25" aria-hidden="true">/</li>
              <li><Link href="/dukungan" className="transition-colors hover:text-brand-navy">Dukungan</Link></li>
              <li className="text-brand-navy/25" aria-hidden="true">/</li>
              <li className="text-brand-navy">{article.title}</li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="soft">{article.category}</Badge>
              <span className="text-xs text-brand-slate">Diperbarui {article.updatedAt}</span>
              <span className="text-xs text-brand-slate">·</span>
              <span className="text-xs text-brand-slate">{article.readingTime} menit baca</span>
            </div>
            <h1 className="mt-5 text-balance text-[clamp(2.5rem,5vw,4.6rem)] font-semibold leading-[0.99] tracking-[-0.055em] text-brand-navy">
              {article.title}
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-7 text-brand-slate sm:text-lg">
              {article.description}
            </p>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
            <div className="max-w-3xl">
              <div className="space-y-12">
                {article.sections.map((section) => (
                  <section key={section.title} id={section.title.toLowerCase().replace(/\s+/g, "-")} className="scroll-mt-32">
                    <h2 className="text-2xl font-semibold tracking-[-0.035em] text-brand-navy">
                      {section.title}
                    </h2>
                    {section.paragraphs?.map((paragraph) => (
                      <p key={paragraph} className="mt-4 text-[1.02rem] leading-8 text-brand-slate">
                        {paragraph}
                      </p>
                    ))}
                    {section.steps ? (
                      <ol className="mt-5 space-y-3">
                        {section.steps.map((step, index) => (
                          <li key={step} className="flex gap-3 text-sm leading-6 text-brand-slate">
                            <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand-mist text-[0.68rem] font-semibold text-brand-navy">
                              {index + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    ) : null}
                    {section.note ? (
                      <div className="mt-5 rounded-xl border border-brand-cyan/20 bg-brand-mist/35 px-4 py-3 text-xs leading-5 text-brand-navy">
                        {section.note}
                      </div>
                    ) : null}
                  </section>
                ))}
              </div>

              {article.faqs?.length ? (
                <section className="mt-14 border-t border-brand-navy/10 pt-8">
                  <h2 className="text-2xl font-semibold tracking-[-0.035em] text-brand-navy">
                    Pertanyaan terkait
                  </h2>
                  <div className="mt-4">
                    {article.faqs.map((faq) => (
                      <AccordionItem key={faq.question} question={faq.question}>
                        {faq.answer}
                      </AccordionItem>
                    ))}
                  </div>
                </section>
              ) : null}
            </div>

            <aside className="lg:sticky lg:top-32 lg:self-start">
              <div className="rounded-[1.5rem] border border-brand-navy/10 bg-white/60 p-5">
                <p className="text-xs font-medium text-brand-navy">Di halaman ini</p>
                <ul className="mt-3 space-y-2 text-xs leading-5 text-brand-slate">
                  {article.sections.map((section) => (
                    <li key={section.title}>{section.title}</li>
                  ))}
                </ul>
              </div>
              <div className="glass-light mt-4 rounded-[1.5rem] p-5">
                <Icon name="chat" className="size-5 text-brand-blue-strong" />
                <p className="mt-3 text-sm font-medium text-brand-navy">Masih butuh bantuan?</p>
                <p className="mt-2 text-xs leading-5 text-brand-slate">
                  Hubungi {company.phone} atau kirim pesan melalui Pusat Kontak.
                </p>
                <ButtonLink href="/kontak" variant="outline" size="sm" className="mt-4 w-full" icon="arrow-right">
                  Pusat Kontak
                </ButtonLink>
              </div>
            </aside>
          </div>
        </Container>
      </article>

      <CtaBand
        title="Ingin memastikan koneksi di rumah Anda?"
        description="Cek ketersediaan area dan lihat paket yang paling sesuai sebelum menghubungi tim kami."
        primary={{ label: "Cek ketersediaan", href: "/beranda#cek-lokasi" }}
        secondary={{ label: "Lihat FAQ", href: "/faq" }}
      />
    </>
  );
}
