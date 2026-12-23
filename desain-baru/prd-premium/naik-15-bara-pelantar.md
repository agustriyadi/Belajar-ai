# 15. Bara Pelantar (seafood dan ikan bakar)

**Asal:** PRD 15, gaya “hitam arang dan pusaran bara jingga”.

**Ide visual: papan kapur dan timbangan.** Harga pasar hari ini ditulis di papan kapur, ikan yang habis dicoret. Di sebelahnya ada timbangan dengan jarum: pilih ikan dan berat dalam ons, jarum berputar, perkiraan harga plus biaya masak muncul.

| Yang dibuang | Penggantinya |
| --- | --- |
| Pusaran cahaya jingga | Tekstur papan kapur sangat halus |
| Kotak judul + kata jingga | Judul tertulis di papan |
| Laptop di lantai beton | Papan harga pasar |
| Kartu angka gelap | Timbangan berjarum |

**Layar:** 1 Beranda (papan harga, timbangan, cara masak, paket rombongan, reservasi) · 2 Menu dan harga · 3 Cara masak · 4 Reservasi meja · 5 Kontak.

**Token:** papan #1F2A24 (latar) · kapur #F1EFE7 (teks) · kapur kuning #F3D36B (harga, tombol dengan teks #1F2A24) · label habis #B3261E (teks putih) · sekunder #B8C2BA.

**Huruf:** Dela Gothic One (judul), Nunito Sans (isi).

**Komponen:** PapanHarga (tersedia/habis), Timbangan, KartuCaraMasak, KartuPaketRombongan, FormReservasi, StatusBuka.

**Gerak:** jarum timbangan berputar sesuai ons; coretan kapur muncul pada ikan yang habis.

**Selesai kalau:** tanggal pembaruan harga selalu tampil; hasil timbangan disebut perkiraan.

_Aturan isi paket, file Figma, lisensi, serta bahasa dan cara pembuatan (React + Vite + Tailwind): lihat 01-aturan-bersama.md._
