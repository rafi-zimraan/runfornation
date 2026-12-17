# CLAUDE.md — Website Seru-Seru RUN (repo Run For Nation)

Panduan ini membantu AI agent memahami struktur, konvensi, dan konteks project ini.
File ini fokus ke **kode**. Tiga file pendamping di root menangani sisanya:

> **[`KNOWLEDGE.md`](KNOWLEDGE.md)** — fakta non-kode: harga, link, form, orang, hosting,
> dan jebakan yang sudah pernah menggigit. Baca sebelum menyentuh angka, link, atau konten. ·
> **[`MEMORY.md`](MEMORY.md)** — keputusan bertanggal + alasannya. Baca saat ada yang terlihat
> aneh; biasanya ada sebabnya. ·
> **[`AGENTS.md`](AGENTS.md)** — ringkasan aturan keras untuk agent non-Claude.

> [`internal/docs/security.md`](internal/docs/security.md) **wajib dibaca** sebelum menyentuh data
> peserta atau Spreadsheet. §10 berisi celah keamanan yang **belum** ditutup (per 5 Des 2026).
> Repo ini **publik**: jangan menulis link/ID Spreadsheet, folder bukti, Apps Script, atau email ke
> file mana pun di repo. File lain di `internal/docs/` (PLAN, blueprint, prd, brd, frd, design,
> wireframe, techstack, roadmap, TESTING_CHECKLIST) menggambarkan **website Run For Nation yang
> lama**: arsip, bukan acuan untuk kode sekarang.

---

## Ringkasan Project

Sejak **3 Desember 2026** website ini dipakai untuk **Seru-Seru RUN** (5KM, 25 April 2027, Halaman
Ismuhu Yahya): satu halaman berisi info event, harga tiket, benefit, dan **form pendaftaran milik
sendiri** yang datanya masuk ke Google Spreadsheet. Tidak ada lagi Google Form di website.

Sejak **9 Desember 2026** website ini tayang di **`seruserurun.my.id`**. Domain lama
`runfornation.my.id` kembali menampilkan website Run For Nation (lihat *Deploy*).

Sebelumnya repo ini berisi landing page **Run For Nation: Spirit of Culture 2026**. Kode terakhirnya
ada di commit `ed5d8d9`.

---

## Tech Stack

| Layer | Teknologi |
|---|---|
| Framework | React 18 + Vite 4 (tanpa router, hanya satu halaman) |
| Styling | CSS biasa di `src/App.css`, tema terang saja. Font Archivo + Plus Jakarta Sans (Google Fonts, dimuat di `index.html`) |
| Ikon | Boxicons 2.1.4 (CDN) |
| Penyimpanan data | Google Apps Script → Google Spreadsheet |
| Tracking iklan | Facebook Pixel (ID: `1593896754910524`) |
| Testing | Vitest + @testing-library/react |
| Deploy | GitHub Actions → GitHub Pages (bukan domain live, lihat *Deploy*) |

---

## Struktur Folder

