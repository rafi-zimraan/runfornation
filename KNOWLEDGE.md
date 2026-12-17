# KNOWLEDGE.md — Basis Pengetahuan Run For Nation

Semua **fakta non-kode** tentang project ini: event, harga, link, form, orang, hosting, dan
jebakan yang sudah pernah menggigit. Kode dijelaskan di [`CLAUDE.md`](CLAUDE.md); *kenapa*
sesuatu jadi begitu dicatat di [`MEMORY.md`](MEMORY.md).

> **Aturan emas:** kalau sebuah fakta tidak ada di sini dan tidak ada di kode — **tanya, jangan
> karang.** Angka harga, nomor rekening, dan link form adalah hal yang langsung dilihat dan
> ditransfer orang; salah satu digit berarti uang nyasar.

Terakhir diverifikasi: **24 November 2026** (§1 & §7: **9 Desember 2026**; §10: **9 Desember 2026**
untuk domain, **4 Desember 2026** untuk sisanya).

---

## 1. Tiga lini dalam satu project

Project ini bukan satu produk. Ada tiga lini, dan agent sering tertukar:

| | **A. Event offline RFN** | **B. Virtual Run** | **C. Seru-Seru RUN** |
|---|---|---|---|
| Nama | Run For Nation: Spirit of Culture 2026 | RFN Virtual Run Challenge 10K | Seru-Seru RUN |
| Bentuk | Fun Run 5K & 10K, Pontianak & Kubu Raya | Lari mandiri di mana saja, submit via app | Fun run 5KM, 25 April 2027 |
| Medium | Dulu website ini; kode terakhir di commit `ed5d8d9`. Sejak 9 Des 2026 tayang lagi di `runfornation.my.id` dari arsip `dist-runfornation-2026.zip` | **Google Form saja** — tidak ada kode di repo | **Website ini** sejak 3 Des 2026 |
| Status | Pendaftaran **DITUTUP** | Pendaftaran buka **21 Nov – 10 Des 2026** | **Live** di `seruserurun.my.id` sejak 9 Des 2026 (5–9 Des 2026 sempat di `runfornation.my.id`); pendaftaran sempat dimatikan 7–9 Des 2026, **dibuka lagi 9 Des 2026** |
| Harga | 5K Rp180.000 · 10K Rp225.000 (Normal) | Medal Only Rp69.000 · Medal+Jersey Rp125.000 | Early Bird: Single Rp165.000 · Couple Rp310.000 · Family Rp600.000 (normal Rp175.000 / Rp330.000 / Rp640.000) |
| Detail | §2 | §3–§4 | §10 |

**Implikasi penting:** permintaan soal "form", "link pendaftaran", "harga", atau "jersey" bisa
mengarah ke lini mana pun. Pastikan dulu yang mana. Pekerjaan lini B **tidak menyentuh repo ini
sama sekali** kecuali untuk menitipkan aset gambar (lihat §6).

---

## 2. Lini A — Event offline RFN (arsip sejak 3 Des 2026)

- **Kategori & harga** (Early Bird sudah habis; yang berlaku kolom Normal):

  | Kategori | Early Bird | **Normal (berlaku)** |
  |---|---|---|
  | 5K | Rp165.000 | **Rp180.000** |
  | 10K | Rp195.000 | **Rp225.000** |

  Halaman harga, `/payment`, dan saklar pendaftarannya sudah dilepas dari kode pada 3 Des 2026.
  Versi terakhirnya ada di commit `ed5d8d9`.

- **Status pendaftaran:** DITUTUP.
- **Pembayaran:** BSI, No. Rek. **2024232215** a.n. **Yahya Organizer**.
- **Konfirmasi peserta:** WhatsApp **+62 853-9366-9366** (Meli).
- **Tanggal hari-H:** *tidak tercatat di repo mana pun.* Kalau dibutuhkan, tanya panitia —
  jangan menebak dari poster.

---

## 3. Lini B — Virtual Run Challenge 10K

Semuanya hidup di Google Form; repo ini hanya menumpang untuk hosting gambar.

- **Kategori:** Virtual Run 10K, individual. Platform: Strava / Garmin / Running Apps.
- **Paket:**
  - Medal Only — **IDR 69.000**
  - Medal + Jersey — **IDR 125.000**
  - **NB: Harga belum termasuk biaya pengiriman** (ditambahkan 20 Nov 2026 atas permintaan
    Bang Heri). Nominal ongkir & cara tagihnya **belum diputuskan** per 20 Nov 2026.
- **Jadwal:**
  - Pendaftaran: 21 November – 10 Desember 2026
  - Lari & submit hasil: 3 – 25 Desember 2026
  - Pengiriman medali & jersey: 5 Januari 2027
- **Jersey:** oranye (khusus 10K — keputusan direktur, bukan hijau), ukuran S/M/L/XL
  (S 49/67 · M 50/69 · L 52/70 · XL 54/73, toleransi 2 cm).
- **Pembayaran:** rekening yang sama dengan lini A (BSI 2024232215 a.n. Yahya Organizer),
  bukti transfer diupload di dalam form. **Akibatnya peserta wajib login akun Google** sebelum
  bisa membuka form (aturan Google untuk form yang punya pertanyaan Upload File). Ini langkah
  paling berat bagi yang membuka link dari WhatsApp. Usulan menghapus upload dan memindah bukti
  transfer ke WA admin **menunggu keputusan Bang Heri** (20 Nov 2026), lihat `MEMORY.md`.
