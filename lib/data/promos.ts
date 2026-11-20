import type { Promo } from "@/lib/types";

export const promos: Promo[] = [
  {
    slug: "pasang-baru-gratis-satu-bulan",
    title: "Pasang baru, gratis satu bulan",
    description:
      "Aktifkan YellowFiber Home sebelum akhir bulan dan nikmati satu bulan pertama tanpa biaya langganan.",
    code: "YELLOWNEW",
    validity: "1–30 November 2026",
    audience: "Home",
    highlight: "Paling banyak dipilih",
    accent: "yellow",
    terms: [
      "Berlaku untuk pelanggan baru YellowFiber Home.",
      "Biaya instalasi tetap gratis untuk area yang sudah tercover.",
      "Promo tidak berlaku untuk perpanjangan atau pindah alamat."
    ]
  },
  {
    slug: "upgrade-speed-tanpa-tambah-biaya",
    title: "Upgrade speed tanpa tambah biaya",
    description:
      "Pelanggan Home 100 dapat naik ke Home 300 dengan harga yang sama selama tiga bulan pertama.",
    code: "NAIKKELAS",
    validity: "1–15 Desember 2026",
    audience: "Home",
    accent: "cyan",
    terms: [
      "Khusus pelanggan aktif minimal tiga bulan.",
      "Harga kembali normal setelah periode promo berakhir.",
      "Perubahan paket mengikuti ketersediaan jaringan di area Anda."
    ]
  },
  {
    slug: "mesh-wifi-bonus",
    title: "Bonus mesh WiFi untuk rumah besar",
    description:
      "Berlangganan Home 1 Gbps dan dapatkan satu unit mesh WiFi untuk memperluas jangkauan sinyal.",
    code: "MESHUP",
    validity: "Selama persediaan",
    audience: "Home",
    accent: "navy",
    terms: [
      "Berlaku untuk aktivasi baru Home 1 Gbps.",
      "Satu unit mesh per akun.",
      "Instalasi tambahan mengikuti hasil survei."
    ]
  },
  {
    slug: "referral-untung-bersama",
    title: "Referral untung bersama",
    description:
      "Ajak tetangga atau keluarga berlangganan. Anda dan teman baru masing-masing mendapat potongan tagihan.",
    code: "TEMANKU",
    validity: "Berlaku sepanjang 2026",
    audience: "Home",
    accent: "cyan",
    terms: [
      "Potongan diberikan setelah pelanggan baru aktif dan membayar tagihan pertama.",
      "Berlaku untuk maksimal lima referral per akun.",
      "Tidak dapat digabung dengan promo lain."
    ]
  },
  {
    slug: "business-early-access",
    title: "Business early access",
    description:
      "Daftarkan bisnis Anda lebih awal untuk penawaran khusus YellowFiber Business saat resmi diluncurkan.",
    code: "BIZEARLY",
    validity: "Terbatas",
    audience: "Business",
    accent: "yellow",
    terms: [
      "Pendaftaran belum merupakan kontrak berlangganan.",
      "Penawaran akhir mengikuti hasil survei dan kebutuhan bisnis.",
      "Tim kami akan menghubungi Anda untuk diskusi lanjutan."
    ]
  }
];
