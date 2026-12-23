# Rekomendasi animasi per PRD (26 desain)

Urutan dan nomor mengikuti dokumen 26 desain premium: 3 desain premium pertama, lalu 13 naik kelas, lalu 10 konsep baru. Gerak pembeda diambil dari bagian "Gerak" tiap PRD; dokumen ini menambahkan cara membuatnya, pustakanya, dan gerak di tempat lain. Aturan umum ada di 01-riset-animasi.md.

**Ringkas pustaka**

| Pustaka | Desain |
| --- | --- |
| CSS saja | 06, 08, 14, 16, B5, B6, B10 |
| CSS + NumberFlow | Bengkel |
| Motion | Apotek, 02, 04, 07, 09, 15, B2, B3, B4, B8, B9 |
| Motion + NumberFlow | Emas, 01, 05, B1 |
| GSAP | 10, 11, B7 |

Pindah layar di semua desain: View Transitions dengan fungsi `pindahLayar` (silang pudar 200 ms), kecuali disebut lain.

---

## Premium 1. Bengkel Piston Jaya (bengkel motor)

- **Pustaka:** CSS + NumberFlow (alasan: jumlah antrian dan jam berubah).
- **Pembuka:** baris papan antrian muncul seperti layar LED, teks tampil bertahap dengan `steps()` 600 ms, sekali per kunjungan.
- **Gerak pembeda:** TombolJam ditekan: warna limau mengisi dari kiri dengan `clip-path` 180 ms; jam penuh dicoret dengan garis yang tergambar 200 ms.
- **Teks:** nomor antrian dan plat (JetBrains Mono) bergulir per digit dengan NumberFlow.
- **Bagian lain:** titik leader di struk harga tergambar saat masuk layar (`animation-timeline: view()`); lampu "Buka sekarang" berdenyut 3 kali lalu diam (PRD menulis "berkedip pelan"; berkedip terus termasuk ciri AI slop).
- **Gambar/video:** tanpa foto di hero (sesuai PRD); foto onderdil memudar masuk dari warna rata-rata.
- **Versi diam:** papan langsung tampil; jam terpilih berganti warna tanpa sapuan.

## Premium 2. Emas Permata Pesisir (toko emas)

- **Pustaka:** Motion + NumberFlow.
- **Pembuka:** label harga gantung turun di talinya (pegas, sedikit ayun) lalu diam di kemiringan -4°; judul Cormorant muncul per baris dengan pudar 400 ms.
- **Gerak pembeda:** label harga berayun kecil lagi tiap harga diperbarui (pegas teredam, berhenti dalam 1 detik).
- **Teks:** hasil kalkulator berat × kadar bergulir dengan NumberFlow.
- **Bagian lain:** etalase lengkung: saat ditekan, cahaya hangat di dalam lengkung menyala (opacity 250 ms), bukan kilau menyapu; riwayat 7 hari: batang tumbuh dari bawah saat masuk layar.
- **Gambar/video:** foto perhiasan milik toko; sementara pakai foto makro perhiasan berlatar gelap.
- **Versi diam:** label diam di posisi akhir; angka langsung berganti.

## Premium 3. Apotek Daun Pandan (apotek)

- **Pustaka:** Motion (alasan: hasil cari berubah urutan, butuh animasi tata letak).
- **Pembuka:** bilah daun pandan tumbuh dari pojok (`scaleY` dari pangkal, 600 ms, sekali). Tidak ada gerak lain; apotek harus terasa tenang.
- **Gerak pembeda:** pil keluhan ditekan langsung mengisi kolom cari dan daftar hasil menyusun ulang dengan `layout` 200 ms.
- **Teks:** tanpa animasi huruf.
- **Bagian lain:** angka langkah resep di dalam bentuk daun tergambar garisnya saat masuk layar; label Ada/Habis berganti tanpa animasi (informasi penting harus instan).
- **Gambar/video:** foto rak apotek tanpa orang (aturan Pexels melarang orang dikenali di konteks penyakit).
- **Versi diam:** hasil langsung berganti.

---

## 01. Kopi Tepian Selat (kedai kopi)