- **Admin:** WhatsApp **0853-9366-9366** — nomor yang sama dengan Meli.
- **Tidak ada grup WhatsApp peserta** untuk Virtual Run (keputusan direktur, 19 Nov 2026).
  Jangan menambahkan link `bit.ly/runfornation2026` (itu grup event offline).

---

## 4. Link & form — daftar resmi

| Keperluan | Link | Catatan |
|---|---|---|
| Daftar Virtual Run (pengganti TinyURL) | `runfornation.my.id/RFNVirtual` | Dibuat 20 Nov 2026 lewat `public/.htaccess`: satu pengalihan 302 langsung ke form. Huruf besar/kecil bebas. **Aktif hanya setelah `.htaccess` di-upload ke `public_html/`.** ⚠️ **Per 24 Nov 2026 masih 404 — file itu belum pernah naik ke server.** |
| Daftar Virtual Run (lama) | `tinyurl.com/RFNVirtual` | Short link sejak 20 Nov 2026. Kena cek bot Cloudflare, jangan disebar lagi (lihat bawah). |
| Daftar Virtual Run (asli) | `forms.gle/vA6EzR7DLqULgW4t8` | Tetap aktif. Masih tercetak di poster lama. |
| Edit form daftar Virtual Run | `docs.google.com/forms/d/1djnVRmlhhDSODcFcvDBjv_Dv6DE5ORY9Fg9ieb9VYww/edit` | |
| Submit hasil lari | `forms.gle/RF6rwkHvGyVS6pMw5` | Belum punya short link. |
| Edit form submit hasil | `docs.google.com/forms/d/14cNaXSkbq3GothkDGncBtxwP6VcN2lbAkdo2Eh-XmC4/edit` | |
| Form pendaftaran event offline | form ID `1ZRpwDEb-fo0UqQHQy_dddcwvz96W8jbxHtdkAUS5WL8` | 4 bagian, bercabang per kategori. |
| Instagram | `@runfornation.id` | |
| Domain live | `runfornation.my.id` | Lihat §7 — **bukan** GitHub Pages. |

**Short link `tinyurl.com/RFNVirtual` dibuat tanpa akun** → gratis & permanen, tapi **tujuannya
tidak bisa diubah atau dihapus selamanya**. Kalau suatu saat butuh link yang bisa dialihkan,
jangan coba edit yang ini: buat baru lewat akun TinyURL/Bitly, atau pakai
`runfornation.my.id/RFNVirtual` (file redirect di hosting).

**Jebakan (20 Nov 2026): link TinyURL tanpa akun bisa kena halaman cek bot Cloudflare.** Kalau dibuka
dari WhatsApp di iPhone, yang muncul bisa dulu halaman "Melakukan verifikasi keamanan" yang lambat atau
macet, sebelum diteruskan ke form. Bang Heri mengeluhkannya ("berat linknya"). `forms.gle/...` langsung
redirect ke form (302, <1 detik). Jangan pakai TinyURL anonim untuk link yang disebar ke publik.

---

## 5. Orang & peran

| Orang | Peran | Yang perlu diingat |
|---|---|---|
| **Bang Heri** (Heri Khairiansyah Ismuhuyahya) | Direktur — **pengambil keputusan** | Semua keputusan desain/konten/harga naik ke dia. Minta arahannya lewat WhatsApp + laporan PDF (lihat `MEMORY.md`). |
| **Rafi Zimraan** | Yang mengerjakan | Pemilik repo & akun Google form. |
| **Meli** | Admin peserta | WA 0853-9366-9366, menerima konfirmasi transfer lini A & B. Di poster Seru-Seru RUN nomor ini = **Pendaftaran Mandiri**. |
| **Bang Wildan** | Kontak panitia | WA 0812-5072-1792 (nama dari README lama). Di poster Seru-Seru RUN nomor ini = **Pendaftaran Group**. Admin grup WA "Peserta Seru-Seru RUN 2027" bersama Bang Heri, dan **ikut menerima laporan Seru-Seru RUN** sejak 16 Des 2026. |
| **Yahya Organizer** | Pemilik rekening | Nama di rekening BSI 2024232215, dipakai lini A, B, dan C. |
| **Griya IT Nusantara** | Pembuat website | Credit di footer, `griyaitnusantara.my.id`. |

---

## 6. Aset & file di luar repo

- `~/Downloads/Poster RFN Virtual Run - link Google Form.jpg` — poster publik. **Per 20 Nov 2026
  masih mencantumkan link lama `forms.gle/...` dan belum ada NB ongkir** → butuh revisi.
- `~/Downloads/Banner Header Google Form RFN Virtual Run.png` — banner 1600×400, dipakai sebagai
  header kedua Google Form dan header laporan PDF.
- `~/Downloads/Alur Pendaftaran Virtual Run/` — alur A–Z (PDF + 4 JPG) & laporan 19 Nov 2026.
- `~/Downloads/WhatsApp Image 2026-12-03 at 08.09.46.jpeg` — poster Seru-Seru RUN (1080×1350).
  Logo, foto race pack, dan ikon website **dipotong dari file ini** karena file desain aslinya
  tidak ada. Kalau desainer punya logo asli, ganti `src/assets/Runners/seru-seru-logo.webp`.
