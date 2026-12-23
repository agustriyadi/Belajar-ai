import { karya } from '../data/akun.js'
import { useSimpan } from '../lib/simpan.js'

export default function Karya() {
  const [jenis, setJenis] = useSimpan('jenis-karya', 'Semua')
  const daftar = ['Semua', ...new Set(karya.map((k) => k.jenis))]
  const tampil = karya.filter((k) => jenis === 'Semua' || k.jenis === jenis)
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-judul text-5xl sm:text-6xl">Karya pilihan</h1>
      <div className="mt-6 flex flex-wrap gap-2" role="tablist">
        {daftar.map((d) => (
          <button key={d} role="tab" aria-selected={jenis === d} onClick={() => setJenis(d)}
            className={`min-h-11 rounded-full px-4 text-sm font-bold ${jenis === d ? 'bg-hitam text-kertas' : 'border-2 border-hitam'}`}>{d}</button>
        ))}
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
        {tampil.map((k) => (
          <article key={k.judul}>
            <div className="foto relative aspect-[9/16]">
              <span className="absolute left-3 top-3 rounded-full bg-hitam px-2.5 py-1 text-xs font-semibold text-kertas">{k.jenis}</span>
              <span className="absolute bottom-3 left-3 font-judul text-3xl text-hitam">{(k.tayang / 1000).toLocaleString('id-ID')} rb</span>
            </div>
            <h2 className="mt-3 font-judul text-2xl leading-tight">{k.judul}</h2>
            <p className="mt-1 text-sm text-redup">{k.hasil}</p>
          </article>
        ))}
      </div>
      <p className="mt-6 text-xs text-redup">Kotak bergaris adalah tempat thumbnail video. Hasil yang mengutip pemilik usaha ditandai.</p>
    </section>
  )
}
