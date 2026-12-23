import { tahap } from '../data/nota.js'

const busur = (cx, cy, r, a1, a2) => {
  const p = (a) => [cx + r * Math.cos((a - 90) * Math.PI / 180), cy + r * Math.sin((a - 90) * Math.PI / 180)]
  const [x1, y1] = p(a1), [x2, y2] = p(a2)
  return `M${x1} ${y1} A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${x2} ${y2}`
}

// Drum mesin cuci: 5 ruas di lingkar luar = 5 tahap cucian.
export default function DrumStatus({ aktif = null, ukuran = 260 }) {
  const ada = aktif !== null
  return (
    <figure className="relative mx-auto" style={{ width: ukuran, maxWidth: '100%' }}>
      <svg viewBox="0 0 260 260" className="w-full h-auto" role="img"
        aria-label={ada ? `Tahap saat ini: ${tahap[aktif]}` : 'Masukkan nomor nota untuk melihat tahap'}>
        {tahap.map((t, i) => (
          <path key={t} d={busur(130, 130, 118, i * 72 + 4, i * 72 + 68)} fill="none" strokeWidth="14" strokeLinecap="round"
            className={ada && i <= aktif ? 'stroke-nila' : 'stroke-garis'} />
        ))}
        <circle cx="130" cy="130" r="96" className="fill-white stroke-garis" strokeWidth="2" />
        <circle cx="130" cy="130" r="74" className="fill-sabun stroke-nila" strokeWidth="6" />
        <g key={aktif ?? 'kosong'} style={{ transformOrigin: '130px 130px' }}
          className={ada ? 'motion-safe:animate-[putar_1.6s_cubic-bezier(.2,.7,.2,1)_1]' : ''}>
          <path d="M92 122c10-14 30-16 40-4s26 10 34-2c4 14-6 30-22 30-12 0-14-10-26-8s-22 0-26-16z" className="fill-nila/25" />
          <path d="M104 160c8-8 20-6 28 0s20 6 26-2c0 12-12 20-26 18s-22-6-28-16z" className="fill-lemon" />
          <circle cx="112" cy="104" r="6" className="fill-white/90" />
          <circle cx="152" cy="150" r="4" className="fill-white/90" />
        </g>
        <path d="M78 96a64 64 0 0 1 40-30" className="stroke-white" strokeWidth="6" strokeLinecap="round" fill="none" opacity=".8" />
      </svg>
      <figcaption className="absolute inset-x-0 bottom-[-8px] text-center">
        <span className="inline-block rounded-full bg-nila px-4 py-1.5 font-judul text-sm font-bold text-white">
          {ada ? `${aktif + 1}/5 · ${tahap[aktif]}` : 'Belum ada nota'}
        </span>
      </figcaption>
      {ada && [0, 1, 2].map((i) => (
        <span key={`${aktif}-${i}`} aria-hidden="true"
          className="absolute size-3 rounded-full border-2 border-nila/40 bg-white motion-safe:animate-[gelembung_1.8s_ease-out_1_both] motion-reduce:hidden"
          style={{ left: `${38 + i * 12}%`, top: '30%', animationDelay: `${0.9 + i * 0.25}s` }} />
      ))}
    </figure>
  )
}