- Laporan & aset Seru-Seru RUN di `~/Downloads/` (tidak di repo, berisi screenshot & data contoh):
  `Laporan Website Seru-Seru RUN Live - 5 Des 2026.pdf`,
  `Alur Formulir Seru-Seru RUN - Single, Couple, Family - 16 Des 2026.pdf` (13 halaman, semua bagian
  form per paket), `Laporan Formulir Seru-Seru RUN Diperbarui - 16 Des 2026.pdf` + `Pesan WA - Laporan
  Formulir Seru-Seru RUN - 16 Des 2026.txt`, dan folder `Logo Grup WhatsApp Seru-Seru RUN/` (3 opsi
  640×640 + pratinjau).
- `public/sizechart-10k-oranye.jpg` — **di dalam repo**, tapi bukan untuk website: file ini
  di-commit supaya punya URL publik (`raw.githubusercontent.com`) untuk disisipkan ke Google Form.

---

## 7. Hosting — kenyataan vs yang tertulis di config

**Domain live `runfornation.my.id` dilayani DomaiNesia** (IP 103.147.154.185), **bukan GitHub
Pages.** Push ke `main` menjalankan GitHub Actions yang deploy ke branch `gh-pages`, dan **itu
tidak menyentuh domain.** Perubahan baru benar-benar live setelah `dist/` diupload manual ke
hosting.

Artinya: **"sudah saya push" ≠ "sudah live".** Jangan pernah melaporkan sebuah perubahan sebagai
sudah tayang hanya karena CI hijau.

**`.htaccess`** (sejak 20 Nov 2026) ada di `public/.htaccess` dan ikut ter-copy ke `dist/` saat
build. Isinya (1) pengalihan short link `/RFNVirtual` → Google Form Virtual Run, dan (2) SPA
fallback supaya path apa pun (mis. link `/payment` lama) menampilkan website, bukan 404. Untuk mengganti
tujuan link, edit baris itu di `.htaccess` server (jangan menimpa seluruh file). Di File Manager
DomaiNesia, nyalakan **Show Hidden Files** dulu: file berawalan titik tersembunyi.

**Dua domain di satu akun cPanel (sejak 9 Des 2026).**

| Domain | Document root | Isi | Domain dibeli di | DNS |
|---|---|---|---|---|
| `seruserurun.my.id` | `public_html/seruserurun` | Seru-Seru RUN (build repo ini) | **Hostinger** (terdaftar 9 Des 2026, habis 9 Des 2029) | Nameserver Hostinger; A `@` → `103.147.154.185`, `www` CNAME ke domain utama. Diubah di hPanel → Domains → DNS/Nameserver |
| `runfornation.my.id` | `public_html/runfornation` | Website Run For Nation 2026 (`dist-runfornation-2026.zip`) | (tidak berubah) | (tidak berubah) |

- `seruserurun.my.id` adalah **Addon Domain** di cPanel yang sama. Paket hosting Hostinger **tidak**
  dibeli: Hostinger hanya tempat domain dan DNS-nya. Dicek di hPanel dan WHOIS 9 Des 2026: status
  domain **aktif**, tidak ada verifikasi yang menunggu, perpanjangan otomatis **mati** (domain sudah
  dibayar sampai Des 2029; setelah itu harus diperpanjang sendiri).
- **Jebakan saat membuat addon domain** (semuanya terjadi 9 Des 2026):
  1. Folder baru langsung diisi cPanel dengan `.htaccess` (blok PHP), `.user.ini`, `php.ini`. Zip
     build yang memuat `.htaccess` **menimpa** file itu saat diekstrak. Susunan akhir `.htaccess` di
     `public_html/seruserurun` dibuat sama dengan folder RFN: blok *Force to HTTPS* → blok PHP cPanel →
     isi `public/.htaccess`.
  2. Tombol *Force HTTPS Redirect* di halaman Domains **tidak tersedia** untuk addon domain di akun
     ini. Pengalihan http → https memakai blok `# BEGIN Force to HTTPS` di `.htaccess`.
  3. AutoSSL jalan sendiri saat domain dibuat dan **gagal** kalau DNS belum mengarah ke server. Di
     tema DomaiNesia tombol *Run AutoSSL* tidak ada; pemeriksaan ulang dipicu lewat fungsi cPanel
     `SSL/start_autossl_check` dari sesi cPanel yang sedang login. Sertifikat Let's Encrypt terbit
     beberapa menit kemudian (berlaku sampai 9 Mar 2027, diperpanjang otomatis).
  4. Folder kosong sempat dibuka sebelum diisi, jadi cache Nginx menyimpan halaman "Index of /" untuk
     `http://seruserurun.my.id/` dan terus menyajikannya (`X-Dynamic-Cache: STALE`) walau isinya sudah
     benar. Obatnya: cPanel → **Nginx Cache** → *Purge Cache* pada domain itu. **Isi foldernya dulu,
     baru buka domainnya.**
- Dicek dengan `curl` 9 Des 2026 pagi: `https://seruserurun.my.id/` 200 (judul Seru-Seru RUN),
  `www` 200, http → https 301, path acak 200 (SPA fallback); `https://runfornation.my.id/` 200 (judul
  Run For Nation), `/payment` 200, `/RFNVirtual` 302 ke form Virtual Run.
- Di `public_html/runfornation` masih ada sisa build Seru-Seru RUN yang tidak dipakai halaman mana pun
  (`seru-icon.png`, bundle di `assets/`, dan `deploy.zip` dari 7 Des). Tidak berbahaya; boleh dihapus
  kalau Rafi mau merapikan.

