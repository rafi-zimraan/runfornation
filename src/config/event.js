/**
 * Data event Seru-Seru RUN: SATU SUMBER KEBENARAN untuk teks, harga, kontak,
 * dan status pendaftaran. Sumber angka: poster "Seru-Seru RUN" (3 Des 2026).
 *
 * Harga & ukuran jersey juga divalidasi ulang di server (apps-script/registrasi.gs).
 * Kalau diubah di sini, ubah juga di sana lalu deploy ulang versinya;
 * registrasi.test.js gagal kalau keduanya berbeda.
 */

/**
 * Saklar pendaftaran. false = form diganti pemberitahuan REGISTRATION_CLOSED_MESSAGE.
 * Dimatikan 7 Des 2026 ("Top up dulu"), dibuka lagi 9 Des 2026; keduanya atas permintaan Rafi.
 */
export const IS_REGISTRATION_OPEN = true;

/**
 * Teks pemberitahuan saat pendaftaran dimatikan (IS_REGISTRATION_OPEN = false).
 * Diubah pemilik acara; jangan ditulis langsung di komponen.
 */
export const REGISTRATION_CLOSED_MESSAGE = "Top up dulu, pendaftaran belum bisa dibuka.";

/**
 * URL Web App Google Apps Script (berakhiran /exec). Cara membuatnya ada di
 * apps-script/registrasi.gs. Selama kosong, form tidak ditampilkan dan peserta
 * diarahkan ke WhatsApp, supaya tidak ada yang mengisi data lalu hilang.
 */
export const REGISTRATION_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbz_kDh_M2yW1UuzynCP_15nOQ_7SPiNZUdhUqR6rhu2HvdEOYQ1lbHH7mZWnUUUcqR2/exec";

/**
 * Rekening transfer. Dikonfirmasi Rafi 3 Des 2026: sama dengan Run For Nation.
 * Diisi null kalau rekening belum pasti: peserta lalu diarahkan meminta info
 * pembayaran lewat WhatsApp, dan tombol "Kirim Bukti Transfer" disembunyikan.
 */
export const PAYMENT = { bank: "BSI", rekening: "2024232215", atasNama: "Yahya Organizer" };

export const EVENT = {
  name: "Seru-Seru RUN",
  tagline: "Run, Smile, Repeat",
  distance: "5KM",
  date: "25 April 2027",
  /** Tanggal yang sama untuk hitung mundur dan nama hari (WIB). */
  isoDate: "2027-04-25",
  location: "Halaman Ismuhu Yahya",
  headline: "Bukan Sekadar Lari, Ini Tentang Kebersamaan!",
  intro:
    "Hadir bersama pasangan, keluarga, dan orang-orang tersayang. Nikmati pengalaman berlari yang penuh keseruan, kebahagiaan, dan cerita tak terlupakan.",
};

/**
 * `people` = jumlah peserta dalam satu paket; form menampilkan isian sebanyak itu.
 * `price` = harga yang ditagih sekarang (server menghitung ulang dengan PAKET di registrasi.gs).
 * `normalPrice` = harga normal; selama lebih mahal dari `price`, kartu harga & form menulis
 * PRICE_LABEL lalu mencoret harga normal.
 *
 * 17 Des 2026, dari Rafi (ribu rupiah per orang, Early Bird / normal): Single 165/175,
 * Couple 155/165, Family 150/160. Sebelumnya Single 160.000; Couple & Family tidak berubah.
 * Saat Early Bird selesai: `price` = `normalPrice` di sini DAN di PAKET registrasi.gs.
 */
export const PRICE_LABEL = "Early Bird";
export const PACKAGES = [
  { id: "family", label: "Family", people: 4, price: 600000, normalPrice: 640000 },
  { id: "couple", label: "Couple", people: 2, price: 310000, normalPrice: 330000 },
  { id: "single", label: "Single", people: 1, price: 165000, normalPrice: 175000 },
];

/**
 * `icon` = nama ikon Boxicons (https://boxicons.com). `perRunner` = didapat setiap pelari,
 * jadi kartu harga menulis jumlahnya ("4 jersey eksklusif" untuk Family).
 */
export const BENEFITS = [
  { label: "Jersey eksklusif", icon: "bxs-t-shirt", perRunner: true },
  { label: "Finisher medal", icon: "bxs-medal", perRunner: true },
  { label: "Race bib", icon: "bxs-id-card", perRunner: true },
  { label: "Refreshment", icon: "bxs-droplet" },
  { label: "Doorprize menarik", icon: "bxs-gift" },
];

