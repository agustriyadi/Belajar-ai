import { kiloan, ongkir } from '../data/harga.js'
import { rupiah } from '../lib/wa.js'
import { useSimpan } from '../lib/simpan.js'

export default function KalkulatorKilo() {
  const [kg, setKg] = useSimpan('kg', 5)
  const [id, setId] = useSimpan('layanan-kalk', 'reguler')
  const pilih = kiloan.find((k) => k.id === id)
  const antar = Number(kg) >= ongkir.gratisMulai ? 0 : ongkir.biaya
  return (
    <div className="rounded-3xl bg-nila p-6 text-white">
      <p className="font-judul text-xl font-bold">Hitung perkiraan biaya</p>
      <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Layanan">
        {kiloan.map((k) => (
          <button key={k.id} role="radio" aria-checked={id === k.id} onClick={() => setId(k.id)}
            className={`min-h-11 rounded-full px-4 text-sm font-semibold ${id === k.id ? 'bg-lemon text-tinta' : 'bg-white/10 text-white hover:bg-white/20'}`}>
            {k.nama.replace('Cuci + setrika ', '')}
          </button>
        ))}
      </div>
      <label htmlFor="berat" className="mt-5 flex items-baseline justify-between text-sm">
        <span>Perkiraan berat</span><span className="font-judul text-2xl font-bold">{kg} kg</span>
      </label>
      <input id="berat" type="range" min="1" max="20" step="0.5" value={kg} onChange={(e) => setKg(Number(e.target.value))}
        className="mt-2 w-full accent-lemon" />
      <dl className="mt-4 space-y-1 text-sm">
        <div className="flex justify-between"><dt className="text-white/75">{pilih.nama} × {kg} kg</dt><dd>{rupiah(pilih.harga * kg)}</dd></div>
        <div className="flex justify-between"><dt className="text-white/75">Antar-jemput</dt><dd>{antar ? rupiah(antar) : 'Gratis'}</dd></div>
      </dl>
      <p className="mt-3 flex items-baseline justify-between border-t border-white/20 pt-3">
        <span>Perkiraan total</span><span className="font-judul text-3xl font-extrabold">{rupiah(pilih.harga * kg + antar)}</span>
      </p>
      <p className="mt-2 text-xs text-white/70">Berat pasti ditimbang di toko. Antar-jemput gratis mulai {ongkir.gratisMulai} kg.</p>
    </div>
  )
}
