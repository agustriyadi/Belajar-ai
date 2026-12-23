// Ganti isi di file ini dengan proyekmu sendiri. Semua contoh fiktif.
export const pemilik = {
  nama: 'Nadia Lestari',
  jurusan: 'Desain Komunikasi Visual, semester 7',
  kampus: 'Universitas Contoh Nusantara',
  intro: 'Aku suka masalah yang berantakan: antrean, kemasan yang tidak terbaca, pengumuman yang tidak sampai. Di sini arsip kerjaku selama kuliah.',
  email: 'nadia@contoh-arsip.id (email contoh)',
  wa: '0812-0000-0002 (nomor contoh)',
}
export const kategori = {
  Kuliah: 'bg-tab-biru', Organisasi: 'bg-tab-hijau', Lomba: 'bg-tab-merah', Magang: 'bg-tab-ungu',
}
export const proyek = [
  { id: 'pasar-ikan', judul: 'Identitas visual pasar ikan', kategori: 'Kuliah', tahun: 2026, cap: 'Nilai A',
    masalah: 'Pasar ikan kota tidak punya papan petunjuk, pembeli baru bingung mencari los.',
    peran: 'Riset lapangan, logo, sistem papan petunjuk.',
    proses: ['Wawancara 12 pedagang dan 20 pembeli', 'Tiga arah logo, diuji ke pedagang', 'Papan los berwarna per jenis ikan'],
    hasil: 'Dipresentasikan ke pengelola pasar; dipakai sebagai contoh di mata kuliah Branding.', alat: ['Illustrator', 'Figma'] },
  { id: 'antre-puskesmas', judul: 'Aplikasi antre puskesmas', kategori: 'Kuliah', tahun: 2025, cap: 'Selesai',
    masalah: 'Pasien lansia menunggu berjam-jam tanpa tahu giliran.',
    peran: 'Desain UI/UX dan prototipe.',
    proses: ['Peta perjalanan pasien', 'Wireframe 9 layar', 'Uji dengan 5 lansia, huruf diperbesar'],
    hasil: 'Prototipe bisa diklik, waktu cari nomor antre turun dari 40 ke 12 detik di uji coba.', alat: ['Figma'] },
  { id: 'festival-seni', judul: 'Publikasi festival seni kampus', kategori: 'Organisasi', tahun: 2025, cap: 'Ketua divisi',
    masalah: 'Festival tahun lalu sepi pengunjung dari luar fakultas.',
    peran: 'Ketua divisi desain, memimpin 6 orang.',
    proses: ['Satu sistem warna untuk 40 poster', 'Jadwal unggah 3 minggu', 'Templat untuk divisi lain'],
    hasil: 'Pengunjung naik dari sekitar 300 ke 900 orang menurut panitia.', alat: ['Canva', 'Illustrator'] },
  { id: 'hemat-air', judul: 'Poster kampanye hemat air', kategori: 'Lomba', tahun: 2025, cap: 'Juara 2',
    masalah: 'Tema lomba: kebiasaan kecil yang membuang air.',
    peran: 'Konsep dan ilustrasi, sendiri.',
    proses: ['Riset data pemakaian air rumah tangga', 'Ilustrasi keran bocor jadi jam pasir', 'Tiga versi ukuran'],
    hasil: 'Juara 2 lomba poster tingkat provinsi (contoh).', alat: ['Procreate', 'Photoshop'] },
  { id: 'kopi-umkm', judul: 'Konten media sosial kedai kopi', kategori: 'Magang', tahun: 2026, cap: '3 bulan',
    masalah: 'Kedai kopi kecil hanya mengunggah foto menu tanpa cerita.',
    peran: 'Desainer magang: templat, foto produk, jadwal konten.',
    proses: ['Audit 60 unggahan lama', 'Templat cerita barista', 'Kalender konten 12 minggu'],
    hasil: 'Rata-rata simpan per unggahan naik 3 kali lipat selama magang.', alat: ['Figma', 'Lightroom'] },
  { id: 'kemasan-nanas', judul: 'Kemasan keripik nanas', kategori: 'Lomba', tahun: 2024, cap: 'Finalis',
    masalah: 'Kemasan plastik polos membuat produk desa sulit bersaing di toko oleh-oleh.',
    peran: 'Desain kemasan dan maket.',
    proses: ['Survei rak toko oleh-oleh', 'Jendela berbentuk irisan nanas', 'Maket cetak 3 ukuran'],
    hasil: 'Finalis lomba kemasan UMKM (contoh).', alat: ['Illustrator'] },
]
export const keahlian = ['Riset pengguna', 'UI/UX', 'Identitas visual', 'Ilustrasi', 'Desain kemasan', 'Figma', 'Illustrator']
export const cv = [
  ['Pendidikan', ['S1 Desain Komunikasi Visual, Universitas Contoh Nusantara, 2023–sekarang, IPK 3,71']],
  ['Pengalaman', ['Desainer magang, kedai kopi lokal, Feb–Apr 2026', 'Desainer lepas, poster dan menu UMKM, 2024–sekarang']],
  ['Organisasi', ['Ketua divisi desain, Himpunan Mahasiswa DKV, 2025']],
  ['Penghargaan', ['Juara 2 lomba poster tingkat provinsi, 2025', 'Finalis lomba kemasan UMKM, 2024']],
  ['Sertifikat', ['Dasar UX, kursus daring, 2025']],
]
