import { proyek, kategori } from '../data/proyek.js'
import Stempel from '../komponen/Stempel.jsx'

export default function Detail({ terpilih, buka }) {
  const i = Math.max(0, proyek.findIndex((p) => p.id === terpilih))
  const p = proyek[i]
  const lanjut = proyek[(i + 1) % proyek.length]
  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <a href="#proyek" className="text-sm font-semibold underline underline-offset-4">Kembali ke semua map</a>
      <div className="relative mt-6">
        <span className={`ml-6 inline-block rounded-t-lg px-4 py-1.5 text-sm font-semibold text-white ${kategori[p.kategori]}`}>{p.kategori} · {p.tahun}</span>
        <article className="relative rounded-xl rounded-tl-none border border-manila-tua bg-manila p-6 sm:p-10">
          <svg viewBox="0 0 24 60" className="absolute -top-6 right-10 h-16 w-6 text-[#9AA3AD]" aria-hidden="true">
            <path d="M8 58V12a6 6 0 0 1 12 0v40a3 3 0 0 1-6 0V16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h1 className="max-w-xl font-judul text-3xl leading-tight sm:text-[44px]">{p.judul}</h1>
            <Stempel key={p.id} teks={p.cap} />
          </div>
          <div className="bergaris mt-8 rounded-lg bg-white px-5 py-4 leading-8">
            <p><span className="font-ketik font-bold">Masalah: </span>{p.masalah}</p>
            <p><span className="font-ketik font-bold">Peranku: </span>{p.peran}</p>
          </div>
          <div className="mt-6 grid aspect-[16/9] place-items-center rounded-lg border-2 border-dashed border-manila-tua bg-white/60 text-sm text-redup">Gambar utama proyek 16:9</div>
          <h2 className="mt-8 font-judul text-2xl">Proses</h2>
          <ol className="mt-3 grid gap-3 sm:grid-cols-3">
            {p.proses.map((x, n) => (
              <li key={x} className="rounded-lg bg-white p-4">
                <span className="font-ketik text-sm text-redup">Langkah {n + 1}</span>
                <p className="mt-1 font-medium">{x}</p>
              </li>
            ))}
          </ol>
          <h2 className="mt-8 font-judul text-2xl">Hasil</h2>
          <p className="mt-2 text-[17px]">{p.hasil}</p>
          <p className="mt-6 flex flex-wrap gap-2">{p.alat.map((a) => <span key={a} className="rounded bg-white px-2.5 py-1 font-ketik text-sm">{a}</span>)}</p>
        </article>
      </div>
      <button onClick={() => buka(lanjut.id)} className="mt-6 min-h-12 rounded-full border-2 border-tinta px-5 font-semibold">Map berikutnya: {lanjut.judul}</button>
    </section>
  )
}
