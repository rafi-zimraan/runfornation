# MEMORY.md — Catatan Keputusan & Riwayat

Tempat menyimpan **kenapa** sesuatu jadi seperti sekarang. Fakta yang berlaku hari ini ada di
[`KNOWLEDGE.md`](KNOWLEDGE.md); aturan kerja di [`CLAUDE.md`](CLAUDE.md). File ini isinya
keputusan bertanggal — jangan hapus entri lama walau sudah tidak berlaku, **tandai saja sebagai
dicabut**, karena keputusan yang dicabut pun memberi tahu alasan yang pernah dipertimbangkan.

Format: `### YYYY-MM-DD — Judul` lalu **Keputusan / Alasan / Konsekuensi**.
Entri terbaru di atas.

---

### 2026-12-17 — Size chart dari poster & harga Early Bird

**Permintaan (Rafi, lewat chat).**
- "Tampilkan dan perbaiki dari SIZE-nya menggunakan poster ini", lalu "samakan juga untuk text-nya
  agar sama seperti posternya". Poster: "Size Chart Jersey Seru-Seru RUN" (gambar WhatsApp 17 Des).
- "Single 165 EarlyBird normal: 175 · Couple 155 EarlyBird normal: 165 · Family 150 EarlyBird
  normal: 160 … ini masih pakai Early Bird harganya."

**Keputusan & tafsiran.**
- Ukuran = 12 pilihan poster, nama ditulis persis seperti poster ("2XL", "S KIDS"), dikelompokkan
  "Dewasa Unisex" & "Ukuran Anak-anak", dengan lebar × panjang di tiap tombol dan catatan
  "Satuan: cm | Toleransi ukuran ±2 cm". Mencabut S/M/L/XL (15 Des).
- Poster ditampilkan apa adanya di section baru **#size** ("Size Chart" di menu), bukan digambar
  ulang sebagai tabel: tabel HTML di sebelah poster akan menulis angka yang sama dua kali. Angkanya
  tetap ada sebagai teks di form dan di alt poster.
- Harga dibaca **per orang**: Couple 155 × 2 = Rp310.000 dan Family 150 × 4 = Rp600.000 sama dengan
  harga lama, jadi yang berubah hanya Single (160 → 165). Harga normal: Rp175.000 / Rp330.000 /
  Rp640.000, dicoret di kartu harga dan form.
- Label "Hemat RpX" di kartu harga kini = normal − Early Bird. Dulu = selisih dengan beli Single satu
  per satu; dua arti "hemat" di kartu yang sama membingungkan (Family: 60rb vs 40rb).

**Konsekuensi.**
- **Urutan deploy:** tempel `.gs` → Versi baru → baru upload website. Website baru + server lama
  menolak ukuran baru ("Ukuran jersey tidak tersedia.") dan menagih Single Rp160.000 di sheet
  padahal peserta melihat Rp165.000.
- Belum ada: batas Early Bird, harga 2XL/3XL & ukuran anak, lengan panjang untuk anak
  (`KNOWLEDGE.md` §10).

**Lanjutan: NIK dihapus (Rafi: "okey sama kolom NIK silahkan hapus semua aja").**
- Dibaca sebagai: pertanyaan NIK dihapus dari form untuk **semua** peserta, termasuk pendaftar.
  Tanggal lahir peserta 1 tetap (dipakai untuk usia saat lomba). Mencabut sebagian entri 15 Des.
- Kolom "NIK" (H) di Spreadsheet **tidak** dihapus: menghapusnya menggeser 13 kolom sesudahnya,
  sementara script menulis menurut urutan. Server kini selalu mengosongkannya, juga untuk kiriman
  website lama yang masih membawa NIK (diterima, NIK-nya dibuang).
- NIK di baris lama Spreadsheet tidak disentuh tanpa konfirmasi terpisah: menghapus data peserta
  asli tidak bisa dibatalkan dengan mudah.

**Tayang 17 Des 2026.** Apps Script Versi 3 09.30 WIB (diuji, baris & file uji dibersihkan), lalu
website ±09.39 WIB lewat link sesi cPanel dari Rafi: `deploy.zip` → `public_html/seruserurun`,
ekstrak, zip dibuang, `.htaccess` tidak tersentuh. Bundle live `index-fbc91bcf.js` identik dengan
build lokal (`cmp`).

**Jawaban Rafi sesudahnya.** NIK di 3 baris lama: **biarkan**. 7 file uji lama (5 & 9 Des) di folder
bukti transfer: **biarkan**. Batas Early Bird, biaya tambahan 2XL/3XL & ukuran anak: "ini enggak
ada" = tidak ada batas, tidak ada biaya tambahan. Karena "enggak ada" untuk lengan panjang anak bisa
berarti "tidak ada aturan khusus" atau "tidak ada jersey lengan panjang anak", ditanyakan sekali
lagi: **biarkan seperti sekarang** (anak boleh lengan panjang +Rp10.000). Tidak ada perubahan kode.

**Laporan.** `~/Downloads/Laporan Size Chart & Harga Early Bird Seru-Seru RUN - 17 Des 2026.pdf`
(2 halaman, format laporan 16 Des) + skrip WA `.txt` di folder yang sama, untuk Bang Heri & Bang
Wildan. Halaman 2 menulis keputusan di atas sebagai "ketentuan yang dipakai", lalu 2 hal yang masih
menunggu: vendor jersey sanggup 12 ukuran + lengan panjang anak, dan sisa laporan 16 Des (setelan
grup WA, foto grup, poster 25 April). Pesan WA juga mengingatkan pemeriksa pembayaran bahwa Single
sebelum 17 Des = Rp160.000.

### 2026-12-16 — Laporan form v2 untuk Bang Heri & Bang Wildan

**Permintaan (Rafi).** "Buatkan PDF dan pelaporannya untuk Bang Heri dan Bang Wildan, dan pesan
WhatsApp-nya." Ini laporan Seru-Seru RUN pertama yang juga ditujukan ke **Bang Wildan** (admin grup
peserta, nomor Pendaftaran Group).

**Yang dibuat.** `~/Downloads/Laporan Formulir Seru-Seru RUN Diperbarui - 16 Des 2026.pdf` (2 halaman,
format laporan 5 Des: 6 pekerjaan "Selesai", Sebelum → Sesudah, 3 screenshot HP, tabel total
transfer) + skrip WA di file `.txt` di folder yang sama.