```
runfornation/
├── apps-script/registrasi.gs       # Kode Apps Script + langkah pasang (ditempel ke Spreadsheet)
├── src/
│   ├── config/event.js             # SEMUA teks, harga, kontak, saklar, dan endpoint
│   ├── lib/registration.js         # Validasi, payload, kode pendaftaran, pengiriman
│   ├── lib/registrasi.test.js      # Menguji registrasi.gs dengan Spreadsheet tiruan
│   ├── lib/eventDate.js            # Nama hari & hitung mundur H-xx dari EVENT.isoDate (WIB)
│   ├── lib/useReveal.js            # Animasi "muncul saat terlihat" (kartu harga)
│   ├── App.jsx                     # Susunan halaman, paket terpilih, Facebook Pixel
│   ├── App.css                     # Seluruh style + variabel warna dari poster
│   ├── assets/Runners/             # seru-seru-*.webp dipakai (termasuk poster size chart); gambar RFN lama tidak dipakai
│   └── components/
│       ├── header/Header.jsx       # Navbar + menu mobile
│       ├── home/Home.jsx           # Hero (#home) + pita kuning berisi info event
│       ├── tickets/Tickets.jsx     # Kartu harga tiket (#tiket)
│       ├── tickets/Benefits.jsx    # Benefit (#benefit)
│       ├── tickets/SizeChart.jsx   # Poster size chart jersey (#size), sejak 17 Des 2026
│       ├── decor/Track.jsx         # Motif garis lintasan lari; `runners` = garis cahaya berlari (hero)
│       ├── decor/SpinBadge.jsx     # Lencana bulat berteks putar di pojok foto race pack
│       ├── contact/Contact.jsx     # Section #daftar: form, atau arahan ke WhatsApp
│       ├── contact/RegistrationForm.jsx  # Form per bagian ala Google Form RFN, ringkasan, pesan gagal
│       ├── contact/Question.jsx    # Kartu pertanyaan: isian teks, pilihan, centang
│       ├── contact/Success.jsx     # Halaman sukses: kode, tagihan, rekening, tombol WhatsApp
│       ├── footer/Footer.jsx       # Contact person (#kontak) + credit Griya IT Nusantara
│       └── scrollUp/ScrollUp.jsx   # Tombol ke atas (disembunyikan di HP)
├── public/.htaccess                # Short link /RFNVirtual + SPA fallback (lihat Deploy)
├── index.html                      # Judul & deskripsi ditulis manual, tidak ikut config
├── dist.zip                        # Build untuk upload manual; WAJIB dibuat ulang sebelum dipakai
├── dist-runfornation-2026.zip      # Arsip website RFN lama (commit ed5d8d9), siap upload kalau perlu kembali
└── .github/workflows/deploy.yml    # CI/CD: build → GitHub Pages
```

---

## Fitur Penting & State Kritis

### `src/config/event.js`: satu sumber kebenaran
Harga, tanggal, kontak, ukuran jersey, dan tiga saklar ada di sini. Jangan menulis angka atau nomor
di komponen.

| Konstanta | Arti | Status 9 Des 2026 |
|---|---|---|
| `IS_REGISTRATION_OPEN` | `false` = form diganti pesan `REGISTRATION_CLOSED_MESSAGE` | **`true`** — dibuka lagi 9 Des 2026 (7–9 Des dimatikan dengan pesan "Top up dulu") |
| `REGISTRATION_ENDPOINT` | URL `/exec` Apps Script | **terpasang & diuji** (deployment "Website Seru-Seru RUN v1", kini **Versi 2** sejak 16 Des 2026; lokasi Spreadsheet & folder Drive di `KNOWLEDGE.md` §10) |
| `PAYMENT` | Rekening transfer | BSI 2024232215 a.n. Yahya Organizer (sama dengan RFN, dikonfirmasi Rafi) |
| `PARTICIPANT_GROUP_URL` | Link grup WhatsApp peserta di halaman sukses; kosong = tombol tidak tampil | **terisi** 16 Des 2026 — grup "Peserta Seru-Seru RUN 2027" (setelan grup: admin approval harus On) |

- **`IS_REGISTRATION_OPEN = false`** → seluruh form disembunyikan (termasuk di `npm run dev`), dan
  bagian `#daftar` menampilkan "Pendaftaran belum bisa dibuka" + `REGISTRATION_CLOSED_MESSAGE`
  (7 Des 2026: "Top up dulu, pendaftaran belum bisa dibuka.") serta tombol WhatsApp. Teks pesannya
  diubah di `src/config/event.js`, bukan di komponen.
- **Endpoint kosong** → di website, form disembunyikan dan peserta diarahkan ke WhatsApp. Di
  `npm run dev` form tetap tampil supaya bisa ditinjau, **tanpa** kotak peringatan (dihapus atas
  permintaan Rafi 4 Des 2026; jangan dikembalikan).