- **Pustaka:** Motion + NumberFlow.
- **Pembuka:** KartuKapalBerikut diletakkan seperti tiket (putar -2° ke 0°, 500 ms); kotak bendera isyarat muncul berurutan dengan `steps(4)`.
- **Gerak pembeda:** GelasLiteran: permukaan kopi naik dengan pegas tiap +1 liter, riak SVG bergeser hanya selama naik (900 ms) lalu diam. Menit kapal turun tiap menit dengan NumberFlow.
- **Pindah tab menu:** garis bawah meluncur dengan `layoutId`.
- **Bagian lain:** tepi sobek footer tiket statis.
- **Gambar/video:** opsional video pendek pelabuhan pagi di layar Lokasi; foto kopi literan dari kedai.
- **Versi diam:** gelas langsung di level baru; menit berganti tanpa gulir.

## 02. Rumah Kue Anggrek (toko kue dan hampers)

- **Pustaka:** Motion (alasan: kue berpindah dari kartu ke sekat dengan `layoutId`, inti idenya).
- **Pembuka:** tutup kotak terangkat sedikit dan pita satin tergambar melintang (garis SVG 600 ms).
- **Gerak pembeda:** kue terbang dari kartu katalog ke sekat kosong, jatuh dengan pantulan kecil (pegas, pantulan 0,3); saat semua sekat terisi, tutup menutup dengan engsel 3D (`rotateX`, 500 ms).
- **Teks:** hitung mundur pre-order cukup angka hari biasa tanpa animasi (berubah sehari sekali).
- **Bagian lain:** angka keranjang membesar sekali saat bertambah; stiker tanggal di tutup ditempel (skala 1,1 ke 1).
- **Gambar/video:** foto kue dan toples dari toko; sementara foto nastar/kue kering dari atas.
- **Versi diam:** kue langsung muncul di sekat; tutup langsung tertutup.

## 04. Homestay Pelantar Biru (penginapan)

- **Pustaka:** Motion (pegas rotasi).
- **Pembuka:** kunci digantung satu per satu (jeda 40 ms, maksimal 8 kunci) dan berayun lalu diam.
- **Gerak pembeda:** kunci disentuh berayun dari kaitnya (`transform-origin: top`, pegas teredam); ganti tanggal: kunci kamar penuh terangkat 8px dan memudar, tag "Penuh" muncul.
- **Bagian lain:** buku tamu: entri muncul tanpa animasi; total malam bergulir.
- **Gambar/video:** foto kamar milik homestay; opsional video laut tenang di bawah pelantar untuk layar Sekitar.
- **Versi diam:** kunci langsung pada keadaan ada/penuh.

## 05. Dapur Sejiran (katering)

- **Pustaka:** Motion + NumberFlow.
- **Pembuka:** rantang tersusun sekali dari bawah ke atas.
- **Gerak pembeda:** tingkat rantang turun dan bertumpuk satu per satu (jeda 120 ms, ease-out berat tanpa pantulan, sedikit memadat `scaleY 0,98` saat mendarat); total di tutup bergulir dengan NumberFlow.
- **Pindah tab acara:** garis bawah meluncur dengan `layoutId`.
- **Gambar/video:** foto nasi kotak dan prasmanan; galeri acara memakai foto katering sendiri.
- **Versi diam:** rantang langsung tersusun.

## 06. Pangkas Bujang (barbershop)

- **Pustaka:** CSS saja.
- **Pembuka:** tiga lampu kursi menyala berurutan (dua langkah redup-terang, 150 ms tiap lampu).
- **Gerak pembeda:** garis merah-biru berputar di tepi lampu kursi yang sedang dipakai (`background-position` linier, hanya pada status "dipakai", berhenti di versi diam); cap baru tertekan ke kartu (kelas CSS: skala 1,4 ke 1 dengan putar -8°, 180 ms).
- **Bagian lain:** grafik perkiraan ramai: batang tumbuh saat masuk layar (`animation-timeline: view()`).
- **Gambar/video:** opsional video pendek mesin cukur dari dekat untuk layar Model rambut; foto model rambut dari barbershop.
- **Versi diam:** garis tiang diam; cap langsung terlihat.

## 07. Klinik Gigi Senyum Pesisir (klinik gigi)

- **Pustaka:** Motion.
- **Pembuka:** gigi muncul per baris dengan cepat (total 300 ms). Tidak ada gerak lain.
- **Gerak pembeda:** gigi ditekan terangkat 4px dan membesar 1,06; kartu keluhan naik dari bawah seperti laci (pegas tanpa pantulan, 250 ms).
- **Bagian lain:** akordeon tanya-jawab membuka dengan `height: "auto"` 200 ms.
- **Gambar/video:** foto ruang klinik terang tanpa pasien.
- **Versi diam:** kartu langsung tampil.

