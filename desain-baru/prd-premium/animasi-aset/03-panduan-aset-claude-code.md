# Panduan untuk Claude Code: mencari dan mengunduh aset bebas lisensi per PRD

Ditulis supaya bisa langsung ditempel ke Claude Code (atau disimpan sebagai `CLAUDE.md` bagian "Aset") saat membangun satu desain. Lisensi dicek 23 Des 2026; bukan nasihat hukum, cek ulang halaman lisensi sebelum situs klien tayang.

## Aturan utama (baca dulu)

1. **Foto dan video asli milik usaha selalu didahulukan.** Aset stok hanya pengisi sementara atau pelengkap suasana.
2. **Aset stok tidak ikut di file yang dijual** (Figma maupun folder kode paket Ultra). PRD sudah melarang foto stok di file Figma. Untuk kode, paket jual berisi kotak berlabel + `aset-per-prd.json` + skrip `ambil-aset.mjs`, lalu pembeli mengunduh sendiri. Alasan: Pexels melarang menjual salinan tanpa diubah dan mendistribusikan ulang di platform lain, Pixabay melarang distribusi konten "standalone", Mixkit melarang menjual salinan tanpa diubah. Menyertakan foto mentah di paket template berisiko dianggap distribusi ulang (keyakinan sedang; lisensinya tidak menyebut template secara langsung).
3. **Situs klien boleh memakai aset stok** yang diunduh untuk proyek itu, karena itu pemakaian komersial yang diizinkan Pexels, Pixabay dan Mixkit (label Free).
4. **Tidak pernah hotlink.** Semua file diunduh lalu disajikan dari situs sendiri (Pixabay melarang hotlink permanen).
5. **Catat setiap file** di `kredit.json` (otomatis oleh skrip) sebelum dipakai.

## Sumber yang dipakai, urut prioritas

