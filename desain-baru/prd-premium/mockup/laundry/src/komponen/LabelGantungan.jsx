import { rupiah } from '../lib/wa.js'

// Label harga berbentuk gantungan baju, sedikit miring.
export default function LabelGantungan({ nama, lama, harga, kilat, miring = 0 }) {
  return (
    <div className="flex flex-col items-center" style={{ transform: `rotate(${miring}deg)` }}>
      <svg viewBox="0 0 120 44" className="w-28 text-nila" aria-hidden="true">
        <path d="M60 4a8 8 0 1 1 8 8c-4 0-8 3-8 7v3M60 22 8 40h104z" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
      <div className={`-mt-1 w-full rounded-2xl px-4 py-4 text-center ${kilat ? 'bg-lemon' : 'bg-white'} shadow-[0_10px_24px_-18px_rgba(36,48,122,.6)]`}>
        <p className="font-judul text-[15px] font-bold leading-tight">{nama}</p>
        <p className="mt-1 text-sm text-redup">{lama}</p>
        <p className="mt-2 font-judul text-2xl font-extrabold text-nila">{rupiah(harga)}<span className="text-sm font-medium text-redup">/kg</span></p>
      </div>
    </div>
  )
}
