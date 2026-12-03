/**
 * Seru-Seru RUN: menerima pendaftaran dari website dan menulisnya ke Spreadsheet.
 *
 * CARA PASANG (sekali saja, ±5 menit):
 *  1. Buka https://sheets.new, beri nama mis. "Pendaftaran Seru-Seru RUN".
 *  2. Menu Ekstensi (Extensions) → Apps Script. Hapus isi editor, tempel seluruh
 *     file ini, lalu Simpan.
 *  3. Pilih fungsi "siapkanSheet" di toolbar → Jalankan (Run) → izinkan akses.
 *     Kalau muncul "Google belum memverifikasi aplikasi ini": Lanjutan (Advanced) →
 *     Buka proyek. Itu wajar untuk script buatan sendiri.
 *     Tab "Peserta" beserta judul kolomnya akan muncul di Spreadsheet.
 *  4. Terapkan (Deploy) → Deployment baru (New deployment) → Aplikasi web (Web app):
 *       Jalankan sebagai (Execute as)         : Saya (Me)
 *       Yang memiliki akses (Who has access)  : Siapa saja (Anyone)
 *     Bukan "Siapa saja yang memiliki Akun Google": peserta akan diminta login.
 *  5. Salin URL berakhiran /exec. Buka di jendela samaran; harus muncul
 *     "Pendaftaran Seru-Seru RUN aktif."
 *  6. Tempel URL itu ke REGISTRATION_ENDPOINT di src/config/event.js, jalankan
 *     `npm run dev`, kirim satu pendaftaran uji, lalu cek barisnya di tab "Peserta".
 *
 * MENGUBAH KODE INI NANTI: Terapkan → Kelola deployment (Manage deployments) →
 * Edit → Versi baru. Jangan "Deployment baru", karena URL-nya ikut berganti.
 *
 * MERAPIKAN SHEET: boleh mengurutkan, memfilter, dan menambah kolom di sebelah KANAN.
 * Jangan menyisipkan atau memindah 14 kolom pertama; script menulis berdasarkan urutan.
 *
 * KEAMANAN: Spreadsheet ini berisi data pribadi. JANGAN "Publikasikan ke web" dan
 * JANGAN dibagikan ke "siapa saja yang memiliki link". Yang publik hanya pintu masuk
 * datanya (doPost); script ini tidak pernah mengirim isi sheet keluar.
 */

const NAMA_TAB = "Peserta";

// Harus sama dengan PACKAGES & JERSEY_SIZES di src/config/event.js.
const PAKET = {
  single: { label: "Single", people: 1, price: 160000 },
  couple: { label: "Couple", people: 2, price: 310000 },
  family: { label: "Family", people: 4, price: 600000 },
};
const UKURAN = ["M", "L", "XL"];

// Satu baris = satu peserta. Tagihan & status hanya di baris pertama tiap kode,
// jadi kolom "Total Tagihan" bisa langsung dijumlahkan.
const KOLOM = [
  "Waktu Daftar", "Kode", "Paket", "Total Tagihan", "Status Bayar",
  "Peserta Ke", "Nama Lengkap", "Kategori", "Usia", "Ukuran Jersey",
  "WhatsApp", "Email", "Kontak Darurat", "HP Darurat",
];

/** Jalankan sekali dari editor: membuat tab dan mengingat Spreadsheet ini untuk doPost. */
function siapkanSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  PropertiesService.getScriptProperties().setProperty("SPREADSHEET_ID", ss.getId());
  ambilTab(ss);
}

function ambilTab(ss) {
  const sheet = ss.getSheetByName(NAMA_TAB) || ss.insertSheet(NAMA_TAB);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, KOLOM.length).setValues([KOLOM]).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Untuk mengecek deployment lewat browser. Sengaja tidak membaca isi sheet. */
function doGet() {
  return ContentService.createTextOutput("Pendaftaran Seru-Seru RUN aktif.");
}

function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return jawab({ ok: false, error: "Data tidak terbaca." });
  }

  const salah = periksa(data);
  if (salah) return jawab({ ok: false, error: salah });

  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
    const id = PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID");
    const sheet = ambilTab(id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet());

    // Kirim ulang setelah koneksi putus memakai kode yang sama: jangan dicatat dua kali.
    const sudahAda = sheet.getRange("B:B").createTextFinder(data.kode).matchEntireCell(true).findNext();
    if (!sudahAda) {
      const baris = buatBaris(data, new Date());
      const mulai = sheet.getLastRow() + 1;
      // Sheet baru hanya punya 1.000 baris dan getRange() error di luar itu.
      const kurang = mulai + baris.length - 1 - sheet.getMaxRows();
      if (kurang > 0) sheet.insertRowsAfter(sheet.getMaxRows(), kurang);
      sheet.getRange(mulai, 1, baris.length, KOLOM.length).setValues(baris);
      SpreadsheetApp.flush();
    }
    return jawab({ ok: true, kode: data.kode });
  } catch (err) {
    console.error(err);
    return jawab({ ok: false, error: "Server sedang sibuk. Coba kirim lagi." });
  } finally {
    lock.releaseLock();
  }
}

/** Pemeriksaan ulang di server. Mengembalikan pesan error, atau "" kalau valid. */
function periksa(d) {
  const teks = (v, min, max) => typeof v === "string" && v.trim().length >= min && v.length <= max;
  const hp = (v) => typeof v === "string" && /^(08\d{7,11}|\+\d{9,15})$/.test(v);

  if (!d || !/^SSR-[A-Z2-9]{6}$/.test(d.kode)) return "Kode pendaftaran tidak valid.";
  if (!Object.prototype.hasOwnProperty.call(PAKET, d.paket)) return "Paket tidak dikenal.";
  if (!Array.isArray(d.peserta) || d.peserta.length !== PAKET[d.paket].people) return "Jumlah peserta tidak sesuai paket.";
  for (const p of d.peserta) {
    if (!p || !teks(p.nama, 3, 100)) return "Nama peserta belum benar.";
    if (["Putra", "Putri"].indexOf(p.gender) < 0) return "Kategori putra/putri belum dipilih.";
    if (!Number.isInteger(p.usia) || p.usia < 1 || p.usia > 99) return "Usia peserta belum benar.";
    if (UKURAN.indexOf(p.ukuran) < 0) return "Ukuran jersey tidak tersedia.";
  }
  if (!hp(d.whatsapp)) return "Nomor WhatsApp belum benar.";
  if (!teks(d.email, 0, 120)) return "Email belum benar.";
  if (!teks(d.daruratNama, 3, 100) || !hp(d.daruratHp)) return "Kontak darurat belum benar.";
  if (d.setuju !== true) return "Persetujuan penggunaan data belum dicentang.";
  return "";
}

function buatBaris(d, waktu) {
  const paket = PAKET[d.paket];
  return d.peserta.map((p, i) => [
    waktu, d.kode, paket.label, i === 0 ? paket.price : "", i === 0 ? "Belum bayar" : "",
    i + 1, aman(p.nama), p.gender, p.usia, p.ukuran,
    aman(d.whatsapp), aman(d.email), aman(d.daruratNama), aman(d.daruratHp),
  ]);
}

/** Apostrof di depan = teks biasa: angka 0 di depan nomor HP tetap ada dan "=..." tidak jadi rumus. */
function aman(v) {
  return v ? "'" + v.trim() : "";
}

function jawab(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