/**
 * Size chart jersey, disalin persis dari poster "Size Chart Jersey Seru-Seru RUN" (17 Des 2026):
 * nama kelompok, nama ukuran, lebar & panjang baju dalam cm. Posternya tampil di section #size
 * (src/assets/Runners/seru-seru-size-chart.webp); form menampilkan angka yang sama di tombol ukuran.
 * Riwayat: 3 Des 2026 M, L, XL · 15 Des 2026 S, M, L, XL · 17 Des 2026 sesuai poster ini.
 */
export const SIZE_CHART = [
  {
    group: "Dewasa Unisex",
    sizes: [
      { size: "XXS", lebar: 44, panjang: 60 },
      { size: "XS", lebar: 46, panjang: 62 },
      { size: "S", lebar: 48, panjang: 64 },
      { size: "M", lebar: 50, panjang: 66 },
      { size: "L", lebar: 52, panjang: 68 },
      { size: "XL", lebar: 54, panjang: 70 },
      { size: "2XL", lebar: 58, panjang: 75 },
      { size: "3XL", lebar: 60, panjang: 78 },
    ],
  },
  {
    group: "Ukuran Anak-anak",
    sizes: [
      { size: "S KIDS", lebar: 33, panjang: 42 },
      { size: "M KIDS", lebar: 37, panjang: 47 },
      { size: "L KIDS", lebar: 41, panjang: 53 },
      { size: "XL KIDS", lebar: 44, panjang: 58 },
    ],
  },
];

/** Catatan di bawah tabel poster. */
export const SIZE_CHART_NOTE = "Satuan: cm | Toleransi ukuran ±2 cm";

/** Semua nama ukuran, urut seperti poster. Server memeriksa daftar yang sama (UKURAN di registrasi.gs). */
export const JERSEY_SIZES = SIZE_CHART.flatMap((g) => g.sizes.map((s) => s.size));

/**
 * Jenis lengan jersey, dipilih per pelari. Lengan panjang menambah LONG_SLEEVE_FEE per
 * jersey ke total transfer (permintaan Rafi 15 Des 2026). Server menghitung ulang
 * totalnya sendiri: LENGAN & BIAYA_LENGAN_PANJANG di registrasi.gs harus sama.
 */
export const SLEEVES = ["Pendek", "Panjang"];
export const LONG_SLEEVE_FEE = 10000;

/** Pilihan jenis kelamin, mengikuti Google Form Run For Nation 2026. Juga diperiksa di registrasi.gs. */
export const GENDERS = ["Laki-laki", "Perempuan"];

/**
 * Teks yang dicentang pendaftar di bagian terakhir form. Form RFN punya pertanyaan
 * "Pernyataan Tanggung Jawab Peserta", tapi teks aslinya tidak tersimpan. Ini versi
 * sementara (3 Des 2026): minta panitia memeriksa sebelum pendaftaran dibuka.
 */
export const PARTICIPANT_STATEMENT = `Saya menyatakan semua peserta yang saya daftarkan dalam kondisi sehat dan siap berlari ${EVENT.distance}, ikut atas kemauan sendiri, dan akan mengikuti arahan panitia selama acara.`;

/**
 * Link undangan grup WhatsApp peserta (https://chat.whatsapp.com/...), ditampilkan di halaman
 * sukses setelah pendaftaran tersimpan. Kosong = tombol grup tidak tampil. Grup "Peserta Seru-Seru
 * RUN 2027" dibuat Rafi 16 Des 2026. Link ini ikut tertulis di kode website yang bisa dibaca siapa
 * saja, jadi setelan grup "Require admin approval" harus On supaya admin bisa mencocokkan dengan
 * pendaftar.
 */
export const PARTICIPANT_GROUP_URL = "https://chat.whatsapp.com/BheWOrxG3YrKcxKiUpd8t8";

export const CONTACTS = [
  { label: "Pendaftaran Mandiri", display: "0853-9366-9366", wa: "6285393669366" },
  { label: "Pendaftaran Group", display: "0812-5072-1792", wa: "6281250721792" },
];

export const waUrl = (contact, text) =>
  `https://wa.me/${contact.wa}?text=${encodeURIComponent(text)}`;
