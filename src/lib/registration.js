import { EVENT, GENDERS, JERSEY_SIZES, LONG_SLEEVE_FEE, PACKAGES, SLEEVES } from "../config/event";

export const formatRupiah = (n) =>
  "Rp" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

export const getPackage = (id) => PACKAGES.find((p) => p.id === id);

/**
 * Tagihan: harga paket + LONG_SLEEVE_FEE untuk setiap pelari yang memilih lengan panjang.
 * Rumusnya sama dengan tagihan() di registrasi.gs; server menghitung sendiri, website
 * hanya menampilkannya.
 */
export const getBill = (peserta, paketId) => {
  const pkg = getPackage(paketId);
  const longSleeves = peserta.slice(0, pkg.people).filter((p) => p.lengan === "Panjang").length;
  const extra = longSleeves * LONG_SLEEVE_FEE;
  return { pkg, longSleeves, extra, total: pkg.price + extra };
};

/**
 * Hanya peserta pertama (pendaftar) yang dimintai NIK & tanggal lahir. Peserta ke-2
 * sampai ke-4 pada paket Couple/Family cukup nama, jenis kelamin, dan ukuran jersey
 * (permintaan Rafi 15 Des 2026). Aturan yang sama dipakai periksa() di registrasi.gs.
 */
export const needsIdentity = (index) => index === 0;

/**
 * Isian per peserta, mengikuti Google Form RFN. `tglLahir` berbentuk "DD-MM-YYYY".
 * `nik` & `tglLahir` tetap ada di sini untuk peserta mana pun, tapi hanya ditanyakan,
 * diperiksa, dan dikirim untuk peserta pertama (lihat needsIdentity).
 */
export const emptyParticipant = () => ({
  nama: "",
  nik: "",
  tglLahir: "",
  gender: "",
  ukuran: "",
  lengan: "", // "Pendek" | "Panjang"
});

export const emptyForm = () => ({
  peserta: Array.from({ length: Math.max(...PACKAGES.map((p) => p.people)) }, emptyParticipant),
  whatsapp: "",
  email: "",
  alamat: "",
  daruratNama: "",
  daruratHp: "",
  daruratHubungan: "",
  club: "",
  bukti: null, // hasil prepareBukti(): { nama, tipe, ukuran, data, preview }
  pernyataan: false,
  setuju: false,
});

/**
 * Bagian-bagian form, seperti "Bagian 1 dari 4" di Google Form. Setiap peserta
 * mendapat bagiannya sendiri, jadi paket Family punya 7 bagian.
 */
export const getSteps = (paketId) => {
  const { people } = getPackage(paketId);
  return [
    { id: "paket", title: "Pilih paket" },
    ...Array.from({ length: people }, (_, i) => ({
      id: `peserta.${i}`,
      title: people > 1 ? `Data peserta ${i + 1}` : "Data peserta",
    })),
    { id: "kontak", title: "Kontak & darurat" },
    { id: "bayar", title: "Pembayaran" },
    { id: "kirim", title: "Periksa & kirim" },
  ];
};

const STEP_FIELDS = {
  kontak: ["whatsapp", "email", "alamat", "daruratNama", "daruratHp", "daruratHubungan", "club"],
  bayar: ["bukti"],
  kirim: ["pernyataan", "setuju"],
};

/** Error milik satu bagian saja, dipakai saat menekan "Berikutnya". */
export const errorsForStep = (errors, stepId) =>
  Object.fromEntries(
    Object.entries(errors).filter(([key]) =>
      stepId.startsWith("peserta.")
        ? key.startsWith(`${stepId}.`)
        : (STEP_FIELDS[stepId] || []).includes(key)
    )
  );

/**
 * 0812-xxx, 62812xxx, dan +62 812 xxx semuanya menjadi 0812xxx. Nomor luar negeri
 * (mis. peserta dari Malaysia) tetap memakai kode negaranya: +60xxx.
 */
export const normalizePhone = (value) =>
  value.replace(/[^\d+]/g, "").replace(/^\+?62/, "0");

/** NIK hanya angka; spasi atau titik dari hasil salin KTP dibuang. */
export const normalizeNik = (value) => value.replace(/\D/g, "").slice(0, 16);

/**
 * Merapikan ketikan tanggal lahir menjadi DD-MM-YYYY: "17081995" → "17-08-1995",
 * "7-8-1995" → "07-08-1995". Tanda pisah baru ditambahkan saat angka berikutnya
 * diketik, jadi tombol hapus tetap bekerja seperti biasa.
 */
