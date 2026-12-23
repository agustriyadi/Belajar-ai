# 07. Klinik Gigi Senyum Pesisir (klinik gigi)

**Asal:** PRD 07, gaya “langit kaca biru dan serif miring”.

**Ide visual: peta gigi.** Bagian utama adalah gambar susunan gigi (32 gigi dewasa, bisa ganti ke 20 gigi anak). Pengunjung menekan gigi yang terasa sakit, lalu muncul kartu berisi layanan yang biasa dilakukan dan kisaran biayanya. Ini menjawab dua ketakutan pasien: biaya dan rasa sakit.

| Yang dibuang | Penggantinya |
| --- | --- |
| Tangan memegang tablet | Peta gigi |
| Kartu kaca navy miring 3D | Kartu keluhan datar |
| Kata serif miring biru | Judul serif tegak, satu warna |
| Foto kota diburamkan | Putih bersih dengan bidang hijau pucat |

**Layar:** 1 Beranda (praktik hari ini, peta gigi, dokter, tanya-jawab “sakit tidak?”) · 2 Layanan dan detail · 3 Dokter dan jadwal · 4 Biaya · 5 Buat janji.

**Token:** latar #FFFFFF, bidang #F3F7F6 · teal tua #0E5E5A (judul, tombol dengan teks putih) · koral #F2A48B (gigi terpilih, teks di atasnya #1F2A2A) · teks #1F2A2A, sekunder #55646A.

**Huruf:** Newsreader (judul), Atkinson Hyperlegible (isi, dirancang agar mudah dibaca).

**Komponen:** PetaGigi (dewasa/anak), KartuKeluhan, KisaranBiaya, KartuDokter + HariPraktik, AkordeonTanyaJawab, StatusPraktik.

**Gerak:** gigi yang ditekan terangkat sedikit dan kartu keluhan naik dari bawah.

**Aturan isi:** biaya selalu “perkiraan, dipastikan dokter setelah periksa”; peta tidak memberi diagnosis.

**Selesai kalau:** tiap gigi bisa ditekan dengan jari (area minimal 32px di HP); ada pilihan daftar untuk yang tidak bisa memakai peta.

_Aturan isi paket, file Figma, lisensi, serta bahasa dan cara pembuatan (React + Vite + Tailwind): lihat 01-aturan-bersama.md._
