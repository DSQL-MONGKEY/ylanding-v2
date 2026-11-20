import type { NewsArticle } from "@/lib/types";

export const news: NewsArticle[] = [
  {
    slug: "yellow-fiber-perluas-jaringan-jawa-barat",
    title: "Yellow Fiber memperluas jaringan fiber di 12 kota Jawa Barat",
    excerpt:
      "Ekspansi tahap ketiga menambah lebih dari 80.000 homepass baru di koridor Bandung, Bekasi, dan Bogor.",
    category: "Berita",
    date: "12 November 2026",
    author: "Tim Yellow Fiber",
    readingTime: 4,
    cover: "wave",
    featured: true,
    content: [
      {
        type: "paragraph",
        text: "Yellow Fiber menuntaskan tahap ketiga perluasan jaringan fiber optik di Jawa Barat. Sebanyak 12 kota dan kabupaten kini memiliki jalur backbone baru yang menghubungkan pelanggan rumah ke titik distribusi utama dengan kapasitas lebih besar."
      },
      {
        type: "heading",
        text: "Koneksi yang lebih dekat ke rumah"
      },
      {
        type: "paragraph",
        text: "Perluasan ini menambah lebih dari 80.000 homepass dan memperpendek jarak aktifasi di sejumlah area padat. Pelanggan baru di area tersebut dapat menjadwalkan instalasi dalam dua sampai empat hari kerja setelah survei."
      },
      {
        type: "list",
        items: [
          "Penambahan kapasitas backbone di koridor Bandung–Bekasi.",
          "Titik distribusi baru di enam kecamatan padat.",
          "Peningkatan kapasitas upload untuk kebutuhan kerja dan creator.",
          "Prioritas survei untuk rumah yang sudah mendaftar lebih awal."
        ]
      },
      {
        type: "quote",
        text: "Kami tidak hanya menambah jumlah kabel. Yang kami bangun adalah jarak yang lebih pendek antara rumah dan koneksi yang stabil.",
        attribution: "Nadia Prameswari, Head of Network Expansion"
      },
      {
        type: "paragraph",
        text: "Pelanggan di area baru dapat memeriksa ketersediaan alamat melalui fitur Cek Lokasi di halaman utama. Jika jalur belum tersedia, tim akan mencatat permintaan dan menghubungi kembali saat jaringan siap."
      }
    ]
  },
  {
    slug: "workshop-literasi-digital-keluarga",
    title: "Workshop literasi digital keluarga kembali digelar",
    excerpt:
      "Sesi akhir pekan ini membahas pengaturan WiFi rumah, keamanan akun, dan pendampingan anak di ruang digital.",
    category: "Acara",
    date: "8 November 2026",
    author: "Yellow Fiber Community",
    readingTime: 3,
    cover: "orbit",
    content: [
      {
        type: "paragraph",
        text: "Yellow Fiber Community menggelar workshop literasi digital keluarga di Bandung pada akhir pekan lalu. Kegiatan ini diikuti oleh 60 keluarga pelanggan dengan fokus pada penggunaan internet rumah yang aman dan sehat."
      },
      {
        type: "heading",
        text: "Tiga sesi yang praktis"
      },
      {
        type: "list",
        items: [
          "Menempatkan router dan mesh agar sinyal merata di rumah.",
          "Mengatur profil pengguna dan jadwal akses untuk anak.",
          "Mengenali pesan palsu dan menjaga keamanan akun keluarga."
        ]
      },
      {
        type: "paragraph",
        text: "Peserta mendapatkan panduan singkat yang bisa dibawa pulang, termasuk checklist pengaturan WiFi dan daftar kontak bantuan. Sesi berikutnya direncanakan di Surabaya pada awal tahun depan."
      }
    ]
  },
  {
    slug: "panduan-memilih-paket-internet-rumah",
    title: "Cara memilih kecepatan internet rumah tanpa berlebihan",
    excerpt:
      "Seratus, tiga ratus, atau satu gigabit? Mulai dari jumlah perangkat dan pola pemakaian, bukan dari angka terbesar.",
    category: "Pengumuman",
    date: "2 November 2026",
    author: "Tim Produk",
    readingTime: 5,
    cover: "grid",
    content: [
      {
        type: "paragraph",
        text: "Kecepatan yang lebih besar tidak selalu berarti pengalaman yang lebih baik. Yang menentukan kenyamanan sehari-hari adalah kestabilan koneksi, kapasitas upload, dan sebaran sinyal di dalam rumah."
      },
      {
        type: "heading",
        text: "Mulai dari jumlah perangkat"
      },
      {
        type: "paragraph",
        text: "Rumah dengan dua orang dewasa dan beberapa perangkat pintar biasanya cukup dengan 100 Mbps. Jika ada beberapa orang yang bekerja atau belajar bersamaan, 300 Mbps memberi ruang lebih lega. Untuk creator, gamer, atau rumah dengan banyak perangkat aktif, 1 Gbps lebih masuk akal."
      },
      {
        type: "list",
        items: [
          "Hitung perangkat yang aktif bersamaan, bukan total perangkat.",
          "Perhatikan kebutuhan upload untuk video call dan unggah konten.",
          "Pertimbangkan luas rumah sebelum menambah mesh.",
          "Cek ketersediaan jalur fiber di alamat sebelum memilih paket."
        ]
      },
      {
        type: "paragraph",
        text: "Tim Yellow Fiber dapat membantu mengecek pola pemakaian dan merekomendasikan paket yang paling sesuai. Tidak ada biaya konsultasi dan tidak ada komitmen untuk langsung berlangganan."
      }
    ]
  },
  {
    slug: "pop-baru-surabaya-timur",
    title: "POP baru di Surabaya Timur memperkuat koneksi area timur",
    excerpt:
      "Titik kehadiran baru mengurangi latency dan mempercepat respons teknisi di kawasan Rungkut dan sekitarnya.",
    category: "Berita",
    date: "27 Oktober 2026",
    author: "Tim Jaringan",
    readingTime: 3,
    cover: "signal",
    content: [
      {
        type: "paragraph",
        text: "Yellow Fiber mengoperasikan point of presence (POP) baru di Surabaya Timur. Fasilitas ini menjadi titik distribusi untuk kawasan Rungkut, Gunung Anyar, dan sekitarnya."
      },
      {
        type: "paragraph",
        text: "Dengan POP yang lebih dekat, perangkat pelanggan terhubung ke jaringan melalui jalur yang lebih pendek. Dampaknya terasa pada respons yang lebih cepat, terutama untuk video conference, cloud storage, dan layanan real-time."
      },
      {
        type: "heading",
        text: "Yang berubah untuk pelanggan"
      },
      {
        type: "list",
        items: [
          "Latency lebih rendah ke layanan yang berada di Jakarta dan Singapura.",
          "Kapasitas uplink lebih besar untuk jam sibuk malam.",
          "Waktu respons teknisi lebih singkat di area sekitar POP.",
          "Jalur redundan untuk mengurangi risiko gangguan."
        ]
      }
    ]
  },
  {
    slug: "yellow-fiber-berbagi-di-papua",
    title: "Program internet komunitas menyapa sekolah di Papua",
    excerpt:
      "Kolaborasi dengan komunitas lokal menghadirkan akses internet untuk ruang belajar dan perpustakaan digital.",
    category: "Acara",
    date: "19 Oktober 2026",
    author: "Yellow Fiber Community",
    readingTime: 4,
    cover: "dawn",
    content: [
      {
        type: "paragraph",
        text: "Yellow Fiber bersama komunitas lokal mengadakan program internet komunitas di dua sekolah di Papua. Program ini menyediakan koneksi internet, perangkat jaringan, dan pelatihan singkat untuk pengelola laboratorium."
      },
      {
        type: "heading",
        text: "Belajar tanpa batas ruang"
      },
      {
        type: "paragraph",
        text: "Akses internet membuka kesempatan untuk mengikuti kelas daring, mengakses perpustakaan digital, dan berbagi materi antar sekolah. Tim memasang jaringan yang mudah dirawat dan menyiapkan panduan penggunaan yang sederhana."
      },
      {
        type: "quote",
        text: "Teknologi terasa berguna ketika ia membuka pilihan baru bagi orang-orang yang sebelumnya tidak punya akses.",
        attribution: "Samuel Kogoya, Koordinator Program Komunitas"
      },
      {
        type: "paragraph",
        text: "Program akan dilanjutkan pada semester berikutnya dengan fokus pada pelatihan guru dan perawatan perangkat secara mandiri."
      }
    ]
  },
  {
    slug: "tips-rumah-wifi-stabil",
    title: "Lima kebiasaan kecil yang membuat WiFi rumah lebih stabil",
    excerpt:
      "Dari posisi router sampai pemilihan channel, ini langkah sederhana yang bisa Anda coba sendiri.",
    category: "Pengumuman",
    date: "10 Oktober 2026",
    author: "Tim Dukungan",
    readingTime: 4,
    cover: "city",
    content: [
      {
        type: "paragraph",
        text: "Sebagian besar keluhan WiFi lambat bukan berasal dari koneksi fiber, melainkan dari penempatan dan pengaturan jaringan di rumah. Beberapa perubahan kecil sering cukup untuk membuat perbedaan yang terasa."
      },
      {
        type: "heading",
        text: "Mulai dari posisi router"
      },
      {
        type: "list",
        items: [
          "Letakkan router di tempat terbuka, bukan di dalam lemari atau di balik TV.",
          "Jauhkan router dari microwave, kabel listrik tebal, dan cermin besar.",
          "Arahkan antena secara tegak untuk sebaran sinyal yang lebih merata.",
          "Gunakan mesh jika rumah memiliki lebih dari satu lantai.",
          "Pilih channel 5 GHz untuk perangkat yang dekat dengan router."
        ]
      },
      {
        type: "paragraph",
        text: "Jika kendala masih berlanjut, tim dukungan dapat membantu memeriksa kualitas sinyal dan konfigurasi perangkat dari jarak jauh. Buka halaman Pusat Kontak untuk memilih kanal bantuan yang paling nyaman."
      }
    ]
  }
];

export const featuredNews = news.find((article) => article.featured) ?? news[0];

export function getNewsBySlug(slug: string) {
  return news.find((article) => article.slug === slug) ?? null;
}