**Fakta server (dicek langsung di cPanel 5 Des 2026):**
- Document root `runfornation.my.id` = **`public_html/runfornation`**. `public_html` = website utama
  universitas; folder lain di dalamnya (daycare, pondok, kuttab, UMI, dst.) milik situs lain.
  Semua catatan lama di file ini yang menyebut "upload ke `public_html/`" maksudnya folder ini.
- `.htaccess` di folder itu berisi paksa HTTPS + blok PHP buatan cPanel. Pada 5 Des 2026 isi
  `public/.htaccess` **ditambahkan di bawahnya**; versi sebelumnya disimpan sebagai
  `.htaccess.bak-2026-12-05` (tidak bisa dibuka dari luar).
- Deploy Seru-Seru RUN pertama: 5 Des 2026 dini hari, lewat cPanel yang dibuka Rafi. Dicek dengan
  `curl`: `/` 200 (judul Seru-Seru RUN), http → https 301, `/RFNVirtual` 302 ke form Virtual Run,
  `/payment` 200, form tampil tanpa arahan WhatsApp.
- **Setelah deploy, browser yang pernah membuka versi lama bisa tetap menampilkannya** (dialami Rafi
  5 Des 2026: server sudah benar, tapi Chrome-nya masih menampilkan website RFN). Penyebabnya,
  server tidak mengirim `Cache-Control`, jadi browser boleh memakai `index.html` lama berhari-hari.
  Sejak 5 Des `.htaccess` mengirim `Cache-Control: no-cache` untuk `.html`. Cek server dengan
  `curl -sI https://runfornation.my.id/`; kalau server sudah benar, di browser cukup **Cmd+Shift+R**
  atau buka jendela Samaran. Jangan upload ulang: hasilnya sama.
- Di depan Apache ada cache milik DomaiNesia (header `X-Dynamic-Cache: HIT/MISS`) untuk `/`. Isinya
  ikut berganti setelah deploy; tambahkan `?v=123` di URL untuk melihat jawaban langsung dari server.

---

## 8. Data pribadi — garis merah

Project ini memegang data asli ratusan peserta (NIK, alamat, no. HP). Pernah ada **insiden
kebocoran nyata** (11 Juli 2026): sheet respons form dipublikasikan sebagai CSV "Seluruh dokumen"
sehingga ±299 baris data — termasuk NIK dan kontak darurat pihak ketiga — bisa diakses publik.
Detail lengkap & kebijakannya: [`internal/docs/security.md`](internal/docs/security.md) (**wajib
dibaca sebelum menyentuh apa pun yang berbau CSV/Sheets**).

Aturan praktis yang tidak bisa ditawar:
1. CSV yang dipakai di kode **hanya boleh** sheet turunan berisi kolom publik — tidak pernah sheet
   respons mentah.
2. Setiap kolom baru di Google Form atau form website dianggap **Sensitif** sampai dinyatakan
   sebaliknya.
3. Sebelum memakai link CSV apa pun, **periksa dulu header kolomnya.**

**Status `BuyerFeedToast.jsx` (diverifikasi 20 Nov 2026):** `BUYER_FEED_CSV_URL` sudah terisi dan
**aman** — CSV-nya hanya 3 kolom: `Nama Lengkap`, `Pilih Kategori Lari`, `Timestamp` (1.100 baris).
Remediasi insiden Juli sudah dijalankan. Kolom `Timestamp` adalah tambahan di luar "Nama +
Kategori" yang didokumentasikan — tidak berbahaya, tapi tidak dipakai widget.
**Dilepas 3 Des 2026:** widget ini tidak ada di website Seru-Seru RUN. Sheet `Public Feed` (berisi
nama ±1.100 peserta) tidak lagi dipakai kode mana pun, jadi publikasinya boleh dicabut.

---

## 9. Jebakan yang sudah pernah menggigit

- **Harga di dua tempat.** Sejak 3 Des 2026: `src/config/event.js` (yang dilihat peserta) dan
  `apps-script/registrasi.gs` (yang dicatat sebagai tagihan). `npm test` gagal kalau isinya beda,
  tapi **tidak tahu** apakah `.gs` yang baru sudah ditempel dan diterbitkan di Apps Script.
- **Google Forms, menu Indonesia:** jenis file **"Gambar" = Google Drawing**. Untuk
  screenshot/foto peserta, pilih **"Foto"**.
- **Upload gambar lokal ke Google Form via browser otomatis: tidak bisa** (picker dalam iframe,
  file chooser tertahan, fetch ke localhost diblokir). Jalan yang berhasil: taruh file di URL
  publik → "Sisipkan gambar → Melalui URL".
- **Klik pertama ke kolom deskripsi Google Form menyeleksi seluruh teksnya.** Klik sekali lagi
  untuk menaruh kursor, kalau tidak teks lama akan tertimpa saat mengetik.
- **Size jersey event offline tersebar di dua kolom spreadsheet** (`SIZE BAJU` dan `SIZE BAJU 5K`)
  sejak size M untuk 5K habis. Saat merekap, gabungkan keduanya.
- **Kolom "Ukuran Jersey" kosong untuk peserta Medal Only** di rekap Virtual Run — itu normal,
  bukan data rusak.
