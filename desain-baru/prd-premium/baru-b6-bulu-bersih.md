# B6. Bulu Bersih (grooming kucing dan anjing)

**Tujuan:** pemilik hewan memilih layanan sesuai jenis dan panjang bulu, memesan jam, dan meminta antar-jemput.

**Pengguna:** pemilik kucing (paling banyak); pemilik anjing kecil; pemilik yang butuh penitipan saat mudik.

**Ide visual: paspor hewan.** Data hewan (nama, jenis, bulu panjang atau pendek) diisi di kartu berbentuk paspor; tiap kunjungan tercatat sebagai cap kaki. Hasil grooming ditampilkan dengan geser sebelum/sesudah.

**Layar:** 1 Beranda (paspor contoh, layanan, sebelum/sesudah, penitipan) · 2 Layanan dan harga per ukuran · 3 Booking dengan paspor · 4 Penitipan · 5 Tentang dan kontak.

**Token:** krem paspor #FBF3DC · kobalt #2445A8 (judul, tombol dengan teks putih) · mentega #F6D36B (cap, label dengan teks #1E1F2B) · garis #E5DCC0 · teks #1E1F2B, sekunder #575A6B.

**Huruf:** Fredoka (judul), Nunito (isi). **Ikon:** Phosphor (lisensi MIT), karena punya ikon kucing dan anjing.

**Komponen:** KartuPaspor, CapKunjungan, GeserSebelumSesudah, KartuLayanan (S/M/L), PilihJam, OpsiAntarJemput.

**Gerak:** cap kaki menekan paspor saat booking selesai; garis sebelum/sesudah bisa diseret.

**Alur prototype:** Beranda → Booking → isi paspor (kucing, bulu panjang) → mandi dan sisir → jam → cap → WhatsApp.

**Aturan isi:** tidak ada saran medis; keluhan kesehatan diarahkan ke dokter hewan.

**Selesai kalau:** harga menyesuaikan jenis dan panjang bulu.

_Aturan isi paket, file Figma, lisensi, serta bahasa dan cara pembuatan (React + Vite + Tailwind): lihat 01-aturan-bersama.md._
