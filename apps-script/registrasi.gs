/**
 * Seru-Seru RUN: menerima pendaftaran dari website dan menulisnya ke Spreadsheet.
 * Isiannya mengikuti Google Form Run For Nation 2026 (tanggal lahir, alamat, kontak
 * darurat, club lari), satu baris per peserta. Tanggal lahir hanya diminta dari peserta
 * pertama (pendaftar), permintaan Rafi 15 Des 2026. NIK tidak diminta lagi sejak 17 Des
 * 2026: kolom "NIK" tetap ada supaya kolom lain tidak bergeser, tapi selalu dikosongkan,
 * juga kalau website versi lama (cache browser) masih mengirimnya. Setiap pelari memilih lengan
 * pendek atau panjang; lengan panjang menambah BIAYA_LENGAN_PANJANG ke Total Tagihan,
 * dan pilihannya ditulis di kolom terakhir "Lengan Jersey". Foto bukti transfer disimpan
 * di folder Google Drive "Bukti Transfer - Seru-Seru RUN"; link-nya ada di kolom
 * "Bukti Transfer" (ke-20).
 *
 * CARA PASANG (sekali saja, ±5 menit):
 *  1. Buka https://sheets.new, beri nama mis. "Pendaftaran Seru-Seru RUN".
 *  2. Menu Ekstensi (Extensions) → Apps Script. Hapus isi editor, tempel seluruh
 *     file ini, lalu Simpan.
 *  3. Pilih fungsi "siapkanSheet" di toolbar → Jalankan (Run) → izinkan akses
 *     (Spreadsheet + Google Drive, untuk menyimpan bukti transfer).
 *     Kalau muncul "Google belum memverifikasi aplikasi ini": Lanjutan (Advanced) →
 *     Buka proyek. Itu wajar untuk script buatan sendiri.
 *     Tab "Peserta" beserta judul kolomnya muncul di Spreadsheet, dan folder
 *     "Bukti Transfer - Seru-Seru RUN" muncul di folder Drive yang sama dengan
 *     Spreadsheet ini.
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
 * Jangan menyisipkan atau memindah 21 kolom pertama; script menulis berdasarkan urutan.
 * Sheet yang dibuat sebelum 15 Des 2026 hanya punya 20 judul kolom: ketik "Lengan Jersey"
 * di sel U1 (kolom ke-21) sebelum menerbitkan versi ini.
 * Folder bukti transfer boleh dipindah atau diganti nama (script mengingat ID-nya),
 * asal tidak dihapus. Kalau terhapus, script membuat folder baru.
 *
 * KEAMANAN: Spreadsheet ini berisi data pribadi (dan NIK dari pendaftaran sebelum 17 Des
 * 2026). JANGAN "Publikasikan ke web" dan JANGAN dibagikan ke "siapa saja yang memiliki
 * link". Begitu juga folder bukti transfer (berisi nama & rekening pengirim). Yang
 * publik hanya pintu masuk datanya (doPost); script ini tidak pernah mengirim isi sheet
 * atau folder keluar.
 */

const NAMA_TAB = "Peserta";

