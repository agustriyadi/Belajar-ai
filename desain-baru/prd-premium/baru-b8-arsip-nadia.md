# B8. Arsip Nadia (portofolio mahasiswa)

**Tujuan:** mahasiswa menampilkan proyek kuliah, organisasi, lomba dan magang dengan rapi untuk melamar magang, kerja atau beasiswa.

**Pengguna:** mahasiswa semester 3–8 (desain, informatika, komunikasi, teknik) dan lulusan baru; perekrut yang membaca cepat.

**Ide visual: lemari arsip.** Tiap proyek adalah map manila dengan tab warna per kategori: Kuliah, Organisasi, Lomba, Magang. Membuka map menampilkan halaman proyek dengan klip kertas dan stempel status. CV tampil sebagai kartu katalog perpustakaan, lengkap dengan nomor panggil.

**Layar:** 1 Beranda (nama, jurusan, laci arsip, keahlian, kontak) · 2 Daftar proyek dengan filter tab · 3 Detail proyek (masalah, peranku, proses, hasil) · 4 CV kartu katalog · 5 Kontak dan unduh CV.

**Token:** latar #F3F1EC · manila #EFD9A0 (map, teks #1E1B16) · tab merah #C0392B, hijau #2E7D4F, biru #2A5DB0, ungu #6B3FA0 (semua dengan teks putih) · teks #1E1B16, sekunder #5C574E.

**Huruf:** Libre Caslon Text (judul), Work Sans (isi), Courier Prime (label katalog dan stempel).

**Komponen:** LaciArsip, MapProyek (4 warna tab), StempelStatus, KlipKertas, KartuKatalogCV, ChipKeahlian, TombolUnduhCV.

**Gerak:** map tertarik keluar dari laci saat disentuh; stempel turun saat halaman proyek terbuka.

**Alur prototype:** Beranda → tab Lomba → map proyek → detail → CV → unduh.

**Bonus Ultra:** CV versi polos satu kolom (PDF) supaya terbaca sistem penyaring lamaran.

**Selesai kalau:** proyek tanpa gambar tetap bagus; nama dan jurusan cukup diganti di satu variabel.

_Aturan isi paket, file Figma, lisensi, serta bahasa dan cara pembuatan (React + Vite + Tailwind): lihat 01-aturan-bersama.md._
