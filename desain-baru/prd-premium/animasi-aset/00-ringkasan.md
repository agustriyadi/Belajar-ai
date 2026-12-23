# Animasi dan aset untuk 26 desain premium

Dibuat 23 Des 2026. Isi folder ini:

| File | Isi |
| --- | --- |
| 01-riset-animasi.md | Riset pustaka dan fitur browser terbaru, ciri gerak AI slop vs gerak yang disengaja, aturan per tempat (pembuka, pindah layar, gulir, huruf, gambar, video), versi diam, anggaran performa |
| 02-animasi-per-prd.md | Rekomendasi animasi untuk tiap desain: pustaka, pembuka, gerak pembeda, bagian lain, gambar/video, versi diam |
| 03-panduan-aset-claude-code.md | Panduan Claude Code mencari, mengunduh, mencatat lisensi dan mengoptimalkan aset bebas lisensi per desain |
| alat/aset-per-prd.json | Slot aset dan kata kunci tiap desain |
| alat/ambil-aset.mjs | Skrip Node 22 tanpa pustaka tambahan: cari di Pexels dan Pixabay, unduh kandidat, tulis kredit.json dan lembar kontak |

Keputusan utama:
- CSS dulu, Motion untuk gerak yang mengikuti keadaan React, GSAP hanya untuk 10 Rumbia Selat, 11 Gawai Pulih, B7 Raka Bercerita.
- Tanpa Lenis, Three.js, dan animasi galeri LottieFiles.
- Aset stok tidak ikut di file yang dijual; diunduh per proyek klien.
