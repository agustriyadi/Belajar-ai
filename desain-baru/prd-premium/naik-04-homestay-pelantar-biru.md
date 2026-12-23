# 04. Homestay Pelantar Biru (penginapan)

**Asal:** PRD 04, gaya “panel teal dan garis orbit bercahaya”.

**Ide visual: papan kunci resepsionis.** Tiap kamar adalah gantungan kunci bernomor di papan kayu. Kunci tergantung berarti kamar kosong di tanggal yang dipilih; gantungan kosong bertulis “Penuh”. Bagian bawah layar bermotif garis papan pelantar.

| Yang dibuang | Penggantinya |
| --- | --- |
| Panel teal sudut 40px | Papan kunci kayu |
| Foto tamu keluar bingkai | Tag kunci sebagai kartu kamar |
| Garis orbit + ubin kaca | Garis papan pelantar |
| Ulasan dalam kapsul | Buku tamu bergaris |

**Layar:** 1 Beranda (pilih tanggal, papan kunci, 3 tipe kamar, fasilitas, buku tamu) · 2 Detail kamar · 3 Pesan (hitung malam dan total, kirim ke WhatsApp) · 4 Sekitar penginapan · 5 Kontak dan aturan menginap.

**Token:** latar #EAF2F7 · kayu #8A5A3B · biru tua #123B5A (judul, tombol dengan teks putih) · tag kunci #F6E7B4 dengan teks #1C2B36 · teks #1C2B36, sekunder #4F6372.

**Huruf:** Bricolage Grotesque (judul), Literata (isi).

**Komponen:** PapanKunci, GantunganKunci (ada/penuh/terpilih), PilihTanggal, KartuKamar, BukuTamu, GarisPelantar, RingkasanPesan.

**Gerak:** kunci bergoyang pelan saat disentuh; saat tanggal diganti, kunci kamar penuh terangkat dari papan.

**Selesai kalau:** kamar penuh tetap terlihat, tidak hilang; harga akhir pekan beda dari hari biasa di total.

_Aturan isi paket, file Figma, lisensi, serta bahasa dan cara pembuatan (React + Vite + Tailwind): lihat 01-aturan-bersama.md._
