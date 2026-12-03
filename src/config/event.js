/**
 * Data event Seru-Seru RUN: SATU SUMBER KEBENARAN untuk teks, harga, kontak,
 * dan status pendaftaran. Sumber angka: poster "Seru-Seru RUN" (3 Des 2026).
 *
 * Harga & ukuran jersey juga divalidasi ulang di server (apps-script/registrasi.gs).
 * Kalau diubah di sini, ubah juga di sana lalu deploy ulang versinya;
 * registrasi.test.js gagal kalau keduanya berbeda.
 */

/** Saklar pendaftaran. false = form diganti pemberitahuan "ditutup". */
export const IS_REGISTRATION_OPEN = true;

/**
 * URL Web App Google Apps Script (berakhiran /exec). Cara membuatnya ada di
 * apps-script/registrasi.gs. Selama kosong, form tidak ditampilkan dan peserta
 * diarahkan ke WhatsApp, supaya tidak ada yang mengisi data lalu hilang.
 */
export const REGISTRATION_ENDPOINT = "";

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
  date: "4 April 2027",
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

export const BENEFITS = [
  "Jersey eksklusif",
  "Finisher medal",
  "Race bib",
  "Refreshment",
  "Doorprize menarik",
];

/** Dewasa unisex, sama dengan jersey Run For Nation 2026 (keputusan Rafi 3 Des 2026). */
export const JERSEY_SIZES = ["M", "L", "XL"];

export const GENDERS = ["Putra", "Putri"];

export const CONTACTS = [
  { label: "Pendaftaran Mandiri", display: "0853-9366-9366", wa: "6285393669366" },
  { label: "Pendaftaran Group", display: "0812-5072-1792", wa: "6281250721792" },
];

export const waUrl = (contact, text) =>
  `https://wa.me/${contact.wa}?text=${encodeURIComponent(text)}`;
