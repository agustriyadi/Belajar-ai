import { useLayar } from './lib/hash.js'
import { kontak } from './data/kontak.js'
import Beranda from './layar/Beranda.jsx'
import Harga from './layar/Harga.jsx'
import AntarJemput from './layar/AntarJemput.jsx'
import Lacak from './layar/Lacak.jsx'
import Langganan from './layar/Langganan.jsx'

const menu = [
  ['beranda', 'Beranda'], ['harga', 'Harga'], ['antar-jemput', 'Antar-jemput'], ['lacak', 'Lacak cucian'], ['langganan', 'Langganan'],
]
const layarnya = { beranda: Beranda, harga: Harga, 'antar-jemput': AntarJemput, lacak: Lacak, langganan: Langganan }

function Logo() {
  return (
    <a href="#beranda" className="flex items-center gap-2 font-judul text-xl font-extrabold text-nila">
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <rect x="3" y="2" width="26" height="28" rx="6" className="fill-nila" />
        <circle cx="16" cy="18" r="8" className="fill-sabun" />
        <path d="M10 18c3-3 6 3 12 0" className="stroke-nila" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <circle cx="9" cy="7" r="1.6" className="fill-lemon" />
      </svg>
      Cuci Bening
    </a>
  )
}

export default function App() {
  const layar = useLayar(Object.keys(layarnya))
  const Layar = layarnya[layar]
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-garis bg-latar/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Logo />
          <nav className="hidden gap-1 md:flex" aria-label="Menu utama">
            {menu.slice(1).map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={layar === id ? 'page' : undefined}
                className={`rounded-full px-4 py-2 text-[15px] font-medium ${layar === id ? 'bg-sabun text-nila' : 'hover:bg-sabun/60'}`}>{label}</a>
            ))}
          </nav>
          <a href="#antar-jemput" className="rounded-full bg-nila px-4 py-2.5 text-sm font-semibold text-white hover:bg-nila-tua">Minta jemput</a>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-2 md:hidden" aria-label="Menu utama">
          {menu.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={layar === id ? 'page' : undefined}
              className={`shrink-0 rounded-full px-3 py-2 text-sm font-medium ${layar === id ? 'bg-nila text-white' : 'bg-white'}`}>{label}</a>
          ))}
        </nav>
      </header>
      <main><Layar /></main>
      <footer className="mt-16 bg-nila text-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-3">
          <div><p className="font-judul text-xl font-extrabold">Cuci Bening</p><p className="mt-2 text-sm text-white/75">Laundry kiloan dan satuan, antar-jemput di dalam kota.</p></div>
          <div className="text-sm"><p className="font-semibold">Jam buka</p><p className="mt-1 text-white/80">{kontak.jam}</p></div>
          <div className="text-sm"><p className="font-semibold">Alamat dan WhatsApp</p><p className="mt-1 text-white/80">{kontak.alamat}<br />{kontak.wa}</p></div>
        </div>
        <p className="border-t border-white/15 py-4 text-center text-xs text-white/60">Konsep desain, usaha fiktif · catatanai</p>
      </footer>
    </div>
  )
}
