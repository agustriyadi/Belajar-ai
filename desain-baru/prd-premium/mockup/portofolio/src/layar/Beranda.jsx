import { pemilik, keahlian, proyek, kategori } from '../data/proyek.js'
import LaciArsip from '../komponen/LaciArsip.jsx'

export default function Beranda({ buka }) {
  const hitung = Object.keys(kategori).map((k) => [k, proyek.filter((p) => p.kategori === k).length])
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-10 pb-14 md:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="font-ketik text-sm text-redup">{pemilik.kampus}</p>
          <h1 className="mt-2 font-judul text-[44px] leading-[1.05] sm:text-[56px]">{pemilik.nama}</h1>
          <p className="mt-2 text-lg font-semibold">{pemilik.jurusan}</p>
          <p className="mt-4 max-w-lg text-[17px] text-redup">{pemilik.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#proyek" className="rounded-full bg-tinta px-6 py-3.5 font-semibold text-latar">Buka semua map</a>
            <a href="#cv" className="rounded-full border-2 border-tinta px-6 py-3 font-semibold">Lihat CV</a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
            {hitung.map(([k, n]) => (
              <li key={k} className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm">
                <span className={`size-3 rounded-sm ${kategori[k]}`} aria-hidden="true" />{k} · {n}
              </li>
            ))}
          </ul>
        </div>
        <LaciArsip buka={buka} />
      </section>
      <section className="border-y border-garis bg-white py-12">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="font-judul text-3xl">Yang bisa aku kerjakan</h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {keahlian.map((k) => <li key={k} className="rounded-md border border-manila-tua bg-manila/60 px-3 py-2 text-[15px]">{k}</li>)}
          </ul>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid items-center gap-6 rounded-2xl bg-tinta p-8 text-latar md:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-judul text-3xl">Terbuka untuk magang dan proyek lepas mulai Februari 2027.</h2>
            <p className="mt-2 text-latar/75">Balasan biasanya dalam 1 hari.</p>
          </div>
          <a href="#kontak" className="justify-self-start rounded-full bg-manila px-6 py-3.5 font-semibold text-tinta md:justify-self-end">Hubungi aku</a>
        </div>
      </section>
    </>
  )
}
