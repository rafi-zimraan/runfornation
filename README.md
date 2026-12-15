# Seru-Seru RUN

> Run, Smile, Repeat. 5KM, 25 April 2027, Halaman Ismuhu Yahya.

Website pendaftaran Seru-Seru RUN. Peserta mengisi data langsung di halaman, dan datanya masuk ke
Google Spreadsheet panitia lewat Google Apps Script. Sebelum 3 Desember 2026 repo ini berisi website
Run For Nation 2026 (commit terakhir: `ed5d8d9`).

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:5173
npm test        # unit test
npm run build   # hasil di dist/
```

## Menyambungkan ke Spreadsheet

Ikuti langkah di bagian atas [`apps-script/registrasi.gs`](apps-script/registrasi.gs), lalu tempel URL
hasilnya ke `REGISTRATION_ENDPOINT` di [`src/config/event.js`](src/config/event.js). Selama kosong,
pengunjung diarahkan mendaftar lewat WhatsApp.

## Mengubah isi

Teks, harga, kontak, rekening, dan saklar buka/tutup pendaftaran ada di satu file:
[`src/config/event.js`](src/config/event.js). Harga dan ukuran jersey juga harus diubah di
`apps-script/registrasi.gs`.

## Menayangkan

Push ke `main` hanya memperbarui GitHub Pages, **bukan** domain live. Domain diperbarui dengan
mengunggah isi `dist/` ke hosting. Lihat [`CLAUDE.md`](CLAUDE.md) bagian *Deploy*.

## Dokumentasi

| File | Isi |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | Struktur kode, cara kerja fitur, perintah |
| [`KNOWLEDGE.md`](KNOWLEDGE.md) | Fakta event, link, orang, hosting, hal yang belum diputuskan |
| [`MEMORY.md`](MEMORY.md) | Keputusan bertanggal dan alasannya |
| [`internal/docs/security.md`](internal/docs/security.md) | Aturan data pribadi. Wajib dibaca sebelum menyentuh Spreadsheet |
