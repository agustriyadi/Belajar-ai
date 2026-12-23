# B5. Lintas Selat (agen tiket speedboat)

**Tujuan:** penumpang melihat jadwal dan harga, memesan tiket lewat WhatsApp sebelum habis, dan tahu aturan bagasi.

**Pengguna:** pedagang dan perantau yang bolak-balik antar pulau; pegawai dinas; keluarga mudik.

**Ide visual: papan keberangkatan split-flap.** Beranda dibuka dengan papan jadwal yang hurufnya berbalik: tujuan, jam, nama kapal, sisa kursi. Pesanan berakhir sebagai tiket naik kapal dengan sobekan. Garis gelombang tipis memisahkan bagian.

**Layar:** 1 Beranda (papan keberangkatan hari ini, cari rute dan tanggal, harga mulai) · 2 Jadwal mingguan per rute · 3 Pesan tiket · 4 Aturan bagasi dan keberangkatan · 5 Kontak loket dan lokasi.

**Token:** navy #0B2540 (papan, teks putih), keping #16324F · jingga pelampung #F26B1D (tombol, teks #0B1724) · latar #F1F4F7 · tiket #FFFFFF · teks #0B1724, sekunder #4A5A6A.

**Huruf:** Martian Mono (papan dan jam), Be Vietnam Pro (isi).

**Komponen:** PapanSplitFlap, BarisKeberangkatan (tersedia/hampir penuh/penuh), CariRute, TiketNaikKapal, KartuAturanBagasi, StatusLoket.

**Gerak:** huruf papan berbalik saat halaman dimuat atau tanggal diganti.

**Alur prototype:** Beranda → pilih rute, besok → jam 07.30 → 2 penumpang → tiket ringkasan → WhatsApp.

**Aturan isi:** jadwal dan harga ditandai “contoh, konfirmasi ke loket”; situs hanya meminta nama, tanpa nomor identitas.

**Selesai kalau:** papan terbaca di 360px (kolom nama kapal disembunyikan di HP); keberangkatan penuh jelas terlihat.

_Aturan isi paket, file Figma, lisensi, serta bahasa dan cara pembuatan (React + Vite + Tailwind): lihat 01-aturan-bersama.md._
