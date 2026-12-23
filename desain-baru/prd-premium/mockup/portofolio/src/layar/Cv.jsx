import { useState } from 'react'
import { pemilik, cv, keahlian } from '../data/proyek.js'

// CV sebagai kartu katalog perpustakaan.
export default function Cv() {
  const [info, setInfo] = useState('')
  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-judul text-4xl sm:text-5xl">Kartu katalog</h1>
        <button onClick={() => setInfo('Di website asli, tombol ini membuka CV versi PDF satu kolom.')}
          className="min-h-12 rounded-full bg-tinta px-5 font-semibold text-latar">Unduh CV (PDF)</button>
      </div>
      <p className="mt-2 text-sm text-redup" role="status">{info}</p>
      <article className="relative mt-6 rounded-sm bg-[#FBF8F1] p-6 shadow-[0_14px_30px_-22px_rgba(0,0,0,.5)] sm:p-10">
        <div className="absolute inset-x-0 top-0 h-2 bg-tab-merah" aria-hidden="true" />
        <div className="absolute bottom-4 left-1/2 size-5 -translate-x-1/2 rounded-full border-2 border-garis bg-latar" aria-hidden="true" />
        <div className="flex flex-wrap justify-between gap-4 border-b border-garis pb-4 font-ketik">
          <div><p className="text-sm text-redup">Nomor panggil</p><p className="text-xl font-bold">741.6 LES n</p></div>
          <div className="text-right"><p className="text-sm text-redup">Subjek</p><p>Desain · UI/UX · Ilustrasi</p></div>
        </div>
        <h2 className="mt-4 font-judul text-3xl">{pemilik.nama}</h2>
        <p className="font-ketik text-sm text-redup">{pemilik.jurusan}. {pemilik.kampus}.</p>
        <dl className="mt-6 space-y-5 pb-8">
          {cv.map(([judul, isi]) => (
            <div key={judul} className="grid gap-1 sm:grid-cols-[10rem_minmax(0,1fr)]">
              <dt className="font-ketik font-bold">{judul}</dt>
              <dd><ul className="space-y-1">{isi.map((x) => <li key={x}>{x}</li>)}</ul></dd>
            </div>
          ))}
          <div className="grid gap-1 sm:grid-cols-[10rem_minmax(0,1fr)]">
            <dt className="font-ketik font-bold">Keahlian</dt><dd>{keahlian.join(' · ')}</dd>
          </div>
        </dl>
      </article>
    </section>
  )
}
