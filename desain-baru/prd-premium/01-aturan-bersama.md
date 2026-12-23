## Aturan bersama untuk 23 desain

Aturan ini sama dengan [PRD 3 desain premium](https://claude.ai/artifact/KnZu8w6SNx2vLdzZEsX6dP), jadi tiap PRD di bawah hanya menulis yang khusus untuknya.

**Isi paket (harga disetujui 22 Des)**

| Paket | Isi |
| --- | --- |
| Basic Rp25rb | Layar 1 (beranda HP) |
| Starter Rp50rb | Layar 1–5 versi HP + beranda desktop, komponen dasar |
| Ultra Rp99rb | Layar 1–5 versi HP + versi desktop (10 layar), prototype bisa diklik, design system lengkap, PRD siap bangun (.md), tokens.json |
| Semua paket | PNG tiap layar (2x), PDF pratinjau + lisensi, panduan ganti warna/huruf/teks |

**Isi file Figma**

- Halaman: Sampul, Panduan, Design system, HP (390px), Desktop (1440px), Prototype (Ultra).
- Warna dan huruf jadi variabel; semua bagian pakai auto layout; nama lapisan bahasa Indonesia.
- Komponen punya varian normal, ditekan, nonaktif.
- Foto berupa kotak kosong berlabel. Tidak ada foto stok di file. Ilustrasi khas (kunci, rantang, gigi, dll.) digambar sendiri sebagai vektor sederhana.
- Ikon: Lucide (lisensi ISC) garis 2px, kecuali PRD menyebut lain. Semua huruf dari Google Fonts berlisensi OFL, aman ikut di dalam file.
- Label “Konsep desain, usaha fiktif” di sampul.

**Gerak dan interaksi**

Tiap desain punya satu gerak pembeda (ditulis di bagian “Gerak”). Di Figma dibuat dengan Smart Animate pada prototype Ultra. Semua gerak punya versi diam untuk pengguna yang mematikan animasi.

**Cek sebelum dijual (wajib)**

1. Untuk 13 desain naik kelas: taruh berdampingan dengan gambar referensi lamanya. Kalau orang awam bisa bilang “ini meniru poster itu”, ubah komposisinya.
2. Semua teks lolos kontras 4,5:1 (teks besar 3:1). Kode warna di tiap PRD dipilih untuk itu, tapi cek lagi setelah diubah.
3. Teks contoh bahasa Indonesia wajar, angka masuk akal, alamat dan nomor jelas fiktif.
4. Tidak ada logo, nama, foto, atau teks dari karya orang lain.

**Perkiraan kerja di Figma (tebakan):** sekitar 14 jam per desain untuk paket Ultra lengkap, seperti 3 desain pertama.

## Bahasa dan cara pembuatan (berlaku untuk 26 desain)

Semua desain dibangun dengan **React + Vite + Tailwind CSS**, pilihan Mas Agus pada 23 Des. Hasil akhirnya satu halaman web statis (file HTML, CSS dan JavaScript biasa) yang bisa dihosting gratis, tanpa server dan tanpa database. Ini juga berlaku untuk 3 desain premium pertama (bengkel, toko emas, apotek).

**Alat dan versi (dicek 23 Des 2026)**

| Bagian | Pilihan | Kenapa |
| --- | --- | --- |
| Bahasa | JavaScript (JSX) | Lebih mudah untuk pemula daripada TypeScript; bisa naik ke TypeScript nanti |
| Kerangka tampilan | React 19 | Komponen di PRD (KotakHampers, DrumStatus, dll.) langsung jadi komponen React |
| Alat bangun | Vite 8 | Cepat, satu perintah untuk jalan dan untuk membangun |
| Gaya | Tailwind CSS 4 lewat plugin @tailwindcss/vite | Token warna dan huruf ditulis sekali di blok @theme |
| Ikon | lucide-react (ISC); Phosphor (MIT) untuk B6 | Aman dipakai komersial |
| Huruf | Google Fonts lewat tag link | Semua OFL |
| Pindah layar | Hash di alamat (#harga, #booking) dengan satu komponen kecil, tanpa pustaka tambahan | Jalan di hosting statis mana pun tanpa pengaturan |
| Data | File src/data/\*.js (harga, jadwal, menu) | Pemilik usaha cukup mengubah satu file |
| Pesan | Tautan WhatsApp berisi pesan terisi | Tanpa backend |

**Struktur folder (sama untuk semua desain)**

```
nama-desain/
  index.html            # judul, meta, tag Google Fonts
  package.json
  vite.config.js        # plugin react + tailwindcss
  src/
    main.jsx            # titik mulai
    App.jsx             # header, footer, pemilih layar dari hash
    index.css           # @import "tailwindcss"; @theme { token warna dan huruf }
    layar/              # 5 layar: Beranda.jsx dan 4 lainnya
    komponen/           # komponen khas desain itu
    data/               # harga.js, jadwal.js, kontak.js
    lib/wa.js           # buat tautan WhatsApp dari isi form
```

**Token ke kode:** warna di bagian “Token” tiap PRD ditulis di index.css, misalnya `--color-nila: #24307A;` lalu dipakai sebagai kelas `bg-nila` atau `text-nila`. File tokens.json di paket Ultra berisi nilai yang sama.

**Cara menjalankan di laptop (Windows, VS Code)**

1. Pasang Node.js versi LTS (22 atau lebih baru) dari nodejs.org.
2. Buka folder desain di VS Code, buka Terminal.
3. Jalankan `npm install`, lalu `npm run dev`, dan buka alamat yang muncul (biasanya localhost:5173).
4. Ubah teks dan harga di folder src/data; halaman langsung berubah.
5. Jalankan `npm run build`. Hasilnya folder dist yang siap diunggah.

**Hosting gratis:** Cloudflare Pages (boleh untuk usaha), unggah folder dist atau sambungkan repo GitHub dengan perintah build `npm run build` dan folder `dist`. Vercel paket Hobby hanya untuk pemakaian non-komersial, jadi untuk situs klien pakai Cloudflare Pages.

**Aturan kode**

- Satu komponen per file, nama sama dengan nama komponen di PRD.
- Semua teks contoh dan angka di src/data, bukan di dalam komponen.
- Semua gerak memakai kelas `motion-safe:` agar mati untuk pengguna yang mematikan animasi.
- Lebar uji: 360px, 390px, 1440px. Lighthouse aksesibilitas minimal 95.
- Tanpa pustaka tambahan selain yang di tabel, kecuali PRD menyebut alasannya.

**Kode di paket (usulan, perlu persetujuan Mas Agus):** Basic dan Starter tetap file Figma saja. Ultra Rp99rb ditambah folder kode React + Vite + Tailwind yang sudah jalan untuk 5 layar. Ini menambah isi paket yang disetujui 22 Des, jadi harga atau isinya bisa ditinjau lagi.

**Layar dan komponen interaktif per desain**

Tiap desain punya 5 layar sebagai hash. Komponen di kolom terakhir yang punya keadaan (state) di React; sisanya tampilan biasa.

| Desain | Hash 5 layar | Komponen interaktif |
| --- | --- | --- |
| Bengkel Piston Jaya | #beranda #ambil-jam #harga #onderdil #kontak | PapanAntrian, TombolJam |
| Emas Permata Pesisir | #beranda #harga-hari-ini #etalase #incaran #kadar | Kalkulator, DaftarIncaran |
| Apotek Daun Pandan | #beranda #cari #tebus-resep #pesanan #kontak | KolomCariBesar, Pesanan |
| 01 Kopi Tepian Selat | #beranda #menu #literan #biji-kopi #lokasi | KartuKapalBerikut, GelasLiteran |
| 02 Rumah Kue Anggrek | #beranda #katalog #detail #hampers #keranjang | KotakHampers, Keranjang |
| 04 Homestay Pelantar Biru | #beranda #kamar #pesan #sekitar #kontak | PapanKunci, RingkasanPesan |
| 05 Dapur Sejiran | #beranda #paket #langganan #galeri #kontak | Rantang |
| 06 Pangkas Bujang | #beranda #layanan #model-rambut #booking #kapster | SlotJam, KartuCap |
| 07 Klinik Gigi Senyum Pesisir | #beranda #layanan #dokter #biaya #janji | PetaGigi |
| 08 Bimbel Sinar Ilmu | #beranda #program #biaya #daftar #kabar | TabJenjang |
| 09 TB Sumber Kokoh | #beranda #katalog #kalkulator #daftar-belanja #antar | MeteranTarik, DaftarBelanja |
| 10 Rumbia Selat | #beranda #produk #resep #reseller #pesanan | JejakSagu, TabelGrosir |
| 11 Gawai Pulih | #beranda #estimasi #lacak #garansi #kontak | HPTerurai, PelacakServis |
| 14 Konter Titik Sinyal | #beranda #harga #tagihan #pesan #kontak | KeypadLayanan, StrukThermal |
| 15 Bara Pelantar | #beranda #menu #cara-masak #reservasi #kontak | Timbangan |
| 16 Bugar Selat Gym | #beranda #member #jadwal #pelatih #daftar | TanggaLevel |
| B1 Cuci Bening | #beranda #harga #antar-jemput #lacak #langganan | DrumStatus, KalkulatorKilo |
| B2 Kelopak Senja | #beranda #katalog #rakit #ucapan #pesanan | BuketLapis |
| B3 Ruang Jepret | #beranda #portofolio #paket #booking #tentang | LembarKontak |
| B4 Jahitan Melur | #beranda #model #ukuran #pesan #tentang | SiluetUkur, PitaUkurNav |
| B5 Lintas Selat | #beranda #jadwal #pesan #aturan #kontak | PapanSplitFlap |
| B6 Bulu Bersih | #beranda #layanan #booking #penitipan #tentang | KartuPaspor, GeserSebelumSesudah |
| B7 Raka Bercerita | #beranda #penonton #karya #tarif #kontak | AngkaUtama, MenuTarif |
| B8 Arsip Nadia | #beranda #proyek #detail #cv #kontak | LaciArsip, MapProyek |
| B9 Kebun Atap | #beranda #langganan #panen #kebun #kontak | KalenderPanen |
| B10 Tinta Pesisir | #beranda #kalkulator #kaos #kirim-file #kontak | KaosMockupDatar, TabelPotongan |

