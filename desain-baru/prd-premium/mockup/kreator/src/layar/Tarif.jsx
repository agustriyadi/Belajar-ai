import { tarif, tambahan } from '../data/akun.js'
import { rupiah } from '../lib/wa.js'
import { useSimpan } from '../lib/simpan.js'

function Baris({ item, dipilih, ubah }) {
  return (
    <li>
      <label className="flex cursor-pointer items-end gap-3 py-3">
        <input type="checkbox" checked={dipilih} onChange={ubah} className="mb-1.5 size-5 shrink-0 accent-merah" />
        <span className={`text-[17px] ${item.paket ? 'font-bold' : 'font-medium'}`}>{item.nama}</span>
        <span className="titik" aria-hidden="true" />
        <span className="font-judul text-2xl">{rupiah(item.harga)}</span>
      </label>
    </li>
  )
}

export default function Tarif() {
  const [pilih, setPilih] = useSimpan('pilih-tarif', ['kenalan'])
  const ubah = (id) => setPilih(pilih.includes(id) ? pilih.filter((x) => x !== id) : [...pilih, id])
  const semua = [...tarif, ...tambahan]
  const total = semua.filter((t) => pilih.includes(t.id)).reduce((s, t) => s + t.harga, 0)
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="bg-white p-6 sm:p-10">
          <h1 className="text-center font-judul text-5xl sm:text-6xl">Menu tarif</h1>
          <p className="mt-2 text-center text-sm text-redup">Berlaku Desember 2026. Harga contoh.</p>
          <h2 className="mt-8 border-b-2 border-hitam pb-1 font-judul text-2xl italic">Konten</h2>
          <ul>{tarif.map((t) => <Baris key={t.id} item={t} dipilih={pilih.includes(t.id)} ubah={() => ubah(t.id)} />)}</ul>
          <h2 className="mt-6 border-b-2 border-hitam pb-1 font-judul text-2xl italic">Tambahan</h2>
          <ul>{tambahan.map((t) => <Baris key={t.id} item={t} dipilih={pilih.includes(t.id)} ubah={() => ubah(t.id)} />)}</ul>
          <p className="mt-6 text-sm text-redup">Semua konten termasuk 1 kali revisi naskah sebelum syuting dan laporan hasil 7 hari setelah tayang.</p>
        </div>
        <aside className="self-start bg-hitam p-6 text-kertas lg:sticky lg:top-6">
          <p className="text-sm text-kertas/75">Pilihanmu</p>
          <ul className="mt-2 space-y-1 text-sm">
            {semua.filter((t) => pilih.includes(t.id)).map((t) => <li key={t.id}>{t.nama}</li>)}
            {!pilih.length && <li className="text-kertas/60">Belum ada yang dipilih</li>}
          </ul>
          <p className="mt-6 font-judul text-5xl">{rupiah(total)}</p>
          <a href="#kontak" className="mt-6 block rounded-full bg-merah px-5 py-3.5 text-center font-bold text-white">Minta penawaran</a>
        </aside>
      </div>
    </section>
  )
}
