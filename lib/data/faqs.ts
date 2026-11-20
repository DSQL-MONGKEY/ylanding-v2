import type { FaqItem } from "@/lib/types";

export const faqCategories = ["Semua", "Pemasangan", "Tagihan", "Teknis", "Akun"] as const;

export type FaqCategory = (typeof faqCategories)[number];

export const faqs: FaqItem[] = [
  {
    id: "cek-ketersediaan",
    category: "Pemasangan",
    question: "Bagaimana cara mengetahui Yellow Fiber tersedia di alamat saya?",
    answer:
      "Masukkan provinsi dan kota/kabupaten pada fitur Cek Lokasi di halaman utama. Hasilnya akan menunjukkan paket dan harga yang tersedia. Untuk kepastian jalur ke rumah, tim kami melakukan survei singkat sebelum instalasi."
  },
  {
    id: "lama-instalasi",
    category: "Pemasangan",
    question: "Berapa lama proses instalasi setelah pendaftaran?",
    answer:
      "Setelah pendaftaran dan survei, instalasi biasanya selesai dalam 2–4 hari kerja. Waktu dapat berbeda tergantung antrean di area Anda dan kebutuhan jalur fiber."
  },
  {
    id: "biaya-instalasi",
    category: "Pemasangan",
    question: "Apakah ada biaya instalasi?",
    answer:
      "Instalasi gratis untuk area yang sudah tercover dan selama masa promo berlaku. Jika diperlukan jalur tambahan di luar standar, tim akan menjelaskan biayanya sebelum pekerjaan dimulai."
  },
  {
    id: "pindah-alamat",
    category: "Pemasangan",
    question: "Bisakah saya memindahkan layanan ke alamat baru?",
    answer:
      "Bisa, selama alamat baru berada di area jangkauan Yellow Fiber. Ajukan permintaan melalui Pusat Kontak minimal tujuh hari sebelum tanggal pindah agar tim dapat menjadwalkan survei."
  },
  {
    id: "metode-bayar",
    category: "Tagihan",
    question: "Metode pembayaran apa saja yang tersedia?",
    answer:
      "Tagihan dapat dibayar melalui transfer bank, virtual account, QRIS, dompet digital, dan gerai retail yang bekerja sama. Detail nomor pembayaran tersedia di halaman Dukungan → Pembayaran Tagihan."
  },
  {
    id: "tanggal-jatuh-tempo",
    category: "Tagihan",
    question: "Kapan tanggal jatuh tempo tagihan saya?",
    answer:
      "Tanggal jatuh tempo mengikuti tanggal aktivasi layanan dan tercantum pada setiap tagihan. Anda dapat melihatnya di MyYellowFiber atau melalui pesan pengingat sebelum jatuh tempo."
  },
  {
    id: "tagihan-terlambat",
    category: "Tagihan",
    question: "Apa yang terjadi jika tagihan terlambat dibayar?",
    answer:
      "Layanan dapat dibatasi sementara jika tagihan melewati batas toleransi. Setelah pembayaran dikonfirmasi, layanan biasanya aktif kembali dalam waktu singkat. Hubungi dukungan jika lebih dari satu jam belum aktif."
  },
  {
    id: "ganti-paket",
    category: "Tagihan",
    question: "Apakah saya bisa mengganti paket di tengah periode?",
    answer:
      "Perubahan paket dapat diajukan kapan saja dan akan disesuaikan pada siklus tagihan berikutnya. Untuk upgrade, koneksi dapat aktif lebih cepat setelah konfirmasi pembayaran prorata."
  },
  {
    id: "wifi-lambat",
    category: "Teknis",
    question: "Mengapa WiFi terasa lambat padahal paket saya besar?",
    answer:
      "Penyebab umum adalah posisi router, interferensi sinyal, atau perangkat yang sudah lama. Coba letakkan router di tempat terbuka, gunakan band 5 GHz untuk perangkat dekat, dan restart perangkat. Jika masih lambat, tim kami dapat memeriksa dari jarak jauh."
  },
  {
    id: "upload-simetris",
    category: "Teknis",
    question: "Apakah kecepatan upload sama dengan download?",
    answer:
      "Ya. Yellow Fiber menggunakan koneksi simetris sehingga kecepatan upload mengikuti paket download yang Anda pilih. Ini membantu video call, unggah konten, dan backup cloud."
  },
  {
    id: "router-sendiri",
    category: "Teknis",
    question: "Bolehkah saya menggunakan router sendiri?",
    answer:
      "Boleh. Namun, dukungan teknis untuk perangkat pihak ketiga terbatas pada koneksi dasar. Untuk pengalaman terbaik, gunakan router yang disediakan atau direkomendasikan tim kami."
  },
  {
    id: "gangguan",
    category: "Teknis",
    question: "Apa yang harus dilakukan saat koneksi terputus?",
    answer:
      "Periksa lampu indikator perangkat, pastikan kabel power dan fiber terpasang, lalu lakukan restart. Jika koneksi belum kembali dalam 10 menit, hubungi Pusat Kontak agar tim dapat mengecek status jaringan di area Anda."
  },
  {
    id: "buat-akun",
    category: "Akun",
    question: "Bagaimana cara membuat akun MyYellowFiber?",
    answer:
      "Akun dibuat setelah aktivasi layanan. Anda akan menerima tautan aktivasi melalui email atau SMS terdaftar. Jika belum menerima, ajukan bantuan melalui halaman Manajemen Akun."
  },
  {
    id: "lupa-password",
    category: "Akun",
    question: "Saya lupa kata sandi. Bagaimana cara mengatasinya?",
    answer:
      "Gunakan tautan Lupa kata sandi pada halaman MyYellowFiber. Kode verifikasi dikirim ke email atau nomor telepon terdaftar. Jika data Anda berubah, hubungi dukungan untuk pembaruan."
  },
  {
    id: "ubah-data",
    category: "Akun",
    question: "Bagaimana cara mengubah nomor telepon atau email?",
    answer:
      "Perubahan data dapat diajukan melalui Pusat Kontak dengan verifikasi identitas pemilik akun. Tim akan mengonfirmasi perubahan setelah proses validasi selesai."
  },
  {
    id: "dua-alamat",
    category: "Akun",
    question: "Bisakah satu akun digunakan untuk dua alamat?",
    answer:
      "Satu akun terhubung ke satu alamat layanan. Untuk alamat kedua, Anda perlu mendaftarkan akun terpisah agar tagihan dan dukungan teknis tetap jelas."
  }
];
