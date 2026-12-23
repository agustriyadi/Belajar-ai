import { umur, kota, minat, tanggalData } from '../data/akun.js'

function Batang({ data, judul }) {
  const maks = Math.max(...data.map((d) => d[1]))
  return (
    <div className="border-t-2 border-hitam pt-4">
      <h2 className="font-judul text-3xl">{judul}</h2>
      <ul className="mt-4 space-y-3">
        {data.map(([l, v]) => (
          <li key={l} className="grid grid-cols-[7rem_minmax(0,1fr)_3rem] items-center gap-3">
            <span className="text-sm font-semibold">{l}</span>
            <span className="h-4 bg-krem-tua"><span className={`block h-full ${v === maks ? 'bg-merah' : 'bg-hitam'}`} style={{ width: `${(v / maks) * 100}%` }} /></span>
            <span className="text-right text-sm font-bold">{v}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Penonton() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-judul text-5xl sm:text-6xl">Siapa yang menonton</h1>
      <p className="mt-2 text-redup">Gabungan Instagram dan TikTok, per {tanggalData}. Angka contoh.</p>
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <Batang data={umur} judul="Umur" />
        <Batang data={kota} judul="Kota" />
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <div className="bg-hitam p-6 text-kertas">
          <p className="font-judul text-6xl">54%</p><p className="mt-1 text-sm text-kertas/80">penonton perempuan</p>
        </div>
        <div className="bg-merah p-6 text-white">
          <p className="font-judul text-6xl">72%</p><p className="mt-1 text-sm text-white/90">menonton dari Riau dan Kepulauan Riau</p>
        </div>
        <div className="border-2 border-hitam p-6">
          <p className="font-semibold">Minat utama</p>
          <ul className="mt-3 flex flex-wrap gap-2">{minat.map((m) => <li key={m} className="rounded-full bg-krem-tua px-3 py-1 text-sm">{m}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}
