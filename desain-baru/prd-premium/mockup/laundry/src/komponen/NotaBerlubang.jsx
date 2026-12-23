import { useSimpan } from '../lib/simpan.js'
import { nota, tahap } from '../data/nota.js'
import DrumStatus from './DrumStatus.jsx'

// Nota bernomor dengan lubang sobekan. Isi nomor, drum menunjukkan tahap.
export default function NotaBerlubang({ besar = false }) {
  const [nomor, setNomor] = useSimpan('nota', 'CB-0142')
  const kunci = nomor.trim().toUpperCase()
  const data = nota[kunci]
  return (
    <div className="relative rounded-2xl bg-white pl-7 pr-5 py-6 shadow-[0_18px_40px_-24px_rgba(36,48,122,.45)]">
      <div className="lubang absolute inset-y-3 left-0 w-4" aria-hidden="true" />
      <div className="flex items-baseline justify-between gap-3 border-b-2 border-dashed border-garis pb-3">
        <p className="font-judul text-lg font-bold text-nila">Nota cucian</p>
        <p className="text-sm text-redup">Cuci Bening</p>
      </div>
      <label htmlFor="nomor-nota" className="mt-4 block text-sm font-medium">Nomor nota</label>
      <div className="mt-1 flex gap-2">
        <input id="nomor-nota" value={nomor} onChange={(e) => setNomor(e.target.value)} placeholder="CB-0142"
          className="h-12 w-full rounded-xl border-2 border-garis bg-latar px-3 font-judul text-lg tracking-wide uppercase focus:border-nila focus:outline-none" />
      </div>
      <p className="mt-1 text-xs text-redup">Coba CB-0142, CB-0139 atau CB-0150</p>
      <div className={`mt-6 ${besar ? 'mb-6' : 'mb-4'}`}>
        <DrumStatus aktif={data ? data.tahap : null} ukuran={besar ? 300 : 230} />
      </div>
      {kunci && !data && (
        <p className="mt-6 rounded-xl bg-latar p-3 text-sm" role="status">Nota {kunci} tidak ditemukan. Cek lagi nomornya di kertas nota.</p>
      )}
      {data && (
        <dl className="mt-6 grid grid-cols-3 gap-2 text-sm" role="status">
          <div><dt className="text-redup">Atas nama</dt><dd className="font-semibold">{data.nama}</dd></div>
          <div><dt className="text-redup">Berat</dt><dd className="font-semibold">{data.berat} kg</dd></div>
          <div><dt className="text-redup">Layanan</dt><dd className="font-semibold">{data.layanan}</dd></div>
        </dl>
      )}
      {data && besar && (
        <ol className="mt-5 space-y-2">
          {tahap.map((t, i) => (
            <li key={t} className="flex items-center gap-3">
              <span className={`grid size-7 place-items-center rounded-full text-xs font-bold ${i <= data.tahap ? 'bg-nila text-white' : 'bg-latar text-redup'}`}>{i + 1}</span>
              <span className={i <= data.tahap ? 'font-semibold' : 'text-redup'}>{t}</span>
              <span className="ml-auto text-sm text-redup">{data.waktu[i] || '–'}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