## 08. Bimbel Sinar Ilmu (bimbingan belajar)

- **Pustaka:** CSS saja (plus hook kecil IntersectionObserver).
- **Pembuka:** garis margin merah tergambar dari atas ke bawah (400 ms), satu coretan lingkaran di judul.
- **Gerak pembeda:** coretan pena tergambar perlahan saat bagiannya masuk layar (`stroke-dashoffset` dengan `pathLength="1"`, 500–700 ms, sekali).
- **Bagian lain:** kupon coba gratis disobek saat ditekan (`clip-path` terbelah + putar 4°) lalu membuka form daftar; angka rapor menghitung naik sekali.
- **Gambar/video:** foto pengajar asli; sementara foto siswa belajar berkelompok.
- **Versi diam:** coretan sudah tergambar.

## 09. TB Sumber Kokoh (toko bangunan)

- **Pustaka:** Motion (alasan: seret dengan momentum dan jepret ke 0,5 m).
- **Pembuka:** garis kisi cetak biru tergambar (600 ms). Tabel harga tanpa animasi; tukang membaca cepat.
- **Gerak pembeda:** pita meteran kuning diseret (`drag="x"` dengan momentum, jepret tiap 0,5 m); garis denah membesar mengikuti nilai. Di bawahnya tetap ada `input type="range"` supaya bisa diatur dengan papan ketik.
- **Gambar/video:** foto sak semen, tumpukan bata, rak cat.
- **Versi diam:** pita langsung ke nilai baru tanpa momentum.

## 10. Rumbia Selat (olahan sagu)

- **Pustaka:** GSAP (ScrollTrigger, MorphSVGPlugin, `@gsap/react`) (alasan: adegan gulir berpin dan butir pati berubah bentuk jadi helai mie).
- **Pembuka:** peta garis Meranti tergambar (DrawSVG atau `stroke-dashoffset`), 700 ms.
- **Gerak pembeda:** di layar 1024px ke atas, lima tahap perjalanan sagu bergeser ke samping saat digulir ke bawah (pin + scrub 0,5); di tahap 5 butir pati berubah jadi helai mie (MorphSVG). Di HP: geser jari dengan `scroll-snap-type: x mandatory`, berhenti tepat per tahap (sesuai PRD), tanpa pin.
- **Bagian lain:** label kemasan kraft sedikit miring saat disentuh; harga grosir bergulir saat jumlah berubah.
- **Gambar/video:** video atau foto proses sagu sebaiknya dari pengolah sagu Meranti sendiri; stok sagu jarang dan sering dari daerah lain.
- **Versi diam:** lima tahap tampil sebagai kartu bersusun ke bawah.

## 11. Gawai Pulih (servis HP dan laptop)

- **Pustaka:** GSAP (ScrollTrigger, DrawSVG).
- **Pembuka:** gambar garis HP tergambar (DrawSVG, 700 ms).
- **Gerak pembeda:** di layar 1024px ke atas, lapisan HP (layar, baterai, konektor, papan mesin) memisah satu per satu saat digulir (pin 150vh, scrub). Di HP: tombol "Urai" yang memisahkan lapisan sekali.
- **Bagian lain:** pelacak servis: tahap terisi berurutan (jeda 120 ms), tahap aktif berdenyut sekali.
- **Gambar/video:** opsional video pendek perbaikan HP dari dekat di layar Estimasi.
- **Versi diam:** HP tampil sudah terurai; tahap langsung terisi.

## 14. Konter Titik Sinyal (konter pulsa dan tagihan)

- **Pustaka:** CSS saja.
- **Pembuka:** sengaja tidak ada; ini situs untuk transaksi cepat.
- **Gerak pembeda:** struk thermal keluar dari atas: `clip-path: inset()` membuka ke bawah dengan `steps(18)` (seperti baris printer), 900 ms; baris teks struk muncul mengikuti.
- **Bagian lain:** tombol keypad ditekan skala 0,96 selama 80 ms; bar sinyal terisi per langkah.
- **Gambar/video:** tanpa foto stok; foto etalase konter milik pemilik.
- **Versi diam:** struk langsung tampil penuh.

## 15. Bara Pelantar (seafood dan ikan bakar)