- **`PAYMENT` terisi** → bagian "Pembayaran" menampilkan total, rekening (tombol Salin), dan unggah
  bukti transfer. Kalau diubah ke `null`, peserta diminta menanyakan pembayaran lewat WhatsApp.
- **`EVENT.isoDate`** dipakai untuk nama hari ("Minggu") dan stiker hitung mundur "H-xx" di hero
  (`src/lib/eventDate.js`, zona WIB). Stiker itu hilang sendiri mulai hari H.
- **`PACKAGES`**: `price` = harga yang ditagih (Early Bird sejak 17 Des 2026), `normalPrice` = harga
  normal yang dicoret di kartu harga & form. Server hanya kenal `price` (`PAKET` di `.gs`).
- **`SIZE_CHART`** = isi poster size chart (kelompok, ukuran, lebar, panjang). `JERSEY_SIZES` dibuat
  darinya; nama ukuran ("2XL", "S KIDS") ditulis persis seperti poster.
- **`BENEFITS`** berisi `{ label, icon, perRunner }`; `icon` = nama ikon Boxicons. `perRunner: true`
  = didapat setiap pelari, jadi kartu harga menulis jumlahnya ("4 jersey eksklusif" untuk Family).

### Alur pendaftaran
`RegistrationForm` → `validateRegistration` → `buildPayload` → `submitRegistration` →
`doPost` di `registrasi.gs` → tab `Peserta`, **satu baris per peserta**.

- Form diisi per bagian (`getSteps`: paket → satu bagian per peserta → kontak → bayar → periksa &
  kirim).
  Tombol Berikutnya hanya memeriksa isian bagian itu (`errorsForStep`). Pertanyaannya mengikuti
  Google Form RFN **tanpa NIK** (dihapus 17 Des 2026; kolom "NIK" di Spreadsheet tetap ada tapi
  selalu kosong, supaya kolom lain tidak bergeser). Tanggal lahir **hanya untuk peserta 1**
  (`needsIdentity`, sama dengan `periksa()` di `.gs`). Daftar lengkapnya di `KNOWLEDGE.md` §10.
- **Lengan panjang +Rp10.000 per jersey** (`SLEEVES`, `LONG_SLEEVE_FEE`). Total = `getBill()` di
  website dan `tagihan()` di `.gs`; jangan menghitung total di komponen dari `pkg.price` saja.

- **Bukti transfer wajib.** `prepareBukti` menerima JPG/PNG/WebP/HEIC/PDF maks 5 MB, foto di atas
  1 MB dikecilkan di browser, lalu dikirim base64 di body yang sama. `simpanBukti` di `.gs` menaruhnya
  di folder Drive "Bukti Transfer - Seru-Seru RUN" (ID di Script Properties `FOLDER_ID`) dan menulis
  link-nya di kolom ke-20. Jenis & batas ukuran harus sama di `registration.js` dan `.gs`.
- Server memvalidasi ulang semuanya dan **menghitung harga sendiri**; website tidak mengirim harga.
- Halaman sukses hanya muncul kalau server menjawab `{ ok: true }`.
- Kode `SSR-XXXXXX` dibuat di browser. Kirim ulang data yang sama memakai kode yang sama, dan server
  mengabaikan kode yang sudah tercatat. Itu yang mencegah data dobel saat koneksi putus.
- Body dikirim sebagai `text/plain`. Jangan diganti `application/json`: browser akan mengirim
  preflight CORS yang tidak dilayani Apps Script, dan semua pendaftaran gagal.

### Mengubah harga, paket, ukuran, atau pilihan jawaban
Ubah di **dua tempat**: `src/config/event.js` dan `apps-script/registrasi.gs`. `npm test` gagal kalau
paket, ukuran, lengan & biayanya, jenis kelamin, atau tanggal lomba berbeda. Setelah itu tempel ulang
`.gs` ke editor Apps Script dan terbitkan sebagai **Versi baru** pada deployment yang sama. Test tidak
bisa mengecek langkah terakhir ini.

