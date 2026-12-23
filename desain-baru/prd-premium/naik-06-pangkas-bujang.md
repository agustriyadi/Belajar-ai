# 06. Pangkas Bujang (barbershop)

**Asal:** PRD 06, gaya “hitam batu dan serif jingga”.

**Ide visual: lampu tiga kursi dan kartu cap.** Beranda dibuka dengan tiga lampu kursi: kosong, sedang dipotong, atau kapster libur, plus grafik perkiraan ramai per jam. Pelanggan setia punya kartu cap 10 kotak (potong ke-10 gratis). Latar ubin putih bernat, tiang merah-biru dipakai sebagai garis pemisah tipis.

| Yang dibuang | Penggantinya |
| --- | --- |
| Bongkahan batu gelap di pojok | Ubin putih bernat |
| Kursi di atas batu | Lampu status tiga kursi |
| Gelembung pertanyaan miring | Daftar keluhan rata kiri |
| Garis jingga tegak | Garis tiang merah-biru tipis |

**Layar:** 1 Beranda (status kursi, grafik ramai, harga, model rambut, kartu cap) · 2 Layanan dan harga · 3 Model rambut dengan tombol “Saya mau ini” · 4 Booking slot 45 menit · 5 Kapster dan lokasi.

**Token:** latar ubin #F4F1EA, nat #E2DDD2 · hitam #141414 · merah #C8102E (bidang, teks putih) · biru #1F3C88 · teks sekunder #55524C.

**Huruf:** Alfa Slab One (judul), Chivo (isi), Chivo Mono (jam).

**Komponen:** LampuKursi (kosong/dipakai/libur), GrafikRamai, PapanHarga, KartuModel, KartuCap, SlotJam.

**Gerak:** garis merah-biru berputar pelan di tepi lampu kursi yang sedang dipakai; cap baru tertekan ke kartu.

**Selesai kalau:** status kursi diberi catatan “diperbarui kapster”; slot penuh dicoret; kapster libur tidak punya slot.

_Aturan isi paket, file Figma, lisensi, serta bahasa dan cara pembuatan (React + Vite + Tailwind): lihat 01-aturan-bersama.md._