**Lima hal yang ditanyakan** (masuk tabel "belum diputuskan" di `KNOWLEDGE.md` §10): setelan grup WA,
foto grup, vendor jersey (S & lengan panjang, cukupkah Rp10.000), poster 25 April, dan cukupkah NIK
pendaftar saja. Dua yang terakhir disebut di laporan sebagai pertanyaan tambahan dari Claude, karena
muncul sebagai akibat perubahan form, bukan dari permintaan. Rafi menyetujui isi laporan ("okey
bagus") tanpa membuang satu pun.

### 2026-12-16 — Tayang: form v2 (NIK peserta 1, ukuran S, lengan panjang, grup, 25 April)

**Keputusan (Rafi).** Setelah ditanya "langsung live?", Rafi mengirim link sesi cPanel + "nih
lanjutkan".

**Urutan yang dijalankan (16 Des, ±00.40–00.55 WIB).** Judul "Lengan Jersey" diketik di U1 →
`.gs` ditempel (kode lama di editor dicek dulu: sama persis dengan `HEAD`, jadi bisa dikembalikan
dari git) → **Versi 2** pada deployment yang sama → uji Couple sungguhan, lalu dibersihkan → upload
`deploy.zip` ke `public_html/seruserurun`, ekstrak, zip dibuang → dicek dengan `curl`: judul "25 April
2027", bundle `index-073b3a61.js`.

**Konsekuensi.** Mulai 16 Des 2026 dini hari, tanggal di website 25 April (sebelumnya situs live
masih 4 April), dan peserta bisa memilih lengan panjang yang mengubah nominal transfer. Mutasi
rekening yang tidak bulat ke harga paket kini wajar (+Rp10.000 per lengan panjang).

### 2026-12-16 — Tempat link grup WhatsApp peserta di halaman sukses

**Permintaan (Rafi).** "Di akhir nantinya kasih link group", plus rekomendasi logo & nama grup.

**Yang dibuat.** `PARTICIPANT_GROUP_URL` (kosong) di `event.js`; halaman sukses menampilkan kartu
"Gabung Grup Peserta" hanya kalau link diisi. Tombolnya kuning (`btn--primary`), bukan hijau, supaya
tidak kembar dengan tombol "Hubungi Panitia". Tiga logo grup dibuat dari logo & warna poster.

**Alasan.** Link ditaruh di halaman sukses, bukan di halaman utama, supaya yang diajak masuk hanya
yang sudah mendaftar. Tapi link tetap terbaca di kode JavaScript yang publik, jadi penyaringan
sebenarnya ada di setelan grup ("Setujui anggota baru").

**Lanjutan (16 Des, dini hari).** Rafi membuat grup dengan nama yang direkomendasikan, "Peserta
Seru-Seru RUN 2027", lalu mengirim link-nya; `?mode=gi_t` (penanda dari tombol bagikan WhatsApp)
dibuang. Link dicek ke halaman undangan WhatsApp: judulnya cocok. Belum diketahui logo mana yang
dipasang.

### 2026-12-15 — NIK hanya peserta 1, ukuran mulai S, pilihan lengan panjang +Rp10.000

**Keputusan (Rafi).**
- "Hilangkan NIK dan tanggal lahir" untuk peserta ke-2 paket Couple (Rafi menyebutnya "double") dan
  peserta ke-2, 3, 4 paket Family. Hanya peserta 1 (pendaftar) yang masih ditanya.
- Ukuran jersey "seperti Run For Nation, bisa dari S" → **S, M, L, XL**. Dibaca sebagai ukuran
  jersey RFN Virtual Run (S/M/L/XL). Chart RFN offline yang lebih lama juga punya XXS, XS, 2X, 3X;
  itu **tidak** ditambahkan karena Rafi hanya menyebut "dari S".
- Jersey **lengan panjang menambah Rp10.000** per jersey dan harus "terakumulasi di payment invoice
  akhirnya". Mencabut sebagian entri 3 Des 2026 malam: lengan panjang dulu tidak diambil karena
  khusus Boedjang Group.

**Yang diubah.**
- `needsIdentity(i)` di `registration.js` (= `i === 0`) menentukan siapa yang ditanya NIK & tanggal
  lahir; `periksa()` di `.gs` memakai aturan yang sama. Pemeriksaan "NIK kembar" dihapus karena
  tinggal satu NIK per pendaftaran.
- Setiap pelari memilih lengan **Pendek / Panjang** (wajib, tanpa pilihan bawaan, supaya tidak ada
  yang "terpilih" lengan pendek tanpa sadar). `getBill()` menjumlahkan harga paket + Rp10.000 per
  lengan panjang; dipakai di bagian Pembayaran (dengan rincian), ringkasan, halaman sukses, dan pesan
  WhatsApp. Server menghitung sendiri lewat `tagihan()`.
- Kolom **"Lengan Jersey" = kolom ke-21 (U)**, di ujung kanan, karena sheet sudah berisi data.
  Total Tagihan baris pertama kini sudah termasuk biaya lengan panjang.
- Kiriman tanpa `lengan` (website versi lama yang masih tersimpan di cache browser) diterima sebagai
  lengan pendek, supaya pendaftaran tidak gagal di masa peralihan.
- Sekalian: nomor rekening di kartu Pembayaran terpotong dua baris di HP 390 px ("202423221 / 5").
  Kini satu baris, label di atas nilainya.

**Konsekuensi.**
- **Urutan deploy penting:** ketik judul "Lengan Jersey" di U1 → tempel `.gs` → Versi baru → baru
  upload website. Website baru + server lama menolak semua Couple/Family ("NIK harus 16 angka.") dan
  ukuran S. Server baru + website lama tetap aman.
- Baris peserta ke-2 dst. kini kosong di kolom NIK, Tanggal Lahir, dan Usia Saat Lomba. Baris yang
  masuk sebelum perubahan ini tetap berisi NIK.
- Alur lengkap ketiga paket dipotret ke `~/Downloads/Alur Formulir Seru-Seru RUN - Single, Couple,
  Family - 16 Des 2026.pdf` (data contoh, kiriman disimulasikan).

### 2026-12-15 — Tanggal event diganti: 4 April → 25 April 2027

**Keputusan (Rafi).** "Ganti tanggalnya menjadi 25 April". Alasannya tidak disebutkan. Hari tetap
Minggu. Poster 3 Des 2026 masih menulis 4 April, jadi untuk tanggal, poster bukan acuan lagi.

**Yang diubah.** `EVENT.date` & `EVENT.isoDate`, `TANGGAL_LOMBA` di `registrasi.gs`, judul & deskripsi
`index.html`, dan test. Hitung mundur dan nama hari mengikuti `isoDate`.

**Konsekuensi.** Usia di Spreadsheet dihitung server dari `TANGGAL_LOMBA`, jadi `.gs` harus ditempel
ulang dan diterbitkan sebagai **Versi baru**. Sebelum itu, peserta yang berulang tahun 5–25 April
tercatat setahun lebih muda. Baris yang sudah masuk tidak ikut berubah.

### 2026-12-09 — Pendaftaran dibuka lagi

**Keputusan (Rafi).** Setelah melihat website live, Rafi meminta "munculkan di server" dan memilih
**buka form pendaftaran** saat ditanya maksudnya. Ini mencabut penutupan sementara 7 Des 2026
("Top up dulu"). Alasannya, termasuk apakah top up-nya sudah dilakukan, tidak disebutkan.

**Yang diubah.** `IS_REGISTRATION_OPEN` → `true`. `REGISTRATION_CLOSED_MESSAGE` dibiarkan, jadi
menutup lagi cukup membalik saklar. Apps Script dan endpoint tidak berubah: tidak perlu menerbitkan
versi baru atau mengirim pendaftaran uji.

**Konsekuensi.** Peserta bisa mendaftar dan mentransfer lagi lewat `seruserurun.my.id`. Celah di
`internal/docs/security.md` §10 (anti-spam, dst.) masih terbuka, sama seperti saat pendaftaran
pertama kali dibuka 5 Des 2026.

**Deploy (±10.45 WIB).** Build `index-6693a771.js` diunggah ke `public_html/seruserurun` lalu
diekstrak lewat sesi cPanel. Sesi lama terputus karena IP berubah, jadi Rafi login ulang dan memberi
URL sesinya. `.htaccess` server tidak tersentuh, dan zip-nya dipindah ke Trash. Dicek dengan `curl`
dan Chrome: `/` menyajikan bundle baru (`X-Dynamic-Cache: MISS`), dan `#daftar` menampilkan
"Formulir Pendaftaran", bagian 1 dari 5.

### 2026-12-09 — Seru-Seru RUN pindah ke `seruserurun.my.id`; `runfornation.my.id` kembali ke website RFN

**Keputusan (Rafi).** "UI-nya berubah menjadi runfornation lagi aja", dan website Seru-Seru RUN
"upload di domain baru aja". Alasannya tidak disebutkan. Ini mencabut keputusan 3 Des 2026 (Seru-Seru
RUN menimpa `runfornation.my.id`) dan menyelesaikan penundaan domain 7 Des 2026.

**Pilihan hosting (Rafi).** Domain dibeli di Hostinger, tapi websitenya tetap di cPanel DomaiNesia
sebagai Addon Domain. Paket hosting Hostinger tidak dibeli: cukup satu A record yang diarahkan ke
server DomaiNesia.

**Yang dilakukan** (lewat cPanel & hPanel yang dibuka Rafi):
- Addon domain `seruserurun.my.id` → `public_html/seruserurun`, build hari itu diunggah ke sana
  (pendaftaran masih ditutup, pesan "Top up dulu"). Kode tidak berubah.
- A record `@` di Hostinger diganti dari IP parkir ke `103.147.154.185` (TTL 300; hPanel menolak
  TTL di bawah 60).
- `dist-runfornation-2026.zip` diekstrak ke `public_html/runfornation` tanpa `.htaccess`-nya.
- Sertifikat SSL terbit, http dialihkan ke https, cache Nginx yang basi dibersihkan.

**Urutan yang dipakai, dan kenapa.** Domain baru disiapkan dan dicek dulu, baru domain lama
dikembalikan, supaya Seru-Seru RUN tidak sempat hilang dari internet.

**Konsekuensi.**
- Build repo ini sekarang diunggah ke **`public_html/seruserurun`**. Mengunggahnya ke
  `public_html/runfornation` berarti menimpa website RFN lagi.
- Link atau iklan Seru-Seru RUN yang sudah tersebar dengan alamat `runfornation.my.id` kini membuka
  website Run For Nation. Perlu diganti ke `seruserurun.my.id`.
- Empat jebakan addon domain yang ditemui hari itu dicatat di `KNOWLEDGE.md` §7.

### 2026-12-07 — Pendaftaran dimatikan sementara ("Top up dulu"); domain baru ditunda

**Keputusan (Rafi).** Matikan pendaftaran sementara dan tampilkan pesan "Top up dulu, pendaftaran
belum bisa dibuka." Ganti link ke `seruserurun.my.id` **ditunda**: domain itu belum aktif (DNS
kosong saat dicek 7 Des 2026), jadi semua sebutan domain tetap `runfornation.my.id` sampai domain
baru resolve dan siap dipakai.

