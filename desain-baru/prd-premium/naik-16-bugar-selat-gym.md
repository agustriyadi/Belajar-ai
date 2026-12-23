# 16. Bugar Selat Gym (gym)

**Asal:** PRD 16, gaya “grafit dan figur 3D jingga mengkilap”.

**Ide visual: tangga level dan kalender hadir.** Pemula melihat empat anak tangga: Kenalan alat, Rutin 3 kali seminggu, Program sendiri, Kelas lanjutan. Contoh kalender 30 kotak menunjukkan kebiasaan datang. Jadwal kelas memakai bar sisa tempat. Garis cat lantai gym kuning jadi pemisah bagian.

| Yang dibuang | Penggantinya |
| --- | --- |
| Grafit + pita cahaya jingga | Beton terang + garis lantai kuning |
| Figur 3D mengkilap | Tangga level datar |
| Label berpanah | Nomor level |
| Ikon 3D fasilitas | Ikon garis |

**Layar:** 1 Beranda (tangga level, coba gratis, paket, jadwal hari ini) · 2 Paket member · 3 Jadwal kelas · 4 Pelatih · 5 Daftar dan kontak.

**Token:** latar #F2F2EF · hitam #121212 · biru #1D4ED8 (tombol, teks putih) · kuning lantai #FACC15 (garis, label dengan teks #121212) · sekunder #57534E.

**Huruf:** Unbounded (judul), Instrument Sans (isi).

**Komponen:** TanggaLevel, KalenderHadir, BarSisaTempat, KartuPaket, KartuPelatih, GarisLantai.

**Gerak:** anak tangga naik satu per satu saat digulir; kotak kalender terisi berurutan.

**Aturan isi:** tanpa berat badan, target diet, atau foto tubuh sebelum-sesudah.

**Selesai kalau:** kelas khusus perempuan punya label jelas; jadwal menyorot hari ini.

_Aturan isi paket, file Figma, lisensi, serta bahasa dan cara pembuatan (React + Vite + Tailwind): lihat 01-aturan-bersama.md._