- **(Hanya untuk versi RFN; halaman ini dihapus di versi Seru-Seru RUN, 3 Des 2026.)**
  **Halaman `/payment` sengaja masih bisa dibuka lewat URL langsung** walau pendaftaran ditutup,
  supaya peserta yang terlanjur transfer bisa menyelesaikan pendataan. Jangan "dirapikan".
  **⚠️ Tapi per 20 Nov 2026, di server live `runfornation.my.id/payment` mengembalikan 404.**
  DomaiNesia tidak punya aturan SPA fallback (semua path ke `index.html`), jadi route React
  hanya jalan kalau user masuk dari halaman utama. Di `npm run dev` halaman itu normal.
  **Diperbaiki 20 Nov 2026** dengan aturan SPA fallback di `public/.htaccess` (sudah diuji di
  Apache lokal). Live setelah file itu di-upload. Kalau `.htaccess` di server hilang, `/payment`
  kembali 404.
  **⚠️ Diverifikasi ulang 24 Nov 2026: `.htaccess` ternyata belum pernah di-upload.**
  `curl` ke live memberi `/` → 200, tapi `/payment` → 404 dan `/RFNVirtual` → 404,
  keduanya halaman 404 bawaan Apache. Artinya short link yang dicetak & disebar **mati**, dan
  peserta yang sudah transfer tidak bisa menyelesaikan pendataan diri. Perbaikan ada di repo
  sejak 20 Nov tapi tidak berarti apa-apa sampai file itu naik ke `public_html/`.
- **Google Form yang punya pertanyaan Upload File selalu mewajibkan login Google.** Ini
  tidak bisa dimatikan lewat setelan apa pun. Kalau form harus ringan dibuka dari WhatsApp, jangan
  pakai pertanyaan upload. Minta file dikirim lewat WA admin.
  **Bukti lapangan 24 Nov 2026:** Rafi melaporkan "kebanyakan gagal upload bukti tf" di form
  Virtual Run. Yang memperparah: pertanyaan upload itu di-set **Wajib diisi**, jadi satu kegagalan
  upload membatalkan **seluruh** pendaftaran — nama, alamat, paket, dan size yang sudah diisi
  ikut hilang. Yang hilang pendaftarnya, bukan cuma lampirannya.
  Mitigasi yang tidak butuh persetujuan siapa pun: matikan **Wajib diisi**, dan matikan
  **"Izinkan hanya jenis file tertentu"** (filter itu menolak HEIC dari iPhone dan tidak
  melindungi apa pun).
  **Bukti lapangan 26 Nov 2026 — penyebabnya bukan cuma login.** Screenshot peserta menunjukkan
  dialog "Sisipkan file" Google **sudah terbuka** (artinya login Google berhasil), file PNG kecil
  dipilih, lalu muncul toast **"Ditolak server"**. Jadi upload-nya sendiri yang patah, bukan
  langkah login — menyuruh peserta login duluan **tidak** menyelesaikan masalah.
  Sebabnya: upload Google Form dijalankan Google Drive lewat **iframe terpisah** yang butuh
  cookie/session pihak ketiga. In-app browser memblokir atau memisahkan cookie itu, jadi request
  sampai ke server Drive tanpa token sah → ditolak.
  **Terjadi di in-app browser Instagram juga, bukan cuma WhatsApp.** Ini penting karena iklan Meta
  mengarahkan traffic persis lewat sana. Satu-satunya jalan keluar untuk peserta: titik tiga →
  **"Buka di Chrome"**.
  **Diverifikasi di form editor 26 Nov 2026:** kedua mitigasi di atas **belum dikerjakan** —
  `Wajib diisi` masih ON dan `Izinkan hanya jenis file tertentu` masih ON (Gambar/PDF/Foto).
  Kuota bukan penyebab: terpakai ~22 MB dari 1 GB. Jawaban masuk: 43 (dari 24 pada 24 Nov).
- **Daftar server yayasan (Google Sheet "List Domain & Server") tidak bisa dipercaya apa adanya.**
  Domain `runfornation.my.id` ada di IP `103.147.154.185` → server `lucca.id.domainesia.com`,
  cPanel di `https://lucca.id.domainesia.com:2083/`. Di tab *Yayasan - Hosting* baris IP itu ada
  tapi **kolom Url Login / User / Password kosong semua**. Akun induk DomaiNesia tercatat di tab
  lain, *Login Akun* (email akun yayasan, sengaja tidak ditulis di repo publik) — **dicoba 26 Nov 2026, password di sheet
  tidak cocok**: "Login Details Incorrect". Password itu dipakai ulang di banyak baris lain
  (sama persis untuk DomaiNesia & Warnahost, dan jadi wp-admin salah satu domain), jadi kemungkinan
  besar password lama yang sudah diganti tanpa memperbarui sheet.
  **Jangan menebak-nebak password di halaman login DomaiNesia** — ada Cloudflare verification dan
  percobaan gagal berulang bisa mengunci akun. Jalurnya: reset lewat email akun, atau minta ke
  pemegang akun. Sampai itu beres, `.htaccess` tidak bisa naik dan `/payment` + `/RFNVirtual`
  tetap 404.
- **TinyURL tanpa akun bisa kena halaman cek bot Cloudflare** (lihat §4). Jangan dipakai untuk
  link yang disebar ke publik.
- **`dist.zip` di repo tidak otomatis ikut `npm run build`.** Per 24 Nov 2026 isinya masih build
  **5 November** — tanpa `.htaccess` dan tanpa size chart 10K. Upload zip basi itu ke
  `public_html/` = menayangkan build lama dan 404-nya tetap ada, padahal terasa seperti sudah
  diperbaiki. **Selalu `npm run build` lalu zip ulang sebelum upload**, dan verifikasi dengan
  `unzip -l dist.zip | grep htaccess` — `.htaccess` berawalan titik, paling mudah hilang.
