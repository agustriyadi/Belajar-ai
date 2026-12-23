import { useLayar } from './lib/hash.js'
import { useSimpan } from './lib/simpan.js'
import { pemilik } from './data/proyek.js'
import Beranda from './layar/Beranda.jsx'
import Proyek from './layar/Proyek.jsx'
import Detail from './layar/Detail.jsx'
import Cv from './layar/Cv.jsx'
import Kontak from './layar/Kontak.jsx'

const layarnya = { beranda: Beranda, proyek: Proyek, detail: Detail, cv: Cv, kontak: Kontak }
const menu = [['beranda', 'Beranda'], ['proyek', 'Proyek'], ['cv', 'CV'], ['kontak', 'Kontak']]

export default function App() {
  const layar = useLayar(Object.keys(layarnya))
  const [terpilih, setTerpilih] = useSimpan('proyek-terpilih', 'pasar-ikan')
  const buka = (id) => { setTerpilih(id); window.location.hash = 'detail' }
  const Layar = layarnya[layar]
  return (
    <div className="min-h-screen">
      <header className="border-b border-garis bg-latar">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <a href="#beranda" className="font-judul text-xl">Arsip <span className="italic">Nadia</span></a>
          <nav className="flex gap-1" aria-label="Menu">
            {menu.map(([id, l]) => (
              <a key={id} href={`#${id}`} aria-current={layar === id || (id === 'proyek' && layar === 'detail') ? 'page' : undefined}
                className={`rounded-t-lg px-3 py-2 text-[15px] font-semibold ${layar === id || (id === 'proyek' && layar === 'detail') ? 'bg-manila' : 'hover:bg-manila/50'}`}>{l}</a>
            ))}
          </nav>
        </div>
      </header>
      <main><Layar buka={buka} terpilih={terpilih} /></main>
      <footer className="mt-16 border-t border-garis">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-4 py-8 text-sm text-redup">
          <p>{pemilik.nama} · {pemilik.jurusan}</p>
          <p>Konsep desain, nama fiktif · catatanai</p>
        </div>
      </footer>
    </div>
  )
}
