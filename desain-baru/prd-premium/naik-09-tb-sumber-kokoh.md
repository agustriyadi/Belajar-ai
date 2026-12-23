# 09. TB Sumber Kokoh (toko bangunan)

**Asal:** PRD 09, gaya “dasbor putih dan judul navy rapat”.

**Ide visual: cetak biru dan meteran.** Kalkulator kebutuhan bahan tampil di atas cetak biru berkisi. Ukuran dinding atau lantai diisi dengan menarik meteran kuning; denah di cetak biru ikut membesar. Tabel harga dibuat padat untuk tukang yang membaca cepat.

| Yang dibuang | Penggantinya |
| --- | --- |
| Laptop di meja kayu berisi dasbor | Cetak biru langsung jadi kalkulator |
| Judul navy raksasa | Judul kapital rapat di strip kuning |
| 4 kartu ikon “cocok untuk” | Tab pengguna: Tukang, Warga, Kontraktor |

**Layar:** 1 Beranda (cari bahan, harga 10 bahan hari ini, kalkulator, antar) · 2 Katalog per kategori · 3 Kalkulator semen, cat, keramik, bata · 4 Daftar belanja dengan versi cetak · 5 Antar dan minta penawaran.

**Token:** beton #E9E8E4 (latar) · biru cetak #17365F (latar kalkulator, teks putih), kisi #2C5487 · kuning keselamatan #FFC20E (bidang, tombol, teks #111111) · teks #1A1A1A, sekunder #4D4D4D.

**Huruf:** Sofia Sans Extra Condensed (judul kapital), IBM Plex Sans (isi), IBM Plex Mono (angka dan satuan).

**Komponen:** KolomCari, TabelHarga, KalkulatorCetakBiru, MeteranTarik, DaftarBelanja + versi cetak, KartuZonaAntar.

**Gerak:** pita meteran tertarik mengikuti nilai; garis denah di cetak biru membesar.

**Selesai kalau:** hasil kalkulator dibulatkan ke atas dengan saran “lebihkan 10%”; tabel harga terbaca di 360px tanpa zoom.

_Aturan isi paket, file Figma, lisensi, serta bahasa dan cara pembuatan (React + Vite + Tailwind): lihat 01-aturan-bersama.md._