- **Sejak 3 Des 2026 `dist.zip` berisi Seru-Seru RUN.** Build website RFN terakhir disimpan di
  `dist-runfornation-2026.zip`. Jangan tertukar saat upload.

---

## 10. Lini C — Seru-Seru RUN (website ini)

Sumber: poster yang dikirim Rafi 3 Des 2026, kecuali tanggal: poster menulis 4 April, diganti Rafi
menjadi 25 April pada 15 Des 2026.

- **Event:** Seru-Seru RUN, "Run, Smile, Repeat". 5KM, **25 April 2027**, Halaman Ismuhu Yahya.
- **Harga tiket (sejak 17 Des 2026, pesan Rafi):** yang ditagih sekarang harga **Early Bird**.
  Rafi menulisnya per orang (ribu): Single 165 / normal 175, Couple 155 / normal 165, Family 150 /
  normal 160. Per paket: Single (1 orang) **Rp165.000** (normal Rp175.000) · Couple (2 orang)
  **Rp310.000** (normal Rp330.000) · Family (4 orang) **Rp600.000** (normal Rp640.000). Website
  mencoret harga normal (`normalPrice` di `PACKAGES`). Sebelum 17 Des: Single Rp160.000 (poster
  3 Des), Couple & Family sama.
- **Size chart jersey (sejak 17 Des 2026):** poster "Size Chart Jersey Seru-Seru RUN" yang dikirim
  Rafi lewat WhatsApp. Dewasa Unisex XXS, XS, S, M, L, XL, 2XL, 3XL; Ukuran Anak-anak S KIDS,
  M KIDS, L KIDS, XL KIDS; lebar & panjang per ukuran ada di `SIZE_CHART` (`src/config/event.js`).
  "Satuan: cm | Toleransi ukuran ±2 cm". Posternya tampil di section `#size`
  (`src/assets/Runners/seru-seru-size-chart.webp`).
- **Benefit:** jersey eksklusif, finisher medal, race bib, refreshment, doorprize menarik.
- **Kontak:** 0853-9366-9366 (Pendaftaran Mandiri) · 0812-5072-1792 (Pendaftaran Group).
- **Desain website:** arah "Race Day Pop" (3 Des 2026). Kanvas Claude Design (privat, milik Rafi),
  artboard Desktop & HP: https://claude.ai/artifact/GtCwuah8GtsGZkQQeLn4iD. Kanvas itu salinan
  visual; kode di repo yang berlaku, dan keduanya tidak saling memperbarui.

**Pendaftaran:** form di website → Apps Script → tab `Peserta` di Google Spreadsheet, satu baris per
peserta (20 kolom, terakhir "Bukti Transfer"). Langkah pasang ada di bagian atas
`apps-script/registrasi.gs`. **Bukti transfer wajib diunggah di form** (sejak 4 Des 2026) dan disimpan
Apps Script ke folder Drive; link file-nya masuk kolom "Bukti Transfer" di baris peserta pertama.

**Status 9 Des 2026:** pendaftaran **dibuka lagi** (`IS_REGISTRATION_OPEN = true`). Pada 7–9 Des 2026
sempat dimatikan dengan pesan "Top up dulu, pendaftaran belum bisa dibuka."; teks itu tetap disimpan
di `REGISTRATION_CLOSED_MESSAGE`. Menutup lagi = ubah saklar ke `false` di `src/config/event.js` lalu
deploy ulang.

**Tempat data (terpasang & diuji 4–5 Des 2026, semua di akun Google pribadi Rafi):**
- Spreadsheet "Pendaftaran Seru-Seru RUN 2027", tab `Peserta` (tab `Sheet1` kosong, sisa sheet baru,
  boleh dihapus). Cari judulnya di Google Drive Rafi.
- Folder Drive "Bukti Transfer - Seru-Seru RUN" di Drive Saya. Nama file:
  `SSR-XXXXXX - Nama Peserta Pertama.jpg`.
- **Link & ID keduanya sengaja tidak ditulis di repo**: repo ini publik di GitHub, dan isinya NIK
  serta bukti transfer (`security.md` §9).
- Apps Script "Pendaftaran Seru-Seru RUN" (terikat ke Spreadsheet, buka lewat Ekstensi → Apps Script).
  Deployment "Website Seru-Seru RUN v1" (Aplikasi web, jalankan sebagai: Saya, akses: Siapa saja).
  URL `/exec`-nya ada di `REGISTRATION_ENDPOINT` (`src/config/event.js`). **Versi 2** terpasang 16 Des
  2026 00.46 WIB (NIK hanya peserta 1, ukuran S, lengan panjang, tanggal 25 April); URL tidak berubah.
  **Versi 3** terpasang 17 Des 2026 09.30 WIB (tanpa NIK, 12 ukuran poster size chart, Single Early
  Bird Rp165.000). Diuji langsung ke `/exec` dengan `SSR-UJIV3S` (Single 3XL → Total 165000) dan
  `SSR-UJIV3C` (Couple XXS lengan panjang + S KIDS, peserta 1 sengaja membawa NIK palsu → Total 320000,
  kolom NIK kosong). Tiga baris uji dihapus, dua file buktinya dipindah ke Sampah Drive.
- Uji sungguhan 4 Des 2026 23.58 WIB: kiriman dari `npm run dev` masuk (kode `SSR-U2RU6M`, 20 kolom
  terisi, foto masuk folder). Baris uji lalu dihapus dan fotonya dipindah ke Sampah Drive.
