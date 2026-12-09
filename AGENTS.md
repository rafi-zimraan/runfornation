# AGENTS.md

Titik masuk untuk semua AI coding agent di repo ini (Claude Code, Codex, Cursor, dsb.).
Berlaku untuk seluruh isi repo.

Website pendaftaran event **Seru-Seru RUN** (sejak 3 Des 2026; sebelumnya Run For Nation 2026) —
React 18 + Vite 4, satu halaman, data pendaftaran masuk ke Google Spreadsheet lewat Apps Script.
Bahasa jawaban ke pemilik repo: **Indonesia**.

## Baca dulu, sesuai kebutuhan

| File | Isinya | Kapan dibaca |
|---|---|---|
| [`CLAUDE.md`](CLAUDE.md) | Struktur kode, konvensi, perintah, cara kerja fitur | **Selalu**, sebelum mengubah kode |
| [`KNOWLEDGE.md`](KNOWLEDGE.md) | Fakta event: harga, link, form, orang, hosting, jebakan | Sebelum menyentuh angka, link, atau konten |
| [`MEMORY.md`](MEMORY.md) | Keputusan bertanggal + alasannya | Saat sesuatu terlihat aneh/tidak efisien — biasanya ada alasannya |
| [`internal/docs/security.md`](internal/docs/security.md) | Kebijakan data pribadi + riwayat insiden nyata; §10 = celah yang belum ditutup | **Wajib** sebelum menyentuh CSV / Google Sheets / data peserta |

## Perintah

```bash
npm run dev      # dev server, localhost:5173
npm test         # Vitest sekali jalan (CI mode)
npm run build    # production build ke dist/
```

Jalankan `npm test` setelah mengubah harga, ukuran jersey, form, atau `apps-script/registrasi.gs`.

## Aturan yang tidak boleh dilanggar

1. **Harga & ukuran jersey ada di dua tempat:** `src/config/event.js` dan
   `apps-script/registrasi.gs`. Ubah **keduanya**, lalu terbitkan ulang Apps Script sebagai
   **Versi baru**. Angka ini yang dilihat dan ditransfer peserta.
2. **Semua teks, kontak, dan saklar pendaftaran ada di `src/config/event.js`.** Jangan menulis angka
   atau nomor di komponen, dan jangan menambah flag baru di tempat lain.
3. **Jangan pernah memakai link CSV sheet respons mentah.** Hanya sheet turunan berisi kolom
   publik. Periksa header kolomnya sebelum dipakai. Repo ini punya riwayat kebocoran data nyata.
4. **Push ≠ live.** Sejak 9 Des 2026 website ini tayang di `seruserurun.my.id` (DomaiNesia, bukan
   GitHub Pages). Perubahan baru tayang setelah `dist/` diupload manual ke
   **`public_html/seruserurun`**. Bukan `public_html` (website universitas) dan bukan
   `public_html/runfornation` (website RFN lama, tayang lagi di `runfornation.my.id`). Jangan
   melaporkan sesuatu sudah live tanpa itu.
5. **Jangan mengarang angka, tanggal, nomor rekening, atau link.** Kalau tidak ada di
   `KNOWLEDGE.md` atau di kode — tanya.
6. **`dist/` dan `dist.zip` hasil build** — jangan diedit manual.
7. **Repo ini publik di GitHub.** Jangan menulis link/ID Spreadsheet, folder bukti transfer,
   project Apps Script, email pribadi, atau kredensial ke file mana pun di repo.

## Hal yang terlihat salah tapi disengaja

- `REGISTRATION_ENDPOINT` di `src/config/event.js` berisi URL `/exec` Apps Script yang terlihat publik.
  Itu wajar: endpoint hanya bisa menambah data, tidak membaca (`security.md` §9).
- `PAYMENT` memakai rekening RFN (BSI 2024232215 a.n. Yahya Organizer). Itu disengaja: dikonfirmasi
  Rafi 3 Des 2026, bukan sisa kode lama.
- `dist-runfornation-2026.zip` bukan sampah: arsip website RFN untuk dikembalikan sewaktu-waktu.
- Kalau endpoint dikosongkan, form di hasil build diganti arahan WhatsApp, tapi tetap tampil di
  `npm run dev` (tanpa kotak peringatan, atas permintaan Rafi).
- Pengiriman form memakai `Content-Type: text/plain`, bukan JSON. Itu syarat Apps Script (CORS).
- `public/.htaccess` bukan sisa konfigurasi. Isinya short link `/RFNVirtual` ke Google Form
  Virtual Run, SPA fallback untuk link lama seperti `/payment`, dan `Cache-Control: no-cache` untuk
  `.html`. Jangan dihapus, dan jangan pakai TinyURL sebagai gantinya.
- `public/sizechart-10k-oranye.jpg` tidak dipakai website — hanya agar punya URL publik untuk
  Google Form.

Selengkapnya: `KNOWLEDGE.md` §9–§10.

## Di luar repo

Ada lini kedua, **RFN Virtual Run Challenge 10K**, yang seluruhnya berjalan di Google Form —
tidak ada kodenya di sini. Permintaan soal "form" atau "link pendaftaran" bisa mengarah ke sana.
Lihat `KNOWLEDGE.md` §3–§4.
