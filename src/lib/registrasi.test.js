// Menjalankan apps-script/registrasi.gs dengan Spreadsheet tiruan, supaya aturan
// di server terbukti cocok dengan yang dikirim website.
import { readFileSync } from "node:fs";
import { beforeEach, describe, expect, it } from "vitest";
import { EVENT, GENDERS, JERSEY_SIZES, LONG_SLEEVE_FEE, PACKAGES, SIZE_CHART, SLEEVES } from "../config/event";
import {
  ageOnEventDay,
  BUKTI_MAX_BYTES,
  BUKTI_TYPES,
  buildPayload,
  createCode,
  emptyForm,
  formatBirthInput,
  getBill,
  getSteps,
  needsIdentity,
  normalizePhone,
  parseBirthDate,
  prepareBukti,
  validateRegistration,
} from "./registration";

const source = readFileSync("apps-script/registrasi.gs", "utf8");

let rows, maxRows, activeSpreadsheet, gs, files, folders;

const BUKTI_UJI = { nama: "bukti.png", tipe: "image/png", data: Buffer.from("isi bukti").toString("base64") };

beforeEach(() => {
  rows = [];
  maxRows = 1000;
  files = [];
  folders = [];
  const sheet = {
    getLastRow: () => rows.length,
    getMaxRows: () => maxRows,
    insertRowsAfter: (_, n) => (maxRows += n),
    setFrozenRows() {},
    getRange(row, _col, numRows) {
      // Sama seperti Google Sheets: rentang di luar ukuran sheet adalah error.
      if (typeof row === "number" && row + numRows - 1 > maxRows) throw new Error("di luar dimensi sheet");
      return {
        setValues(values) {
          values.forEach((v, i) => (rows[row - 1 + i] = v));
          return this;
        },
        setFontWeight() {},
        createTextFinder: (text) => ({
          matchEntireCell: () => ({ findNext: () => rows.find((r) => r[1] === text) || null }),
        }),
      };
    },
  };
  const spreadsheet = { getId: () => "ID-UJI", getSheetByName: () => sheet };
  const props = {};
  activeSpreadsheet = spreadsheet;
  const makeFolder = (name, parent = null) => {
    const folder = {
      id: `FOLDER-${folders.length + 1}`,
      name,
      parent,
      getId: () => folder.id,
      createFolder: (child) => makeFolder(child, folder.id),
      createFile(blob) {
        files.push({ folder: folder.id, ...blob });
        return { getUrl: () => `https://drive.google.com/file/d/FILE-${files.length}/view` };
      },
    };
    folders.push(folder);
    return folder;
  };
  const root = { createFolder: (name) => makeFolder(name, "ROOT") };
  // Spreadsheet uji tersimpan di folder panitia "Seru-Seru RUN".
  const panitia = { createFolder: (name) => makeFolder(name, "PANITIA") };
  gs = new Function(
    "SpreadsheetApp", "PropertiesService", "LockService", "ContentService", "console", "DriveApp", "Utilities",
    `${source}; return { siapkanSheet, doPost, PAKET, UKURAN, LENGAN, BIAYA_LENGAN_PANJANG, JENIS_KELAMIN, TANGGAL_LOMBA, KOLOM, BUKTI_TIPE, BUKTI_MAKS_BYTE, NAMA_FOLDER };`
  )(
    {
      getActiveSpreadsheet: () => activeSpreadsheet,
      openById: (id) => (id === "ID-UJI" ? spreadsheet : null),
      flush() {},
    },
    {
      getScriptProperties: () => ({
        setProperty: (k, v) => (props[k] = v),
        getProperty: (k) => props[k] ?? null,
      }),
    },
    { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    { MimeType: {}, createTextOutput: (t) => ({ setMimeType: () => JSON.parse(t) }) },
    { error() {} },
    {
      getRootFolder: () => root,
      getFileById: (id) => {
        const parents = id === "ID-UJI" ? [panitia] : [];
        return { getParents: () => ({ hasNext: () => parents.length > 0, next: () => parents.shift() }) };
      },
      getFolderById(id) {
        const found = folders.find((f) => f.id === id);
        if (!found) throw new Error("folder tidak ada");
        return found;
      },
    },
    {
      base64Decode: (text) => [...Buffer.from(text, "base64")],
      newBlob: (bytes, type, name) => ({ bytes, type, name }),
    }
  );
});

const post = (data) => gs.doPost({ postData: { contents: JSON.stringify(data) } });

/** Isian form yang valid, lalu diubah jadi payload lewat kode website yang asli. */
const valid = (extra, paket = "couple") => {
  const form = {
    ...emptyForm(),
    whatsapp: "0812-3456-7890",
    email: "ani@contoh.id",
    alamat: "Jl. Uji No. 1, Pontianak",
    daruratNama: "Cici Uji",
    daruratHp: "+60 12-345 67890",
    daruratHubungan: "Kakak",
    bukti: { ...BUKTI_UJI, ukuran: 9, preview: "data:image/png;base64,..." },
    pernyataan: true,
    setuju: true,
  };
  ["Ani Uji", "Budi Uji", "Dedi Uji", "Evi Uji"].forEach((nama, i) => {
    form.peserta[i] = {
      nama,
      tglLahir: "17-08-1995",
      gender: "Laki-laki",
      ukuran: "M",
      lengan: "Pendek",
    };
  });
  expect(validateRegistration(form, paket)).toEqual({});
  return { ...buildPayload(form, paket), kode: createCode(), ...extra };
};

/** Satu peserta dari payload, untuk dirusak di test penolakan. */
const pesertaValid = () => valid().peserta[0];

/** Peserta ke-2 dari payload: tanpa tanggal lahir (needsIdentity). */
const pesertaKedua = () => valid().peserta[1];

describe("apps-script/registrasi.gs", () => {
  it("harga, ukuran, pilihan, dan tanggal lomba sama dengan config website", () => {
    // normalPrice hanya untuk tampilan (dicoret); server menagih `price`.
    const web = Object.fromEntries(PACKAGES.map(({ id, normalPrice, ...p }) => [id, p]));
    expect(gs.PAKET).toEqual(web);
    expect(gs.UKURAN).toEqual(JERSEY_SIZES);
    expect(gs.LENGAN).toEqual(SLEEVES);
    expect(gs.BIAYA_LENGAN_PANJANG).toBe(LONG_SLEEVE_FEE);
    expect(gs.JENIS_KELAMIN).toEqual(GENDERS);
    expect(gs.TANGGAL_LOMBA).toBe(EVENT.isoDate);
    expect(Object.keys(gs.BUKTI_TIPE)).toEqual(BUKTI_TYPES);
    expect(gs.BUKTI_MAKS_BYTE).toBe(BUKTI_MAX_BYTES);
  });

  it("menerima kiriman website untuk semua paket", () => {
    PACKAGES.forEach((p) => expect(post(valid({}, p.id))).toMatchObject({ ok: true }));
    expect(rows).toHaveLength(1 + 4 + 2 + 1);
  });

  it("menulis satu baris per peserta, tagihan hanya di baris pertama", () => {
    expect(post(valid()).ok).toBe(true);
    const kolom = (nama) => gs.KOLOM.indexOf(nama);
    const ambil = (r, ...nama) => nama.map((n) => r[kolom(n)]);

    expect(rows.slice(1).map((r) => ambil(r, "Total Tagihan", "Nama Lengkap", "NIK"))).toEqual([
      [310000, "'Ani Uji", ""], // NIK tidak diminta lagi sejak 17 Des 2026
      ["", "'Budi Uji", ""],
    ]);
    // Tanggal lahir & usia juga hanya di baris pertama.
    expect(ambil(rows[2], "Tanggal Lahir", "Usia Saat Lomba", "Jenis Kelamin", "Ukuran Jersey")).toEqual([
      "", "", "Laki-laki", "M",
    ]);
    expect(
      ambil(rows[1], "Tanggal Lahir", "Usia Saat Lomba", "Jenis Kelamin", "Ukuran Jersey")
    ).toEqual(["'17-08-1995", 31, "Laki-laki", "M"]);
    expect(
      ambil(rows[1], "WhatsApp", "Email", "Alamat Domisili", "Kontak Darurat", "HP Darurat", "Hubungan Darurat", "Club Lari")
    ).toEqual(["'081234567890", "'ani@contoh.id", "'Jl. Uji No. 1, Pontianak", "'Cici Uji", "'+601234567890", "'Kakak", ""]);
    expect(rows.slice(1).map((r) => ambil(r, "Status Bayar", "Bukti Transfer"))).toEqual([
      ["Belum dicek", "https://drive.google.com/file/d/FILE-1/view"],
      ["", ""],
    ]);
    expect(rows.slice(1).map((r) => r[gs.KOLOM.indexOf("Lengan Jersey")])).toEqual(["Pendek", "Pendek"]);
    // Kolom baru hanya boleh ditambahkan di ujung kanan: sheet lama sudah berisi data.
    expect(gs.KOLOM.slice(19)).toEqual(["Bukti Transfer", "Lengan Jersey"]);
    rows.forEach((r) => expect(r).toHaveLength(gs.KOLOM.length));
  });

  it("lengan panjang menambah Rp10.000 per jersey ke Total Tagihan, sama dengan hitungan website", () => {
    const tagihan = () => rows.slice(1).map((r) => r[gs.KOLOM.indexOf("Total Tagihan")]);
    const lengan = () => rows.slice(1).map((r) => r[gs.KOLOM.indexOf("Lengan Jersey")]);

    const couple = valid({ peserta: [{ ...pesertaValid(), lengan: "Panjang" }, pesertaKedua()] });
    expect(post(couple).ok).toBe(true);
    expect(tagihan()).toEqual([320000, ""]);
    expect(lengan()).toEqual(["Panjang", "Pendek"]);
    expect(getBill(couple.peserta, "couple")).toMatchObject({ longSleeves: 1, extra: 10000, total: 320000 });

    rows = [];
    const family = valid({}, "family");
    family.peserta.forEach((p) => (p.lengan = "Panjang"));
    expect(post(family).ok).toBe(true);
    expect(tagihan()).toEqual([640000, "", "", ""]);
    expect(getBill(family.peserta, "family").total).toBe(640000);
  });

  it("kiriman website lama tanpa pilihan lengan dianggap lengan pendek", () => {
    const data = valid();
    data.peserta.forEach((p) => delete p.lengan);
    expect(post(data).ok).toBe(true);
    expect(rows[1][gs.KOLOM.indexOf("Total Tagihan")]).toBe(310000);
    expect(rows.slice(1).map((r) => r[gs.KOLOM.indexOf("Lengan Jersey")])).toEqual(["Pendek", "Pendek"]);
  });

  it("ukuran jersey persis seperti poster Size Chart Jersey (17 Des 2026)", () => {
    expect(JERSEY_SIZES).toEqual([
      "XXS", "XS", "S", "M", "L", "XL", "2XL", "3XL", "S KIDS", "M KIDS", "L KIDS", "XL KIDS",
    ]);
    const cm = Object.fromEntries(SIZE_CHART.flatMap((g) => g.sizes.map((s) => [s.size, [s.lebar, s.panjang]])));
    expect(cm).toEqual({
      XXS: [44, 60], XS: [46, 62], S: [48, 64], M: [50, 66], L: [52, 68], XL: [54, 70],
      "2XL": [58, 75], "3XL": [60, 78],
      "S KIDS": [33, 42], "M KIDS": [37, 47], "L KIDS": [41, 53], "XL KIDS": [44, 58],
    });
    expect(SIZE_CHART.map((g) => g.group)).toEqual(["Dewasa Unisex", "Ukuran Anak-anak"]);
  });

  it("harga Early Bird & normal per orang sesuai pesan Rafi 17 Des 2026", () => {
    const perOrang = Object.fromEntries(
      PACKAGES.map((p) => [p.id, [p.price / p.people, p.normalPrice / p.people]])
    );
    expect(perOrang).toEqual({ single: [165000, 175000], couple: [155000, 165000], family: [150000, 160000] });
    expect(post(valid({}, "single")).ok).toBe(true);
    expect(rows[1][gs.KOLOM.indexOf("Total Tagihan")]).toBe(165000);
  });

  it("ukuran dewasa terkecil & terbesar dan ukuran anak diterima", () => {
    const kedua = (ukuran) => ({ ...pesertaKedua(), ukuran });
    expect(post(valid({ peserta: [{ ...pesertaValid(), ukuran: "XXS" }, kedua("S KIDS")] })).ok).toBe(true);
    expect(post(valid({ peserta: [{ ...pesertaValid(), ukuran: "3XL" }, kedua("XL KIDS")] })).ok).toBe(true);
    const ukuran = rows.slice(1).map((r) => r[gs.KOLOM.indexOf("Ukuran Jersey")]);
    expect(ukuran).toEqual(["XXS", "S KIDS", "3XL", "XL KIDS"]);
  });

  it("ukuran S diterima", () => {
    expect(post(valid({ peserta: [{ ...pesertaValid(), ukuran: "S" }, pesertaKedua()] })).ok).toBe(true);
    expect(rows[1][gs.KOLOM.indexOf("Ukuran Jersey")]).toBe("S");
  });

  it("bukti transfer disimpan utuh ke folder Drive, diberi nama kode & nama peserta", () => {
    const data = valid({ peserta: [{ ...pesertaValid(), nama: "Ani/Uji: Satu" }, valid().peserta[1]] });
    expect(post(data).ok).toBe(true);
    expect(folders.map((f) => [f.name, f.parent])).toEqual([[gs.NAMA_FOLDER, "ROOT"]]); // tanpa siapkanSheet
    expect(files).toHaveLength(1);
    expect(files[0]).toMatchObject({ folder: "FOLDER-1", type: "image/png", name: `${data.kode} - Ani Uji Satu.png` });
    expect(Buffer.from(files[0].bytes).toString()).toBe("isi bukti");
  });

  it("usia dihitung server pada hari lomba, bukan dari isian website", () => {
    const p = pesertaValid();
    const usia = () => rows.slice(1).map((r) => r[gs.KOLOM.indexOf("Usia Saat Lomba")]);
    post(valid({ peserta: [{ ...p, tanggalLahir: "2000-04-25" }, pesertaKedua()] }));
    expect(usia()).toEqual([27, ""]); // peserta ke-2 tanpa tanggal lahir
    rows = [];
    post(valid({ peserta: [{ ...p, tanggalLahir: "2000-04-26" }, pesertaKedua()] }));
    expect(usia()).toEqual([26, ""]);
  });

  it("website tidak mengirim NIK; peserta ke-2 ke atas juga tanpa tanggal lahir", () => {
    const data = valid({}, "family");
    expect(data.peserta.map((p) => "nik" in p)).toEqual([false, false, false, false]);
    expect(data.peserta.map((p) => "tanggalLahir" in p)).toEqual([true, false, false, false]);
    expect(post(data).ok).toBe(true);
    const nik = gs.KOLOM.indexOf("NIK");
    expect(nik).toBe(7); // kolom tetap ada supaya kolom sesudahnya tidak bergeser
    expect(rows.slice(1).map((r) => r[nik])).toEqual(["", "", "", ""]);
  });

  it("kiriman website lama (cache browser) yang masih membawa NIK diterima, NIK-nya tidak disimpan", () => {
    const lama = valid();
    lama.peserta[0] = { ...lama.peserta[0], nik: "6171010101900001" };
    expect(post(lama).ok).toBe(true);
    expect(rows[1][gs.KOLOM.indexOf("NIK")]).toBe("");
    expect(rows.flat()).not.toContain("'6171010101900001");
  });

  it("kiriman ulang dengan kode sama tidak dicatat dua kali", () => {
    const data = valid();
    post(data);
    expect(post(data).ok).toBe(true);
    expect(rows).toHaveLength(3);
    expect(files).toHaveLength(1);
  });

  it("setelah siapkanSheet, doPost menemukan Spreadsheet & folder yang sama walau tidak ada yang aktif", () => {
    gs.siapkanSheet();
    expect(folders.map((f) => [f.name, f.parent])).toEqual([[gs.NAMA_FOLDER, "PANITIA"]]); // di samping Spreadsheet
    activeSpreadsheet = null;
    expect(post(valid()).ok).toBe(true);
    expect(post(valid()).ok).toBe(true);
    expect(rows).toHaveLength(5);
    expect(folders).toHaveLength(1);
    expect(files.map((f) => f.folder)).toEqual(["FOLDER-1", "FOLDER-1"]);
  });

  it("tetap menyimpan saat sheet sudah penuh", () => {
    maxRows = 2;
    expect(post(valid({}, "family")).ok).toBe(true);
    expect(rows).toHaveLength(5);
  });

  it("menolak data yang tidak sesuai tanpa menulis apa pun", () => {
    const p = pesertaValid();
    const p2 = pesertaKedua();
    const pertama = (ubah) => ({ peserta: [{ ...p, ...ubah }, p2] });
    const kedua = (ubah) => ({ peserta: [p, { ...p2, ...ubah }] });
    [
      { paket: "gratis" }, { paket: "constructor" }, { paket: "family" }, { kode: "x" },
      { whatsapp: "123" }, { email: "" }, { email: "bukan-email" }, { email: null },
      { alamat: "" }, { daruratNama: "" }, { daruratHubungan: "" }, { club: "x".repeat(101) },
      { daruratHp: "081234567890" }, // sama dengan nomor WhatsApp pendaftar
      { pernyataan: false }, { setuju: false },
      { peserta: [p, null] },
      pertama({ nama: "B" }),
      pertama({ tanggalLahir: "1995-02-30" }), pertama({ tanggalLahir: "17-08-1995" }),
      pertama({ tanggalLahir: "2999-01-01" }), pertama({ tanggalLahir: "1900-01-01" }),
      pertama({ tanggalLahir: undefined }),
      kedua({ nama: "B" }), kedua({ nama: undefined }), kedua({ gender: "Putra" }),
      kedua({ ukuran: "XXXL" }), kedua({ lengan: "Rompi" }), kedua({ lengan: null }),
      { bukti: null }, { bukti: "ada" }, { bukti: { ...BUKTI_UJI, tipe: "text/html" } },
      { bukti: { ...BUKTI_UJI, tipe: "constructor" } }, { bukti: { ...BUKTI_UJI, data: "" } },
      { bukti: { ...BUKTI_UJI, data: "<script>" } }, { bukti: { ...BUKTI_UJI, data: "abc" } },
      { bukti: { ...BUKTI_UJI, data: "A".repeat(Math.ceil(BUKTI_MAX_BYTES / 3) * 4 + 4) } },
    ].forEach((bad) => expect(post(valid(bad)).ok, JSON.stringify(bad).slice(0, 80)).toBe(false));
    expect(gs.doPost({ postData: { contents: "bukan json" } }).ok).toBe(false);
    expect(gs.doPost({}).ok).toBe(false);
    expect(rows).toHaveLength(0);
    expect(files).toHaveLength(0);
  });

  it("isian berbentuk rumus disimpan sebagai teks", () => {
    post(valid({ daruratNama: "=IMPORTXML(1)", alamat: "=HYPERLINK(1)" }));
    expect(rows[1][gs.KOLOM.indexOf("Kontak Darurat")]).toBe("'=IMPORTXML(1)");
    expect(rows[1][gs.KOLOM.indexOf("Alamat Domisili")]).toBe("'=HYPERLINK(1)");
  });
});

describe("validasi form", () => {
  it("normalizePhone menyeragamkan nomor Indonesia dan membiarkan kode negara lain", () => {
    ["0812-3456-7890", "+62 812 3456 7890", "6281234567890"].forEach((n) =>
      expect(normalizePhone(n)).toBe("081234567890")
    );
    expect(normalizePhone("+60 12-345 6789")).toBe("+60123456789");
  });

  it("tanggal lahir dirapikan menjadi DD-MM-YYYY sambil diketik", () => {
    [
      ["1", "1"], ["17", "17"], ["170", "17-0"], ["17081995", "17-08-1995"], ["17-08-1995", "17-08-1995"],
      ["7-", "07-"], ["7-8-1995", "07-08-1995"], ["7/8/1995", "07-08-1995"], ["17-", "17-"],
      ["1995-08-17", "17-08-1995"], ["17081995123", "17-08-1995"], ["ab17x08", "17-08"],
    ].forEach(([typed, shown]) => expect(formatBirthInput(typed), typed).toBe(shown));
  });

  it("tanggal lahir harus ada di kalender, tidak di masa depan, dan usia dihitung pada hari lomba", () => {
    const now = new Date("2026-12-03T10:00:00+07:00");
    expect(parseBirthDate("29-02-2000", now)).toEqual({ y: 2000, m: 2, d: 29 });
    ["29-02-2001", "31-04-1995", "00-01-1995", "17-13-1995", "01-01-1919", "04-12-2026", "17-8-1995"].forEach(
      (t) => expect(parseBirthDate(t, now), t).toBeNull()
    );
    expect(ageOnEventDay({ y: 2000, m: 4, d: 25 })).toBe(27);
    expect(ageOnEventDay({ y: 2000, m: 4, d: 26 })).toBe(26);
  });

  it("satu bagian per peserta, ditambah bagian paket, kontak, pembayaran, dan kirim", () => {
    expect(getSteps("single").map((s) => s.id)).toEqual(["paket", "peserta.0", "kontak", "bayar", "kirim"]);
    expect(getSteps("family")).toHaveLength(8);
  });

  it("bukti transfer: gambar & PDF diterima, jenis lain dan file di atas 5 MB ditolak", async () => {
    const png = await prepareBukti(new File(["isi bukti"], "struk.png", { type: "image/png" }));
    expect(png.bukti).toMatchObject({ nama: "struk.png", tipe: "image/png", data: BUKTI_UJI.data });
    expect(png.bukti.preview).toMatch(/^data:image\/png;base64,/);

    const pdf = await prepareBukti(new File(["%PDF"], "mutasi.pdf", { type: "application/pdf" }));
    expect(pdf.bukti).toMatchObject({ tipe: "application/pdf", preview: null });

    // Sebagian HP tidak memberi jenis file: dikenali dari namanya.
    expect((await prepareBukti(new File(["x"], "IMG_1.HEIC", { type: "" }))).bukti.tipe).toBe("image/heic");

    expect((await prepareBukti(new File(["x"], "catatan.txt", { type: "text/plain" }))).error).toMatch(/JPG\/PNG/);
    expect((await prepareBukti(new File(["x"], "anim.gif", { type: "image/gif" }))).error).toBeTruthy();
    const besar = new File([new Uint8Array(BUKTI_MAX_BYTES + 1)], "besar.pdf", { type: "application/pdf" });
    expect((await prepareBukti(besar)).error).toMatch(/maksimal 5 MB/);
  });

  it("bukti transfer wajib, dan hanya tipe & isinya yang dikirim ke server", () => {
    expect(validateRegistration(emptyForm(), "single").bukti).toBe("Unggah foto atau screenshot bukti transfer.");
    expect(valid().bukti).toEqual({ tipe: "image/png", data: BUKTI_UJI.data });
  });

  it("NIK tidak diminta; tanggal lahir hanya dari peserta pertama", () => {
    expect([0, 1, 2, 3].map(needsIdentity)).toEqual([true, false, false, false]);
    const errors = validateRegistration(emptyForm(), "family");
    expect(Object.keys(errors).filter((k) => k.endsWith(".nik"))).toEqual([]);
    expect(Object.keys(errors).filter((k) => k.endsWith(".tglLahir"))).toEqual(["peserta.0.tglLahir"]);
    // Peserta ke-2 yang hanya diisi nama, jenis kelamin, dan ukuran sudah valid.
    expect(Object.keys(errors).filter((k) => k.startsWith("peserta.1."))).toEqual([
      "peserta.1.nama", "peserta.1.gender", "peserta.1.ukuran", "peserta.1.lengan",
    ]);
  });

  it("hanya memeriksa peserta sebanyak isi paket", () => {
    const peserta = (paket) =>
      Object.keys(validateRegistration(emptyForm(), paket)).filter((k) => k.endsWith(".nama"));
    expect(peserta("single")).toHaveLength(1);
    expect(peserta("family")).toHaveLength(4);
  });
});