- Uji Versi 2, 16 Des 2026 ±00.47 WIB: satu Couple (kode `SSR-UJICLD`) dikirim langsung ke `/exec`.
  Hasil: Total Tagihan 320000 (lengan panjang terhitung), peserta 2 tanpa NIK/tanggal lahir/usia,
  kolom U "Lengan Jersey" terisi (judul U1 diketik manual hari itu). Dua baris uji dihapus, file
  buktinya dipindah ke Sampah Drive.
- **Akses (5 Des 2026):** Spreadsheet dan folder sama-sama akses umum **Dibatasi**. Pemilik = akun
  pribadi Rafi; Editor = Bang Heri dan akun panitia Fun Run. Email-nya sengaja tidak ditulis di sini.
- **Data uji 5 Des 2026:** 7 baris "UJI CROSSCHECK …" (kode `SSR-36HVEC`, `SSR-Q7L67K`,
  `SSR-EG5AD7`) **sudah tidak ada** di tab `Peserta` per 16 Des 2026 (yang tersisa hanya pendaftaran
  asli). File bukti ujinya masih di folder Drive: per 17 Des 2026 ada 7 file "UJI …" dari 5 & 9 Des,
  dan Rafi memutuskan **dibiarkan** (jangan dibuang tanpa diminta).
- **Keamanan:** yang sudah terpasang dan celah yang belum ditutup ada di `security.md` §10.

**Bentuk form:** meniru Google Form RFN, diisi bagian demi bagian: Paket → Data peserta (satu bagian
per orang) → Kontak & darurat → Pembayaran (rekening + unggah bukti) → Periksa & kirim. Family = 8
bagian, Single = 5.

**Data yang diminta** (dasarnya pertanyaan Google Form RFN 2026, sejak 3 Des 2026 malam):
- peserta 1 (pendaftar): nama lengkap, tanggal lahir (DD-MM-YYYY), jenis kelamin, ukuran
  jersey (12 ukuran poster size chart, sejak 17 Des 2026), lengan jersey (pendek/panjang);
- peserta 2–4 (Couple/Family), sejak 15 Des 2026: nama lengkap, jenis kelamin, ukuran & lengan
  jersey saja. **Tanpa tanggal lahir**; kolomnya kosong di Spreadsheet;
