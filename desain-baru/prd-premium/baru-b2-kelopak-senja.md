# B2. Kelopak Senja (toko bunga)

**Tujuan:** pembeli memilih buket jadi atau merakit sendiri, menulis ucapan, memilih tanggal antar, lalu mengirim pesanan ke WhatsApp.

**Pengguna:** pembeli hadiah wisuda, ulang tahun, hari jadi (20–40 tahun); panitia wisuda yang pesan banyak; kantor (bunga selamat atau duka).

**Ide visual: rakit buket lapis demi lapis.** Pilih bunga utama, bunga pengisi, daun, lalu pembungkus; buket tersusun di layar sebagai ilustrasi datar. Buket jadi tampil sebagai kartu herbarium (bunga kering berlabel nama). Ucapan ditulis di kartu kecil bergaya tulisan tangan.

**Layar:** 1 Beranda (buket siap kirim, rakit ringkas, pilih momen, cara pesan) · 2 Katalog per momen · 3 Rakit buket · 4 Kartu ucapan dan tanggal antar · 5 Ringkasan pesanan dan kontak.

**Token:** kertas #FBF6EE · terakota #A4452C (judul, tombol dengan teks putih) · sage #7C8F74 (bidang hiasan, bukan untuk teks) · kraft #E7D3B5 · teks #2A2320, sekunder #66594F.

**Huruf:** Bodoni Moda (judul), Albert Sans (isi), Nanum Pen Script (kartu ucapan saja).

**Komponen:** BuketLapis, PilihLapisan (utama/pengisi/daun/bungkus), KartuHerbarium, KartuUcapan, PilihTanggalAntar, RingkasanHarga.

**Gerak:** bunga yang dipilih masuk ke buket dari bawah dan buket bergoyang pelan; pita terikat saat selesai.

**Alur prototype:** Beranda → Rakit buket → pilih 4 lapisan → tulis ucapan → tanggal antar → WhatsApp.

**Aturan isi:** label “bunga bisa diganti yang sejenis sesuai stok”; ucapan maksimal 150 karakter dengan penghitung.

**Selesai kalau:** total harga berubah tiap lapisan dipilih.

_Aturan isi paket, file Figma, lisensi, serta bahasa dan cara pembuatan (React + Vite + Tailwind): lihat 01-aturan-bersama.md._
