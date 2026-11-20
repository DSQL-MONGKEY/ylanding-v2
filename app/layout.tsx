import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Poppins } from "next/font/google";
import { company, siteUrl } from "@/lib/constants";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Yellow Fiber — Internet fiber untuk rumah dan bisnis",
    template: "%s | Yellow Fiber"
  },
  description: company.description,
  applicationName: "Yellow Fiber",
  authors: [{ name: company.legalName }],
  creator: company.legalName,
  publisher: company.legalName,
  keywords: [
    "internet fiber",
    "ISP Indonesia",
    "Yellow Fiber",
    "internet rumah",
    "internet bisnis",
    "fiber optik"
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Yellow Fiber",
    title: "Yellow Fiber — Internet fiber untuk rumah dan bisnis",
    description: company.description,
    url: "/"
  },
  twitter: {
    card: "summary_large_image",
    title: "Yellow Fiber — Internet fiber untuk rumah dan bisnis",
    description: company.description
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
  colorScheme: "light"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${poppins.variable} h-full scroll-smooth`} data-scroll-behavior="smooth">
      <body className="min-h-full font-sans antialiased">
        <a className="skip-link" href="#main">
          Langsung ke konten
        </a>
        {children}
      </body>
    </html>
  );
}