| Sumber | Untuk | Cara ambil | Lisensi singkat (dicek 23 Des) | Catatan |
| --- | --- | --- | --- | --- |
| **Pexels** | Foto, video | API resmi `api.pexels.com/v1/search` dan `/v1/videos/search`, kunci di header `Authorization` | Gratis komersial, tanpa wajib kredit. Dilarang: jual salinan tanpa diubah, distribusi ulang di situs stok/wallpaper, kesan orang/merek mendukung produk, orang dikenali dalam konteks buruk (penyakit, kriminal) | Batas 200 permintaan/jam, 20.000/bulan. Dokumentasi API meminta tautan ke Pexels dan kredit fotografer bila memungkinkan ([docs](https://www.pexels.com/api/documentation/), [aturan](https://help.pexels.com/hc/en-us/articles/360042332714)) |
| **Pixabay** | Foto, ilustrasi, video | API resmi `pixabay.com/api/` dan `/api/videos/`, parameter `key` | Gratis, tanpa kredit, boleh diubah. Dilarang: jual/distribusi standalone, merek dagang/logo untuk barang, orang dikenali secara tidak pantas, menyesatkan | 100 permintaan/60 detik, hasil disimpan (cache) 24 jam, tanpa hotlink permanen, sebut Pixabay saat menampilkan hasil pencarian ([docs](https://pixabay.com/api/docs/), [lisensi](https://pixabay.com/service/license/)). Halaman lisensi lengkapnya gagal dibuka 23 Des; cek manual sekali |
| **Mixkit** | Video, efek suara | Manual (tidak ada API), unduh dari halaman item | Pilih hanya label **Free License**. **Restricted** = non-komersial, jangan. Dilarang menjual salinan tanpa diubah ([info resmi](https://mixkit.co/llm-info/), [lisensi](https://mixkit.co/license/)) | Simpan tangkapan layar halaman item sebagai bukti label |
| **MovieTools** | Video | Manual | Daftar lama mencatat royalty-free tanpa atribusi. Halaman lisensi resminya tidak berhasil saya temukan 23 Des | Pakai hanya setelah Mas Agus membaca halaman lisensinya sendiri |
| **Google Fonts / Fontsource** | Huruf | Tag `link` Google Fonts (sesuai PRD) atau paket `@fontsource/<nama>` untuk dihosting sendiri | Sebagian besar OFL 1.1, sebagian Apache 2.0; boleh didistribusikan ulang ([google/fonts](https://github.com/google/fonts)) | Sertakan file `OFL.txt` bila huruf ikut di paket |
| **Freesound (CC0 saja)** | Efek suara | API butuh kunci; untuk 26 desain tidak perlu | CC0 bebas; CC BY wajib kredit; CC BY-NC dilarang komersial | Website tidak butuh suara; lewati |

**Tidak dipakai untuk website:** YouTube Audio Library (syaratnya dibuat untuk video YouTube; Google tidak menjelaskan pemakaian di luar YouTube, [sumber](https://support.google.com/youtube/answer/3376882)), Uppbeat/Bensound (wajib kredit per video), Canva Free (elemen tidak boleh dijual apa adanya), animasi gratis LottieFiles (terlihat generik walau lisensinya membolehkan komersial).

## Kunci API yang perlu dibuat Mas Agus sendiri

Gratis, sekali saja, dengan akun sendiri:

1. Pexels: masuk akun di pexels.com, buka halaman API, minta kunci (langsung jadi).
2. Pixabay: masuk akun di pixabay.com, buka dokumentasi API; kuncinya tampil di halaman itu.

Simpan di file `.env.local` di folder proyek (jangan di-commit):

```
PEXELS_API_KEY=isi-kunci-pexels
PIXABAY_API_KEY=isi-kunci-pixabay
```

Tambahkan ke `.gitignore`:

```
.env.local
aset-mentah/
```

## Struktur folder

```
nama-desain/
  alat/ambil-aset.mjs        # skrip (salin dari prd-premium-10/animasi-aset/alat/)
  alat/aset-per-prd.json     # slot aset + kata kunci tiap desain
  aset-mentah/               # unduhan asli + kredit.json + pilih-<kode>.html (tidak di-commit)
  public/aset/foto/          # versi siap pakai (AVIF/WebP)
  public/aset/video/         # MP4 720p + poster.jpg
  KREDIT.md                  # daftar aset yang benar-benar dipakai
```

Nama file: `<slot>-<sumber>-<id>.<ext>`, misalnya `bakar-pexels-1234567.mp4`.

## Langkah kerja Claude Code per desain

1. Baca PRD desainnya dan bagian "Animasi dan aset" di dokumen 26 desain. Cari slot aset desain itu di `alat/aset-per-prd.json` (kode: `bengkel`, `emas`, `apotek`, `01`…`16`, `B1`…`B10`).
2. Tanya dulu ke pemilik: "Ada foto atau video asli usaha?" Kalau ada, pakai itu dan lewati slot yang sudah terisi.
3. Jalankan rencana tanpa unduh: `node alat/ambil-aset.mjs <kode> --dry`.
4. Jalankan pencarian: `node alat/ambil-aset.mjs <kode> --kandidat 3`. Skrip:
   - mencari di Pexels lalu Pixabay dengan kata kunci slot, maksimal 30 permintaan per jalan;
   - menyaring foto di bawah 1600px, video di atas 20 detik, gambar bertanda buatan AI, dan foto berorang untuk slot tanpa orang;
   - mengunduh 3 kandidat per slot ke `aset-mentah/<kode>/<slot>/`;
   - mencatat sumber, pembuat, lisensi, tanggal ke `aset-mentah/kredit.json`;
   - membuat lembar kontak `aset-mentah/pilih-<kode>.html`.
5. **Pilih kandidat.** Untuk foto/video utama (hero, latar beranda), tunjukkan lembar kontak ke Mas Agus dan tunggu pilihannya. Untuk slot kecil, Claude Code boleh memilih sendiri dengan aturan: warna dekat dengan token desain (lihat `warna` di manifest dan `warna_rata` di kredit), tanpa logo merek, tanpa wajah jelas kecuali slot mengizinkan orang, tidak terasa seperti foto stok kantor.
6. Ubah status kandidat terpilih di `kredit.json` jadi `"dipakai"`, isi `diubah` (misal `["crop 16:9", "avif 1600px"]`).
7. Optimalkan:
   - Foto: pustaka `sharp` (Apache 2.0) lewat skrip kecil, atau plugin `vite-imagetools` (MIT), untuk AVIF + WebP, lebar 1600px untuk hero dan 800px untuk kartu.
   - Video: `ffmpeg -i masuk.mp4 -an -vf "scale=-2:720" -c:v libx264 -crf 28 -preset slow -movflags +faststart -t 10 keluar.mp4`, lalu ambil poster: `ffmpeg -i keluar.mp4 -frames:v 1 poster.jpg`. Target di bawah 3 MB.
8. Pasang di komponen sesuai aturan gambar dan video di 01-riset-animasi.md (lazy load, poster, tombol jeda, versi diam).
9. Tulis `KREDIT.md` dari entri berstatus `dipakai`. Pexels dan Pixabay tidak mewajibkan kredit di situs, tapi kredit kecil di footer ("Foto: Nama / Pexels") disarankan dan menolong saat ada pertanyaan lisensi.
10. Hapus kandidat yang tidak dipakai dari `aset-mentah/` sebelum proyek diserahkan.

## Yang tidak boleh dipakai

- Klip Mixkit berlabel Restricted, aset "Editorial use only", berwatermark, atau dari situs bajakan.
- Foto dengan logo merek terlihat jelas, atau orang yang tampak mendukung usaha klien.
- Orang dikenali di konteks kesehatan (Apotek, Klinik Gigi), anak-anak, atau tubuh sebelum-sesudah (Gym).
- Gambar yang kelihatan dibuat AI (kulit terlalu halus, teks rusak, tangan aneh); selain soal lisensi, ini justru membuat desain terasa AI slop.
- Musik atau suara yang berbunyi otomatis.
- Foto stok di file Figma atau paket kode yang dijual.

## Kata kunci per desain

Lengkapnya di `alat/aset-per-prd.json`. Semua opsional; banyak desain sengaja tanpa foto di beranda.

| Desain | Slot | Jenis | Kata kunci |
| --- | --- | --- | --- |
| Bengkel Piston Jaya | onderdil | foto | motorcycle spare parts, spark plug closeup |
| Emas Permata Pesisir | perhiasan | foto | gold ring dark background, gold necklace macro |
| Apotek Daun Pandan | rak | foto | pharmacy shelf medicine boxes (tanpa orang) |
| 01 Kopi Tepian Selat | pelabuhan / kopi | video / foto | harbor morning boats / iced coffee milk palm sugar |
| 02 Rumah Kue Anggrek | kue | foto | pineapple tart cookies, cookies jar top view |
| 04 Homestay Pelantar Biru | laut / kamar | video / foto | calm sea under wooden pier / simple guest room wooden |
| 05 Dapur Sejiran | nasi-kotak | foto | indonesian rice box meal, indonesian buffet catering |
| 06 Pangkas Bujang | cukur / ruang | video / foto | hair clipper closeup / barbershop chair interior |
| 07 Klinik Gigi | ruang | foto | dental clinic interior bright empty |
| 08 Bimbel Sinar Ilmu | belajar | foto | students studying together table |
| 09 TB Sumber Kokoh | bahan | foto | cement bags stack, red bricks stack |
| 10 Rumbia Selat | sagu / mie | video / foto | sago palm, sago starch processing / sago noodles (utamakan rekaman sendiri) |
| 11 Gawai Pulih | servis | video | smartphone repair closeup |
| 14 Konter Titik Sinyal | tidak ada | | foto etalase pemilik |
| 15 Bara Pelantar | bakar / ikan | video / foto | grilled fish charcoal smoke / fresh fish on ice market |
| 16 Bugar Selat Gym | ruang | foto | empty gym interior, dumbbell rack |
| B1 Cuci Bening | drum / lipat | video / foto | washing machine drum spinning / folded clothes stack |
| B2 Kelopak Senja | buket | foto | flower bouquet flat lay |
| B3 Ruang Jepret | demo-portofolio | foto | portrait studio lighting (demo saja) |
| B4 Jahitan Melur | jahit / kain | video / foto | sewing machine needle closeup / lace fabric texture |
| B5 Lintas Selat | speedboat | video | speedboat sea aerial |
| B6 Bulu Bersih | grooming | foto | cat grooming, dog bath grooming |
| B7 Raka Bercerita | demo-kreator | foto | content creator filming smartphone (demo saja) |
| B8 Arsip Nadia | tidak ada | | karya mahasiswa sendiri |
| B9 Kebun Atap | sayur | foto | hydroponic lettuce, fresh vegetables wooden crate |
| B10 Tinta Pesisir | sablon | video | screen printing t-shirt, squeegee ink |

## Status skrip

`ambil-aset.mjs` sudah lolos cek sintaks dan mode `--dry` di Node 22. Belum diuji dengan kunci API asli karena saya tidak punya kunci; jalankan sekali untuk satu desain dan laporkan kalau ada galat.
