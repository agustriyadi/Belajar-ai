# 11. Gawai Pulih (servis HP dan laptop)

**Asal:** PRD 11, gaya “meja kerja malam dan cahaya biru listrik”.

**Ide visual: HP terurai dan pelacak servis.** Gambar garis sebuah HP yang terurai jadi lapisan: layar, baterai, konektor cas, papan mesin. Tiap lapisan bisa ditekan untuk melihat harga “mulai dari” dan lama servis. Di atasnya ada kolom nomor nota yang membuka pelacak 5 tahap: Diterima, Dicek, Ganti part, Diuji, Siap ambil.

| Yang dibuang | Penggantinya |
| --- | --- |
| Foto meja kerja malam | Gambar garis HP terurai |
| 4 kartu kaca + 1 sorotan | Titik bagian di gambar |
| Kapsul angka klaim | Janji tertulis seperti nota |
| Latar gelap + garis cahaya biru | Latar terang |

**Layar:** 1 Beranda (kolom nota, HP terurai, harga mulai dari, garansi) · 2 Estimasi biaya · 3 Lacak servis · 4 Garansi · 5 Kontak dan kirim keluhan.

**Token:** latar #F7F7F5, kartu #FFFFFF, garis #E4E4E7 · oranye #C2410C (tombol, tahap aktif, teks putih) · teks #18181B, sekunder #52525B.

**Huruf:** Geist (judul dan isi), Geist Mono (nomor nota, harga).

**Komponen:** HPTerurai (4 lapisan), KolomNota, PelacakServis (5 tahap), KartuHargaMulai, KalkulatorEstimasi, KartuGaransi.

**Gerak:** lapisan HP memisah satu per satu saat digulir; tahap pelacak terisi berurutan.

**Selesai kalau:** semua harga bertulis “mulai dari”; nomor nota contoh jelas fiktif; pelacak punya keadaan “nota tidak ditemukan”.

_Aturan isi paket, file Figma, lisensi, serta bahasa dan cara pembuatan (React + Vite + Tailwind): lihat 01-aturan-bersama.md._