**Yang diubah.** `IS_REGISTRATION_OPEN` → `false`; teks pesan dipindah ke
`REGISTRATION_CLOSED_MESSAGE` di `src/config/event.js` supaya tidak ditulis di komponen. Judul
bagian berubah menjadi "Pendaftaran belum bisa dibuka".

**Konsekuensi.** Form, endpoint, dan Apps Script tidak dihapus — membuka pendaftaran lagi cukup
mengubah saklar ke `true` dan deploy ulang. Sama seperti sebelumnya: **push bukan live**; perubahan
baru terlihat setelah `dist/` diunggah ke `public_html/runfornation`.

### 2026-12-05 — Pemeriksaan keamanan setelah live: data terkunci, anti-spam belum ada

**Pemicu.** Rafi: "sudah ada pengamanannya / cybersecurity, kan?", lalu setelah membaca hasilnya:
"okey good, masukkan ke brain project".

**Keputusan.** Hasilnya **dicatat dulu** di `internal/docs/security.md` §10. Perbaikannya belum
diminta, jadi jangan dianggap sudah dikerjakan.

**Alasan urutan prioritas di §10.**
- Anti-spam paling atas: alamat endpoint pasti terlihat di kode website, dan satu skrip saja cukup
  untuk mengisi sheet dengan sampah serta menghabiskan kuota Drive akun pribadi Rafi.
- CSV RFN kedua: isinya hanya nama + kategori (Terbatas), tapi tujuannya (widget "pembeli terbaru")
  sudah hilang bersama website RFN.
- Header keamanan ketiga: risikonya kecil karena form tidak punya aksi berbahaya yang bisa dipicu
  lewat clickjacking.

**Temuan yang tidak terduga.** Ekstrak build di cPanel tidak menghapus file lama di `assets/`.
Tiga bundle JS dari Agustus–Oktober masih bisa diunduh dan memuat link CSV `Public Feed` RFN.
Bundle November sengaja dibiarkan karena browser dengan cache halaman RFN lama masih memuatnya
(lihat juga catatan cache di `KNOWLEDGE.md` §7).