- **Pustaka:** Motion.
- **Pembuka:** judul di papan kapur terbuka dari kiri ke kanan dengan masker sedikit bergetar (700 ms).
- **Gerak pembeda:** jarum timbangan berputar mengikuti ons dengan pegas yang melewati sedikit lalu kembali; coretan kapur tergambar pada ikan yang habis.
- **Gambar/video:** kandidat terkuat untuk video latar: ikan dibakar di atas arang dengan asap, 8 detik, gelap, cocok dengan papan kapur. Wajib tombol jeda.
- **Versi diam:** jarum langsung di angka; video diganti poster.

## 16. Bugar Selat Gym (gym)

- **Pustaka:** CSS saja (animasi gulir CSS, Baseline sejak Okt 2026).
- **Pembuka:** garis cat lantai kuning melintas (`scaleX`, 500 ms).
- **Gerak pembeda:** anak tangga naik satu per satu saat digulir (`animation-timeline: view()`, tiap anak tangga dengan `animation-range` berbeda); kotak kalender hadir terisi berurutan (jeda 15 ms).
- **Bagian lain:** bar sisa tempat kelas mengisi saat masuk layar.
- **Gambar/video:** foto ruang gym dan rak dumbel; hindari foto tubuh (aturan PRD: tanpa sebelum-sesudah).
- **Versi diam:** tangga dan kalender langsung tampil.

---

## B1. Cuci Bening (laundry kiloan)

- **Pustaka:** Motion + NumberFlow.
- **Pembuka:** nota bernomor naik ke tempatnya (300 ms).
- **Gerak pembeda:** drum berputar sampai tahap saat ini lalu berhenti (putaran dengan pegas ke sudut tahap); 5 gelembung naik sekali lalu hilang.
- **Bagian lain:** kalkulator kilo bergulir dengan NumberFlow; label gantungan baju berayun kecil saat harga berubah.
- **Gambar/video:** foto pakaian terlipat dan mesin cuci; opsional video drum berputar kecil di layar Lacak.
- **Versi diam:** drum langsung di tahapnya, tanpa gelembung.

## B2. Kelopak Senja (toko bunga)

- **Pustaka:** Motion.
- **Pembuka:** kartu herbarium meluncur masuk (400 ms).
- **Gerak pembeda:** bunga yang dipilih masuk ke buket dari bawah (pegas); buket bergoyang ±1,5° dua kali lalu diam (bukan terus-menerus); pita terikat (garis SVG tergambar) saat selesai.
- **Bagian lain:** penghitung 150 karakter kartu ucapan berubah warna di 130.
- **Gambar/video:** foto buket dari atas dan proses membungkus; ilustrasi bunga tetap digambar sendiri.
- **Versi diam:** buket langsung tersusun.

## B3. Ruang Jepret (studio foto)

- **Pustaka:** Motion (alasan: frame membesar seperti lup dengan `layoutId`).
- **Pembuka:** halaman diawali cahaya merah kamar gelap, lalu lembar kontak "dicuci": foto berubah dari gelap ke normal (`filter: brightness()`, 900 ms, sekali per kunjungan).
- **Gerak pembeda:** lingkaran pensil merah tergambar saat frame disentuh (jalur SVG sedikit tidak rata, 350 ms); frame membesar ke tampilan lup dengan elemen bersama.
- **Bagian lain:** paket gulungan film digeser ke samping dengan `scroll-snap`.
- **Gambar/video:** portofolio milik fotografer. Foto stok hanya untuk demo, tidak ikut paket.
- **Versi diam:** foto langsung normal; frame langsung besar.

## B4. Jahitan Melur (penjahit kebaya)

- **Pustaka:** Motion.
- **Pembuka:** garis pola putus-putus tergambar, ikon gunting bergerak sekali di garis potong (`offset-path`, 1 detik).
- **Gerak pembeda:** pita ukur bergeser ke angka halaman tujuan (pegas); titik ukur pada siluet menyala saat kolomnya diisi (isi warna + cincin membesar sekali).
- **Bagian lain:** jarum pentul di papan antrean jatuh tertancap berurutan.
- **Gambar/video:** foto kain kebaya, mesin jahit, pita ukur; opsional video jarum mesin jahit dari dekat.
- **Versi diam:** pita langsung di angka; titik langsung menyala.

## B5. Lintas Selat (agen tiket speedboat)

