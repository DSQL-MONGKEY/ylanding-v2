import type { SupportArticle } from "@/lib/types";

export const supportArticles: SupportArticle[] = [
  {
    slug: "pembayaran-tagihan",
    title: "Pembayaran tagihan",
    description: "Cara membaca tagihan, memilih metode pembayaran, dan memastikan pembayaran diterima.",
    category: "Tagihan",
    updatedAt: "10 November 2026",
    readingTime: 5,
    sections: [
      {
        title: "Kapan tagihan diterbitkan",
        paragraphs: [
          "Tagihan diterbitkan setiap bulan sesuai tanggal aktivasi layanan. Anda akan menerima pengingat melalui email atau SMS terdaftar tiga hari sebelum jatuh tempo.",
          "Jumlah tagihan mencakup biaya paket, add-on aktif, dan pajak yang berlaku. Rincian dapat dilihat pada halaman tagihan di MyYellowFiber."
        ]
      },
      {
        title: "Metode pembayaran",
        paragraphs: [
          "Pilih metode yang paling nyaman. Pembayaran melalui kanal digital biasanya dikonfirmasi dalam beberapa menit, sedangkan gerai retail dapat membutuhkan waktu hingga satu jam."
        ],
        steps: [
          "Buka tagihan di MyYellowFiber dan salin kode pembayaran.",
          "Pilih bank, QRIS, dompet digital, atau gerai retail mitra.",
          "Masukkan kode dan nominal sesuai tagihan.",
          "Simpan bukti pembayaran sampai status tagihan berubah lunas."
        ]
      },
      {
        title: "Jika pembayaran belum terlihat",
        paragraphs: [
          "Jangan melakukan pembayaran ulang sebelum memeriksa status. Hubungi dukungan dengan menyertakan nomor pelanggan, tanggal pembayaran, dan bukti transaksi."
        ],
        note: "Pembayaran yang dilakukan setelah pukul 22.00 dapat tercatat pada hari kerja berikutnya."
      }
    ],
    faqs: [
      {
        question: "Apakah bisa membayar lebih awal?",
        answer: "Bisa. Pembayaran lebih awal akan mengurangi saldo tagihan berjalan pada siklus berikutnya."
      },
      {
        question: "Apakah ada biaya keterlambatan?",
        answer: "Tidak ada biaya keterlambatan. Namun, layanan dapat dibatasi sementara jika tagihan melewati masa toleransi."
      }
    ]
  },
  {
    slug: "manajemen-akun",
    title: "Manajemen akun",
    description: "Aktivasi akun, perubahan data, keamanan kata sandi, dan pengelolaan perangkat.",
    category: "Akun",
    updatedAt: "8 November 2026",
    readingTime: 4,
    sections: [
      {
        title: "Aktivasi MyYellowFiber",
        paragraphs: [
          "Akun pelanggan dibuat otomatis setelah layanan aktif. Tautan aktivasi dikirim ke email atau nomor telepon yang Anda daftarkan saat pemasangan.",
          "Jika tautan tidak ditemukan, periksa folder spam atau ajukan aktivasi ulang melalui Pusat Kontak."
        ],
        steps: [
          "Buka tautan aktivasi dari email atau SMS.",
          "Buat kata sandi minimal 10 karakter.",
          "Verifikasi nomor telepon yang terdaftar.",
          "Masuk ke MyYellowFiber untuk melihat tagihan dan status layanan."
        ]
      },
      {
        title: "Menjaga keamanan akun",
        paragraphs: [
          "Jangan bagikan kode verifikasi kepada siapa pun, termasuk pihak yang mengaku sebagai petugas Yellow Fiber. Tim kami tidak pernah meminta kata sandi atau kode OTP."
        ]
      },
      {
        title: "Mengubah data pemilik akun",
        paragraphs: [
          "Perubahan nama, nomor telepon, atau email perlu diverifikasi. Siapkan identitas pemilik akun dan nomor pelanggan saat menghubungi dukungan."
        ],
        note: "Perubahan data diproses pada hari kerja, maksimal 2 × 24 jam."
      }
    ],
    faqs: [
      {
        question: "Bisakah akun diakses dari lebih dari satu perangkat?",
        answer: "Bisa. Sesi aktif dibatasi untuk menjaga keamanan, tetapi Anda dapat masuk kembali dari perangkat lain."
      }
    ]
  },
  {
    slug: "registrasi-instalasi",
    title: "Registrasi dan instalasi",
    description: "Dari cek ketersediaan sampai koneksi aktif, termasuk persiapan yang perlu Anda lakukan.",
    category: "Pemasangan",
    updatedAt: "6 November 2026",
    readingTime: 5,
    sections: [
      {
        title: "Sebelum mendaftar",
        paragraphs: [
          "Pastikan alamat lengkap sudah benar, termasuk nomor rumah, RT/RW, dan patokan yang memudahkan teknisi menemukan lokasi. Untuk apartemen atau perkantoran, siapkan informasi akses gedung."
        ],
        steps: [
          "Cek ketersediaan melalui fitur Cek Lokasi.",
          "Pilih paket dan add-on yang dibutuhkan.",
          "Isi data pemilik dan alamat pemasangan.",
          "Konfirmasi jadwal survei dengan tim kami."
        ]
      },
      {
        title: "Saat instalasi",
        paragraphs: [
          "Teknisi akan memasang jalur fiber, perangkat ONT, dan router. Proses biasanya memakan waktu 60–120 menit tergantung kondisi lokasi.",
          "Pastikan ada orang dewasa di rumah saat jadwal pemasangan dan sediakan akses ke titik listrik yang akan digunakan."
        ],
        note: "Jika perlu penambahan jalur di luar standar, teknisi akan menjelaskan opsi dan biaya sebelum melanjutkan."
      },
      {
        title: "Setelah koneksi aktif",
        paragraphs: [
          "Teknisi akan menguji kecepatan dan memastikan perangkat dapat terhubung. Simpan nomor pelanggan dan informasi akun yang diberikan."
        ]
      }
    ]
  },
  {
    slug: "panduan-pengguna",
    title: "Panduan pengguna",
    description: "Solusi cepat untuk koneksi terputus, WiFi lemah, dan pengaturan perangkat dasar.",
    category: "Teknis",
    updatedAt: "4 November 2026",
    readingTime: 6,
    sections: [
      {
        title: "Koneksi terputus",
        paragraphs: [
          "Mulai dari pemeriksaan sederhana sebelum menghubungi dukungan. Sebagian besar gangguan rumah dapat diselesaikan dalam beberapa menit."
        ],
        steps: [
          "Periksa kabel power adaptor dan kabel fiber pada perangkat.",
          "Lihat indikator LED: pastikan lampu power dan fiber menyala.",
          "Cabut adaptor selama 30 detik, lalu sambungkan kembali.",
          "Tunggu 2–3 menit sampai koneksi aktif.",
          "Uji dengan perangkat lain untuk memastikan sumber masalah."
        ]
      },
      {
        title: "WiFi lemah di sebagian ruangan",
        paragraphs: [
          "Dinding tebal dan perangkat elektronik dapat melemahkan sinyal. Tempatkan router di area terbuka dan hindari sudut bangunan.",
          "Untuk rumah bertingkat atau berukuran besar, mesh WiFi membantu menyebarkan sinyal secara lebih merata."
        ]
      },
      {
        title: "Lampu indikator perangkat",
        paragraphs: [
          "Lampu merah pada indikator fiber biasanya menandakan jalur fisik terputus. Jika restart tidak membantu, catat warna lampu dan hubungi dukungan."
        ],
        note: "Jangan melepas atau membengkokkan kabel fiber secara paksa. Kabel yang rusak perlu diganti oleh teknisi."
      }
    ],
    faqs: [
      {
        question: "Apakah router perlu dimatikan setiap hari?",
        answer: "Tidak perlu. Restart cukup dilakukan saat koneksi terasa bermasalah atau secara berkala setiap beberapa minggu."
      },
      {
        question: "Mengapa kecepatan di ponsel lebih rendah dari paket?",
        answer: "Kecepatan WiFi dipengaruhi jarak, interferensi, dan kemampuan perangkat. Uji dengan kabel LAN untuk membandingkan kecepatan jaringan."
      }
    ]
  },
  {
    slug: "kode-etik-pelanggan",
    title: "Kode etik pelanggan",
    description: "Komitmen layanan, penggunaan yang bertanggung jawab, dan cara menyampaikan keluhan.",
    category: "Perusahaan",
    updatedAt: "1 November 2026",
    readingTime: 4,
    sections: [
      {
        title: "Komitmen kami",
        paragraphs: [
          "Yellow Fiber berkomitmen menyediakan layanan yang transparan, aman, dan dapat diandalkan. Kami menjelaskan biaya sebelum layanan aktif dan menangani setiap laporan dengan proses yang jelas.",
          "Data pelanggan hanya digunakan untuk keperluan layanan, dukungan, dan kewajiban hukum yang berlaku."
        ]
      },
      {
        title: "Penggunaan yang bertanggung jawab",
        paragraphs: [
          "Layanan ditujukan untuk penggunaan wajar di rumah atau bisnis. Aktivitas yang melanggar hukum, mengganggu jaringan, atau merugikan pihak lain tidak diperbolehkan."
        ],
        steps: [
          "Jaga kerahasiaan akun dan kata sandi.",
          "Jangan menjual atau membagikan akses secara komersial tanpa persetujuan.",
          "Laporkan aktivitas mencurigakan pada akun Anda.",
          "Gunakan perangkat yang aman dan diperbarui."
        ]
      },
      {
        title: "Menyampaikan keluhan",
        paragraphs: [
          "Sampaikan keluhan melalui Pusat Kontak dengan nomor pelanggan dan kronologi masalah. Kami akan mencatat tiket, memberikan estimasi waktu, dan menghubungi Anda dengan pembaruan.",
          "Jika penyelesaian belum memuaskan, minta eskalasi kepada supervisor. Setiap eskalasi dicatat dan ditinjau kembali oleh tim layanan pelanggan."
        ],
        note: "Kami menargetkan respons awal maksimal 15 menit untuk kanal live chat dan 1 × 24 jam untuk email."
      }
    ]
  }
];

export const supportSlugs = supportArticles.map((article) => article.slug);

export function getSupportArticle(slug: string) {
  return supportArticles.find((article) => article.slug === slug) ?? null;
}
