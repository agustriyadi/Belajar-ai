import { proyek, kategori } from '../data/proyek.js'

// Laci arsip: map berdiri bertumpuk, tab warna per kategori. Map ditarik ke atas saat disentuh.
export default function LaciArsip({ buka }) {
  const isi = proyek.slice(0, 5)
  return (
    <div className="mx-auto w-full max-w-md">
      <div className="relative pt-4">
        {isi.map((p, i) => (
          <button key={p.id} onClick={() => buka(p.id)}
            className="group relative block w-full text-left motion-safe:transition-transform motion-safe:duration-300 hover:-translate-y-4 focus-visible:-translate-y-4"
            style={{ marginTop: i ? -64 : 0, zIndex: i + 1 }} aria-label={`Buka map ${p.judul}`}>
            <span className={`relative ml-[var(--x)] inline-block rounded-t-lg px-3 pb-1 pt-1.5 text-xs font-semibold text-white ${kategori[p.kategori]}`}
              style={{ '--x': `${8 + i * 16}%` }}>{p.kategori}</span>
            <span className="block rounded-lg rounded-tl-none border border-manila-tua bg-manila px-4 pb-14 pt-3 shadow-[0_-6px_14px_-10px_rgba(0,0,0,.4)]">
              <span className="font-judul text-lg">{p.judul}</span>
              <span className="ml-2 font-ketik text-sm text-redup">{p.tahun}</span>
            </span>
          </button>
        ))}
        <div className="relative z-10 -mt-10 rounded-xl bg-kayu px-6 pb-6 pt-5 shadow-[0_20px_30px_-20px_rgba(0,0,0,.6)]">
          <div className="mx-auto w-44 rounded border-2 border-[#C9B79C] bg-[#F6EFE1] py-1.5 text-center font-ketik text-sm">Arsip 2024–2026</div>
          <div className="mx-auto mt-3 h-3 w-24 rounded-full bg-[#3E2C1E]" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}