### 2026-12-05 — Seru-Seru RUN live; akses data dikunci; riwayat git dibersihkan sebelum push

**Keputusan (Rafi).** "Kalau hasil pengisian Single, Couple, dan Family sudah benar, push", lalu
"push dan deploy" dan membuka cPanel DomaiNesia untuk diakses.

**Yang dilakukan.**
- Uji lewat browser: Single `SSR-36HVEC`, Couple `SSR-Q7L67K`, Family `SSR-EG5AD7` (bukti PNG, JPG,
  PDF). 7 baris & 3 file cocok dengan isian. **Data uji ini sengaja dibiarkan** untuk dicek Rafi;
  hapus (nama berawalan "UJI CROSSCHECK") sebelum pendaftaran dipromosikan.
- Spreadsheet & folder bukti sempat diatur "Siapa saja yang memiliki link dapat melihat" (oleh
  Rafi saat membagikan ke Bang Heri). Diubah ke **Dibatasi**; Bang Heri &
  `ismuhuyahyafunrun@gmail.com` tetap Editor.
- Repo ternyata **publik**. Link Spreadsheet/folder tidak ditulis di repo, dan email akun induk
  DomaiNesia dihapus dari dua commit dokumentasi 26 Nov yang belum pernah di-push (riwayat ditulis
  ulang: `4c8408d` → `ed5d8d9`). `main` lalu di-fast-forward dan di-push.
- Deploy ke `public_html/runfornation` (bukan `public_html/`), `.htaccess` server digabung. Detail
  di `KNOWLEDGE.md` §7.

**Alasan.** Spreadsheet berisi NIK dan folder berisi bukti transfer (level Kritis, `security.md`);
link "siapa saja" + repo publik = data peserta bisa dibaca siapa pun yang menemukan link-nya.

### 2026-12-04 — Bukti transfer diunggah di form ke Drive; Spreadsheet terpasang