export const formatBirthInput = (value) => {
  const iso = /^\s*(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})\s*$/.exec(value);
  if (iso) return `${iso[3].padStart(2, "0")}-${iso[2].padStart(2, "0")}-${iso[1]}`;

  const max = [2, 2, 4];
  let out = "";
  let group = "";
  let part = 0; // 0 = tanggal, 1 = bulan, 2 = tahun
  for (const ch of value) {
    if (/\d/.test(ch)) {
      if (group.length === max[part]) {
        if (part === 2) break;
        out += group + "-";
        part += 1;
        group = "";
      }
      group += ch;
    } else if (/[-/. ]/.test(ch) && group && part < 2) {
      // Pemisah yang diketik sendiri menutup tanggal/bulan satu angka: 7- → 07-
      out += group.padStart(2, "0") + "-";
      part += 1;
      group = "";
    }
  }
  return out + group;
};

/** "17-08-1995" → { y: 1995, m: 8, d: 17 }, atau null kalau tanggalnya tidak ada atau tidak masuk akal. */
export const parseBirthDate = (text, now = new Date()) => {
  const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec(text);
  if (!match) return null;
  const [d, m, y] = match.slice(1).map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) return null;
  if (y < 1920 || date > now) return null;
  return { y, m, d };
};

/** Usia dalam tahun penuh pada hari lomba. Rumusnya sama dengan usiaSaatLomba() di registrasi.gs. */
export const ageOnEventDay = ({ y, m, d }) => {
  const [ey, em, ed] = EVENT.isoDate.split("-").map(Number);
  return ey - y - (em < m || (em === m && ed < d) ? 1 : 0);
};

const isPhone = (value) => /^(08\d{7,11}|\+\d{9,15})$/.test(normalizePhone(value));
const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

/**
 * Error per isian; key peserta berbentuk "peserta.0.nama". Objek kosong = valid.
 * Aturan yang sama diperiksa ulang di periksa() pada registrasi.gs.
 */
export const validateRegistration = (form, paketId, now = new Date()) => {
  const errors = {};
  const peserta = form.peserta.slice(0, getPackage(paketId).people);

  peserta.forEach((p, i) => {
    const key = (k) => `peserta.${i}.${k}`;
    if (p.nama.trim().length < 3) errors[key("nama")] = "Isi nama lengkap (minimal 3 huruf).";

    if (needsIdentity(i)) {
      if (!p.nik) errors[key("nik")] = "Isi NIK dari KTP atau Kartu Keluarga.";
      else if (p.nik.length !== 16) errors[key("nik")] = `NIK harus 16 angka, sekarang ${p.nik.length}.`;

      if (!p.tglLahir) errors[key("tglLahir")] = "Isi tanggal lahir, contoh 07-08-1995.";
      else if (!/^\d{2}-\d{2}-\d{4}$/.test(p.tglLahir))
        errors[key("tglLahir")] = "Tulis lengkap tanggal-bulan-tahun, contoh 07-08-1995.";
      else if (!parseBirthDate(p.tglLahir, now))
        errors[key("tglLahir")] = "Tanggal lahir ini tidak ada. Periksa lagi.";
    }

    if (!GENDERS.includes(p.gender)) errors[key("gender")] = "Pilih jenis kelamin.";
    if (!JERSEY_SIZES.includes(p.ukuran)) errors[key("ukuran")] = "Pilih ukuran jersey.";
    if (!SLEEVES.includes(p.lengan)) errors[key("lengan")] = "Pilih lengan pendek atau lengan panjang.";
  });

  if (!isPhone(form.whatsapp)) errors.whatsapp = "Isi nomor WhatsApp yang aktif, contoh 081234567890.";
  if (!isEmail(form.email))
    errors.email = form.email.trim() ? "Periksa lagi penulisan email." : "Isi alamat email.";
  if (form.alamat.trim().length < 5) errors.alamat = "Isi alamat domisili.";
  if (form.daruratNama.trim().length < 3) errors.daruratNama = "Isi nama kontak darurat.";
  if (!isPhone(form.daruratHp)) errors.daruratHp = "Isi nomor kontak darurat, contoh 081234567890.";
  else if (normalizePhone(form.daruratHp) === normalizePhone(form.whatsapp))
    errors.daruratHp = "Isi nomor orang lain, bukan nomor WhatsApp pendaftar.";
  if (form.daruratHubungan.trim().length < 2)
    errors.daruratHubungan = "Isi hubungannya, misalnya Ibu, Suami, atau Kakak.";
  if (!form.bukti) errors.bukti = "Unggah foto atau screenshot bukti transfer.";
  if (!form.pernyataan) errors.pernyataan = "Centang pernyataan ini untuk melanjutkan.";
  if (!form.setuju) errors.setuju = "Centang persetujuan ini untuk melanjutkan.";
  return errors;
};

