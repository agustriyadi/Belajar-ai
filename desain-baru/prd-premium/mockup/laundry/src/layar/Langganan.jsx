import { Check } from 'lucide-react'
import { langganan } from '../data/harga.js'
import { rupiah } from '../lib/wa.js'
import { kontak } from '../data/kontak.js'

const tanya = [
  ['Kalau bulan ini lebih dari kuota?', 'Kelebihannya dihitung harga reguler. Kuota yang tidak terpakai tidak hangus, bisa dipakai bulan depan sampai 5 kg.'],
  ['Bisa berhenti kapan saja?', 'Bisa. Kabari sebelum tanggal perpanjangan, langganan berhenti di akhir bulan itu.'],
  ['Bayarnya bagaimana?', 'Transfer atau QRIS di awal bulan. Nota bulanan dikirim lewat chat.'],
]

export default function Langganan() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-judul text-4xl font-extrabold text-nila sm:text-5xl">Langganan bulanan</h1>
      <p className="mt-2 text-redup">Jadwal jemput tetap, harga per kilo lebih murah dari reguler.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {langganan.map((p) => (
          <article key={p.nama} className={`flex flex-col rounded-3xl p-6 ${p.pilihan ? 'bg-nila text-white' : 'bg-white'}`}>
            {p.pilihan && <p className="self-start rounded-full bg-lemon px-3 py-1 text-xs font-semibold text-tinta">Paling sering dipilih</p>}
            <h2 className="mt-3 font-judul text-2xl font-bold">{p.nama}</h2>
            <p className={`mt-2 ${p.pilihan ? 'text-white/80' : 'text-redup'}`}>{p.isi}</p>
            <p className="mt-6 font-judul text-3xl font-extrabold">{p.harga ? rupiah(p.harga) : 'Sesuai jumlah'}{p.harga && <span className="text-base font-medium opacity-75">/bulan</span>}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {['Jemput dan antar gratis', 'Nota bulanan', 'Pewangi pilihan sendiri'].map((x) => (
                <li key={x} className="flex gap-2"><Check className="size-5 shrink-0" aria-hidden="true" />{x}</li>
              ))}
            </ul>
            <a href="#antar-jemput" className={`mt-6 rounded-full px-5 py-3 text-center font-semibold ${p.pilihan ? 'bg-lemon text-tinta' : 'bg-nila text-white'}`}>{p.harga ? 'Mulai langganan' : 'Tanya harga'}</a>
          </article>
        ))}
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="font-judul text-2xl font-bold text-nila">Yang sering ditanyakan</h2>
          <div className="mt-4 space-y-2">
            {tanya.map(([q, a]) => (
              <details key={q} className="rounded-2xl bg-white p-4">
                <summary className="cursor-pointer font-semibold">{q}</summary>
                <p className="mt-2 text-redup">{a}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="rounded-3xl bg-sabun p-6">
          <h2 className="font-judul text-2xl font-bold text-nila">Datang langsung</h2>
          <div className="mt-4 grid aspect-[4/3] place-items-center rounded-2xl border-2 border-dashed border-nila/30 text-sm text-redup">Peta lokasi</div>
          <p className="mt-4 text-sm">{kontak.alamat}<br />{kontak.jam}<br />{kontak.wa}</p>
        </div>
      </div>
    </section>
  )
}
