import { useState } from 'react'
import { useSimpan } from '../lib/simpan.js'
import { tautanWa } from '../lib/wa.js'
import { kontak } from '../data/akun.js'

const kolom = 'mt-1 h-12 w-full border-2 border-hitam bg-white px-3 text-base focus:border-merah focus:outline-none'

export default function Kontak() {
  const [brand, setBrand] = useSimpan('k-brand', '')
  const [produk, setProduk] = useSimpan('k-produk', '')
  const [anggaran, setAnggaran] = useSimpan('k-anggaran', 'Rp500rb–1jt')
  const [tayang, setTayang] = useSimpan('k-tayang', '')
  const [info, setInfo] = useState('')
  const pesan = `Halo Raka, kami dari ${brand || '(nama brand)'}.
Produk: ${produk || '-'}
Anggaran: ${anggaran}
Rencana tayang: ${tayang || '-'}
Mohon info ketersediaan dan penawarannya.`
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-judul text-5xl sm:text-6xl">Ajak kerja sama</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div><label htmlFor="k-brand" className="text-sm font-semibold">Nama brand atau usaha</label>
            <input id="k-brand" className={kolom} value={brand} onChange={(e) => setBrand(e.target.value)} /></div>
          <div><label htmlFor="k-produk" className="text-sm font-semibold">Produk yang mau dikenalkan</label>
            <input id="k-produk" className={kolom} value={produk} onChange={(e) => setProduk(e.target.value)} /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label htmlFor="k-anggaran" className="text-sm font-semibold">Anggaran</label>
              <select id="k-anggaran" className={kolom} value={anggaran} onChange={(e) => setAnggaran(e.target.value)}>
                {['Di bawah Rp500rb', 'Rp500rb–1jt', 'Rp1–3jt', 'Di atas Rp3jt'].map((x) => <option key={x}>{x}</option>)}
              </select></div>
            <div><label htmlFor="k-tayang" className="text-sm font-semibold">Rencana tayang</label>
              <input id="k-tayang" type="date" className={kolom} value={tayang} onChange={(e) => setTayang(e.target.value)} /></div>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href={tautanWa(pesan)} className="rounded-full bg-merah px-6 py-3.5 font-bold text-white">Kirim lewat WhatsApp</a>
            <button type="button" onClick={() => setInfo('Di website asli, tombol ini membuka file PDF media kit.')}
              className="min-h-12 rounded-full border-2 border-hitam px-6 font-bold">Unduh media kit (PDF)</button>
          </div>
          <p className="text-sm text-redup" role="status">{info}</p>
        </form>
        <aside className="bg-white p-6">
          <p className="font-semibold">Pratinjau pesan</p>
          <pre className="mt-3 whitespace-pre-wrap font-isi text-sm leading-relaxed">{pesan}</pre>
          <p className="mt-6 border-t-2 border-hitam pt-4 text-sm">{kontak.email}<br />{kontak.wa}</p>
          <p className="mt-2 text-xs text-redup">Biasanya membalas dalam 1 hari kerja.</p>
        </aside>
      </div>
    </section>
  )
}