Judul kolom (`KOLOM`) hanya ditulis ke sheet yang masih kosong. Di sheet yang sudah berisi, kolom baru
ditambahkan di ujung kanan `KOLOM` dan judulnya diketik manual di sheet; menyisipkan di tengah
menggeser semua data di bawah judul lama.

### Facebook Pixel
Diinisialisasi di `src/App.jsx`. Pixel ID `1593896754910524`, sama dengan event Run For Nation.
Kode hanya mengirim `PageView`. Pixel kini berada di halaman yang sama dengan form berisi data
pribadi: baca `security.md` §9 sebelum menambah event atau fitur pencocokan data.

### URL lama
Tidak ada router. Dengan SPA fallback di `.htaccess`, semua path (termasuk `/payment` milik event
Run For Nation) menampilkan halaman utama.

---

## Testing

```bash
npm test            # Jalankan seluruh unit test sekali (CI mode)
npm run test:watch  # Jalankan test dalam mode watch
```

| File | Yang dijaga |
|---|---|
| `src/lib/registrasi.test.js` | Pilihan & harga website = server, isi 21 kolom Spreadsheet, tanpa NIK (kolom tetap ada & kosong, kiriman lama ber-NIK tidak disimpan), tanggal lahir hanya peserta 1, lengan panjang di Total Tagihan, kiriman lama tanpa lengan, bukti transfer ke Drive (nama file, folder, tidak dobel), usia saat lomba, kiriman ulang, data tidak valid, sheet penuh, format NIK & tanggal lahir |
| `src/components/contact/Contact.test.jsx` | Kapan form tampil, isian per bagian (bagian kosong tertahan, tanpa NIK, peserta 2 tanpa tanggal lahir, pilihan ukuran poster, Ubah dari ringkasan), kirim, gagal kirim, ditolak server, bagian Pembayaran (rekening, bukti wajib), total dengan lengan panjang, halaman sukses tanpa NIK |
| `src/components/header/Header.test.jsx` | Link menu menunjuk section yang ada, menu mobile |
| `src/lib/eventDate.test.js` | Nama hari event = Minggu, hitung mundur H-xx dihitung di zona WIB |

Spreadsheet di test adalah tiruan. Setelah memasang atau mengubah Apps Script, **kirim satu
pendaftaran uji sungguhan** dan cek barisnya.

---

## Perintah Dev

```bash
npm run dev       # Jalankan dev server (localhost:5173)
npm run build     # Build production ke folder dist/
npm run preview   # Preview production build secara lokal
npm test          # Jalankan unit test
```

---

## Deploy

> ⚠️ **Push ≠ live.** Domain `seruserurun.my.id` dilayani **DomaiNesia**, bukan GitHub Pages.
> GitHub Actions hanya mengisi branch `gh-pages` yang tidak dipakai domain. Perubahan baru benar-benar
> tayang setelah langkah manual di bawah. Jangan melaporkan sesuatu "sudah live" hanya karena CI hijau.

**Dua domain, dua folder (sejak 9 Des 2026).** Jangan tertukar:

| Domain | Folder di server | Isinya |
|---|---|---|
| `seruserurun.my.id` | `public_html/seruserurun` | **Website ini** (Seru-Seru RUN) |
| `runfornation.my.id` | `public_html/runfornation` | Website Run For Nation 2026 dari `dist-runfornation-2026.zip`. **Bukan** tujuan build repo ini |

**Otomatis (branch `gh-pages` saja):** setiap push ke `main` men-trigger GitHub Actions
(`.github/workflows/deploy.yml`) yang build lalu deploy ke GitHub Pages — berguna untuk preview,
dan untuk mendapat URL publik aset lewat `raw.githubusercontent.com`.

