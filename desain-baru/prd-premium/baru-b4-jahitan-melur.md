# B4. Jahitan Melur (penjahit kebaya dan baju kurung)

**Tujuan:** pelanggan memilih model, mengirim ukuran badan dengan benar, dan tahu antrean serta perkiraan selesai.

**Pengguna:** calon pengantin dan keluarga (kebaya, baju kurung seragam keluarga); guru dan siswa (seragam); perempuan 20–50 tahun.

**Ide visual: pita ukur dan kertas pola.** Menu atas berbentuk pita ukur: angka cm menjadi penanda halaman. Latar adalah kertas pola jahit dengan garis putus dan tanda gunting. Form ukuran memakai siluet garis sederhana dengan titik ukur bernomor 1–10. Antrean bulan ini tampil sebagai papan berjarum pentul.

**Layar:** 1 Beranda (model unggulan, cara pesan 4 langkah, antrean bulan ini) · 2 Katalog model · 3 Panduan dan form ukuran · 4 Pesan (bahan sendiri atau dari toko, tanggal butuh) · 5 Tentang dan kontak.

**Token:** kertas pola #F7EFE2 · marun #6E1E2B (judul, tombol dengan teks putih) · benang emas #B8873B (garis, ikon) · garis pola #C9B79C · teks #2A1D1A, sekunder #6A5A52.

**Huruf:** Marcellus (judul), Red Hat Text (isi).

**Komponen:** PitaUkurNav, SiluetUkur, FormUkuran, KartuModel, PapanAntrean, GarisPola.

**Gerak:** pita ukur bergeser ke angka halaman tujuan; titik ukur menyala saat kolomnya diisi.

**Alur prototype:** Beranda → model kebaya → panduan ukur → isi 10 ukuran → pesan → WhatsApp.

**Aturan isi:** siluet netral tanpa detail tubuh; ukuran tidak disimpan di situs, langsung ke WhatsApp.

**Selesai kalau:** tiap kolom ukur punya gambar letak ukurnya; tanggal butuh yang lebih cepat dari antrean memunculkan peringatan.

_Aturan isi paket, file Figma, lisensi, serta bahasa dan cara pembuatan (React + Vite + Tailwind): lihat 01-aturan-bersama.md._
