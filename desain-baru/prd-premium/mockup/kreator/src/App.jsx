import { useLayar } from './lib/hash.js'
import { profil, kontak } from './data/akun.js'
import Sampul from './layar/Sampul.jsx'
import Penonton from './layar/Penonton.jsx'
import Karya from './layar/Karya.jsx'
import Tarif from './layar/Tarif.jsx'
import Kontak from './layar/Kontak.jsx'

const layarnya = { beranda: Sampul, penonton: Penonton, karya: Karya, tarif: Tarif, kontak: Kontak }
const menu = [['beranda', 'Sampul'], ['penonton', 'Penonton'], ['karya', 'Karya'], ['tarif', 'Tarif'], ['kontak', 'Kontak']]

export default function App() {
  const layar = useLayar(Object.keys(layarnya))
  const Layar = layarnya[layar]
  return (
    <div className="min-h-screen">
      <header className="border-b-2 border-hitam">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3">
          <a href="#beranda" className="font-judul text-3xl leading-none">Raka <span className="italic">Bercerita</span></a>
          <nav className="flex gap-1 overflow-x-auto" aria-label="Menu">
            {menu.map(([id, l]) => (
              <a key={id} href={`#${id}`} aria-current={layar === id ? 'page' : undefined}
                className={`shrink-0 px-3 py-2 text-[15px] font-semibold ${layar === id ? 'text-merah underline decoration-2 underline-offset-8' : 'hover:text-merah'}`}>{l}</a>
            ))}
          </nav>
        </div>
      </header>
      <main><Layar /></main>
      <footer className="mt-16 bg-hitam text-kertas">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6 px-4 py-10">
          <div>
            <p className="font-judul text-4xl">{profil.nama}</p>
            <p className="mt-1 text-sm text-kertas/75">{profil.ceruk}</p>
          </div>
          <p className="text-sm text-kertas/80">{kontak.email}<br />{kontak.wa}</p>
        </div>
        <p className="border-t border-kertas/15 py-4 text-center text-xs text-kertas/60">Konsep desain, kreator fiktif · catatanai</p>
      </footer>
    </div>
  )
}
