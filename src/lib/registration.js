import { GENDERS, JERSEY_SIZES, PACKAGES } from "../config/event";

export const formatRupiah = (n) =>
  "Rp" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

export const getPackage = (id) => PACKAGES.find((p) => p.id === id);

export const emptyParticipant = () => ({ nama: "", gender: "", usia: "", ukuran: "" });

export const emptyForm = () => ({
  peserta: Array.from({ length: Math.max(...PACKAGES.map((p) => p.people)) }, emptyParticipant),
  whatsapp: "",
  email: "",
  daruratNama: "",
  daruratHp: "",
  setuju: false,
});

/**
 * 0812-xxx, 62812xxx, dan +62 812 xxx semuanya menjadi 0812xxx. Nomor luar negeri
 * (mis. peserta dari Malaysia) tetap memakai kode negaranya: +60xxx.
 */
export const normalizePhone = (value) =>
  value.replace(/[^\d+]/g, "").replace(/^\+?62/, "0");

const isPhone = (value) => /^(08\d{7,11}|\+\d{9,15})$/.test(normalizePhone(value));
const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

/** Error per field; key peserta berbentuk "peserta.0.nama". Objek kosong = valid. */
export const validateRegistration = (form, paketId) => {
  const errors = {};
  form.peserta.slice(0, getPackage(paketId).people).forEach((p, i) => {
    const usia = Number(p.usia);
    if (p.nama.trim().length < 3) errors[`peserta.${i}.nama`] = "Isi nama lengkap (minimal 3 huruf).";
    if (!GENDERS.includes(p.gender)) errors[`peserta.${i}.gender`] = "Pilih putra atau putri.";
    if (!Number.isInteger(usia) || usia < 1 || usia > 99) errors[`peserta.${i}.usia`] = "Isi usia dalam angka.";
    if (!JERSEY_SIZES.includes(p.ukuran)) errors[`peserta.${i}.ukuran`] = "Pilih ukuran jersey.";
  });
  if (!isPhone(form.whatsapp)) errors.whatsapp = "Isi nomor WhatsApp yang aktif, contoh 081234567890.";
  if (form.email.trim() && !isEmail(form.email)) errors.email = "Periksa lagi penulisan email.";
  if (form.daruratNama.trim().length < 3) errors.daruratNama = "Isi nama kontak darurat.";
  if (!isPhone(form.daruratHp)) errors.daruratHp = "Isi nomor kontak darurat, contoh 081234567890.";
  if (!form.setuju) errors.setuju = "Centang persetujuan untuk melanjutkan.";
  return errors;
};

/** Harga tidak dikirim: server menghitungnya sendiri dari paket. */
export const buildPayload = (form, paketId) => ({
  paket: paketId,
  peserta: form.peserta.slice(0, getPackage(paketId).people).map((p) => ({
    nama: p.nama.trim(),
    gender: p.gender,
    usia: Number(p.usia),
    ukuran: p.ukuran,
  })),
  whatsapp: normalizePhone(form.whatsapp),
  email: form.email.trim(),
  daruratNama: form.daruratNama.trim(),
  daruratHp: normalizePhone(form.daruratHp),
  setuju: form.setuju,
});

// Tanpa 0/O/1/I supaya kode mudah dibacakan lewat telepon.
const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export const createCode = () =>
  "SSR-" +
  Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => CODE_CHARS[b % 32]).join("");

/**
 * Kirim ke Apps Script dan kembalikan jawabannya: { ok: true } kalau tersimpan,
 * { ok: false, error } kalau ditolak. Melempar error kalau server tidak terjangkau.
 * Body JSON dikirim sebagai text/plain karena Apps Script tidak melayani preflight CORS.
 */
export const submitRegistration = async (endpoint, payload) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 45000);
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
};
