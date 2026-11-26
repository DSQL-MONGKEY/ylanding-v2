import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLegalDocument, legalDocuments } from "@/lib/data/legal";
import { company } from "@/lib/constants";
import { Container } from "@/components/ui/container";

export function generateStaticParams() {
  return legalDocuments.map((document) => ({ slug: document.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const document = getLegalDocument(slug);

  if (!document) return {};

  return {
    title: document.title,
    description: document.description,
    alternates: { canonical: `/legal/${document.slug}` }
  };
}

export default async function LegalPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const document = getLegalDocument(slug);

  if (!document) notFound();

  return (
    <article className="bg-brand-canvas pb-20 pt-[calc(var(--header-height)+2rem)] sm:pt-[calc(var(--header-height)+2.5rem)]">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-brand-slate">
            <li><Link href="/beranda" className="transition-colors hover:text-brand-navy">Beranda</Link></li>
            <li className="text-brand-navy/25" aria-hidden="true">/</li>
            <li className="text-brand-navy">{document.title}</li>
          </ol>
        </nav>

        <div className="max-w-3xl">
          <p className="text-sm font-medium text-brand-blue-strong">Dokumen legal</p>
          <h1 className="mt-4 text-balance text-[clamp(2.5rem,5vw,4.4rem)] font-semibold leading-[0.99] tracking-[-0.055em] text-brand-navy">
            {document.title}
          </h1>
          <p className="mt-5 text-base leading-7 text-brand-slate">{document.description}</p>
          <p className="mt-4 text-xs text-brand-slate">Terakhir diperbarui {document.updatedAt}</p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16">
          <div className="max-w-3xl">
            {document.sections.map((section, index) => (
              <section key={section.title} id={`bagian-${index + 1}`} className="scroll-mt-32 border-t border-brand-navy/10 py-8 first:border-t-0 first:pt-0">
                <h2 className="text-xl font-semibold tracking-[-0.03em] text-brand-navy">
                  {index + 1}. {section.title}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-[1.01rem] leading-8 text-brand-slate">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}

            <div className="mt-6 rounded-[1.5rem] border border-brand-navy/10 bg-white/60 p-5 text-xs leading-6 text-brand-slate">
              Dokumen ini bersifat ilustratif untuk keperluan demo. Untuk pertanyaan resmi mengenai
              data atau layanan, hubungi {company.legalName} melalui{" "}
              <Link href="/kontak" className="font-medium text-brand-navy underline decoration-brand-yellow decoration-2 underline-offset-4">
                Pusat Kontak
              </Link>
              .
            </div>
          </div>

          <aside className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-xs font-medium text-brand-navy">Di halaman ini</p>
            <ol className="mt-3 space-y-2 text-xs leading-5 text-brand-slate">
              {document.sections.map((section, index) => (
                <li key={section.title}>
                  <a href={`#bagian-${index + 1}`} className="transition-colors hover:text-brand-navy">
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </Container>
    </article>
  );
}