**Keputusan (Rafi).** "Harus ada bukti tf nya", dan form harus "terhubung ke Google Drive untuk
penyimpanan foto bukti TF peserta". **Mencabut** keputusan 3 Des bahwa bukti transfer dikirim lewat
WhatsApp. Rafi juga meminta kotak kuning "Pratinjau lokal…" di `npm run dev` dihapus ("kenapa masih
ada seperti ini!!!"): peringatan itu hilang dari kode, bukan hanya disembunyikan.

**Yang dibuat.**
- Bagian baru "Pembayaran" sebelum Periksa & kirim: total, rekening (tombol Salin), unggah bukti
  (JPG/PNG/WebP/HEIC/PDF, maks 5 MB; foto di atas 1 MB dikecilkan di browser).
- `registrasi.gs` menyimpan file ke folder "Bukti Transfer - Seru-Seru RUN" lalu menulis link-nya di
  kolom ke-20. Kode `SSR-XXXXXX` yang sudah tercatat tidak membuat file kedua.
- Spreadsheet, Apps Script, dan deployment dibuat lewat Chrome di akun Google pribadi Rafi.
  Lokasi & link: `KNOWLEDGE.md` §10. Diuji dengan satu pendaftaran palsu, lalu dibersihkan.

**Alasan.** Upload di Google Form RFN memaksa peserta login Google dan banyak yang gagal (lihat
§ bukti lapangan 24 & 26 Nov). Form sendiri + Apps Script tidak butuh login peserta, dan folder Drive
tetap privat milik panitia.

**Konsekuensi.** Laporan PDF 4 Des pagi (`~/Downloads/Laporan Website Seru-Seru RUN - 4 Des 2026.pdf`)
masih menyebut bukti lewat WhatsApp: sudah usang. Website live baru berubah setelah `dist.zip`
diupload ke DomaiNesia.

### 2026-12-03 (malam, lanjutan) — Golongan darah dihapus, Beranda beranimasi, kartu harga baru

**Keputusan (Rafi), setelah melihat form per bagian di browser.**
- "Golongan darah: ini enggak usah. Intinya samakan seperti [Google Form RFN `1ZRpwDEb…`]."
  Pertanyaan itu dihapus dari form, `registrasi.gs` (`KOLOM` kini 19), dan test.
- Beranda: "saya ingin munculkan animation graphic". Harga tiket: "ini juga diperbagus".

**Yang dibuat.**
- Hero: logo masuk seperti dicap, stiker meletup, judul naik berurutan, foto race pack berayun
  masuk lalu melayang, lencana bulat "Seru-Seru RUN • Run, Smile, Repeat" berputar, bintang
  berkelip, garis cahaya berlari di lintasan, kilau lewat di tombol Daftar Sekarang.
- Kartu harga bergaya tiket lomba: kepala berwarna, label "Hemat RpX", jumlah jersey/medali/bib per
  paket, garis sobek bertakik, kartu muncul satu per satu saat terlihat.

**Alasan.**
- Golongan darah ada di sheet varian Boedjang Group yang dipakai sebagai contekan, bukan permintaan
  Rafi. Form `1ZRpwDEb…` sendiri tidak bisa dibaca (ditutup, akun lain).
- Animasi CSS saja: tanpa library tambahan, dan mudah dimatikan untuk `prefers-reduced-motion`.

**Konsekuensi.** Kalau Rafi menunjuk pertanyaan lain yang berbeda dari form RFN, ikuti dia. "Hemat
RpX" dan jumlah isi paket belum disetujui khusus (KNOWLEDGE §10).

### 2026-12-03 (malam) — Form pendaftaran mengikuti Google Form RFN, diisi per bagian

**Keputusan (Rafi).** Desain keseluruhan "overall bagus", tapi bagian pengisian formulir masih jelek.
Form diminta mengikuti format Google Form Run For Nation, dan datanya masuk ke Spreadsheet.

**Yang berubah.**
- **Pertanyaan = Google Form RFN 2026:** NIK, tanggal lahir, jenis kelamin (Laki-laki/Perempuan),
  ~~golongan darah~~ (dihapus malam itu juga, lihat entri di atas), alamat domisili, kontak darurat beserta hubungannya, club lari, pernyataan
  tanggung jawab. Email kini wajib. Daftarnya dibaca dari **baris judul** sheet respons RFN, bukan
  isi datanya: Google Form-nya sudah ditutup dan dimiliki akun Google lain.
- **Tidak diambil:** upload bukti pembayaran (alasannya di entri pagi di bawah), cabang outlet &
  jersey lengan panjang (khusus Boedjang Group), kolom usia (dihitung server dari tanggal lahir),
  kategori 5K/10K (diganti paket).
- **Tampilan ala Google Form:** banner, lalu bagian demi bagian (Paket → satu bagian per peserta →
  Kontak & darurat → Periksa & kirim) dengan garis progres, tombol Kembali/Berikutnya, dan ringkasan
  yang bisa diubah sebelum dikirim. Menggantikan satu kartu panjang + intro 3 langkah.

**Alasan bentuk teknis.**
- **Per bagian, bukan satu halaman panjang:** paket Family berarti 4 × 6 isian. Di satu halaman,
  kesalahan di peserta 1 tidak terlihat dari tombol kirim. Validasi jalan per bagian, jadi kesalahan
  ketahuan di tempatnya.
- **Tanggal lahir diketik DD-MM-YYYY**, bukan pemilih tanggal, seperti contoh di form RFN: memilih
  tahun 1970-an di kalender HP merepotkan. Kolomnya merapikan sendiri ("7-8-1995" → "07-08-1995").
- **NIK & tanggal ditulis sebagai teks** (apostrof) supaya tidak menjadi 6,17E+15 atau dibaca ulang
  oleh Google Sheets.
- **Usia dihitung server pada 4 April 2027** (sejak 15 Des 2026: 25 April 2027), bukan dikirim dari
  browser.

**Konsekuensi.**
- Spreadsheet kini memuat **NIK (level Kritis)**. Aturan `internal/docs/security.md` §9 berlaku penuh.
- Teks pernyataan tanggung jawab **sementara**, karena teks asli RFN tidak tersimpan. Panitia perlu
  memeriksa `PARTICIPANT_STATEMENT` di `src/config/event.js`.
- Kanvas Claude Design masih menampilkan form lama.

---

### 2026-12-03 — Tampilan didesain ulang: "Race Day Pop"

**Keputusan.** Rafi menilai UI versi pertama "jelek sekali" dan minta mengambil inspirasi dari
Dribbble, Pinterest, dan Claude Design. `App.css` ditulis ulang dari nol; hero, harga tiket,
benefit, pendaftaran, dan footer disusun ulang. Rancangan yang sama dibuat di kanvas Claude Design
(link di `KNOWLEDGE.md` §10).

**Alasan.**
- Warna dan gaya diambil dari poster supaya website dan poster terasa satu event: magenta, ungu tua,
  kuning; garis ungu tebal + bayangan padat meniru outline logo.
- Referensi Pinterest (landing page maraton Kyiv, template FitRun, halaman event maraton dengan
  hitung mundur, poster Marathon Race): judul miring besar ala nomor bib, pita info, kartu harga,
  garis lintasan lari. Dribbble menolak akses otomatis, jadi tidak dipakai.

**Konsekuensi.**
- Empat tambahan yang tidak ada di poster **menunggu persetujuan Rafi**: hitung mundur H-xx, nama
  hari "Minggu", harga per orang + label "Paling hemat" (Family Rp150.000/orang), dan intro 3 langkah
  di bagian pendaftaran. Hapus kalau tidak disetujui. *(Malam harinya Rafi menilai desainnya
  "overall bagus" tanpa menolak satu pun; intro 3 langkah diganti form per bagian.)*
- Font kini Archivo + Plus Jakarta Sans dari Google Fonts; Fredoka/Poppins tidak dipakai lagi.
- Kanvas Claude Design hanya salinan visual: mengubah kode tidak mengubah kanvas, dan sebaliknya.

---

### 2026-12-03 (sore) — Rekening, ukuran jersey, dan domain diputuskan

**Keputusan (Rafi).**
- **Rekening = rekening RFN**, BSI 2024232215 a.n. Yahya Organizer. `PAYMENT` diisi, jadi halaman
  sukses kini menampilkan rekening dan tombol "Kirim Bukti Transfer".
- **Ukuran jersey = RFN 2026: M, L, XL** dewasa unisex. S dari Virtual Run dibuang; tidak ada XXL
  atau ukuran anak walau ada paket Family.
- **Website menimpa `runfornation.my.id`**, dengan syarat website RFN dizip dulu supaya bisa dipakai
  lagi sewaktu-waktu.

**Konsekuensi.**
- `dist-runfornation-2026.zip` = `dist.zip` lama, dibuktikan identik dengan build ulang commit
  `ed5d8d9`. `dist.zip` sekarang berisi Seru-Seru RUN.
- Kalau nanti butuh ukuran lain, ubah `JERSEY_SIZES` di `event.js` **dan** `UKURAN` di
  `registrasi.gs`, lalu terbitkan Versi baru di Apps Script.

---

### 2026-12-03 — Website dialihkan ke Seru-Seru RUN, Google Form diganti form sendiri

**Keputusan.** Atas permintaan Rafi, isi dan tampilan website diganti mengikuti poster Seru-Seru RUN.
Google Form dilepas dari website: peserta mengisi data langsung di halaman, dan datanya masuk ke
Google Spreadsheet lewat Apps Script (`apps-script/registrasi.gs`).

**Alasan pilihan teknis.**
- **Apps Script**, bukan layanan form pihak ketiga: gratis, data tetap di akun Google panitia, dan
  Spreadsheet tidak perlu dipublikasikan atau dibagikan (pelajaran insiden 11 Juli).
- ~~**Bukti transfer lewat WhatsApp**, bukan upload.~~ *(Dicabut 4 Des 2026: Rafi meminta bukti
  diunggah di form ke Google Drive, lihat entri 2026-12-04.)* Upload di Google Form terbukti
  menggagalkan pendaftaran di browser Instagram & WhatsApp (entri 24 & 26 Nov). Di sini data peserta
  tersimpan dulu, baru pembayaran diurus, jadi gagal kirim bukti tidak menghilangkan pendaftar.
- ~~**Rekening dikosongkan.**~~ *(Dicabut sore harinya: Rafi memilih rekening RFN, lihat entri di
  atas.)* Poster tidak mencantumkannya. Memakai rekening RFN tanpa konfirmasi
  berisiko uang peserta nyasar.
- ~~**Data pribadi dikurangi** dari form RFN: tanpa NIK, alamat, tanggal lahir, dan golongan darah.
  Yang diminta hanya yang dibutuhkan untuk BIB, jersey, dan keadaan darurat.~~ *(Dicabut malam
  harinya: Rafi minta form mengikuti Google Form RFN, lihat entri paling atas.)*
- **Satu baris per peserta**, bukan per pendaftaran, supaya rekap jersey tinggal difilter. Di form
  RFN ukuran pernah tersebar di dua kolom (entri 2 Nov) dan menyulitkan rekap.
- **Router, AOS, PapaParse, dan react-typed dilepas.** Website tinggal satu halaman, dan celah
  keamanan `react-router` 6 hanya ditambal di versi 7. Audit dependensi produksi kembali nol.
- **Tema gelap dilepas.** Identitas posternya pink terang.

**Konsekuensi.**
- Halaman `/payment`, size chart, ketentuan, widget pembeli, dan layer penutupan RFN tidak ada lagi
  di kode. Versi terakhirnya di commit `ed5d8d9`.
- Begitu versi ini diunggah ke `runfornation.my.id`, peserta RFN yang sudah transfer tapi belum
  mengisi data harus lewat WhatsApp Meli.
- Google Form Virtual Run dan short link `/RFNVirtual` **tidak disentuh**.
- **Belum live dan belum tersambung ke Spreadsheet.** Daftar yang menunggu keputusan ada di
  [`KNOWLEDGE.md`](KNOWLEDGE.md) §10. Script baru diuji dengan Spreadsheet tiruan, belum di akun
  Google sungguhan.

---

### 2026-11-26 (malam) — Akses server ternyata tidak ada sama sekali, bukan cuma salah tab

**Temuan.** Mengejar sebab `/payment` & `/RFNVirtual` 404 sejak 20 Nov, akun induk DomaiNesia
akhirnya ketemu di tab *Login Akun* sheet "List Domain & Server" — tab yang berbeda dari
*Yayasan - Hosting* yang selama ini dicek (dan yang kolom loginnya kosong). Sempat dilaporkan
sebagai "sudah ketemu". **Lalu dicoba, dan passwordnya ditolak**: "Login Details Incorrect".

**Jadi masalahnya bukan salah tab, tapi catatannya basi.** Password di sheet itu dipakai ulang
di banyak baris (identik untuk DomaiNesia & Warnahost, dan jadi wp-admin domain lain), pola khas
password lama yang sudah diganti tanpa sheet-nya diperbarui.

**Keputusan.** Tidak menebak password lain — halaman login DomaiNesia pakai Cloudflare
verification, dan percobaan gagal berulang berisiko mengunci akun yang menaungi ~20 domain
yayasan. Jalurnya: reset lewat email akun (email akun yayasan, sengaja tidak ditulis di repo publik, Rafi belum tentu punya
aksesnya) atau minta ke pemegangnya. Dinaikkan ke Bang Heri lewat laporan PDF.

**Pelajaran.** Laporan PDF sempat dikirim ulang menyatakan akses "sudah ketemu" sebelum benar-benar
dicoba login. Catatan yang ada ≠ akses yang berfungsi — verifikasi dulu, baru laporkan selesai.
Ini pengulangan jebakan yang sama dengan `.htaccess`: "beres di repo" ≠ "beres di server".

---

### 2026-11-26 — "Ditolak server": upload gagal **setelah** login berhasil, dan di Instagram juga

**Temuan.** Screenshot peserta (WA, 18.03) menunjukkan urutan yang mengoreksi dugaan 20 & 24 Nov:
dialog **"Sisipkan file" Google sudah terbuka** — artinya peserta **lolos login Google** — file
`inbound…png` berukuran kecil dipilih, lalu muncul toast **"Ditolak server"**. Bar browser
bertuliskan `docs.google.com` dengan subjudul **"Instagram"**, jadi form dibuka dari **in-app
browser Instagram**, bukan WhatsApp.

**Dua koreksi atas catatan sebelumnya:**
1. Penyebabnya **bukan** sekadar "login Google sering ditolak di in-app browser". Login bisa
   berhasil dan upload tetap gagal. Upload Form dijalankan Drive lewat iframe terpisah yang butuh
   cookie pihak ketiga; in-app browser memisahkan cookie itu, jadi request sampai ke Drive tanpa
   token sah. Konsekuensinya: saran "login dulu baru isi form" **tidak menyelesaikan apa pun**.
2. Ini terjadi di **Instagram**, bukan cuma WhatsApp. Penting karena iklan Meta mengarahkan
   traffic persis lewat in-app browser itu. Jalan keluar satu-satunya untuk peserta: titik tiga →
   **"Buka di Chrome"**.

**Verifikasi di form editor (26 Nov).** Dua mitigasi yang 24 Nov diserahkan ke Rafi untuk
langsung dikerjakan **ternyata belum dikerjakan**: `Wajib diisi` masih ON, dan `Izinkan hanya
jenis file tertentu` masih ON (Gambar/PDF/Foto, maks 1 file, 1 GB). Kuota dicek dan **bukan**
penyebab — baru ~22 MB terpakai dari 1 GB. Jawaban masuk sudah **43** (dari 24 pada 24 Nov).

**Konsekuensi.** Selama `Wajib diisi` ON, setiap kegagalan upload tetap membatalkan seluruh
pendaftaran. Dengan 43 jawaban masuk dan iklan jalan, jumlah pendaftar yang hangus di tengah
jalan tidak terlihat di mana pun — yang gagal tidak meninggalkan baris apa pun di spreadsheet.
Usulan menghapus pertanyaan upload (ke WA Meli 0853-9366-9366) masih **menunggu Bang Heri**
sejak 24 Nov.

**Pelajaran.** Mitigasi yang "diserahkan ke Rafi" tanpa dicek ulang = mitigasi yang tidak terjadi.
Sama persis dengan jebakan `.htaccess` 20–24 Nov: selesai di catatan, tidak selesai di kenyataan.

---

### 2026-11-24 — Upload bukti transfer menggagalkan pendaftaran, dan `.htaccess` ternyata belum pernah naik

**Temuan 1 — form Virtual Run.** Rafi melaporkan "kebanyakan gagal upload bukti tf". Screenshot
form menunjukkan pertanyaan upload sudah disetel: hanya Gambar/PDF/Foto, maks 1 file, maks 1 GB,
dan **Wajib diisi ON**. Penyetelan itu **tidak menyentuh penyebabnya**. Penyebabnya tetap yang
sudah dicatat 20 Nov: pertanyaan Upload File memaksa login Google, dan login sering ditolak di
in-app browser WhatsApp. Dua setelan itu malah menambah titik gagal — filter jenis file menolak
HEIC dari iPhone, dan `Wajib diisi` membuat satu kegagalan upload membatalkan seluruh pendaftaran
(nama, alamat, paket, size ikut hilang). Per 24 Nov baru **24 jawaban** masuk.

**Keputusan.** Usulan menghapus pertanyaan upload dan memindah bukti transfer ke WA Meli
(0853-9366-9366) **diajukan ulang ke Bang Heri** lewat skrip WA, kali ini dengan bukti kegagalan
di lapangan — bukan lagi sekadar dugaan seperti 20 Nov. Belum dieksekusi, masih menunggu
jawaban. Dua mitigasi yang tidak butuh persetujuan (matikan `Wajib diisi`, matikan filter jenis
file) diserahkan ke Rafi untuk langsung dikerjakan.

**Alasan menunggu, bukan langsung hapus.** Pertanyaan upload itu dulu permintaan Bang Heri
sendiri ("seperti biasanya"). Menghapusnya memindahkan beban verifikasi ke panitia secara manual,
jadi itu keputusan direktur, bukan keputusan teknis.

**Temuan 2 — hosting.** `.htaccess` yang dibuat 20 Nov **tidak pernah di-upload** ke
`public_html/`. Diverifikasi dengan `curl` ke domain live: `/` → 200, tapi `/RFNVirtual` → 404
dan `/payment` → 404, keduanya halaman 404 bawaan Apache. Selama 4 hari short link yang disebar
itu mati, dan peserta lini A yang sudah transfer tidak bisa menyelesaikan pendataan diri.

**Penyebab tidak ketahuan selama 4 hari.** Pekerjaannya selesai di repo dan CI hijau, sehingga
terasa seperti sudah beres. Ini persis jebakan "push ≠ live" yang sudah ditulis di `CLAUDE.md`
dan `KNOWLEDGE.md` §7 — tertulis, tapi tetap menggigit karena tidak ada yang mengecek domain
aslinya setelah commit.

**Konsekuensi.**
- `dist.zip` di-build ulang (24 Nov) — yang lama ternyata masih build **5 November**, tanpa
  `.htaccess` dan tanpa size chart 10K. Upload zip itu justru akan menayangkan build lama dan
  masalahnya tetap ada. Dicatat sebagai jebakan di `KNOWLEDGE.md` §9.
- PR #1 dibuka untuk menggabungkan 3 commit 20 Nov yang masih tertinggal di branch
  `docs/knowledge-memory-agents` + build ulang `dist.zip`.
- **Tetap belum live setelah merge.** Upload manual ke `public_html/` masih jadi satu-satunya
  cara, dan itu hanya bisa dilakukan Rafi lewat File Manager DomaiNesia.
- Pelajaran yang dipakai mulai sekarang: setelah commit yang menyentuh `.htaccess` atau routing,
  **cek domain live dengan `curl`**, jangan berhenti di CI hijau.

---

### 2026-11-20 — Ganti TinyURL dengan `runfornation.my.id/RFNVirtual`

**Keputusan.** Short link pendaftaran Virtual Run pindah dari `tinyurl.com/RFNVirtual` ke
`runfornation.my.id/RFNVirtual`. Caranya satu aturan pengalihan 302 di `public/.htaccess`, yang
langsung mengarah ke URL Google Form tanpa singgah di forms.gle.

**Alasan.** Bang Heri mengeluh di WA (13.41): "Agak lama loadingnya" dan "Berat fi linknya".
Screenshot dari iPhone-nya menunjukkan TinyURL menahan pengunjung di halaman Cloudflare
"Melakukan verifikasi keamanan" sebelum diteruskan. Uji `curl` mengonfirmasi: TinyURL membalas
403 dengan halaman cek bot, sementara forms.gle langsung 302 ke form dalam <1 detik. TinyURL
anonim tidak bisa diatur, jadi masalahnya tidak bisa diperbaiki di sisi TinyURL. Domain sendiri
dipilih karena paling ringan (satu lompatan, tanpa halaman perantara), terlihat resmi, dan
tujuannya bisa diganti kapan saja.

**Konsekuensi.**
- Aturan sudah diuji di Apache lokal: `/RFNVirtual`, `/rfnvirtual`, dan `/RFNVirtual/` →
  302 ke form, sedangkan `/` tetap 200. **Belum live:** `.htaccess` harus di-upload manual ke
  `public_html/` (per 20 Nov 2026 path itu masih 404).
- Di `.htaccess` yang sama sekalian ditambahkan **SPA fallback**. Ternyata `/payment`, halaman
  yang sengaja dibiarkan terbuka lewat URL langsung, 404 di server live karena DomaiNesia tidak
  tahu route React. Diuji di Apache lokal dengan `dist/` asli: `/payment?kategori=10K` → 200
  `index.html`, sedangkan aset dan gambar tetap dilayani apa adanya. Digabung supaya cukup
  sekali upload.
- Link TinyURL dan QR yang mengarah ke sana, termasuk QR di PDF laporan 20 Nov, tetap jalan tapi
  lambat. Jangan disebar lagi. QR di laporan perlu dibuat ulang.
- **Ditemukan saat mengecek:** penyebab berat yang lebih besar adalah **form-nya sendiri**.
  Pertanyaan "Upload Bukti Pembayaran" membuat Google mewajibkan login. Setelan lain (kumpulkan
  email, batasi 1 jawaban) sudah mati, jadi upload adalah satu-satunya penyebab.
- **Menunggu keputusan Bang Heri:** hapus pertanyaan upload dan minta bukti transfer dikirim ke
  WA admin 0853-9366-9366, supaya form terbuka tanpa login. Belum diubah, karena upload itu
  dulu permintaan Bang Heri sendiri ("seperti biasanya").

---

### 2026-11-20 — Short link `tinyurl.com/RFNVirtual` & NB ongkir di form Virtual Run

> **Bagian short link dicabut pada hari yang sama**: TinyURL kena cek bot Cloudflare, diganti
> `runfornation.my.id/RFNVirtual` (entri di atas). Bagian NB ongkir tetap berlaku.

**Keputusan.** (1) Deskripsi form pendaftaran Virtual Run diberi baris
`NB: Harga belum termasuk biaya pengiriman`, tepat di bawah daftar paket. (2) Link pendaftaran
diberi nama: `tinyurl.com/RFNVirtual`.

**Alasan.** Permintaan Bang Heri lewat WhatsApp — harga paket menimbulkan salah paham karena
peserta mengira sudah termasuk ongkir, dan link `forms.gle/vA6EzR7DLqULgW4t8` tidak mungkin
diingat atau diketik ulang dari poster.

**Konsekuensi.**
- Short link dibuat di TinyURL **tanpa akun** → permanen, **tujuannya tidak bisa diubah/dihapus
  selamanya**. Dipilih karena cepat dan tidak perlu login; konsekuensinya diterima sadar.
- Link lama tetap aktif, jadi poster yang sudah tersebar tidak mati.
- **Belum selesai:** poster masih memuat link lama dan belum ada NB ongkir; nominal ongkir serta
  cara menagihnya belum diputuskan; NB belum ditambahkan di bagian pembayaran form.
- Laporan PDF dikirim ke Bang Heri (lihat entri format laporan di bawah).

---

### 2026-11-19 — Google Form Virtual Run dibuat, tanpa grup WhatsApp

**Keputusan.** Virtual Run dijalankan lewat dua Google Form (pendaftaran + submit hasil lari),
**tanpa grup WhatsApp peserta** — cukup nomor admin untuk konfirmasi. Jersey 10K **oranye**,
bukan hijau. Pembayaran ditaruh di dalam form (upload bukti transfer) "seperti biasanya",
meniru pola form event offline.

**Alasan.** Keputusan direktur. Grup WA menambah beban moderasi untuk event yang pesertanya
tidak pernah bertemu; jersey oranye membedakan 10K dari stok hijau lama.

**Konsekuensi.** Karena ada kolom upload file, **peserta wajib login akun Google** dan semua
bukti transfer masuk ke Google Drive pemilik form. Size chart oranye harus dibuat baru dan
di-commit ke `public/` hanya untuk mendapat URL publik.

---

### 2026-11-19 — Fakta hosting diluruskan: domain bukan di GitHub Pages

**Temuan.** `runfornation.my.id` dilayani DomaiNesia, bukan GitHub Pages. Workflow `deploy.yml`
hanya mengisi branch `gh-pages` yang tidak dipakai domain.

**Konsekuensi.** Push ke `main` **tidak** membuat perubahan live. Harus upload `dist/` manual ke
hosting. Jangan pernah melaporkan perubahan "sudah tayang" hanya karena CI hijau.

---

### 2026-11-19 — Format laporan PDF untuk Bang Heri

**Keputusan.** Setiap batch pekerjaan yang perlu persetujuan direktur dilaporkan sebagai PDF
A4 satu-dua halaman: banner event di atas, eyebrow `LAPORAN PENGERJAAN · <tanggal>`, judul biru,
baris `Untuk: Bang Heri · Disusun oleh: Rafi`, kartu link + QR, tabel permintaan→hasil dengan
badge **Selesai**, blok **Sebelum → Sesudah**, lalu daftar hal yang masih perlu keputusan.
Dikirim via WhatsApp bersama skrip pesan singkat.

**Alasan.** Direktur tidak membaca thread teknis; dia butuh satu lembar yang bisa dibaca di HP
dan langsung memperlihatkan apa yang berubah dan apa yang menunggu dia.

**Konsekuensi.** Cara membuatnya ada di [`CLAUDE.md`](CLAUDE.md) bagian *Laporan untuk direktur*.
Laporan tersimpan di `~/Downloads/`, bukan di repo (berisi screenshot & aset non-kode).

---

### 2026-11-19 — Pendaftaran event offline ditutup

> **Dicabut 3 Des 2026** bersama pengalihan website ke Seru-Seru RUN (entri teratas): saklar ini,
> gate `rfn_reg_unlocked`, dan halaman `/payment` sudah tidak ada di kode.

**Keputusan.** `IS_REGISTRATION_CLOSED = true` di `src/config/registration.js`, disertai banner
ucapan terima kasih dan layer sitewide sekali per browser.

**Konsekuensi.** Peserta yang **sudah** punya `rfn_reg_unlocked` di localStorage tetap bisa
mengisi form pendataan diri — ini disengaja supaya yang terlanjur transfer tidak terblokir.
Halaman `/payment` juga sengaja tetap dapat diakses lewat URL langsung, meski tidak ada lagi
link menuju ke sana dari UI.

---

### 2026-11-02 — Form pendaftaran offline dipecah 4 bagian (size M 5K habis)

**Keputusan.** Form bercabang per kategori: 10K memakai pertanyaan `SIZE BAJU` (M/L/XL), 5K
memakai pertanyaan baru `SIZE BAJU 5K` (L/XL saja).

**Alasan.** Stok size M untuk 5K habis, tapi 10K masih ada.

**Konsekuensi.** Data ukuran peserta kini **tersebar di dua kolom spreadsheet** — saat merekap,
gabungkan `SIZE BAJU` dan `SIZE BAJU 5K`. Kalau M restock, cukup tambah opsi M di `SIZE BAJU 5K`.

---

### 2026-07-11 — Insiden kebocoran data & aturan CSV

**Temuan.** Sheet respons Google Form dipublikasikan sebagai CSV dengan opsi "Seluruh dokumen";
±299 baris data asli — NIK, tanggal lahir, alamat, golongan darah, no. WhatsApp peserta, serta
nama & nomor **kontak darurat** (pihak ketiga yang tidak pernah mengisi form) — dapat diakses
publik tanpa login. Ditemukan saat link CSV diminta untuk fitur widget notifikasi pembeli dan
isinya diperiksa sebelum dipakai.

**Keputusan.** Publikasi sheet mentah dibatalkan; dibuat sheet turunan `Public Feed` berisi
**hanya** kolom publik; hanya link itu yang boleh masuk ke kode.

**Konsekuensi & status.** Diverifikasi ulang **20 Nov 2026**: `BUYER_FEED_CSV_URL` di
`BuyerFeedToast.jsx` kini menunjuk CSV 3 kolom (`Nama Lengkap`, `Pilih Kategori Lari`,
`Timestamp`) — aman. Aturan tetap berlaku untuk selamanya: **periksa header kolom sebelum
memakai link CSV apa pun.** Kebijakan penuh di `internal/docs/security.md`.

---

### Riwayat kode yang membentuk keadaan sekarang

Diringkas dari git log — detail per commit ada di `git log`.

- **Early Bird habis** → `PaymentDetail.jsx` menghitung total dari `pkg.normal`, bukan
  `earlyBird`. Di `Payments.jsx` harga Early Bird ditampilkan dicoret dengan badge "Habis".
  Kalau Early Bird dibuka lagi, logika ini harus dikembalikan **di kedua file**.
- **Gate form pendataan diri** → `Contact.jsx` tidak lagi menarik CSV untuk cek kuota. Form
  Google di-embed dan terkunci sampai user membuka `/payment` sekali (`rfn_reg_unlocked` di
  localStorage).
- **Opsi jersey lengan panjang dihapus**, size chart disederhanakan jadi murni Dewasa Unisex
  (tab Kids dihapus), lalu dikompres ke WebP.
