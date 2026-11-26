export type Campaign = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  note?: string;
  cta: { label: string; href: string };
  metric: string;
  metricLabel: string;
  tone: "yellow" | "cyan" | "mist";
};

export const campaigns: Campaign[] = [
  {
    id: "home-new",
    eyebrow: "Penawaran Home",
    title: "Pasang baru. Bulan pertama gratis.",
    description: "Home 300 dengan instalasi gratis untuk aktivasi bulan ini.",
    note: "Berlaku hingga 30 November 2026",
    cta: { label: "Cek ketersediaan", href: "/beranda#cek-lokasi" },
    metric: "300",
    metricLabel: "Mbps simetris",
    tone: "yellow"
  },
  {
    id: "business-early",
    eyebrow: "YellowFiber Business",
    title: "Bisnis tetap terhubung saat tim bergerak.",
    description: "YellowFiber Business segera hadir. Daftar minat untuk akses awal.",
    cta: { label: "Daftar minat", href: "/kontak" },
    metric: "99,5%",
    metricLabel: "target SLA",
    tone: "cyan"
  },
  {
    id: "coverage-new",
    eyebrow: "Jangkauan",
    title: "Jaringan baru, area baru.",
    description: "Lihat kota yang baru tercover dan paket yang tersedia di sana.",
    cta: { label: "Buka peta", href: "/lokasi" },
    metric: "186",
    metricLabel: "kota/kabupaten",
    tone: "mist"
  }
];
