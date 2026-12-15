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

/** `people` = jumlah peserta dalam satu paket; form menampilkan isian sebanyak itu. */
export const PACKAGES = [
  { id: "family", label: "Family", people: 4, price: 600000 },
  { id: "couple", label: "Couple", people: 2, price: 310000 },
  { id: "single", label: "Single", people: 1, price: 160000 },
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
 * Dewasa unisex. 3 Des 2026: M, L, XL seperti RFN 2026. 15 Des 2026: S ditambahkan
 * (Rafi: "seperti Run For Nation, bisa dari S"), sama dengan jersey RFN Virtual Run.
 */
export const JERSEY_SIZES = ["S", "M", "L", "XL"];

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
