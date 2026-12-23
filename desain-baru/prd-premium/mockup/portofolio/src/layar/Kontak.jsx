import { useState } from 'react'
import { useSimpan } from '../lib/simpan.js'
import { tautanWa } from '../lib/wa.js'
import { pemilik } from '../data/proyek.js'

const kolom = 'mt-1 h-12 w-full rounded-lg border-2 border-garis bg-white px-3 text-base focus:border-tinta focus:outline-none'

export default function Kontak() {
  const [nama, setNama] = useSimpan('kt-nama', '')
  const [dari, setDari] = useSimpan('kt-dari', '')
  const [isi, setIsi] = useSimpan('kt-isi', '')
  const [salin, setSalin] = useState('')
  const pesan = `Halo Nadia, saya ${nama || '(nama)'} dari ${dari || '(instansi)'}.\n${isi || '(pesan)'}`
  const salinPesan = async () => {
    try { await navigator.clipboard.writeText(pesan); setSalin('Pesan tersalin') } catch { setSalin('Tidak bisa menyalin, pilih teksnya manual') }
  }
  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="font-judul text-4xl sm:text-5xl">Kirim pesan</h1>
      <p className="mt-2 text-redup">Untuk tawaran magang, kerja, atau proyek lepas.</p>
      <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_1fr]">
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div><label htmlFor="kt-nama" className="text-sm font-semibold">Nama</label>
            <input id="kt-nama" className={kolom} value={nama} onChange={(e) => setNama(e.target.value)} autoComplete="name" /></div>
          <div><label htmlFor="kt-dari" className="text-sm font-semibold">Perusahaan atau instansi</label>
            <input id="kt-dari" className={kolom} value={dari} onChange={(e) => setDari(e.target.value)} /></div>
          <div><label htmlFor="kt-isi" className="text-sm font-semibold">Pesan</label>
            <textarea id="kt-isi" rows="4" className={`${kolom} h-auto py-2`} value={isi} onChange={(e) => setIsi(e.target.value)} /></div>
          <div className="flex flex-wrap gap-3">
            <a href={tautanWa(pesan)} className="rounded-full bg-tinta px-6 py-3.5 font-semibold text-latar">Kirim lewat WhatsApp</a>
            <button type="button" onClick={salinPesan} className="min-h-12 rounded-full border-2 border-tinta px-6 font-semibold">Salin untuk email</button>
          </div>
          <p className="text-sm" role="status">{salin}</p>
        </form>
        <aside className="self-start rounded-lg rounded-tl-none border border-manila-tua bg-manila p-6">
          <p className="font-ketik font-bold">Kontak langsung</p>
          <p className="mt-2">{pemilik.email}<br />{pemilik.wa}</p>
          <p className="mt-4 text-sm text-redup">Domisili Riau, bisa kerja jarak jauh.</p>
        </aside>
      </div>
    </section>
  )
}
