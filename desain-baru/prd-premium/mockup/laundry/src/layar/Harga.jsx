import { useSimpan } from '../lib/simpan.js'
import { kiloan, satuan } from '../data/harga.js'
import { rupiah } from '../lib/wa.js'
import KalkulatorKilo from '../komponen/KalkulatorKilo.jsx'

export default function Harga() {
  const [tab, setTab] = useSimpan('tab-harga', 'kiloan')
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-judul text-4xl font-extrabold text-nila sm:text-5xl">Daftar harga</h1>
      <p className="mt-2 text-redup">Harga contoh. Berat ditimbang di depan pelanggan saat penjemputan.</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="flex gap-2" role="tablist">
            {[['kiloan', 'Kiloan'], ['satuan', 'Satuan']].map(([id, l]) => (
              <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
                className={`min-h-11 rounded-full px-5 font-semibold ${tab === id ? 'bg-nila text-white' : 'bg-white text-nila'}`}>{l}</button>
            ))}
          </div>
          <ul className="mt-5 divide-y divide-garis rounded-3xl bg-white px-5">
            {(tab === 'kiloan' ? kiloan : satuan).map((r) => (
              <li key={r.nama} className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="font-semibold">{r.nama}</p>
                  {r.lama && <p className="text-sm text-redup">Selesai {r.lama}</p>}
                </div>
                <p className="flex items-center gap-2 font-judul text-xl font-bold text-nila">
                  {r.kilat && <span className="rounded-full bg-lemon px-2 py-0.5 font-isi text-xs font-semibold text-tinta">Kilat</span>}
                  {rupiah(r.harga)}{tab === 'kiloan' && <span className="text-sm font-medium text-redup">/kg</span>}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-redup">Noda berat, pakaian luntur, dan bahan khusus dipisah tanpa biaya tambahan. Kami kabari lewat chat sebelum mencuci kalau ada yang perlu perhatian.</p>
        </div>
        <KalkulatorKilo />
      </div>
    </section>
  )
}
