import { useState } from 'react'
import { useSimpan } from '../lib/simpan.js'
import { kiloan, ongkir } from '../data/harga.js'
import { rupiah, tautanWa } from '../lib/wa.js'

const hari = ['Hari ini', 'Besok', 'Lusa']
const jam = ['08.00–10.00', '10.00–12.00', '13.00–15.00', '15.00–17.00', '18.00–20.00']
const kolom = 'mt-1 h-12 w-full rounded-xl border-2 border-garis bg-white px-3 text-base focus:border-nila focus:outline-none'

export default function AntarJemput() {
  const [nama, setNama] = useSimpan('aj-nama', '')
  const [alamat, setAlamat] = useSimpan('aj-alamat', '')
  const [h, setH] = useSimpan('aj-hari', hari[0])
  const [j, setJ] = useSimpan('aj-jam', jam[2])
  const [lay, setLay] = useSimpan('aj-layanan', 'reguler')
  const [kg, setKg] = useSimpan('aj-kg', 5)
  const [catatan, setCatatan] = useSimpan('aj-catatan', '')
  const [salin, setSalin] = useState('')
  const pilih = kiloan.find((k) => k.id === lay)
  const lengkap = nama.trim() && alamat.trim()
  const pesan = `Halo Cuci Bening, saya mau minta jemput cucian.
Nama: ${nama || '-'}
Alamat: ${alamat || '-'}
Jemput: ${h}, ${j}
Layanan: ${pilih.nama}
Perkiraan berat: ${kg} kg (${rupiah(pilih.harga * kg)})${catatan ? `\nCatatan: ${catatan}` : ''}`

  const salinPesan = async () => {
    try { await navigator.clipboard.writeText(pesan); setSalin('Pesan tersalin') } catch { setSalin('Tidak bisa menyalin, pilih teksnya manual') }
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-judul text-4xl font-extrabold text-nila sm:text-5xl">Minta jemput cucian</h1>
      <p className="mt-2 text-redup">Gratis untuk 5 kg ke atas. Di bawah itu {rupiah(ongkir.biaya)}.</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <form className="space-y-4 rounded-3xl bg-white p-6" onSubmit={(e) => e.preventDefault()}>
          <div><label htmlFor="aj-nama" className="text-sm font-medium">Nama</label>
            <input id="aj-nama" className={kolom} value={nama} onChange={(e) => setNama(e.target.value)} autoComplete="name" /></div>
          <div><label htmlFor="aj-alamat" className="text-sm font-medium">Alamat jemput</label>
            <textarea id="aj-alamat" rows="2" className={`${kolom} h-auto py-2`} value={alamat} onChange={(e) => setAlamat(e.target.value)} /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label htmlFor="aj-hari" className="text-sm font-medium">Hari</label>
              <select id="aj-hari" className={kolom} value={h} onChange={(e) => setH(e.target.value)}>{hari.map((x) => <option key={x}>{x}</option>)}</select></div>
            <div><label htmlFor="aj-jam" className="text-sm font-medium">Jam</label>
              <select id="aj-jam" className={kolom} value={j} onChange={(e) => setJ(e.target.value)}>{jam.map((x) => <option key={x}>{x}</option>)}</select></div>
          </div>
          <fieldset>
            <legend className="text-sm font-medium">Layanan</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {kiloan.map((k) => (
                <label key={k.id} className={`flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border-2 px-3 text-sm ${lay === k.id ? 'border-nila bg-sabun' : 'border-garis'}`}>
                  <input type="radio" name="layanan" checked={lay === k.id} onChange={() => setLay(k.id)} className="accent-nila" />{k.nama.replace('Cuci + setrika ', '')}
                </label>
              ))}
            </div>
          </fieldset>
          <div><label htmlFor="aj-kg" className="text-sm font-medium">Perkiraan berat (kg)</label>
            <input id="aj-kg" type="number" min="1" max="50" className={kolom} value={kg} onChange={(e) => setKg(Number(e.target.value) || 1)} /></div>
          <div><label htmlFor="aj-catatan" className="text-sm font-medium">Catatan (boleh kosong)</label>
            <input id="aj-catatan" className={kolom} value={catatan} onChange={(e) => setCatatan(e.target.value)} placeholder="Misal: ada 1 bedcover" /></div>
        </form>
        <aside className="relative self-start rounded-3xl bg-sabun p-6">
          <p className="font-judul text-lg font-bold text-nila">Pratinjau pesan</p>
          <pre className="mt-3 whitespace-pre-wrap rounded-2xl bg-white p-4 font-isi text-sm leading-relaxed">{pesan}</pre>
          {!lengkap && <p className="mt-3 text-sm text-redup">Isi nama dan alamat dulu.</p>}
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={lengkap ? tautanWa(pesan) : undefined} aria-disabled={!lengkap}
              className={`rounded-full px-5 py-3 font-semibold ${lengkap ? 'bg-nila text-white hover:bg-nila-tua' : 'pointer-events-none bg-garis text-redup'}`}>Kirim lewat WhatsApp</a>
            <button onClick={salinPesan} className="min-h-12 rounded-full border-2 border-nila px-5 font-semibold text-nila">Salin pesan</button>
          </div>
          <p className="mt-2 text-sm text-nila" role="status">{salin}</p>
        </aside>
      </div>
    </section>
  )
}
