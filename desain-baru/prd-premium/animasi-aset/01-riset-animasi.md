# Riset animasi web modern yang tidak terasa AI slop

Dicek 23 Des 2026 untuk 26 desain premium (React 19 + Vite 8 + Tailwind CSS 4, satu halaman statis). Versi dan lisensi diambil dari npm dan situs resmi tiap pustaka pada tanggal itu. Bukan nasihat hukum.

## Kesimpulan dulu

1. **Pakai sesedikit mungkin pustaka.** Urutan pilihan: CSS dulu, lalu Motion untuk gerak yang mengikuti keadaan React, lalu GSAP hanya untuk 3 desain yang butuh adegan gulir berpin, SplitText atau morph SVG. Satu desain maksimal satu pustaka gerak besar.
2. **Satu gerak pembeda per desain, sisanya tenang.** Gerak pembeda itu sudah ditulis di bagian "Gerak" tiap PRD (gelas literan terisi, kunci bergoyang, struk keluar). Yang membuat situs terasa AI slop justru gerak generik yang ditempel di semua bagian.
3. **Semua gerak punya versi diam.** Sekarang semua browser utama mendukung kueri `prefers-reduced-motion`, animasi gulir CSS, dan View Transitions, jadi tidak ada alasan teknis untuk melewatinya.

## Pustaka yang direkomendasikan (versi 23 Des 2026)

| Pustaka | Versi | Lisensi | Dipakai untuk | Kapan jangan |
| --- | --- | --- | --- | --- |
| CSS bawaan + Tailwind 4 (`motion-safe:`, `@starting-style`, `animation-timeline: view()`, `offset-path`, `linear()`) | Tailwind 4.3.5 | MIT | Muncul sekali saat masuk layar, garis tergambar, bar tumbuh, tombol ditekan | Gerak yang harus bereaksi pada data atau bisa diseret |
| **Motion** (`motion/react`, dulu Framer Motion) | 15.0.3 | MIT | Pegas (spring), animasi tata letak (`layout`, `layoutId`), keluar-masuk elemen (`AnimatePresence`), seret (`drag`) | Adegan gulir panjang berpin. Fitur Motion+ (Cursor, Ticker, animasi angka) berbayar, jangan dipakai |
| **GSAP** + `@gsap/react` | 3.15.1 / 2.1.2 | "Standard No Charge" dari Webflow: gratis termasuk komersial, semua plugin (ScrollTrigger, SplitText, DrawSVG, MorphSVG, Flip, Draggable, Inertia) ikut gratis | Adegan gulir berpin dan scrub, huruf dipecah per baris dengan masker, morph bentuk SVG | Desain biasa. Larangan lisensinya hanya untuk alat pembuat animasi visual tanpa kode yang menyaingi Webflow, jadi situs klien aman |
| **NumberFlow** (`@number-flow/react`) | 0.6.2 | MIT | Angka yang berubah (total, hitung mundur, jumlah antrian) bergulir per digit | Angka yang tidak berubah |
| Lenis (gulir halus) | 1.3.32 | MIT | Tidak dipakai di 26 desain | Gulir halus mengubah rasa gulir bawaan HP dan sering dipasang hanya agar "terasa mahal" |
| Lottie / dotLottie | lottie-web 5.13.0 | MIT (pemutar) | Hanya kalau animasinya dibuat sendiri | Animasi gratis dari galeri LottieFiles terlihat generik dan dipakai ribuan situs |
| Three.js / React Three Fiber | 0.188 / 9.8 | MIT | Tidak dipakai | Berat untuk HP murah, dan objek 3D melayang termasuk ciri AI slop |

