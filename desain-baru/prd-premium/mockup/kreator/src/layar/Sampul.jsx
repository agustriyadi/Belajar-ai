import { angka, profil, edisi, tanggalData, platform } from '../data/akun.js'
import AngkaUtama from '../komponen/AngkaUtama.jsx'

export default function Sampul() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-6">
        <div className="relative overflow-hidden bg-hitam text-kertas">
          <div className="foto absolute inset-y-0 right-0 hidden w-[46%] opacity-90 md:block" aria-hidden="true">
            <p className="absolute bottom-4 right-4 rounded bg-hitam/70 px-2 py-1 text-xs text-kertas">Foto sampul 4:5</p>
          </div>
          <div className="relative grid gap-8 p-6 sm:p-10 md:w-[60%]">
            <div className="flex items-center justify-between text-sm">
              <span>{edisi}</span><span className="rounded-full bg-merah px-3 py-1 font-semibold">Media kit</span>
            </div>
            <h1 className="font-judul text-[64px] leading-[0.92] sm:text-[96px]">Raka<br /><span className="italic text-merah">Bercerita</span></h1>
            <p className="max-w-md text-lg text-kertas/85">{profil.ceruk}.</p>
            <div className="grid gap-6 sm:grid-cols-3">
              {angka.map((a) => <AngkaUtama key={a.label} {...a} terang />)}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a href="#kontak" className="rounded-full bg-merah px-6 py-3.5 font-bold text-white hover:bg-[#b0001a]">Ajak kerja sama</a>
              <a href="#tarif" className="rounded-full border-2 border-kertas px-6 py-3 font-bold">Lihat tarif</a>
            </div>
            <p className="text-xs text-kertas/65">Angka per {tanggalData}, dari statistik akun.</p>
          </div>
          <div className="foto relative h-56 md:hidden" aria-hidden="true">
            <p className="absolute bottom-3 right-3 rounded bg-hitam/70 px-2 py-1 text-xs text-kertas">Foto sampul</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="font-judul text-4xl sm:text-5xl">Cerita dulu, baru tempat makannya.</h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-redup">{profil.bio}</p>
        </div>
        <ul className="divide-y-2 divide-hitam border-y-2 border-hitam">
          {platform.map((p) => (
            <li key={p.nama} className="flex items-baseline justify-between py-4">
              <span className="font-semibold">{p.nama}</span>
              <span className="font-judul text-4xl">{(p.pengikut / 1000).toLocaleString('id-ID', { maximumFractionDigits: 1 })} rb</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <h2 className="font-judul text-3xl">Pernah bekerja sama dengan</h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="grid h-20 place-items-center border-2 border-dashed border-garis text-xs text-redup">Logo brand {i + 1}</div>
          ))}
        </div>
        <blockquote className="mt-10 border-l-4 border-merah pl-5">
          <p className="font-judul text-3xl leading-tight sm:text-4xl">“Kalimat testimoni dari brand yang pernah bekerja sama ditaruh di sini.”</p>
          <footer className="mt-2 text-sm text-redup">Nama, jabatan, brand · ganti dengan testimoni asli</footer>
        </blockquote>
      </section>
    </>
  )
}