// Harus sama dengan src/config/event.js (PACKAGES, JERSEY_SIZES, SLEEVES,
// LONG_SLEEVE_FEE, GENDERS, EVENT.isoDate). registrasi.test.js gagal kalau berbeda.
const PAKET = {
  single: { label: "Single", people: 1, price: 165000 }, // Early Bird sejak 17 Des 2026
  couple: { label: "Couple", people: 2, price: 310000 },
  family: { label: "Family", people: 4, price: 600000 },
};
// Sesuai poster Size Chart Jersey (17 Des 2026): dewasa unisex, lalu ukuran anak-anak.
const UKURAN = ["XXS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "S KIDS", "M KIDS", "L KIDS", "XL KIDS"];
const LENGAN = ["Pendek", "Panjang"];
const BIAYA_LENGAN_PANJANG = 10000;
const JENIS_KELAMIN = ["Laki-laki", "Perempuan"];
const TANGGAL_LOMBA = "2027-04-25";

// Harus sama dengan BUKTI_TYPES & BUKTI_MAX_BYTES di src/lib/registration.js.
const BUKTI_TIPE = {
  "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp",
  "image/heic": "heic", "image/heif": "heif", "application/pdf": "pdf",
};
const BUKTI_MAKS_BYTE = 5 * 1024 * 1024;
const NAMA_FOLDER = "Bukti Transfer - Seru-Seru RUN";

// Satu baris = satu peserta. Tagihan, status, bukti transfer, tanggal lahir, dan usia hanya
// di baris pertama tiap kode, jadi kolom "Total Tagihan" bisa langsung dijumlahkan.
// Kolom "NIK" sengaja dibiarkan (kosong sejak 17 Des 2026): menghapusnya menggeser kolom lain.
const KOLOM = [
  "Waktu Daftar", "Kode", "Paket", "Total Tagihan", "Status Bayar",
  "Peserta Ke", "Nama Lengkap", "NIK", "Tanggal Lahir", "Usia Saat Lomba",
  "Jenis Kelamin", "Ukuran Jersey",
  "WhatsApp", "Email", "Alamat Domisili",
  "Kontak Darurat", "HP Darurat", "Hubungan Darurat", "Club Lari",
  "Bukti Transfer",
  // Ditambahkan 15 Des 2026 di ujung kanan supaya data lama tidak bergeser.
  "Lengan Jersey",
];

/**
 * Jalankan sekali dari editor: membuat tab & folder bukti transfer, dan mengingat
 * Spreadsheet ini untuk doPost.
 */
function siapkanSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  PropertiesService.getScriptProperties().setProperty("SPREADSHEET_ID", ss.getId());
  ambilTab(ss);
  folderBukti();
}

/**
 * Folder Drive untuk bukti transfer; dibuat sekali di samping Spreadsheet-nya
 * (supaya panitia menemukannya di tempat yang sama), lalu ID-nya diingat.
 */
function folderBukti() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty("FOLDER_ID");
  if (id) {
    try {
      return DriveApp.getFolderById(id);
    } catch (err) {
      console.error("Folder bukti transfer tidak ditemukan, membuat yang baru:", err);
    }
  }
  const ssId = props.getProperty("SPREADSHEET_ID");
  const induk = ssId ? DriveApp.getFileById(ssId).getParents() : null;
  const tempat = induk && induk.hasNext() ? induk.next() : DriveApp.getRootFolder();
  const folder = tempat.createFolder(NAMA_FOLDER);
  props.setProperty("FOLDER_ID", folder.getId());
  return folder;
}

/** Menyimpan bukti transfer sebagai "SSR-XXXXXX - Nama.jpg" dan mengembalikan link-nya. */
function simpanBukti(d) {
  const nama = d.peserta[0].nama.trim().replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ");
  const namaFile = d.kode + " - " + nama + "." + BUKTI_TIPE[d.bukti.tipe];
  const blob = Utilities.newBlob(Utilities.base64Decode(d.bukti.data), d.bukti.tipe, namaFile);
  return folderBukti().createFile(blob).getUrl();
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
      const baris = buatBaris(data, new Date(), simpanBukti(data));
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
  const email = (v) => teks(v, 3, 120) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  if (!d || !/^SSR-[A-Z2-9]{6}$/.test(d.kode)) return "Kode pendaftaran tidak valid.";
  if (!Object.prototype.hasOwnProperty.call(PAKET, d.paket)) return "Paket tidak dikenal.";
  if (!Array.isArray(d.peserta) || d.peserta.length !== PAKET[d.paket].people) return "Jumlah peserta tidak sesuai paket.";
  for (let i = 0; i < d.peserta.length; i++) {
    const p = d.peserta[i];
    if (!p || !teks(p.nama, 3, 100)) return "Nama peserta belum benar.";
    // Tanggal lahir hanya dari peserta pertama; peserta berikutnya cukup nama, jenis
    // kelamin, dan jersey (sama dengan needsIdentity() di website). NIK tidak diperiksa.
    if (i === 0 && !lahir(p.tanggalLahir)) return "Tanggal lahir peserta belum benar.";
    if (JENIS_KELAMIN.indexOf(p.gender) < 0) return "Jenis kelamin belum dipilih.";
    if (UKURAN.indexOf(p.ukuran) < 0) return "Ukuran jersey tidak tersedia.";
    // Kiriman dari website versi lama tidak punya `lengan`: dianggap lengan pendek.
    if (p.lengan !== undefined && LENGAN.indexOf(p.lengan) < 0) return "Pilihan lengan jersey tidak tersedia.";
  }
  if (!hp(d.whatsapp)) return "Nomor WhatsApp belum benar.";
  if (!email(d.email)) return "Email belum benar.";
  if (!teks(d.alamat, 5, 300)) return "Alamat domisili belum benar.";
  if (!teks(d.daruratNama, 3, 100) || !hp(d.daruratHp) || !teks(d.daruratHubungan, 2, 50)) return "Kontak darurat belum benar.";
  if (d.daruratHp === d.whatsapp) return "Nomor kontak darurat harus nomor orang lain.";
  if (!teks(d.club, 0, 100)) return "Nama club lari belum benar.";
  const b = d.bukti;
  if (!b || typeof b !== "object" || !Object.prototype.hasOwnProperty.call(BUKTI_TIPE, b.tipe)) return "Bukti transfer belum diunggah.";
  if (typeof b.data !== "string" || !b.data || b.data.length > Math.ceil(BUKTI_MAKS_BYTE / 3) * 4) return "File bukti transfer terlalu besar (maksimal 5 MB).";
  if (b.data.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(b.data)) return "File bukti transfer tidak terbaca.";
  if (d.pernyataan !== true) return "Pernyataan tanggung jawab belum dicentang.";
  if (d.setuju !== true) return "Persetujuan penggunaan data belum dicentang.";
  return "";
}