Sumber: [registri npm](https://www.npmjs.com/), [lisensi GSAP](https://gsap.com/community/standard-license/), [pengumuman Webflow](https://webflow.com/blog/gsap-becomes-free), [README Motion](https://cdn.jsdelivr.net/npm/motion@15.0.3/README.md).

## Fitur browser yang sudah aman dipakai

| Fitur | Status | Dipakai di |
| --- | --- | --- |
| Animasi gulir CSS (`animation-timeline: scroll()` / `view()`) | Baseline sejak Firefox 159 (27 Okt 2026); Chrome 115, Safari 26. Firefox butuh `animation-duration` bukan nol | Tangga gym naik, bar grafik tumbuh, garis tergambar saat masuk layar ([InfoQ](https://infoq.com/news/2026/12/firefox-159-scroll-animations), [WebKit](https://www.webkit.org/blog/17101/a-guide-to-scroll-driven-animations-with-just-css/)) |
| View Transitions satu dokumen (`document.startViewTransition`) | Baseline sejak 14 Okt 2025 (Firefox 144) | Pindah layar lewat hash (#menu, #harga) ([web.dev](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available)) |
| Animasi dipicu gulir CSS (`animation-trigger`) | Baru Chrome 145, browser lain belum | **Jangan dipakai dulu**; pakai IntersectionObserver ([Chrome](https://developer.chrome.com/blog/scroll-triggered-animations)) |
| `@starting-style`, `offset-path`, easing `linear()`, font variabel | Didukung semua browser utama | Elemen muncul tanpa JavaScript, gunting bergerak di garis pola, pegas tanpa pustaka, lebar huruf Anybody berubah |

## Apa yang membuat gerak terasa generik (AI slop)

Dari katalog [60 tanda AI slop di desain UI](https://supercharge.design/blog/60-signs-of-ai-slop-in-ui-design), [panduan 925 Studios](https://www.925studios.co/blog/ai-slop-web-design-guide) dan [Brafton](https://www.brafton.com/blog/graphics/weve-seen-this-website-before-ai-design-and-development/):

- Setiap bagian muncul pelan dari bawah saat digulir, berulang di semua bagian.
- Titik status hijau yang berkedip terus, tombol memantul, cahaya yang mengikuti kursor.
- Judul dengan gradasi bergerak, latar kaca buram tanpa alasan, bentuk 3D melayang.
- Kartu fitur tiga sejajar yang muncul berurutan dengan jeda sama.
- Layar pembuka (preloader) di situs kecil yang sebenarnya langsung bisa tampil.

Catatan untuk PRD: daftar itu juga menyebut Instrument Serif dan Instrument Sans sebagai huruf bawaan yang sering dipakai AI. Keduanya dipakai di B7 dan 16. Pilihan huruf adalah urusan PRD, jadi saya hanya mencatat ini sekali.

## Apa yang membuat gerak terasa dibuat dengan sengaja

Dari [Emil Kowalski, "Great animations"](https://emilkowal.ski/ui/great-animations) dan [WCAG 2.3.3](https://w3.org/WAI/WCAG21/Understanding/animation-from-interactions):

1. **Gerak membawa informasi.** Gelas terisi berarti liter bertambah; kunci terangkat berarti kamar penuh. Kalau gerak dibuang dan pengunjung kehilangan informasi, geraknya bermakna.
2. **Cepat.** Respons tombol 100–200 ms, kartu dan panel 200–300 ms. Gerak pembeda boleh 500–900 ms tapi hanya sekali atau saat pengunjung memicunya. Tidak ada yang lebih dari 1 detik kalau menghalangi pengunjung.
3. **Easing dari bahannya.** Masuk pakai ease-out. Kertas jatuh: pegas dengan sedikit pantulan. Rantang enamel: berat, tanpa pantulan. Jarum timbangan: pegas yang melewati sedikit lalu kembali.
4. **Bisa dipotong.** Kalau pengunjung menekan lagi di tengah gerak, gerak berbalik mulus, tidak menunggu selesai.
5. **Gerak sering = tanpa animasi.** Mengetik di kolom cari, ganti tab berulang, keypad konter: respons instan.
6. **Hanya `transform`, `opacity`, `clip-path`.** Jangan animasikan lebar, tinggi, margin (memicu hitung ulang tata letak, patah-patah di HP murah).
7. **Versi diam.** Gerak dekorasi saat menggulir wajib bisa dimatikan; gerak yang menyampaikan informasi diganti perubahan instan ke keadaan akhir.

## Pilihan per tempat

### Pertama buka website

- Tanpa layar pembuka. Konten langsung tampil, lalu satu gerak pembuka maksimal 800 ms yang tidak menghalangi klik.
- Gerak pembuka hanya diputar sekali per kunjungan (simpan tanda di `sessionStorage`).
- Contoh yang baik: lampu tiga kursi barbershop menyala berurutan, papan split-flap berbalik, kertas foto "dicuci" dari gelap. Contoh buruk: logo berputar, layar hitam dengan persen loading.

### Pindah halaman (layar lewat hash)

- Pakai View Transitions bawaan browser, dibungkus fungsi kecil:

```jsx
import { flushSync } from 'react-dom';

export function pindahLayar(setLayar, hashBaru) {
  const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || diam) { setLayar(hashBaru); return; }
  document.startViewTransition(() => flushSync(() => setLayar(hashBaru)));
}
```

- Default: silang pudar 200 ms. Elemen yang sama di dua layar (misal kartu kue ke halaman detail) diberi `view-transition-name` yang sama supaya berpindah tempat. Jangan geser seluruh halaman ke samping.

### Adegan per frame saat menggulir

- Gerak sederhana (bar tumbuh, garis tergambar, anak tangga naik): CSS `animation-timeline: view()` dengan `animation-range`. Tanpa dukungan, tampil di keadaan akhir.
- Adegan berpin dan berurutan (perjalanan sagu, HP terurai): GSAP ScrollTrigger dengan `scrub` dan `pin`, **hanya di layar 1024px ke atas**. Di HP diganti geser jari dengan `scroll-snap` atau tombol, karena pin di HP sering terasa macet.

### Teks dan huruf

- Huruf isi tidak pernah dianimasikan per huruf.
- Judul besar: muncul per baris dengan masker (GSAP SplitText `mask: "lines"`, yang juga menjaga teks terbaca pembaca layar). Hanya untuk B7.
- Huruf per karakter hanya kalau itu idenya: papan split-flap B5.
- Font variabel: B10 memakai Anybody yang lebar hurufnya bisa diatur; animasikan sumbu `wdth` sekali saat dibuka.
- Angka: NumberFlow untuk angka yang berubah; angka statistik B7 menghitung naik sekali.

### Gambar

- Tempat foto memakai warna rata-rata foto (Pexels memberi `avg_color`) sebagai latar sebelum foto selesai dimuat, lalu foto memudar masuk 200 ms. Tanpa efek blur besar.
- Foto boleh muncul dengan `clip-path` membuka dari satu sisi, sekali. Jangan efek Ken Burns (zoom pelan) di semua foto.
- Format AVIF/WebP, ukuran sesuai tampilan, `loading="lazy"` kecuali foto pertama yang terlihat.

### Video

- Video latar hanya kalau isinya menunjukkan usaha itu (ikan dibakar, mesin sablon, speedboat), 6–10 detik, tanpa suara, `muted playsinline loop`, ada gambar poster.
- Target ukuran (tebakan wajar untuk HP): di bawah 3 MB, 720p, H.264. Video tidak dimuat sampai bagiannya hampir terlihat, berhenti saat keluar layar.
- Wajib tombol jeda karena gerak otomatis lebih dari 5 detik harus bisa dihentikan (WCAG 2.2.2). Pengguna yang memilih kurangi gerak hanya melihat poster.
- Tidak ada suara yang berbunyi sendiri.

### Bagian tertentu

- Tombol: tekan = skala 0,97 selama 100 ms. Tanpa pantulan.
- Tab: garis bawah meluncur ke tab baru (Motion `layoutId` atau View Transition).
- Akordeon: tinggi dianimasikan dengan Motion `height: "auto"` 200 ms.
- Form: kolom yang salah bergetar sekali kecil (4px, 200 ms) plus teks pesan; getar saja tidak cukup.
- Status buka: titik diam, atau berdenyut 3 kali lalu berhenti. Bukan berkedip terus.

## Versi diam (wajib di semua desain)

| Alat | Cara |
| --- | --- |
| CSS / Tailwind | Semua gerak di kelas `motion-safe:`; keadaan akhir sebagai bawaan |
| Motion | `<MotionConfig reducedMotion="user">` membungkus App |
| GSAP | Semua kode gerak di dalam `gsap.matchMedia()` dengan kondisi `(prefers-reduced-motion: no-preference)` |
| Video | Tidak diputar otomatis; poster + tombol putar |
| View Transitions | Dilewati, layar langsung berganti |

## Anggaran performa (tebakan, uji dengan Lighthouse)

- JavaScript gerak per halaman: CSS saja untuk 7 desain; Motion atau GSAP hanya diimpor di komponen yang memakai.
- Gambar pertama yang terlihat di bawah 200 KB; video latar di bawah 3 MB.
- Uji di HP murah lewat Chrome DevTools dengan CPU diperlambat 4x: tidak ada frame yang macet terlihat saat gerak pembeda.
