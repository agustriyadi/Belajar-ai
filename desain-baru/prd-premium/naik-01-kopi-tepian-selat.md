# 01. Kopi Tepian Selat (kedai kopi)

**Asal:** PRD 01, gaya “kertas krem dan cahaya kuning”. Gaya lama itu juga terlalu dekat dengan situs jualanmu sendiri, jadi dijauhkan total.

**Ide visual: kopi sebelum kapal berangkat.** Kedainya dekat pelabuhan, jadi beranda dibuka dengan kartu “Kapal berikutnya”: tujuan, jam, sisa menit, dan baris “Sempat 1 kopi susu aren, siap 4 menit”. Tiap bagian ditandai bendera isyarat laut (kotak warna geometris, digambar sendiri). Kalkulator literan tampil sebagai gelas literan yang terisi.

| Yang dibuang | Penggantinya |
| --- | --- |
| Kertas krem bertekstur + sapuan kuning | Biru laut malam dengan blok krem susu |
| Judul raksasa di tengah | Judul rata kiri + kartu kapal di kanan |
| Pita kartu menu melengkung 3D | Baris menu datar dengan titik penghubung ke harga |
| Bar kuning penuh di bawah | Footer berbentuk tiket kapal bersobek |

**Layar:** 1 Beranda (kartu kapal, menu andalan, gelas literan ringkas, lokasi) · 2 Menu bertab · 3 Kopi literan · 4 Biji kopi per asal · 5 Lokasi, jam, jadwal kapal pagi.

**Token:** latar #0F2A3A · blok krem #F2E6D3 dengan teks #1B1712 · aksen jingga pelampung #E8692C (bidang dan tombol, teks di atasnya #1B1712) · teks di latar gelap #F4EFE6, sekunder #A9BCC6.

**Huruf:** Young Serif (judul), Mulish (isi), DM Mono (jam, harga).

**Komponen:** KartuKapalBerikut, BenderaIsyarat, GelasLiteran, BarisMenu, TabMenu, StatusBuka, TiketFooter.

**Gerak:** isi gelas naik dengan riak kecil tiap tambah satu liter; angka menit kapal turun tiap menit.

**Selesai kalau:** kartu kapal selalu bertulis “jadwal contoh, cek loket”; gelas terbaca di layar 360px; jingga tidak dipakai untuk teks kecil.

_Aturan isi paket, file Figma, lisensi, serta bahasa dan cara pembuatan (React + Vite + Tailwind): lihat 01-aturan-bersama.md._