**Manual — inilah yang membuat perubahan live:**
1. Jalankan `npm run build`
2. Zip isi `dist/` **tanpa** `.htaccess`:
   `(cd dist && zip -r ../deploy.zip . -x '.DS_Store' -x '.htaccess')`
3. cPanel DomaiNesia → File Manager → **`public_html/seruserurun`** → Upload → Extract → buang zip-nya.

> ⚠️ Document root `seruserurun.my.id` adalah **`public_html/seruserurun`**. `public_html` sendiri
> adalah website utama universitas, dan folder lain di dalamnya milik situs lain (termasuk
> `public_html/runfornation` = website RFN). Jangan pernah mengekstrak ke `public_html/`, dan jangan
> mengekstrak build repo ini ke `public_html/runfornation`.

`.htaccess` di kedua folder berisi aturan paksa HTTPS + blok PHP buatan cPanel, **ditambah** isi
`public/.htaccess` (short link `/RFNVirtual` + SPA fallback + `Cache-Control`). Kalau
`public/.htaccess` berubah, tempel perubahan itu ke bagian bawah file di server; jangan menimpa
seluruh file. Di File Manager, nyalakan **Show Hidden Files**. Detail di `KNOWLEDGE.md` §7.

Tampilan belum berubah setelah upload? Cek server dulu (`curl -s https://seruserurun.my.id/ | grep
title`). Kalau server sudah benar, itu cache browser: **Cmd+Shift+R**, jangan upload ulang
(`KNOWLEDGE.md` §7). Kalau server sendiri yang masih menyajikan halaman lama, bersihkan lewat cPanel →
**Nginx Cache** → Purge Cache pada domainnya. Ekstrak tidak menghapus file lama di `assets/` server
(`security.md` §10).

---

## dist.zip — Untuk Apa?

`dist.zip` adalah hasil kompres dari folder `dist/` (production build). Digunakan untuk:
- **Upload manual ke hosting** — extract di `public_html/seruserurun` (lihat *Deploy*)
- **Backup build** sebelum deploy
- **Bukan** file khusus untuk iklan — untuk iklan, yang dibutuhkan adalah URL website yang sudah live

Cara generate ulang (isi `dist/` harus di akar zip, bukan di dalam folder `dist/`, supaya hasil
extract di `public_html/seruserurun` langsung berisi `index.html`):
```bash
npm run build
rm -f dist.zip && (cd dist && zip -r ../dist.zip . -x '.DS_Store')
unzip -l dist.zip | grep htaccess   # harus ada
```

**`dist-runfornation-2026.zip`** berisi website Run For Nation 2026 terakhir (commit `ed5d8d9`,
identik dengan build ulangnya). **Inilah yang tayang di `runfornation.my.id` sejak 9 Des 2026.** Untuk
memasangnya lagi: upload & extract file itu ke `public_html/runfornation` dengan cara yang sama
(lewati `.htaccess`-nya). Jangan dibuat ulang dari kode sekarang.

---

## Facebook / Meta Ads — Cara Kerja Tracking

Pixel sudah terpasang di `App.jsx`. Alur iklan:
1. Buat iklan di Meta Ads Manager → masukkan URL website yang sudah live
2. Pixel otomatis mencatat setiap pengunjung yang datang dari iklan (`PageView`)
3. Data kembali ke Meta Ads untuk optimasi penayangan iklan

Pixel ID saat ini: `1593896754910524` (bisa dicek/ubah di `App.jsx`, dalam script `fbq("init", ...)`).

---

## Lini Kedua: RFN Virtual Run Challenge 10K (di luar repo)

Ada event kedua yang berjalan **sepenuhnya di Google Form** — tidak ada kodenya di repo ini.
Permintaan soal "form", "link pendaftaran", atau "harga" bisa mengarah ke sana, jadi pastikan dulu
lini mana yang dimaksud. Semua link, ID form, paket, dan jadwalnya ada di
[`KNOWLEDGE.md`](KNOWLEDGE.md) §3–§4.

