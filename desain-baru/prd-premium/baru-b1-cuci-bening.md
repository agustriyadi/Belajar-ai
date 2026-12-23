# B1. Cuci Bening (laundry kiloan)

**Tujuan:** pelanggan tahu harga per kilo, kapan selesai, dan status cuciannya tanpa menelepon; pemilik menerima pesanan antar-jemput yang rapi lewat WhatsApp.

**Pengguna:** anak kos dan pekerja (cuci kiloan mingguan); ibu rumah tangga (bedcover, karpet); homestay kecil (langganan).

**Ide visual: nota cucian dan drum mesin cuci.** Pusat beranda adalah nota bernomor dengan lubang sobekan. Masukkan nomor nota, lalu drum mesin cuci melingkar menunjukkan tahap: Diterima, Dicuci, Dikeringkan, Disetrika, Siap. Harga tampil di label gantungan baju.

**Layar:** 1 Beranda (cek nota + drum, harga kiloan dan satuan, layanan kilat, antar-jemput) · 2 Daftar harga · 3 Pesan antar-jemput · 4 Lacak cucian · 5 Langganan dan kontak.

**Token:** latar #F4F8FC · biru sabun #DCEBFA (bidang) · nila #24307A (judul, tombol dengan teks putih) · lemon #F5E663 (label kilat, teks #1B1F3B) · teks #1B1F3B, sekunder #4E5677.

**Huruf:** Rubik 700 (judul), Golos Text (isi).

**Komponen:** NotaBerlubang, DrumStatus (5 tahap), LabelGantungan, KalkulatorKilo, FormAntarJemput, KartuLangganan.

**Gerak:** drum berputar sampai tahap saat ini lalu berhenti; beberapa gelembung naik sekali.

**Alur prototype:** Beranda → isi nomor nota → Lacak (tahap Disetrika) → Minta antar → form → WhatsApp.

**Bonus Ultra:** PRD menyertakan rancangan tabel sederhana (pelanggan, nota, status) karena sistem laundry sering jadi tugas akhir mahasiswa. Di versi tanpa database, status diperbarui pemilik lewat satu file data.

**Selesai kalau:** drum punya versi daftar teks; harga kilat jelas beda dari reguler.

_Aturan isi paket, file Figma, lisensi, serta bahasa dan cara pembuatan (React + Vite + Tailwind): lihat 01-aturan-bersama.md._
