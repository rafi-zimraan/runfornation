// Menjalankan apps-script/registrasi.gs dengan Spreadsheet tiruan, supaya aturan
// di server terbukti cocok dengan yang dikirim website.
import { readFileSync } from "node:fs";
import { beforeEach, describe, expect, it } from "vitest";
import { JERSEY_SIZES, PACKAGES } from "../config/event";
import { buildPayload, createCode, emptyForm, normalizePhone, validateRegistration } from "./registration";

const source = readFileSync("apps-script/registrasi.gs", "utf8");

let rows, maxRows, activeSpreadsheet, gs;

beforeEach(() => {
  rows = [];
  maxRows = 1000;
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
  gs = new Function(
    "SpreadsheetApp", "PropertiesService", "LockService", "ContentService", "console",
    `${source}; return { siapkanSheet, doPost, PAKET, UKURAN };`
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
    { error() {} }
  );
});

const post = (data) => gs.doPost({ postData: { contents: JSON.stringify(data) } });

/** Isian form yang valid, lalu diubah jadi payload lewat kode website yang asli. */
const valid = (extra, paket = "couple") => {
  const form = {
    ...emptyForm(),
    whatsapp: "0812-3456-7890",
    daruratNama: "Cici Uji",
    daruratHp: "+60 12-345 67890",
    setuju: true,
  };
  ["Ani Uji", "Budi Uji", "Dedi Uji", "Evi Uji"].forEach((nama, i) => {
    form.peserta[i] = { nama, gender: "Putra", usia: "30", ukuran: "M" };
  });
  expect(validateRegistration(form, paket)).toEqual({});
  return { ...buildPayload(form, paket), kode: createCode(), ...extra };
};

describe("apps-script/registrasi.gs", () => {
  it("harga, jumlah orang, dan ukuran sama dengan config website", () => {
    const web = Object.fromEntries(PACKAGES.map(({ id, ...p }) => [id, p]));
    expect(gs.PAKET).toEqual(web);
    expect(gs.UKURAN).toEqual(JERSEY_SIZES);
  });

  it("menerima kiriman website untuk semua paket", () => {
    PACKAGES.forEach((p) => expect(post(valid({}, p.id))).toMatchObject({ ok: true }));
    expect(rows).toHaveLength(1 + 4 + 2 + 1);
  });

  it("menulis satu baris per peserta, tagihan hanya di baris pertama", () => {
    expect(post(valid()).ok).toBe(true);
    expect(rows.slice(1).map((r) => [r[3], r[6]])).toEqual([[310000, "'Ani Uji"], ["", "'Budi Uji"]]);
    expect(rows[1].slice(10)).toEqual(["'081234567890", "", "'Cici Uji", "'+601234567890"]);
    expect(rows[1]).toHaveLength(rows[0].length);
  });

  it("kiriman ulang dengan kode sama tidak dicatat dua kali", () => {
    const data = valid();
    post(data);
    expect(post(data).ok).toBe(true);
    expect(rows).toHaveLength(3);
  });

  it("setelah siapkanSheet, doPost menemukan Spreadsheet walau tidak ada yang aktif", () => {
    gs.siapkanSheet();
    activeSpreadsheet = null;
    expect(post(valid()).ok).toBe(true);
    expect(rows).toHaveLength(3);
  });

  it("tetap menyimpan saat sheet sudah penuh", () => {
    maxRows = 2;
    expect(post(valid({}, "family")).ok).toBe(true);
    expect(rows).toHaveLength(5);
  });

  it("menolak data yang tidak sesuai tanpa menulis apa pun", () => {
    const peserta = { nama: "Ani Uji", gender: "Putra", usia: 30, ukuran: "M" };
    [
      { paket: "gratis" }, { paket: "constructor" }, { paket: "family" }, { kode: "x" },
      { whatsapp: "123" }, { email: null }, { setuju: false },
      { peserta: [peserta, { ...peserta, nama: "B" }] },
      { peserta: [peserta, { ...peserta, ukuran: "XXXL" }] },
      { peserta: [peserta, null] },
    ].forEach((bad) => expect(post(valid(bad)).ok, JSON.stringify(bad)).toBe(false));
    expect(gs.doPost({ postData: { contents: "bukan json" } }).ok).toBe(false);
    expect(gs.doPost({}).ok).toBe(false);
    expect(rows).toHaveLength(0);
  });

  it("isian berbentuk rumus disimpan sebagai teks", () => {
    post(valid({ daruratNama: "=IMPORTXML(1)" }));
    expect(rows[1][12]).toBe("'=IMPORTXML(1)");
  });
});

describe("validasi form", () => {
  it("normalizePhone menyeragamkan nomor Indonesia dan membiarkan kode negara lain", () => {
    ["0812-3456-7890", "+62 812 3456 7890", "6281234567890"].forEach((n) =>
      expect(normalizePhone(n)).toBe("081234567890")
    );
    expect(normalizePhone("+60 12-345 6789")).toBe("+60123456789");
  });

  it("hanya memeriksa peserta sebanyak isi paket", () => {
    const peserta = (paket) =>
      Object.keys(validateRegistration(emptyForm(), paket)).filter((k) => k.endsWith(".nama"));
    expect(peserta("single")).toHaveLength(1);
    expect(peserta("family")).toHaveLength(4);
  });
});
