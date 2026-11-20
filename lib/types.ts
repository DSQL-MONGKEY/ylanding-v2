export type Province = {
  code: string;
  name: string;
  capital: string;
  lat: number;
  lng: number;
};

export type Regency = {
  code: string;
  provinceCode: string;
  name: string;
  shortName: string;
  type: "Kota" | "Kabupaten";
  lat: number;
  lng: number;
  population: number | null;
};

export type PlanFeature = string;

export type Plan = {
  id: string;
  name: string;
  audience: "home" | "business";
  speedMbps: number;
  price: number;
  originalPrice?: number;
  popular?: boolean;
  tagline: string;
  features: PlanFeature[];
};

export type CoveragePlan = Pick<Plan, "id" | "name" | "speedMbps" | "price" | "popular">;

export type CoverageCity = {
  code: string;
  name: string;
  shortName: string;
  type: "Kota" | "Kabupaten";
  provinceCode: string;
  provinceName: string;
  lat: number;
  lng: number;
  homepass: number;
  priceFrom: number;
};

export type CoverageAvailable = {
  status: "available";
  city: CoverageCity;
  plans: CoveragePlan[];
  promotion: {
    label: string;
    detail: string;
  };
  installation: string;
};

export type CoveragePlanned = {
  status: "planned";
  city: Omit<CoverageCity, "homepass" | "priceFrom">;
  message: string;
};

export type CoverageResult = CoverageAvailable | CoveragePlanned;

export type CoveragePoint = CoverageCity;

export type NewsCategory = "Berita" | "Acara" | "Pengumuman";

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; attribution?: string };

export type NewsArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: NewsCategory;
  date: string;
  author: string;
  readingTime: number;
  cover: "wave" | "grid" | "orbit" | "signal" | "city" | "dawn";
  featured?: boolean;
  content: ContentBlock[];
};

export type SupportArticle = {
  slug: string;
  title: string;
  description: string;
  category: string;
  updatedAt: string;
  readingTime: number;
  sections: {
    title: string;
    paragraphs?: string[];
    steps?: string[];
    note?: string;
  }[];
  faqs?: { question: string; answer: string }[];
};

export type LegalDocument = {
  slug: string;
  title: string;
  description: string;
  updatedAt: string;
  sections: {
    title: string;
    paragraphs: string[];
  }[];
};

export type Promo = {
  slug: string;
  title: string;
  description: string;
  code: string;
  validity: string;
  audience: "Home" | "Business";
  highlight?: string;
  terms: string[];
  accent: "yellow" | "cyan" | "navy";
};

export type FaqItem = {
  id: string;
  category: "Pemasangan" | "Tagihan" | "Teknis" | "Akun";
  question: string;
  answer: string;
};
