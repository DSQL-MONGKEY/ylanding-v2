import type { LegalDocument } from "@/lib/types";

export const legalDocuments: LegalDocument[] = [
  {
    slug: "kebijakan-privasi",
    title: "Kebijakan privasi",
    description:
      "Bagaimana Yellow Fiber mengumpulkan, menggunakan, dan melindungi data pelanggan.",
    updatedAt: "10 November 2026",
    sections: [
      {
        title: "Data yang kami kumpulkan",
        paragraphs: [
          "Kami mengumpulkan data yang diperlukan untuk menyediakan layanan, seperti nama, alamat pemasangan, nomor telepon, email, dan nomor pelanggan. Data teknis seperti kualitas sinyal dan riwayat gangguan digunakan untuk mendukung operasional jaringan.",
          "Fitur Cek Lokasi meminta izin lokasi dari browser Anda. Koordinat hanya digunakan pada perangkat Anda untuk memperkirakan kota terdekat dan tidak disimpan di server Yellow Fiber."
        ]
      },
      {
        title: "Penggunaan data",
        paragraphs: [
          "Data digunakan untuk aktivasi layanan, penagihan, dukungan teknis, pencegahan penyalahgunaan, dan pemenuhan kewajiban hukum. Kami tidak menjual data pelanggan kepada pihak ketiga."
        ]
      },
      {
        title: "Penyedia pihak ketiga",
        paragraphs: [
          "Peta jangkauan menggunakan OpenStreetMap dan OpenFreeMap untuk menampilkan data geografis. Halaman peta dapat memuat aset dari penyedia tersebut sesuai kebijakan mereka. Kami tidak mengirim data identitas pelanggan ke penyedia peta."
        ]
      },
      {
        title: "Hak pelanggan",
        paragraphs: [
          "Anda dapat meminta akses, koreksi, atau penghapusan data yang tidak lagi diperlukan untuk layanan, dengan tetap memperhatikan kewajiban penyimpanan data yang diatur peraturan yang berlaku. Ajukan permintaan melalui Pusat Kontak."
        ]
      }
    ]
  },
  {
    slug: "syarat-ketentuan",
    title: "Syarat dan ketentuan",
    description:
      "Ketentuan umum penggunaan layanan Yellow Fiber untuk pelanggan rumah dan bisnis.",
    updatedAt: "10 November 2026",
    sections: [
      {
        title: "Layanan",
        paragraphs: [
          "Yellow Fiber menyediakan layanan akses internet melalui jaringan fiber optik. Ketersediaan, kecepatan, dan fitur dapat berbeda menurut area dan paket yang dipilih.",
          "Paket ditampilkan sebagai ilustrasi pada situs ini. Harga dan ketersediaan final dikonfirmasi setelah proses pendaftaran dan survei."
        ]
      },
      {
        title: "Aktivasi dan instalasi",
        paragraphs: [
          "Pelanggan perlu memberikan data alamat yang akurat dan memastikan akses lokasi untuk instalasi. Jadwal dapat berubah karena kondisi teknis atau cuaca."
        ]
      },
      {
        title: "Pembayaran",
        paragraphs: [
          "Tagihan diterbitkan setiap bulan sesuai tanggal aktivasi. Keterlambatan pembayaran melewati masa toleransi dapat menyebabkan pembatasan layanan sementara."
        ]
      },
      {
        title: "Penggunaan wajar",
        paragraphs: [
          "Layanan ditujukan untuk penggunaan wajar dan tidak boleh digunakan untuk aktivitas yang melanggar hukum, mengganggu jaringan, atau merugikan pengguna lain."
        ]
      },
      {
        title: "Penghentian",
        paragraphs: [
          "Pelanggan dapat mengajukan penghentian layanan dengan pemberitahuan sesuai ketentuan yang berlaku. Kewajiban pembayaran yang sudah jatuh tempo tetap berlaku."
        ]
      }
    ]
  }
];

export const legalSlugs = legalDocuments.map((document) => document.slug);

export function getLegalDocument(slug: string) {
  return legalDocuments.find((document) => document.slug === slug) ?? null;
}
