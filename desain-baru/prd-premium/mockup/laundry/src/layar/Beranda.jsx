import { Clock, Truck, Zap, Package, Shirt, Sparkles } from 'lucide-react'
import NotaBerlubang from '../komponen/NotaBerlubang.jsx'
import LabelGantungan from '../komponen/LabelGantungan.jsx'
import { kiloan, satuan, langganan } from '../data/harga.js'
import { rupiah } from '../lib/wa.js'

const fakta = [
  [Clock, 'Buka sampai 20.00'], [Truck, 'Jemput gratis mulai 5 kg'], [Zap, 'Kilat selesai 1 hari'],
]
const langkah = [
  [Package, 'Kirim pesan jemput', 'Isi alamat dan jam, pesan langsung masuk WhatsApp.'],
  [Shirt, 'Kami timbang dan cuci', 'Nota dikirim lewat chat, lengkap dengan berat dan harga.'],
  [Sparkles, 'Diantar wangi dan terlipat', 'Pantau tahapnya di sini pakai nomor nota.'],
]

export default function Beranda() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-8 pb-12 md:grid-cols-[1.1fr_1fr] md:pt-14">
        <div>
          <p className="inline-flex rounded-full bg-lemon px-3 py-1 text-sm font-semibold">Hari ini selesai jam 17.00 untuk layanan kilat</p>
          <h1 className="mt-4 font-judul text-[40px] leading-[1.05] font-extrabold text-nila sm:text-[52px]">Cucian beres, kamu tinggal ambil.</h1>
          <p className="mt-4 max-w-lg text-[17px] text-redup">Laundry kiloan dengan nota yang bisa dilacak. Tidak perlu telepon untuk tanya sudah sampai mana.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#antar-jemput" className="rounded-full bg-nila px-6 py-3.5 font-semibold text-white hover:bg-nila-tua">Minta jemput</a>
            <a href="#harga" className="rounded-full border-2 border-nila px-6 py-3 font-semibold text-nila hover:bg-sabun">Lihat harga</a>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {fakta.map(([Ikon, t]) => (
              <li key={t} className="flex items-center gap-2 text-sm font-medium"><Ikon className="size-5 text-nila" aria-hidden="true" />{t}</li>
            ))}
          </ul>
        </div>
        <NotaBerlubang />
      </section>

      <section className="bg-sabun py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-judul text-3xl font-extrabold text-nila sm:text-4xl">Harga per kilo</h2>
            <a href="#harga" className="font-semibold text-nila underline underline-offset-4">Semua harga</a>
          </div>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {kiloan.map((k, i) => <LabelGantungan key={k.id} {...k} miring={[-2, 1.5, -1][i]} />)}
          </div>
          <div className="mt-10 flex gap-3 overflow-x-auto pb-2">
            {satuan.map((s) => (
              <p key={s.nama} className="shrink-0 rounded-full bg-white px-4 py-2 text-sm"><span className="font-semibold">{s.nama}</span> · {rupiah(s.harga)}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-judul text-3xl font-extrabold text-nila sm:text-4xl">Antar-jemput dalam 3 langkah</h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {langkah.map(([Ikon, judul, isi], i) => (
            <li key={judul} className="rounded-3xl border-2 border-garis bg-white p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-nila font-judul font-bold text-white">{i + 1}</span>
                <Ikon className="size-6 text-nila" aria-hidden="true" />
              </div>
              <p className="mt-4 font-judul text-lg font-bold">{judul}</p>
              <p className="mt-1 text-redup">{isi}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-6 rounded-3xl bg-nila p-8 text-white md:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="font-judul text-3xl font-extrabold">Langganan bulanan, mulai {rupiah(langganan[0].harga)}</h2>
            <p className="mt-2 text-white/80">Cocok untuk anak kos dan keluarga. Jadwal jemput tetap, tidak perlu pesan ulang.</p>
          </div>
          <a href="#langganan" className="justify-self-start rounded-full bg-lemon px-6 py-3.5 font-semibold text-tinta md:justify-self-end">Pilih paket langganan</a>
        </div>
      </section>
    </>
  )
}
