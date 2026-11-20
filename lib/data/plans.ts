import type { Plan } from "@/lib/types";

export const homePlans: Plan[] = [
  {
    id: "home-100",
    name: "Home 100",
    audience: "home",
    speedMbps: 100,
    price: 299000,
    tagline: "Untuk keluarga kecil dan kerja dari rumah.",
    features: [
      "100 Mbps simetris",
      "Unlimited tanpa FUP",
      "Router WiFi 6",
      "Gratis instalasi",
      "Support 24/7"
    ]
  },
  {
    id: "home-300",
    name: "Home 300",
    audience: "home",
    speedMbps: 300,
    price: 399000,
    originalPrice: 449000,
    popular: true,
    tagline: "Pilihan seimbang untuk rumah yang selalu terhubung.",
    features: [
      "300 Mbps simetris",
      "Unlimited tanpa FUP",
      "Router WiFi 6 dual-band",
      "Gratis instalasi",
      "Prioritas support"
    ]
  },
  {
    id: "home-1000",
    name: "Home 1 Gbps",
    audience: "home",
    speedMbps: 1000,
    price: 699000,
    tagline: "Untuk creator, gamer, dan rumah multi-perangkat.",
    features: [
      "1 Gbps simetris",
      "Unlimited tanpa FUP",
      "Mesh-ready WiFi 6",
      "Gratis instalasi",
      "Prioritas support"
    ]
  }
];

export const businessPlans: Plan[] = [
  {
    id: "business-300",
    name: "Business 300",
    audience: "business",
    speedMbps: 300,
    price: 899000,
    tagline: "Koneksi stabil untuk operasional harian.",
    features: [
      "300 Mbps dedicated-ready",
      "IP statis opsional",
      "SLA 99,5%",
      "Prioritas teknisi",
      "Dukungan akun bisnis"
    ]
  }
];

export const addOns = [
  {
    name: "Mesh WiFi",
    price: 49000,
    description: "Perluas jangkauan WiFi ke lantai dan sudut rumah yang sulit dijangkau."
  },
  {
    name: "IP Statis",
    price: 100000,
    description: "Akses perangkat rumah atau server pribadi dengan alamat IP tetap."
  },
  {
    name: "CCTV Cloud",
    price: 75000,
    description: "Penyimpanan rekaman aman dan akses kamera dari mana saja."
  }
];

export const installationSteps = [
  {
    title: "Cek ketersediaan",
    description: "Pilih provinsi dan kota. Kami pastikan jalur fiber tersedia di alamat Anda."
  },
  {
    title: "Pilih paket",
    description: "Tentukan kecepatan dan add-on yang paling sesuai dengan kebutuhan rumah."
  },
  {
    title: "Jadwalkan survei",
    description: "Tim kami menghubungi Anda untuk konfirmasi jadwal dan detail instalasi."
  },
  {
    title: "Aktif dalam 2–4 hari",
    description: "Setelah instalasi selesai, koneksi langsung aktif dan siap digunakan."
  }
];

export const businessFeatures = [
  "Bandwidth simetris untuk upload dan download",
  "SLA dan jalur prioritas untuk operasional",
  "IP statis serta opsi dedicated line",
  "Manajer akun dan dukungan teknis khusus"
];
