# 08. Bimbel Sinar Ilmu (bimbingan belajar)

**Asal:** PRD 08, gaya “poster pelatihan navy-kuning”.

**Ide visual: buku tulis dan coretan guru.** Halaman bergaris biru muda dengan garis margin merah. Poin penting ditandai coretan pena guru: lingkaran, centang, panah, digambar sebagai garis. Hasil siswa tampil sebagai lembar rapor. Coba kelas gratis berbentuk kupon yang bisa disobek.

| Yang dibuang | Penggantinya |
| --- | --- |
| Strip navy miring + label kapital | Garis margin merah buku |
| Tulisan latin + huruf rapat miring | Judul tegak + coretan tangan kecil |
| Foto meja belajar memudar | Halaman bergaris |
| Kotak garis putus “COBA GRATIS” | Kupon sobek |

**Layar:** 1 Beranda (tab jenjang, jadwal hari ini, rapor hasil, kupon coba gratis, pengajar) · 2 Program per jenjang · 3 Biaya · 4 Daftar atau coba gratis · 5 Kabar bimbel.

**Token:** kertas #FFFDF7 · garis buku #CFE0F5 · margin #D64545 (garis saja) · tinta #1E3A8A (judul, tombol dengan teks putih) · stabilo #FDE68A (di belakang teks gelap) · teks #1F2937, sekunder #4B5563.

**Huruf:** Schibsted Grotesk (judul dan isi), Caveat (coretan, maksimal 6 kata, hanya hiasan).

**Komponen:** HalamanBergaris, CoretanPena (lingkar/centang/panah), TabJenjang, LembarRapor, TabelJadwal, KartuPengajar, KuponCobaGratis.

**Gerak:** coretan pena tergambar perlahan saat bagiannya masuk layar.

**Selesai kalau:** angka hasil siswa selalu disertai periode dan tanda contoh; info penting tidak pernah ditulis dengan Caveat.

_Aturan isi paket, file Figma, lisensi, serta bahasa dan cara pembuatan (React + Vite + Tailwind): lihat 01-aturan-bersama.md._
