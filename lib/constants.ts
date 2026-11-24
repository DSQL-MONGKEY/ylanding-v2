export const company = {
  name: "Yellow Fiber",
  legalName: "PT. Bina Solusi Sejahtera",
  tagline: "Beyond Every Connection",
  description:
    "Internet fiber optik untuk rumah dan bisnis. Cepat, simetris, dan didukung tim yang benar-benar merespons.",
  phone: "1500-999",
  whatsapp: "+62 812-9000-0999",
  email: "halo@yellowfiber.id",
  address: "Menara Yellow, Jl. Fiber Optik No. 8, Jakarta Selatan 12190",
  hours: "Setiap hari, 07.00–23.00 WIB",
  supportHours: "24 jam untuk gangguan jaringan"
};


export const utilityLinks = [
  { label: "Pusat Kontak", href: "/kontak" },
  { label: "MyYellowFiber", href: "/my-yellowfiber" }
];

export const mainNav = [
  {
    label: "Produk",
    href: "/produk",
    children: [
      { label: "YellowFiber Home", href: "/produk#home" },
      { label: "YellowFiber Business", href: "/produk#business" }
    ]
  },
  { label: "Promo", href: "/promo" },
  { label: "Berita & Acara", href: "/berita" },
  { label: "Lokasi", href: "/lokasi" },
  {
    label: "Dukungan",
    href: "/dukungan",
    children: [
      { label: "Pembayaran tagihan", href: "/dukungan/pembayaran-tagihan" },
      { label: "Manajemen akun", href: "/dukungan/manajemen-akun" },
      { label: "Registrasi dan instalasi", href: "/dukungan/registrasi-instalasi" },
      { label: "Panduan pengguna", href: "/dukungan/panduan-pengguna" },
      { label: "Kode etik pelanggan", href: "/dukungan/kode-etik-pelanggan" }
    ]
  },
  { label: "FAQ", href: "/faq" }
];

export const footerColumns = [
  {
    title: "Produk",
    links: [
      { label: "YellowFiber Home", href: "/produk#home" },
      { label: "YellowFiber Business", href: "/produk#business" },
      { label: "Promo", href: "/promo" },
      { label: "Cek ketersediaan", href: "/#cek-lokasi" }
    ]
  },
  {
    title: "Dukungan",
    links: [
      { label: "Pusat Kontak", href: "/kontak" },
      { label: "Pembayaran tagihan", href: "/dukungan/pembayaran-tagihan" },
      { label: "Registrasi dan instalasi", href: "/dukungan/registrasi-instalasi" },
      { label: "Panduan pengguna", href: "/dukungan/panduan-pengguna" },
      { label: "FAQ", href: "/faq" }
    ]
  },
  {
    title: "Perusahaan",
    links: [
      { label: "Berita & Acara", href: "/berita" },
      { label: "Lokasi layanan", href: "/lokasi" },
      { label: "MyYellowFiber", href: "/my-yellowfiber" },
      { label: "Kode etik pelanggan", href: "/dukungan/kode-etik-pelanggan" }
    ]
  }
];

export const legalLinks = [
  { label: "Kebijakan privasi", href: "/legal/kebijakan-privasi" },
  { label: "Syarat dan ketentuan", href: "/legal/syarat-ketentuan" },
  { label: "Lisensi data wilayah", href: "/third-party/wilayah-license.txt" }
];

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
