# B10. Tinta Pesisir (percetakan dan sablon)

**Tujuan:** pelanggan tahu harga cetak atau sablon per jumlah, tahu cara mengirim file, dan melihat contoh warna kaos.

**Pengguna:** panitia acara dan OSIS (kaos, spanduk); UMKM (stiker label, kartu nama, kemasan); mahasiswa (cetak skripsi, poster).

**Ide visual: lembar uji cetak.** Tanda registrasi (tanda silang dalam lingkaran) di pojok layar, strip warna CMYK sebagai pemisah bagian, mockup kaos datar yang berganti warna saat dipilih, dan tabel potongan harga yang turun di jumlah 12, 24, 48.

**Layar:** 1 Beranda (layanan, kaos ganti warna, harga mulai) · 2 Kalkulator harga per produk · 3 Kaos sablon (warna, ukuran S–XXL, jumlah per ukuran) · 4 Aturan kirim file · 5 Kontak dan lokasi.

**Token:** kertas #FFFFFF, abu #F2F2F0 · cyan #00A3E0, magenta #D6007E, kuning #FFD400 (hanya strip dan bidang) · hitam #111111 (judul, tombol dengan teks putih) · sekunder #555555.

**Huruf:** Anybody (judul, lebar huruf bisa diatur), Red Hat Mono (angka dan ukuran).

**Komponen:** TandaRegistrasi, StripCMYK, KaosMockupDatar (12 warna), TabelPotongan, FormUkuranKaos, AturanFile.

**Gerak:** strip CMYK masuk sedikit meleset lalu pas di tempatnya saat halaman dimuat; kaos berganti warna dengan transisi halus.

**Alur prototype:** Beranda → Kaos sablon → hitam, 24 pcs campur ukuran → harga → WhatsApp.

**Aturan isi:** cyan dan magenta tidak dipakai untuk teks kecil; gambar sablon contoh digambar sendiri.

**Selesai kalau:** jumlah per ukuran harus sama dengan total; harga satuan turun tepat di 12, 24, 48.

_Aturan isi paket, file Figma, lisensi, serta bahasa dan cara pembuatan (React + Vite + Tailwind): lihat 01-aturan-bersama.md._
