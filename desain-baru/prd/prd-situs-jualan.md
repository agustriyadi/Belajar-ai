# PRD situs jualan desain UI/UX catatanai.my.id

Dec 21, 2026 · Mas Agus · versi 1, untuk Mas Agus

## Kesimpulan dulu

- **Apa:** catatanai.my.id jadi etalase desain UI/UX: portofolio, desain siap pakai **Rp25rb / Rp50rb / Rp99rb** (bayar di Lynk.id), dan pesan custom **mulai Rp150rb**. Yang mau website jadi diarahkan ke situs jasa website.
- **Bahan jualan:** 16 konsep di repo jasa website. Aku cek repo (commit 1a4f645, 20 Des): isinya baru PRD tulisan dan kartu warna, **belum ada satu pun layar desain**. Jadi “menyempurnakan” artinya menggambar layarnya dari nol dengan kualitas jual.
- **Gelombang 1:** Bengkel Piston Jaya, Emas Permata Pesisir, Apotek Daun Pandan. Mockup dan PRD-nya sudah ada (link di bawah).
- **Arah desain situs:** “Etalase Gelap”: latar hitam berkisi, menu kapsul, map berisi layar desain, panah oranye, aksen limau. Mengikuti referensi portofolio gelap pilihanmu (21 Des), disusun ulang dan dibedakan dari agustriyadi.web.id.
- **Risiko nomor 1 (keyakinan tinggi):** PRD lama menulis “aturan supaya mirip” dengan gambar referensi milik orang lain. Kalau dijual seperti itu, kamu menjual turunan karya orang. Versi jual wajib punya komposisi sendiri. Tiga desain gelombang 1 sudah aku ubah begitu.
- **Hambatan jadwal:** FigCraft butuh Figma desktop di laptop, dan sekarang kamu tidak pakai laptop.
- **Hitungan jujur (tebakan):** 10 penjualan siap pakai + 2 custom sebulan ≈ Rp1jt kotor. Situs ini lebih berguna sebagai pintu masuk ke custom dan jasa website daripada sumber uang utama.

**Hasil yang terkait:**