Satu-satunya titik singgung dengan repo: file gambar di `public/` di-commit supaya punya URL publik
(`raw.githubusercontent.com`) yang bisa disisipkan ke Google Form — upload gambar lokal langsung ke
Google Form lewat browser otomatis tidak bisa.

---

## Laporan untuk Direktur (Bang Heri)

Setiap batch pekerjaan yang butuh persetujuan dilaporkan sebagai **PDF A4 1–2 halaman** + skrip
pesan WhatsApp singkat. Untuk Seru-Seru RUN, laporan juga ditujukan ke **Bang Wildan** (sejak 16 Des
2026). Contoh terakhir: `~/Downloads/Laporan Size Chart & Harga Early Bird Seru-Seru RUN - 17 Des 2026.pdf`
(Virtual Run: `Laporan Update Link & Ongkir Virtual Run - 20 Nov 2026.pdf`).

Cara membuatnya (tidak ada library PDF Python di mesin ini):
1. Tulis HTML biasa, lalu render dengan Chrome headless:
   `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --no-pdf-header-footer \
   --virtual-time-budget=8000 --allow-file-access-from-files --print-to-pdf=out.pdf in.html`
2. Bungkus tiap halaman dalam `.page { min-height:270mm; display:flex; flex-direction:column }`
   dengan footer `margin-top:auto` — **jangan** `position:fixed`, footernya akan dobel di semua halaman.
3. QR code: library `qrcodejs` dari cdnjs, dirender di halaman (butuh `--virtual-time-budget`).
4. Crop screenshot: `sips -c <tinggi> <lebar> --cropOffset <atas> <kiri>`.
5. Susunan halaman: banner event · eyebrow `LAPORAN PENGERJAAN · <tanggal>` · judul biru ·
   `Untuk: Bang Heri · Disusun oleh: Rafi` · kartu link + QR · tabel permintaan→hasil dengan badge
   **Selesai** · blok **Sebelum → Sesudah** · halaman 2: hal yang masih perlu keputusan.

Simpan hasilnya di `~/Downloads/`, bukan di repo. Alasan format ini ada di [`MEMORY.md`](MEMORY.md).

---

## Konvensi Kode

- Semua komponen menggunakan **functional component + React hooks**, state lokal dengan `useState`
- Styling memakai **class di `App.css`**, bukan inline style. Warna lewat variabel `--magenta`,
  `--plum`, `--yellow`, dst. (diambil dari poster)
- Arah desain "Race Day Pop" (3 Des 2026): garis ungu 3px + bayangan padat, judul Archivo miring
  kapital, motif garis lintasan. Cek tampilan di lebar 320, 390, 768, dan 1280 px. Rancangannya juga
  ada di kanvas Claude Design (link di `KNOWLEDGE.md` §10), tapi kodelah acuannya.
- Animasi hanya CSS (tanpa library). Animasi masuk memakai fill `backwards`, bukan `both`: keadaan
  akhir `both` mengunci `transform` sehingga efek hover berhenti jalan. Setiap animasi baru juga
  dimatikan di blok `prefers-reduced-motion` di akhir `App.css`.
- Teks untuk peserta memakai bahasa Indonesia santai ("kamu")
- Input minimal 16px, supaya Safari iPhone tidak otomatis zoom

---

## Kontak & Info Event

- WhatsApp Pendaftaran Mandiri: 0853-9366-9366 · Pendaftaran Group: 0812-5072-1792
- Rekening Seru-Seru RUN: **BSI 2024232215 a.n. Yahya Organizer**, sama dengan RFN (dikonfirmasi Rafi 3 Des 2026)
- Website dibuat oleh: Griya IT Nusantara ([griyaitnusantara.my.id](https://griyaitnusantara.my.id/))
- Fakta event selengkapnya dan daftar yang belum diputuskan: [`KNOWLEDGE.md`](KNOWLEDGE.md) §10
