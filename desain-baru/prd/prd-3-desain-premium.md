# PRD 3 desain premium untuk dijual

Dec 21, 2026 · Mas Agus · gelombang 1 dari 16 konsep jasa website

## Kesimpulan dulu

- Tiga desain ini adalah versi premium dari PRD 03, 12 dan 13 di repo jasa website. Isi usaha, fitur dan data tetap; **tampilan digambar ulang dengan komposisi sendiri**.
- Versi lama menulis “aturan supaya mirip” dan “hero mengikuti referensi”. Versi jual menghapus aturan itu. Tiap desain punya satu ide visual yang lahir dari usahanya, bukan dari poster orang.
- Mockup HP dan desktop ada di [kanvas mockup](https://claude.ai/artifact/AJBrJA8XiFTEA37uwyFbFT), halaman “3 desain premium”.
- Tiap desain dijual dalam 3 paket: Basic Rp25rb (1 layar), Starter Rp50rb (6 layar), Ultra Rp99rb (10 layar + prototype + design system + PRD). Harga dan isi paket disetujui Mas Agus pada 22 Des.

## Aturan yang berlaku untuk ketiganya

**Isi file Figma**

- Halaman: Sampul, Panduan, Design system, HP, Desktop, Prototype (Ultra).
- Warna dan huruf jadi variabel; teks pakai gaya teks; semua bagian pakai auto layout.
- Komponen punya varian (normal, ditekan, nonaktif) untuk tombol, pil, kartu.
- Nama lapisan bahasa Indonesia dan rapi (pembeli kita pemula).
- Foto: kotak gambar kosong berlabel. Tidak ada foto stok di file.
- Ikon: Lucide, garis 2px. Logo dan ikon khusus digambar sendiri.
- Label “Konsep desain, usaha fiktif” di sampul.

**Isi paket per desain**

| Paket | Layar |
| --- | --- |
| Basic Rp25rb | Beranda HP |
| Starter Rp50rb | 5 layar HP + beranda desktop |
| Ultra Rp99rb | 5 layar HP + 5 layar desktop, prototype, design system, PRD siap bangun (.md) |

**Cek sebelum dijual (wajib)**

1. Taruh desain berdampingan dengan gambar referensi lamanya. Kalau orang awam bisa bilang “ini meniru poster itu”, ubah komposisinya.
2. Semua teks lolos kontras 4,5:1 (teks besar 3:1).
3. Tidak ada logo, nama, foto, atau teks dari gambar referensi.
4. Teks contoh pakai bahasa Indonesia yang wajar dan angka yang masuk akal.

## 1. Bengkel Piston Jaya (bengkel motor)

**Asal:** PRD 03, konsep “hitam heksagon & hijau neon” (Rp850rb di jasa website).

**Ide visual baru: papan antrian bengkel.** Bagian utama adalah papan antrian seperti layar di bengkel: motor yang sedang dikerjakan, jam kosong hari ini yang bisa ditekan, dan tombol ambil jam. Harga ditampilkan sebagai struk servis bergerigi dengan titik-titik penghubung.

| Yang dibuang dari versi lama | Penggantinya |
| --- | --- |
| Pil neon melayang miring | Status “Buka sekarang” dengan lampu berkedip pelan |
| Kartu kaca bentuk map + tumpukan kartu | Papan antrian + tombol jam |
| Pola heksagon + busur neon | Garis miring seperti alur ban di tepi layar |
| Glow neon di mana-mana | Tanpa glow; limau hanya untuk status dan tombol |
| 4 foto hitam-putih berbingkai | Tidak ada foto orang di hero |

**Layar (Ultra)**

1. Beranda: status buka, judul, papan antrian, struk harga, onderdil, 3 langkah, tombol darurat menempel di bawah.
2. Ambil jam servis: pilih tanggal, pilih jam, jenis motor, keluhan, kirim ke WhatsApp.
3. Daftar harga: dikelompokkan Mesin, Kaki-kaki, Kelistrikan, Body.
4. Onderdil: cari + label Ready / Pesan dulu.
5. Kontak: peta (kotak gambar), jam buka, telepon, WhatsApp.

**Token**

| Nama | Kode |
| --- | --- |
| Latar | #0B0C07 |
| Panel | #13150B, garis #2C3112 |
| Limau (aksen satu-satunya) | #CDF60F |
| Teks | #F4F6EA, sekunder #C2C7AD |
| Struk | #F4F6EA dengan teks #0B0C07 |

Huruf: **Big Shoulders Display 900** (judul kapital), **Archivo** (isi), **JetBrains Mono** (plat nomor, jam, harga). Semua OFL.

**Komponen:** PapanAntrian, TombolJam (kosong / terpilih / penuh), StrukHarga, BarisOnderdil + LabelStok, TombolDarurat, LangkahBernomor.

**Selesai kalau:** jam yang sudah penuh dicoret dan tidak bisa ditekan; struk terbaca di layar 360px; tombol darurat selalu terlihat di HP.

### Isi paket Bengkel Piston Jaya (22 Des)

Harga sudah disetujui. Mockup ke-10 layar ada di [kanvas mockup](https://claude.ai/artifact/AJBrJA8XiFTEA37uwyFbFT), halaman “3 desain premium”.

| Layar | Basic Rp25rb | Starter Rp50rb | Ultra Rp99rb |
| --- | --- | --- | --- |
| Beranda HP | Ya | Ya | Ya |
| Ambil jam servis HP |  | Ya | Ya |
| Daftar harga HP |  | Ya | Ya |
| Onderdil HP |  | Ya | Ya |
| Kontak HP |  | Ya | Ya |
| Beranda desktop |  | Ya | Ya |
| Ambil jam, harga, onderdil, kontak desktop |  |  | Ya |
| Jumlah layar | 1 | 6 | 10 |

**File yang diterima**

| File | Basic | Starter | Ultra |
| --- | --- | --- | --- |
| File Figma .fig | 1 layar | 6 layar + komponen dasar | 10 layar + design system lengkap |
| Gambar PNG tiap layar (2x) | Ya | Ya | Ya |
| PDF pratinjau + lisensi | Ya | Ya | Ya |
| Panduan ganti warna, huruf, teks (PDF 1–2 halaman) | Ya | Ya | Ya |
| Variabel warna dan gaya teks | Ya | Ya | Ya |
| Komponen dengan varian (tombol jam, label stok, struk) |  | Dasar | Lengkap |
| Prototype bisa diklik di dalam file Figma |  |  | Ya |
| PRD siap bangun (.md) |  |  | Ya |
| Token warna dan huruf (tokens.json) untuk kode |  |  | Ya |

Catatan format: FigCraft adalah plugin yang membuat desain di Figma, jadi hasil akhirnya file Figma biasa (.fig). Pembeli membukanya di Figma gratis lewat Import. Tidak perlu FigCraft.

**Alur prototype (Ultra):** Beranda → tekan jam 10.00 → Ambil jam servis (jam terisi) → pilih keluhan → Kirim ke WhatsApp → pesan konfirmasi. Ditambah: Beranda → Daftar harga, Beranda → Onderdil, tombol telepon di semua layar.

**Lisensi (sama untuk tiga paket)**

- Boleh dipakai untuk 1 proyek: usahamu sendiri atau 1 klien.
- Boleh diubah sesukanya dan dipamerkan di portofolio dengan menyebut desain dasarnya dari catatanai.
- Tidak boleh dijual ulang, dibagikan sebagai file, atau diunggah ke situs template.
- Ultra: PRD dan token boleh dipakai untuk membangun website proyek itu.
- Huruf (Big Shoulders Display, Archivo, JetBrains Mono) berlisensi OFL dan ikon Lucide berlisensi ISC, jadi aman ikut di dalam file.
- Tidak ada foto stok di file; tempat foto berupa kotak kosong berlabel.

**Kerja di Figma untuk paket ini (tebakan):** Basic 2 jam, tambahan Starter 5 jam, tambahan Ultra 7 jam. Total sekitar 14 jam.

## 2. Emas Permata Pesisir (toko emas)

**Asal:** PRD 12, konsep “hijau zamrud malam & huruf emas” (Rp1,5jt di jasa website).

**Ide visual baru: label harga dan etalase.** Harga per gram tampil sebagai label harga gantung (bertali, sedikit miring) seperti label di perhiasan. Kategori tampil sebagai lemari etalase berbentuk lengkung dengan ikon perhiasan garis emas yang digambar sendiri. Ada kalkulator perkiraan harga dari berat dan kadar.

| Yang dibuang dari versi lama | Penggantinya |
| --- | --- |
| Laptop di meja marmer, lampu, tanaman | Label harga gantung |
| Judul gradasi emas + gading | Judul serif Cormorant, satu warna |
| 4 kartu kaca sejajar, 1 sorotan | Etalase lengkung |
| Kapsul angka klaim | Dua kotak janji: kadar di nota, terima jual kembali |
| Latar navy | Hijau hutan gelap #0C1D18 |

**Layar (Ultra)**

1. Beranda: judul, label harga, kalkulator, etalase, pilihan minggu ini, kirim incaran.
2. Harga hari ini: tabel lengkap + riwayat 7 hari (batang sederhana).
3. Etalase: filter jenis, kadar, berat; kartu barang dengan perkiraan harga.
4. Daftar incaran: barang tersimpan, total perkiraan, kirim ke WhatsApp.
5. Kadar dan jual kembali: penjelasan sederhana + kalkulator jual kembali.

**Token**

| Nama | Kode |
| --- | --- |
| Latar | #0C1D18 |
| Panel | #132A23, garis #2A4A3F |
| Emas | #C99A63, emas muda #E2BF8A |
| Gading (teks, label) | #EFE7D6 |
| Teks sekunder | #BCB5A3, #8FA79D |

Huruf: **Cormorant Garamond 600–700** (judul, angka besar), **Jost** (isi). Semua OFL.

**Komponen:** LabelHargaGantung, BarisKadar, Kalkulator (berat + kadar), EtalaseLengkung, KartuBarang + tombol simpan, KotakJanji.

**Aturan isi:** semua harga disebut perkiraan; tidak ada saran investasi; tanggal dan jam pembaruan harga selalu tampil.

## 3. Apotek Daun Pandan (apotek)

**Asal:** PRD 13, konsep “putih berkisi & hijau segar” (Rp1,5jt di jasa website).

**Ide visual baru: cari dulu.** Halaman dibuka dengan pertanyaan yang memang ditanyakan orang ke apotek (“obatnya ada atau tidak?”) dan kolom cari besar bergaris tebal dengan bayangan padat, plus pil keluhan cepat. Daun pandan digambar sebagai bilah hijau di pojok, jadi identitasnya datang dari nama apotek, bukan dari laptop.

| Yang dibuang dari versi lama | Penggantinya |
| --- | --- |
| Kata kunci hijau raksasa di tengah | Pertanyaan rata kiri, hitam |
| Laptop + 4 kartu antarmuka melayang | Kolom cari + pil keluhan |
| Kisi samar di latar | Bilah daun pandan di pojok |
| Kontak terbagi di dua pojok bawah | Kartu apoteker jaga |

**Layar (Ultra)**

1. Beranda: status buka, judul, kolom cari, pil keluhan, apoteker jaga, tebus resep, stok hari ini, catatan resmi.
2. Hasil cari / produk: filter kategori, kartu produk dengan label Ada / Habis.
3. Tebus resep: 3 langkah, tombol kirim foto lewat WhatsApp, catatan obat keras.
4. Pesanan: barang dipilih, ambil sendiri atau antar, kirim ke WhatsApp.
5. Jam dan kontak: jadwal apoteker per hari, telepon besar, peta.

**Token**

| Nama | Kode |
| --- | --- |
| Latar | #FFFFFF, mint #EEF7EE |
| Hijau pandan (tombol, bidang) | #2FA83A dengan teks #08180C |
| Hijau tua (teks hijau kecil) | #1B7A34 |
| Tinta | #15201A, sekunder #4D5D52 dan #6B7D70 |

Huruf: **Onest** 400–800 untuk semuanya. OFL.

**Komponen:** StatusBuka, KolomCariBesar, PilKeluhan, KartuApotekerJaga, LangkahResep (angka di bentuk daun), KartuProduk + LabelStok, CatatanResmi.

**Aturan isi:** obat keras tidak punya tombol pesan; data resep tidak disimpan di situs, tetap lewat WhatsApp; catatan “bukan pengganti konsultasi” selalu ada.

## Urutan kerja di Figma (per desain)

| Langkah | Perkiraan waktu (tebakan) |
| --- | --- |
| Variabel warna + gaya teks + 6 komponen | 2 jam |
| Beranda HP (ini juga paket Basic) | 2 jam |
| 4 layar HP lain | 4 jam |
| 5 layar desktop | 4 jam |
| Prototype + halaman Panduan + PDF pratinjau | 2–3 jam |

Sekitar 14 jam per desain, 40–45 jam untuk ketiganya.

## Antrean berikutnya (13 konsep lain)

**Gelombang 2 (usulan):** Rumbia Selat (olahan sagu, paling khas Meranti), Gawai Pulih (servis HP), Kopi Tepian Selat (kedai kopi).

Catatan untuk Kopi Tepian Selat: gaya lamanya (kertas krem, cahaya kuning, pita menu melengkung) sangat dekat dengan poster referensi situs jualan ini. Kalau dijual, komposisinya harus diubah total supaya tidak kembar dengan situsmu sendiri dan dengan posternya.

**Gelombang 3:** Rumah Kue Anggrek, Homestay Pelantar Biru, Dapur Sejiran, Pangkas Bujang, Klinik Gigi Senyum Pesisir, Bimbel Sinar Ilmu, TB Sumber Kokoh, Konter Titik Sinyal, Bara Pelantar, Bugar Selat Gym.

Urutan ini menebak mana yang paling banyak dicari UMKM di sekitarmu (keyakinan rendah). Data usaha Meranti di repo yang sama bisa dipakai untuk memastikannya.

## Sumber

Repo agustriyadi/Jasa-Website-, commit 1a4f645 (20 Des 2026): prd-contoh/03, 12, 13, README.md, galeri.json, dan gambar referensi 03, 12, 13 (dilihat untuk memastikan desain baru berbeda; tidak dipakai di desain). Dibaca saja, tidak diubah.