/**
 * Bukti transfer. Jenis & batas ukuran ini sama dengan BUKTI_TIPE & BUKTI_MAKS_BYTE di
 * registrasi.gs (dijaga registrasi.test.js). Foto besar dikecilkan dulu di browser
 * supaya cepat terkirim lewat sinyal HP.
 */
export const BUKTI_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif", "application/pdf"];
export const BUKTI_MAX_BYTES = 5 * 1024 * 1024;
const SHRINK_ABOVE_BYTES = 1024 * 1024;
const SHRINK_MAX_SIDE = 2000; // tulisan di screenshot m-banking tetap terbaca

const EXT_TYPES = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", heic: "image/heic", heif: "image/heif", pdf: "application/pdf" };

const readAsDataUrl = (blob) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });

/** Foto → JPEG dengan sisi terpanjang ≤ 2000 px. null kalau browser tidak sanggup membacanya. */
const shrinkImage = async (file) => {
  if (typeof createImageBitmap !== "function") return null;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, SHRINK_MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.fillStyle = "#fff"; // latar PNG transparan jadi putih, bukan hitam
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close?.();
    return await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
  } catch {
    return null;
  }
};

/**
 * File pilihan peserta → { bukti } siap dikirim, atau { error } untuk ditampilkan.
 * `data` = isi file dalam base64 tanpa awalan "data:...;base64,".
 */
export const prepareBukti = async (file) => {
  const ext = (file.name.split(".").pop() || "").toLowerCase();
  const type = BUKTI_TYPES.includes(file.type) ? file.type : !file.type ? EXT_TYPES[ext] : undefined;
  if (!type) return { error: "Pilih foto atau screenshot (JPG/PNG), atau file PDF." };

  let blob = file;
  let tipe = type;
  if (type.startsWith("image/") && file.size > SHRINK_ABOVE_BYTES) {
    const small = await shrinkImage(file);
    if (small && small.size < file.size) {
      blob = small;
      tipe = "image/jpeg";
    }
  }
  if (blob.size > BUKTI_MAX_BYTES)
    return { error: "File terlalu besar (maksimal 5 MB). Unggah screenshot bukti transfernya saja." };

  const dataUrl = await readAsDataUrl(blob);
  const viewable = ["image/jpeg", "image/png", "image/webp"].includes(tipe);
  return {
    bukti: {
      nama: file.name,
      tipe,
      ukuran: blob.size,
      data: dataUrl.slice(dataUrl.indexOf(",") + 1),
      preview: viewable ? dataUrl : null,
    },
  };
};

/** Harga tidak dikirim: server menghitungnya sendiri dari paket. Begitu juga usia. */
export const buildPayload = (form, paketId) => ({
  paket: paketId,
  peserta: form.peserta.slice(0, getPackage(paketId).people).map((p, i) => ({
    nama: p.nama.trim(),
    // Peserta ke-2 ke atas sengaja tanpa NIK & tanggal lahir (needsIdentity).
    ...(needsIdentity(i)
      ? { nik: p.nik, tanggalLahir: p.tglLahir.split("-").reverse().join("-") }
      : null),
    gender: p.gender,
    ukuran: p.ukuran,
    lengan: p.lengan,
  })),
  whatsapp: normalizePhone(form.whatsapp),
  email: form.email.trim(),
  alamat: form.alamat.trim(),
  daruratNama: form.daruratNama.trim(),
  daruratHp: normalizePhone(form.daruratHp),
  daruratHubungan: form.daruratHubungan.trim(),
  club: form.club.trim(),
  bukti: form.bukti && { tipe: form.bukti.tipe, data: form.bukti.data },
  pernyataan: form.pernyataan,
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
  // Lebih longgar dari biasanya: bukti transfer ikut terkirim, dan sinyal HP bisa lambat.
  const timer = setTimeout(() => controller.abort(), 90000);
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