- **Pustaka:** CSS saja + komponen kecil SplitFlap buatan sendiri.
- **Pembuka dan gerak pembeda:** tiap karakter papan berbalik (dua belahan, `rotateX`) melewati 3–6 huruf acak sebelum berhenti, jeda acak 0–300 ms per karakter; diputar saat halaman dimuat dan saat tanggal diganti.
- **Bagian lain:** tiket naik kapal tersobek di garis putus saat pesanan selesai; garis gelombang pemisah statis (tidak bergelombang terus).
- **Gambar/video:** kandidat video latar di bawah papan: speedboat melaju di selat, dari udara atau samping.
- **Suara:** tidak ada suara otomatis. Bunyi klik papan hanya kalau pengunjung menyalakannya.
- **Versi diam:** papan langsung menampilkan teks akhir, tetap terbaca pembaca layar (teks asli di elemen tersembunyi visual).

## B6. Bulu Bersih (grooming kucing dan anjing)

- **Pustaka:** CSS saja.
- **Gerak pembeda:** cap kaki menekan paspor saat booking selesai (skala 1,3 ke 1, putar -8°, tinta melebar dengan masker, 220 ms); garis sebelum/sesudah diseret memakai `input type="range"` asli + `clip-path`, jadi jalan dengan jari dan papan ketik tanpa pustaka.
- **Gambar/video:** foto sebelum/sesudah harus milik usaha; stok hanya foto suasana grooming.
- **Versi diam:** cap langsung terlihat.

## B7. Raka Bercerita (media kit kreator)

- **Pustaka:** GSAP (SplitText, alasan: judul gaya majalah muncul per baris dengan masker dan tetap terbaca pembaca layar).
- **Pembuka:** nama kreator besar muncul per baris dari balik masker (400 ms per baris, jeda 80 ms).
- **Gerak pembeda:** angka utama (pengikut, tayangan, interaksi) menghitung naik sekali saat tampil (tween GSAP, 900 ms, ease-out).
- **Bagian lain:** titik penghubung menu tarif tergambar saat masuk layar.
- **Gambar/video:** foto kreator sendiri; stok hanya untuk demo.
- **Catatan huruf:** Instrument Serif sering muncul di daftar ciri AI slop; pertimbangkan saat PRD ditinjau.
- **Versi diam:** judul dan angka langsung tampil.

## B8. Arsip Nadia (portofolio mahasiswa)

- **Pustaka:** Motion (alasan: map berubah jadi halaman proyek dengan `layoutId`).
- **Pembuka:** laci keluar sedikit memperlihatkan tab warna (400 ms, sekali).
- **Gerak pembeda:** map tertarik keluar dari laci saat disentuh lalu membuka jadi halaman proyek (elemen bersama); stempel status turun dengan hentakan (skala 1,3 ke 1, 160 ms).
- **Gambar/video:** karya mahasiswa sendiri; lemari dan kartu katalog digambar.
- **Versi diam:** halaman proyek langsung terbuka.

## B9. Kebun Atap (sayur hidroponik langganan)

- **Pustaka:** Motion.
- **Gerak pembeda:** tunas tumbuh satu tahap tiap kalender digeser (4 SVG tahap dengan struktur sama, berganti dengan `scaleY` dari tanah + silang pudar 400 ms); kotak kayu terisi sayur minggu ini (jatuh berurutan).
- **Bagian lain:** kalender 4 minggu digeser ke samping dengan `scroll-snap`.
- **Gambar/video:** foto selada hidroponik, kebun atap, sayur di peti kayu.
- **Versi diam:** tunas langsung di tahapnya.

## B10. Tinta Pesisir (percetakan dan sablon)

- **Pustaka:** CSS saja.
- **Pembuka:** judul Anybody melebar dari sempit ke normal (`font-variation-settings: "wdth"` 50 ke 100, 600 ms); strip CMYK masuk meleset 3–6px lalu pas di tempatnya (pegas dengan easing `linear()`).
- **Gerak pembeda:** kaos berganti warna dengan sapuan tinta (masker bergerak + transisi `fill` 250 ms).
- **Bagian lain:** tabel potongan: angka harga turun berganti saat jumlah 12/24/48 dipilih.
- **Gambar/video:** kandidat video latar: proses sablon (rakel menarik tinta) gerak lambat.
- **Versi diam:** judul langsung lebar normal; strip langsung pas.
