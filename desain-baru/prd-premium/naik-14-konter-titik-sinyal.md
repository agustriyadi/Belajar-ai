# 14. Konter Titik Sinyal (konter pulsa dan tagihan)

**Asal:** PRD 14, gaya “hitam ke hijau mint bercahaya”.

**Ide visual: struk kasir.** Layanan dipilih lewat tombol besar seperti keypad kasir: Pulsa, Data, Token, Tagihan. Setelah nomor dan nominal diisi, struk thermal bergerigi keluar berisi rincian, lalu tombol “Kirim ke WhatsApp”. Bar sinyal empat batang menunjukkan langkah ke berapa.

| Yang dibuang | Penggantinya |
| --- | --- |
| Gradasi hitam ke mint bercahaya | Meja kasir terang |
| Tangan memegang HP | Keypad layanan |
| Lencana 3D melayang | Ikon garis di tombol keypad |
| Tagline kapital berjarak lebar | Baris struk “TERIMA KASIH” |

**Layar:** 1 Beranda (keypad layanan, harga cepat, jam buka) · 2 Daftar harga · 3 Tagihan listrik, PDAM, BPJS · 4 Form pesan dan struk · 5 Kontak.

**Token:** latar #EDEDEA · struk #FFFFFF · tinta #111111 · merah #C7321F (tombol, teks putih) · hijau buka #15803D (teks putih) · sekunder #555555.

**Huruf:** Space Mono (struk dan angka), Public Sans (isi).

**Komponen:** KeypadLayanan, TombolNominal, BarSinyalLangkah, StrukThermal, TabelHarga, StatusBuka.

**Gerak:** struk keluar memanjang dari atas seperti sedang dicetak.

**Selesai kalau:** nomor tujuan diperiksa 10–13 angka; tanggal pembaruan harga tampil; tertulis bahwa situs tidak menyimpan nomor.

_Aturan isi paket, file Figma, lisensi, serta bahasa dan cara pembuatan (React + Vite + Tailwind): lihat 01-aturan-bersama.md._
