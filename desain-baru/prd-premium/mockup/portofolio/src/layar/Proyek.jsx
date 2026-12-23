import { proyek, kategori } from '../data/proyek.js'
import { useSimpan } from '../lib/simpan.js'

export default function Proyek({ buka }) {
  const [tab, setTab] = useSimpan('tab-proyek', 'Semua')
  const tampil = proyek.filter((p) => tab === 'Semua' || p.kategori === tab)
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-judul text-4xl sm:text-5xl">Semua map</h1>
      <div className="mt-6 flex flex-wrap items-end gap-1 border-b-4 border-manila" role="tablist">
        {['Semua', ...Object.keys(kategori)].map((k) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
            className={`min-h-11 rounded-t-lg px-4 text-sm font-semibold ${tab === k ? (k === 'Semua' ? 'bg-manila' : `${kategori[k]} text-white`) : 'bg-white hover:bg-manila/50'}`}>{k}</button>
        ))}
      </div>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tampil.map((p) => (
          <li key={p.id}>
            <button onClick={() => buka(p.id)} className="group block w-full text-left">
              <span className={`ml-4 inline-block rounded-t-lg px-3 py-1 text-xs font-semibold text-white ${kategori[p.kategori]}`}>{p.kategori}</span>
              <span className="block rounded-lg rounded-tl-none border border-manila-tua bg-manila p-5 motion-safe:transition-transform group-hover:-translate-y-1">
                <span className="block font-judul text-xl leading-snug">{p.judul}</span>
                <span className="mt-2 block text-sm text-redup">{p.masalah}</span>
                <span className="mt-4 flex items-center justify-between font-ketik text-sm"><span>{p.tahun}</span><span className="underline">Buka map</span></span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
