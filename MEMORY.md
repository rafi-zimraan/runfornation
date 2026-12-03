# MEMORY.md — Catatan Keputusan & Riwayat

Tempat menyimpan **kenapa** sesuatu jadi seperti sekarang. Fakta yang berlaku hari ini ada di
[`KNOWLEDGE.md`](KNOWLEDGE.md); aturan kerja di [`CLAUDE.md`](CLAUDE.md). File ini isinya
keputusan bertanggal — jangan hapus entri lama walau sudah tidak berlaku, **tandai saja sebagai
dicabut**, karena keputusan yang dicabut pun memberi tahu alasan yang pernah dipertimbangkan.

Format: `### YYYY-MM-DD — Judul` lalu **Keputusan / Alasan / Konsekuensi**.
Entri terbaru di atas.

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
  `4c8408d`. `dist.zip` sekarang berisi Seru-Seru RUN.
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
- **Bukti transfer lewat WhatsApp**, bukan upload. Upload di Google Form terbukti menggagalkan
  pendaftaran di browser Instagram & WhatsApp (entri 24 & 26 Nov). Di sini data peserta tersimpan
  dulu, baru pembayaran diurus, jadi gagal kirim bukti tidak menghilangkan pendaftar.
- ~~**Rekening dikosongkan.**~~ *(Dicabut sore harinya: Rafi memilih rekening RFN, lihat entri di
  atas.)* Poster tidak mencantumkannya. Memakai rekening RFN tanpa konfirmasi
  berisiko uang peserta nyasar.
- **Data pribadi dikurangi** dari form RFN: tanpa NIK, alamat, tanggal lahir, dan golongan darah.
  Yang diminta hanya yang dibutuhkan untuk BIB, jersey, dan keadaan darurat.
- **Satu baris per peserta**, bukan per pendaftaran, supaya rekap jersey tinggal difilter. Di form
  RFN ukuran pernah tersebar di dua kolom (entri 2 Nov) dan menyulitkan rekap.
- **Router, AOS, PapaParse, dan react-typed dilepas.** Website tinggal satu halaman, dan celah
  keamanan `react-router` 6 hanya ditambal di versi 7. Audit dependensi produksi kembali nol.
- **Tema gelap dilepas.** Identitas posternya pink terang.

**Konsekuensi.**
- Halaman `/payment`, size chart, ketentuan, widget pembeli, dan layer penutupan RFN tidak ada lagi
  di kode. Versi terakhirnya di commit `4c8408d`.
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