- **NIK tidak ditanyakan sama sekali sejak 17 Des 2026** (Rafi: "kolom NIK silahkan hapus semua
  aja"). Kolom "NIK" (ke-8, H) tetap ada di Spreadsheet supaya kolom lain tidak bergeser; baris
  baru selalu kosong di situ. Baris yang masuk sebelumnya masih berisi NIK pendaftar;
- tagihan: harga paket + **Rp10.000 per jersey lengan panjang** (`LONG_SLEEVE_FEE`), dihitung ulang
  server ke kolom Total Tagihan; pilihan lengan di kolom ke-21 "Lengan Jersey";
- per pendaftaran: nomor WhatsApp, email, alamat domisili, nama + nomor WhatsApp + hubungan kontak
  darurat, nama club lari (opsional), pernyataan tanggung jawab, persetujuan data.

Pertanyaan RFN yang **tidak** dipakai: golongan darah (Rafi: "ini enggak usah"), cabang outlet (khusus Boedjang Group), usia
(dihitung server dari tanggal lahir pada hari lomba), kategori 5K/10K (diganti paket), dan NIK
(sejak 17 Des 2026). Baris lama di Spreadsheet masih memuat NIK: baca `security.md` §9.

**Acuan pertanyaan:** Rafi menunjuk form `1ZRpwDEb…` ("intinya samakan seperti ini"). Form itu sudah
ditutup dan dimiliki akun Google lain, jadi isinya tidak bisa dibaca dari sini; daftar di atas
diambil dari baris judul sheet respons varian Boedjang Group. Kalau Rafi menunjuk perbedaan lain,
ikuti dia, atau minta screenshot halaman edit form-nya.

**Grup WhatsApp peserta (16 Des 2026):** grup **"Peserta Seru-Seru RUN 2027"** dibuat Rafi; admin
antara lain Bang Heri. Link-nya ada di `PARTICIPANT_GROUP_URL` dan tampil sebagai tombol "Gabung
Grup Peserta" di halaman sukses (tidak di halaman utama). Logo usulan 640×640 ada di
`~/Downloads/Logo Grup WhatsApp Seru-Seru RUN/`. Karena link-nya terbaca di kode website, setelan
grup **Require admin approval harus On** dan **Add new members = Only admins** (per screenshot 16
Des 00.37 keduanya masih belum; Rafi sudah diberi tahu). Pesan: hanya admin. Satu grup WhatsApp
maksimal 1.024 anggota; yang bergabung hanya pendaftar (satu nomor per pendaftaran).

**Belum ada atau belum diputuskan (jangan dikarang):**

| Hal | Keadaan (per 3 Des 2026 kecuali disebut lain) |
|---|---|
| Pengerasan keamanan: anti-spam, publikasi CSV RFN, header keamanan, Pixel AAM, 2FA | **Belum dikerjakan** (5 Des 2026). Daftar, urutan, dan rencananya di `security.md` §10 |
| Petugas pemeriksa bukti transfer & kolom Status Bayar | Belum ditentukan. Ditanyakan ke Bang Heri lewat laporan 5 Des 2026 |
| Setelan grup WA peserta: Require admin approval On, Add new members Only admins | **Belum** (16 Des 2026). Diminta ke admin grup (Bang Heri / Bang Wildan) lewat laporan 16 Des 2026 |
| Foto grup WA peserta | Belum dipilih. 3 opsi dikirim di laporan 16 Des 2026, rekomendasi Opsi 1 (magenta resmi) |
| Vendor jersey sanggup 12 ukuran poster (XXS–3XL + 4 ukuran anak) & lengan panjang, termasuk lengan panjang anak, dan harganya tertutup | Belum dikonfirmasi ke vendor. Ditanyakan lewat laporan 16 Des 2026, lalu diperluas ke 12 ukuran di laporan 17 Des 2026 |
| Poster dengan tanggal 25 April 2027 | Belum ada. Poster yang beredar masih 4 April; website sudah 25 April (16 Des 2026) |
| ~~NIK hanya dari pendaftar: cukup untuk asuransi peserta / race pack?~~ | Selesai 17 Des 2026: Rafi meminta NIK dihapus dari form untuk semua peserta. Kalau asuransi ternyata butuh NIK, minta manual lewat WA |
| Teks "Pernyataan Tanggung Jawab Peserta" | Teks asli form RFN tidak tersimpan di repo maupun sheet. Teks sementara ada di `PARTICIPANT_STATEMENT` (`src/config/event.js`): **minta panitia memeriksa** |
| Jam mulai, batas & kuota pendaftaran, batas usia, ketentuan | Tidak ada di poster |
| Tambahan desain di luar poster: hitung mundur H-xx, nama hari "Minggu", harga per orang + label "Paling hemat" di Family | Dibuat 3 Des 2026 tanpa diminta. Rafi menilai desainnya "overall bagus" tanpa menolak satu pun, tapi belum disetujui secara khusus. Intro 3 langkah sudah diganti form per bagian |
| Isi baru kartu harga: label "Hemat RpX" dan jumlah jersey/medali/bib per paket | Dibuat 3 Des 2026 malam saat Rafi meminta kartu harga "diperbagus"; belum disetujui secara khusus. Sejak 17 Des 2026 "Hemat" = harga normal − harga Early Bird (dulu: selisih dengan beli Single satu per satu) |

**Sudah diputuskan Rafi (3 Des 2026, sore):**

| Hal | Keputusan |
|---|---|
| Rekening transfer | **BSI 2024232215 a.n. Yahya Organizer**, sama dengan lini A & B |
| Ukuran jersey | ~~M, L, XL~~ (diganti 15 Des 2026). ~~S, M, L, XL~~ (diganti 17 Des 2026). **Sesuai poster size chart:** XXS–3XL dewasa unisex + S KIDS–XL KIDS |
| Lengan panjang (15 Des 2026) | Pilihan per pelari, **+Rp10.000 per jersey**, ikut dijumlahkan ke total transfer |
| Batas Early Bird (17 Des 2026) | **Tidak ada** (Rafi: "ini enggak ada"). Harga Early Bird berlaku sampai Rafi meminta ganti. Saat itu: `price` = `normalPrice` di `event.js` **dan** `PAKET` di `.gs` |
| Biaya ukuran 2XL/3XL & anak, lengan panjang anak (17 Des 2026) | **Tidak ada biaya tambahan**: semua ukuran ikut harga paket. Lengan panjang (+Rp10.000) **boleh untuk semua ukuran, termasuk anak** (dipastikan ke Rafi: "biarkan seperti sekarang") |
| NIK di baris lama Spreadsheet (17 Des 2026) | **Dibiarkan.** Hanya pendaftaran baru yang tanpa NIK |
| NIK & tanggal lahir (15 Des 2026) | ~~Hanya peserta 1~~. Sejak 17 Des 2026 **NIK tidak ditanya siapa pun**; tanggal lahir hanya peserta 1 |
| Alamat website | ~~Menimpa `runfornation.my.id`~~ (dicabut 9 Des 2026). **Sekarang `seruserurun.my.id`**; `runfornation.my.id` dikembalikan ke website RFN dari `dist-runfornation-2026.zip`. Detail di §7 |
| Isi & bentuk form (malam) | **Mengikuti Google Form RFN**, termasuk NIK. Mencabut keputusan pagi yang sengaja tidak meminta NIK, alamat, tanggal lahir, dan golongan darah |
| Golongan darah (malam, setelahnya) | **Tidak ditanyakan.** Rafi: "ini enggak usah, intinya samakan seperti [Google Form RFN]" |
| Animasi (malam) | Rafi minta Beranda diberi animasi ("munculkan animation graphic") dan kartu harga diperbagus. Wujudnya ada di kode (`App.css`, blok HERO & HARGA TIKET) |

**Jebakan Apps Script:**
- Setelah mengubah `.gs`: **Kelola deployment → Edit → Versi baru**. "Deployment baru" membuat URL
  baru, dan website tetap mengirim ke URL lama.
- Akses harus **"Siapa saja"**. Pilihan "Siapa saja yang memiliki Akun Google" membuat semua kiriman
  gagal, karena browser peserta dialihkan ke halaman login.
- Spreadsheet baru hanya punya 1.000 baris. Script menambah baris sendiri; jangan dihapus bagian itu.
- Izin pertama kali (Jalankan `siapkanSheet`): jendela izin Google muncul sebagai **pop-up**. Kalau
  log eksekusi berputar terus tanpa jendela, pop-up-nya diblokir Chrome atau belum dijawab. Pilih
  akun pemilik Spreadsheet → Lanjutan → Buka (tidak aman) → Izinkan. Hanya pemilik akun yang bisa
  menekannya; agent tidak boleh.
