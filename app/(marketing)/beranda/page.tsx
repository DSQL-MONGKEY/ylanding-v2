import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { CoverageMetrics } from "@/components/home/coverage-metrics";
import { AvailabilitySection } from "@/components/home/availability-section";
import { CampaignCarousel } from "@/components/home/campaign-carousel";
import { ProductShowcase } from "@/components/home/product-showcase";
import { company, siteUrl } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Internet fiber untuk rumah dan bisnis",
  description:
    "Cek ketersediaan Yellow Fiber di alamat Anda. Internet fiber optik simetris dengan support 24/7 untuk rumah dan bisnis.",
  alternates: { canonical: "/beranda" }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: company.name,
      legalName: company.legalName,
      url: siteUrl,
      description: company.description,
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: company.phone,
          contactType: "customer service",
          areaServed: "ID",
          availableLanguage: ["id"]
        }
      ]
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: company.name,
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "id-ID"
    }
  ]
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="relative isolate overflow-x-clip bg-brand-canvas">
        <Hero />
        <AvailabilitySection />
        <CoverageMetrics />
      </div>
      <CampaignCarousel />
      <ProductShowcase />
    </>
  );
}