/** "1995-08-17" → [1995, 8, 17] kalau tanggalnya ada dan masuk akal; selain itu null. */
function lahir(v) {
  const m = typeof v === "string" ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(v) : null;
  if (!m) return null;
  const t = [Number(m[1]), Number(m[2]), Number(m[3])];
  const tanggal = new Date(Date.UTC(t[0], t[1] - 1, t[2]));
  if (tanggal.getUTCFullYear() !== t[0] || tanggal.getUTCMonth() !== t[1] - 1 || tanggal.getUTCDate() !== t[2]) return null;
  if (t[0] < 1920 || tanggal.getTime() > Date.now()) return null;
  return t;
}

/** "Panjang" atau "Pendek"; kiriman tanpa pilihan lengan (website lama) = pendek. */
function lengan(p) {
  return p.lengan === "Panjang" ? "Panjang" : "Pendek";
}

/** Harga paket + biaya setiap lengan panjang. Rumusnya sama dengan getBill() di website. */
function tagihan(d) {
  const panjang = d.peserta.filter(function (p) { return lengan(p) === "Panjang"; }).length;
  return PAKET[d.paket].price + panjang * BIAYA_LENGAN_PANJANG;
}

/** Usia dalam tahun penuh pada hari lomba. Rumusnya sama dengan ageOnEventDay() di website. */
function usiaSaatLomba(t) {
  const lomba = TANGGAL_LOMBA.split("-").map(Number);
  return lomba[0] - t[0] - (lomba[1] < t[1] || (lomba[1] === t[1] && lomba[2] < t[2]) ? 1 : 0);
}

function buatBaris(d, waktu, linkBukti) {
  const paket = PAKET[d.paket];
  const dua = (n) => (n < 10 ? "0" : "") + n;
  return d.peserta.map((p, i) => {
    // Hanya peserta pertama punya tanggal lahir. NIK selalu kosong (tidak diminta sejak
    // 17 Des 2026), walau website versi lama masih mengirimnya.
    const t = i === 0 ? lahir(p.tanggalLahir) : null;
    return [
      waktu, d.kode, paket.label, i === 0 ? tagihan(d) : "", i === 0 ? "Belum dicek" : "",
      i + 1, aman(p.nama), "", t ? aman(dua(t[2]) + "-" + dua(t[1]) + "-" + t[0]) : "", t ? usiaSaatLomba(t) : "",
      p.gender, p.ukuran,
      aman(d.whatsapp), aman(d.email), aman(d.alamat),
      aman(d.daruratNama), aman(d.daruratHp), aman(d.daruratHubungan), aman(d.club),
      i === 0 ? linkBukti : "",
      lengan(p),
    ];
  });
}

/**
 * Apostrof di depan = teks biasa: angka 0 di depan nomor HP tetap ada, NIK 16 angka
 * tidak berubah jadi 6,17E+15, tanggal tidak dibaca ulang, dan "=..." tidak jadi rumus.
 */
function aman(v) {
  return v ? "'" + v.trim() : "";
}

function jawab(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