- [Mockup situs jualan + 3 desain premium (kanvas)](https://claude.ai/artifact/AJBrJA8XiFTEA37uwyFbFT)
- PRD 3 desain premium: dokumen terpisah, link di laporan

## 1. Masalah dan tujuan

**Masalah**

1. Jasa website butuh bukti karya. Yang ada sekarang baru PRD tulisan, calon klien tidak bisa melihat layarnya.
2. Pembeli yang kamu incar (mahasiswa, pemula, kreator, UMKM) tidak punya dasar UI/UX. Desain gratis di internet banyak, tapi berbahasa Inggris dan tidak cocok untuk usaha lokal.
3. catatanai.my.id sekarang tidak menghasilkan apa pun.

**Tujuan versi 1**

- Menjual desain siap pakai dan menerima pesanan custom tanpa server dan tanpa biaya bulanan baru.
- Setiap desain yang dijual sekaligus jadi portofolio jasa website.
- Target angka ada di bagian 12.

**Bukan tujuan:** jadi marketplace, jualan template massal, atau sistem akun pembeli.

## 2. Target pembeli

| Pembeli | Butuh apa | Paket yang cocok |
| --- | --- | --- |
| Mahasiswa TI/DKV/SI | Bahan belajar, tugas, portofolio | Starter, Ultra |
| Orang yang belajar UI/UX | Contoh file rapi untuk dibedah | Ultra |
| Content creator tanpa dasar UI | Landing page atau link bio yang rapi | Basic, Starter, custom |
| UMKM | Website atau aplikasi untuk usahanya | Custom, atau langsung jasa website |

Catatan (keyakinan sedang): UMKM jarang membeli file Figma karena mereka tidak bisa memakainya. Untuk UMKM, tombol utamanya adalah pesan custom atau ke jasa website.

## 3. Kenapa orang beli di sini

Satu kalimat di situs: **“Desain UI yang tinggal kamu pakai. Mulai Rp25rb, atau pesan custom mulai Rp150rb.”**

1. Isinya Indonesia: teks, harga, alur WhatsApp dan QRIS sudah cocok untuk usaha di sini.
2. File rapi: warna dan huruf jadi variabel Figma, ganti sekali semua layar ikut.
3. Bisa jadi website asli lewat jasa website.
4. Paket Ultra ikut PRD siap bangun, jadi bisa langsung dibangun jadi kode.

Pesaing gratis tetap banyak (Figma Community, Untitled UI versi gratis). Pembedamu adalah konteks lokal dan bahasa, bukan jumlah layar.

## 4. Referensi gaya: portofolio gelap berkisi (21 Des)

Kamu memilih referensi portofolio gelap (13 gambar) karena lebih premium. Ini menggantikan dua poster krem dan latar abu-abu muda sebelumnya.

| Aspek | Yang terlihat di referensi | Yang diambil |
| --- | --- | --- |
| Latar | Hitam keabuan dengan kisi kotak tipis, bayangan pelan di tengah | Kisi tipis + titik kecil di tiap persilangan |
| Menu | Kapsul di tengah atas, yang aktif bergaris putih dan sedikit timbul | Menu kapsul, yang aktif timbul |
| Hero | Map hitam besar bertuliskan Portfolio, dipegang tangan | Map hitam berisi 3 layar desain yang menyembul (tanpa foto tangan) |
| Judul | Sans besar abu terang, berat sedang | Judul abu terang, berat sedang |
| Aksen | Panah miring oranye-merah di samping judul, subjudul kuning | Panah oranye tetap; subjudul pakai limau |
| Karya | Galeri kolase dalam bingkai putih tebal + label Industri | Pratinjau desain dalam bingkai terang + label Industri |
| Alat | Lingkaran berwarna dengan ikon aplikasi | Lingkaran isi file: Figma, Variabel, Prototype, PRD |
| Kontak | Ikon kotak terang + teks, garis lengkung, foto | Ikon kotak + garis lengkung, tanpa foto |
| Hiasan | Lingkaran besar tebal di pojok kanan bawah | Sama, lebih gelap |

Yang tidak diambil: foto tangan dan orang, karya di galeri, nama, logo, dan teks dari gambar referensi.

**Supaya tidak kembar dengan pratinjau agustriyadi.web.id (19 Des), yang memakai gaya serupa:**

1. Map di catatanai berisi layar desain yang dijual, bukan tulisan Portofolio.
2. Warna kedua limau, bukan kuning.
3. Huruf Hanken Grotesk, bukan Instrument Sans.
4. Kisi bertitik di persilangan.
5. Logo teks catatanai/ui.

## 5. Arah desain situs: Etalase Gelap

Situsnya seperti meja kerja malam: map berisi desain, kartu karya berbingkai, dan dua warna yang menunjuk ke hal penting (oranye untuk arah, limau untuk harga dan tombol).

### Warna

| Nama | Kode | Dipakai untuk |
| --- | --- | --- |
| Latar | #101012 | Latar utama + kisi putih 5% tiap 48px |
| Panel | #18181B | Kartu, form |
| Panel 2 | #1F1F23 | Hiasan lingkaran, bagian kedua |
| Garis | putih 13% | Tepi kartu, pemisah |
| Judul | #E4E4E1 | Judul, bingkai karya |
| Teks | #C9C9C5 | Isi |
| Teks kecil | #8E8E89 | Label (kontras sekitar 5,5:1) |
| Oranye | #FF6B3D | Panah dan nomor saja |
| Limau | #C8F169 | Tombol utama (teks gelap), harga, paket Ultra |

### Huruf (Google Fonts, OFL, gratis komersial)

- **Hanken Grotesk 400–600:** judul (berat sedang, rapat) dan isi.
- **IBM Plex Mono:** label Industri, nomor 01/02/03, info kecil.

### Komponen

Menu kapsul, map hero berisi 3 layar, judul + panah oranye, kartu karya berbingkai + label Industri, kartu paket (Ultra bergaris limau), lingkaran isi file, baris kontak berikon kotak, tombol limau dan tombol gelap bergaris, garis lengkung, lingkaran pojok.

### Ilustrasi dan gambar

- Gambar utama = pratinjau desainmu sendiri di dalam map dan bingkai.
- Map, garis lengkung, lingkaran pojok: SVG buatan sendiri.
- Tanpa foto orang dan foto tangan dari internet. Kalau mau foto tangan seperti referensi, foto tanganmu sendiri.

### Gerak

- Layar di dalam map naik sedikit saat halaman dibuka; mati kalau pengunjung memilih kurangi animasi.
- Panah judul bergeser 4px saat disentuh.

### Ide yang membuat situsnya terasa beda

1. **Coba warna langsung** di halaman detail: ganti warna utama desain dan pratinjau ikut berubah.
2. **Map berisi produk**: hero langsung memperlihatkan apa yang dijual.
3. **“Lihat versi website-nya”** di detail desain, kalau sudah dibangun lewat jasa website. Versi 2.

## 6. Halaman (sitemap)

Menu utama tetap 5: Beranda, Portofolio, Desain siap pakai, Pesan custom, Tentang. Halaman lain dibuka dari tombol dan kaki situs.

| Alamat | Isi | Mockup |
| --- | --- | --- |
| / | Beranda | Ada (HP + desktop) |
| /portofolio | 3 karya premium + cerita singkat | Pakai pola kartu beranda |
| /portofolio/\[nama\] | Cerita satu karya: masalah usaha, solusi, layar | Belum |
| /desain | Katalog desain siap pakai | Pakai pola kartu beranda |
| /desain/\[nama\] | Detail desain, pilih paket, lisensi singkat | Ada |
| /beli/\[nama\] | Ringkasan pesanan sebelum ke Lynk.id | Ada |
| /terima-kasih | Cara unduh dan mulai pakai | Ada |
| /custom | Harga custom + form brief ke WhatsApp | Ada |
| /tentang | Siapa kamu, cara kerja | Belum |
| /lisensi | Lisensi lengkap | Teks saja |
| /refund | Kebijakan pengembalian | Teks saja |
| /faq | 8–10 pertanyaan | Teks saja |
| /404 | Halaman tidak ditemukan | Teks saja |

### Isi tiap halaman (HP dulu)

- **Beranda:** judul + 2 tombol, pita layar, 3 alasan bernomor, 3 desain pilihan, 3 paket, blok custom gelap dengan ilustrasi, 3 langkah beli, kaki situs dengan link ke jasa website.
- **Detail desain:** judul, geser pratinjau layar, label (Figma, HP + desktop, huruf, ikon), pilih paket (Ultra terpilih), tombol beli, “yang kamu boleh”, blok ke jasa website.
- **Ringkasan beli:** kartu pesanan, total, isi yang diterima, catatan kode diskon, tombol ke Lynk.id, metode bayar, link refund.
- **Terima kasih:** daftar file + tombol unduh, 3 langkah mulai di Figma, tawaran ubah template, kontak kalau file bermasalah.
- **Pesan custom:** harga, alur 4 langkah, form brief (nama, jenis, jumlah layar, cerita, link contoh), perkiraan biaya otomatis, kirim ke WhatsApp.

## 7. Produk dan paket (disetujui 22 Des)

Harga dan isi tiap paket disetujui Mas Agus pada 22 Des 2026.

| Paket | Harga | Isi | Untuk |
| --- | --- | --- | --- |
| Basic | Rp25rb | 1 layar beranda HP, warna dan huruf jadi variabel, file Figma | Latihan, belajar |
| Starter | Rp50rb | 5 layar HP + beranda desktop, komponen dasar, panduan ganti isi | Tugas, portofolio |
| Ultra | Rp99rb | 10 layar (5 HP + 5 desktop), prototype bisa diklik, design system, PRD siap bangun | Dibangun jadi website |

**Produk awal:** 3 desain × 3 paket = 9 produk di Lynk.id. Kalau Lynk.id bisa satu produk dengan pilihan varian, cukup 3 produk (belum aku cek).

Kenapa Ultra dibuat paling menarik: selisih Rp49rb dari Starter tapi isinya dua kali lipat plus PRD. Harapannya kebanyakan pembeli ambil Ultra (tebakan).

## 8. Pesan custom (harga dasar dan layar tambahan disetujui 22 Des)

| Item | Harga |
| --- | --- |
| Dasar: 3 layar HP + 1 kali revisi, 3 hari | Rp150rb |
| Layar tambahan | Rp40rb per layar |
| Prototype bisa diklik | +Rp50rb |
| Revisi tambahan | Rp25rb per putaran |
| Ubah template siap pakai ke usaha pembeli | Rp75rb |

Contoh: 8 layar + prototype = Rp150rb + 5×Rp40rb + Rp50rb = **Rp400rb**.

Hitungan waktumu (tebakan 1,5 jam per layar): 3 layar ≈ 4,5 jam, jadi sekitar Rp33rb per jam. Harga ini murah untuk pasar, tapi sesuai pembeli yang kamu incar.

## 9. Alur beli desain siap pakai

1. Pengunjung buka detail desain, geser pratinjau, pilih paket.
2. Halaman ringkasan menampilkan isi dan total.
3. Tombol “Lanjut bayar” membuka produk itu di Lynk.id.
4. Bayar di Lynk.id (metode mengikuti Lynk.id; QRIS, e-wallet, transfer perlu dicek di dasbormu).
5. Lynk.id mengirim file ke email pembeli. Kalau Lynk.id bisa mengarahkan ke alamat lain setelah bayar, arahkan ke /terima-kasih. Kalau tidak, taruh link /terima-kasih di catatan produk.

**Cara kirim file:** unggah file .fig (Figma bisa menyimpan salinan lokal), PDF pratinjau + lisensi, dan PRD .md ke produk Lynk.id. Jangan kirim link Figma “siapa saja bisa duplikat”, karena link itu bisa disebar tanpa beli.

## 10. Alur pesan custom

1. **Brief:** pembeli isi form, tombol membuka WhatsApp dengan teks brief sudah terisi. Tidak perlu server.
2. **Rincian:** kamu balas jumlah layar, harga, dan jadwal.
3. **Bayar:** sampai Rp300rb bayar penuh di depan; di atas itu DP 50%. Lewat produk “Custom” di Lynk.id atau QRIS-mu.
4. **Desain:** kirim draf di Figma (link lihat saja).
5. **Revisi:** sesuai paket; revisi tambahan dibayar.
6. **Serah file:** .fig + PDF + link prototype setelah lunas.

## 11. Lisensi (usulan)

**Desain siap pakai**

- Boleh: dipakai untuk 1 proyek sendiri atau 1 proyek klien, diubah sesukanya, dipamerkan di portofolio dengan menyebut desain dasarnya dari catatanai.
- Tidak boleh: dijual ulang, dibagikan sebagai file, atau diunggah ke situs template.
- Butuh lebih dari 1 proyek: beli lagi.

**Custom:** setelah lunas, pembeli bebas memakai untuk proyeknya. Kamu boleh menampilkannya di portofolio, kecuali pembeli minta tidak.

**Refund:** produk digital tidak bisa dikembalikan setelah diunduh, kecuali file rusak atau tidak sesuai deskripsi.

## 12. Alat, aset, ikon

### Alat (utamakan gratis)

| Tahap | Alat | Biaya | Catatan |
| --- | --- | --- | --- |
| Draf arah desain | Kanvas mockup ini | Rp0 | Bisa dari HP |
| Desain final | Figma + FigCraft | Rp0 | FigCraft plugin open source MIT, butuh Figma desktop di laptop |
| Prototype | Figma prototype | Rp0 | Untuk paket Ultra |
| Kode situs | Next.js (export statis) | Rp0 | Kamu sudah biasa |
| Hosting | Cloudflare Pages | Rp0 | Gratis dan boleh komersial (sama dengan rencana jasa website) |
| Domain | catatanai.my.id (Sumopod) | Sudah dibayar sampai 12 Des 2027 | Arahkan DNS di hari tayang |
| Pembayaran + kirim file | Lynk.id | Potongan per transaksi, cek di dasbor | lynk.id/agustriyadi |
| Form custom | Link WhatsApp dengan teks terisi | Rp0 | Tanpa server |
| Statistik | Cloudflare Web Analytics | Rp0 | Tanpa cookie |

### Huruf

Situs: Hanken Grotesk dan IBM Plex Mono. Desain jualan: Big Shoulders Display + Archivo + JetBrains Mono (bengkel), Cormorant Garamond + Jost (emas), Onest (apotek). Semua Google Fonts lisensi OFL: boleh dipakai komersial dan boleh ikut di file desain.

### Ikon

**Lucide** (lisensi ISC, bebas komersial). Satu set ikon untuk situs dan semua desain jualan, garis 2px. Logo usaha fiktif dan ikon perhiasan digambar sendiri.

### Foto dan ilustrasi

- **Di dalam file yang dijual:** pakai kotak gambar kosong (placeholder) atau foto milikmu sendiri. Jangan foto stok. Lisensi Pexels dan Unsplash melarang menjual foto mereka tanpa diubah, dan file desain yang dijual membawa foto itu ikut terjual (keyakinan sedang-tinggi; baca lisensinya sebelum memakai).
- **Di situs jualan:** cukup tangkapan layar desainmu dan ilustrasi SVG buatan sendiri.
- Mockup HP dan laptop: gambar sendiri (bingkai sederhana), bukan mockup berbayar.

## 13. Metrik (target 30 hari setelah tayang, tebakan)

| Metrik | Target |
| --- | --- |
| Pengunjung | 500 |
| Klik ke Lynk.id | 40 |
| Penjualan siap pakai | 10 (≈ Rp600rb) |
| Pesanan custom | 2 (≈ Rp400rb) |
| Calon klien ke jasa website | 1 |

Kalau 30 hari pertama penjualan di bawah 3, masalahnya hampir pasti di jumlah pengunjung, bukan desain. Pengunjung datang dari konten Simpanai dan Pojok Desa, tanpa iklan dulu.

## 14. Tidak dikerjakan di versi 1

Akun pembeli, keranjang, payment gateway sendiri (Midtrans), blog dan catatan lama, bahasa Inggris, kode HTML per desain, langganan, program afiliasi, mode gelap.

## 15. Risiko

| Risiko | Akibat | Jalan keluar |
| --- | --- | --- |
| Desain mirip gambar referensi orang lain | Klaim pelanggaran, nama buruk | Komposisi sendiri, cek berdampingan sebelum jual (lihat PRD 3 desain) |
| Tidak ada laptop | Desain final di Figma tertunda | Draf di kanvas dulu; jadwalkan sesi laptop |
| Melanggar aturanmu sendiri: proyek baru dibekukan sampai 12 Jan | Waktu jualan jasa website berkurang | Kerjakan setelah 12 Jan, atau pilih sadar dan tulis alasannya |
| Harga rendah | Butuh banyak pembeli | Ultra jadi pilihan utama, custom jadi sumber uang |
| File disebar | Penjualan hilang | Kirim .fig lewat Lynk.id, bukan link duplikat |
| Fitur dan potongan Lynk.id belum dicek | Alur bayar berubah | Cek dasbor sebelum bangun halaman beli |
| Foto stok ikut terjual | Melanggar lisensi foto | Placeholder atau foto sendiri |
| Konten emas dan obat | Salah paham pengunjung | Catatan “perkiraan” dan “bukan pengganti konsultasi” sudah ada |

## 16. Urutan bangun

| Fase | Kerja | Perkiraan waktu (tebakan) | Selesai kalau |
| --- | --- | --- | --- |
| 0 | Pastikan 3 desain pertama (harga dan paket sudah disetujui 22 Des) | 1 hari | 3 desain pertama dipastikan |
| 1 | Design system situs di Figma: variabel warna, gaya teks, komponen | 6 jam | Ganti 1 warna, semua komponen ikut |
| 2 | 3 desain premium × 10 layar di Figma | 35–45 jam | Lolos cek beda dari referensi + cek kontras |
| 3 | Halaman situs di Figma, HP dulu | 8 jam | 5 halaman utama + detail, beli, terima kasih |
| 4 | Kode Next.js statis, repo baru (repo lama tidak disentuh), Cloudflare Pages | 15–20 jam | Lighthouse HP di atas 90 |
| 5 | 9 produk di Lynk.id + uji beli Basic oleh kamu sendiri | 3 jam | File sampai ke email |
| 6 | Arahkan domain, tayang, konten promosi | 2 jam + rutin | Situs terbuka di catatanai.my.id |

Total sekitar 70–85 jam. Dengan 2–3 jam per malam, kira-kira 4–6 minggu.

## 17. Keputusan dan yang masih terbuka

1. Harga custom Rp150rb untuk 3 layar HP + 1 revisi, tambah Rp40rb per layar: disetujui 22 Des. Prototype +Rp50rb, revisi tambahan Rp25rb dan ubah template Rp75rb masih usulan.
2. Isi paket Basic / Starter / Ultra di bagian 7: disetujui 22 Des.
3. Tiga desain pertama: bengkel, toko emas, apotek. Mulai dari bengkel (22 Des); isi paket bengkel ada di PRD 3 desain premium.

## Sumber

- Dua poster referensi yang kamu kirim (21 Des 2026).
- Repo agustriyadi/Jasa-Website-, commit 1a4f645 (20 Des 2026): prd-contoh/README.md, galeri.json, PRD 03, 12, 13, components/KartuPorto.jsx. Dibaca saja, tidak diubah.
- Catatan riset harga codecuy dan pasar dari tugas riset 21 Des 2026.
