# B9. Kebun Atap (sayur hidroponik langganan)

**Tujuan:** warga berlangganan kotak sayur mingguan, tahu apa yang dipanen minggu ini, dan mengatur hari antar.

**Pengguna:** keluarga muda dan ibu rumah tangga; warung dan kafe kecil yang butuh selada rutin.

**Ide visual: kalender panen dan tunas yang tumbuh.** Kalender 4 minggu di beranda: tiap minggu menampilkan tunas di tahap berbeda (biji, 2 daun, 4 daun, siap panen). Langganan tampil sebagai kotak kayu berisi sayur minggu ini, dengan pilihan ukuran Kecil, Keluarga, Warung.

**Layar:** 1 Beranda (panen minggu ini, kalender tumbuh, kotak langganan, cara kerja) · 2 Pilih kotak dan hari antar · 3 Isi panen per minggu · 4 Cerita kebun dan kunjungan · 5 Kontak dan area antar.

**Token:** latar #F5F7F0 · hijau daun #2F6B2F (judul, tombol dengan teks putih) · tanah #9A5B34 (garis, aksen) · kayu kotak #E5CFA8 · teks #1F2A1F, sekunder #56614F.

**Huruf:** Epilogue (judul), Bitter (isi).

**Komponen:** KalenderPanen, TunasTumbuh (4 tahap), KotakLangganan, PilihUkuranKotak, PilihHariAntar, PetaArea.

**Gerak:** tunas tumbuh satu tahap setiap kalender digeser; kotak terisi sayur minggu ini.

**Alur prototype:** Beranda → kotak Keluarga → antar Sabtu → ringkasan langganan bulanan → WhatsApp.

**Aturan isi:** tanpa klaim kesehatan; “isi bisa berganti sesuai panen”.

**Selesai kalau:** harga per minggu dan per bulan jelas; cara berhenti langganan tertulis.

_Aturan isi paket, file Figma, lisensi, serta bahasa dan cara pembuatan (React + Vite + Tailwind): lihat 01-aturan-bersama.md._
