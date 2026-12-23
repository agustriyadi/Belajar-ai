import { useEffect, useState } from 'react'

const tulis = (n, f) => f === '%' ? n.toLocaleString('id-ID', { maximumFractionDigits: 1 }) + '%'
  : (n / 1000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' rb'

// Angka besar yang menghitung naik sekali saat tampil.
export default function AngkaUtama({ label, nilai, format, terang = false }) {
  const diam = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [n, setN] = useState(diam ? nilai : 0)
  useEffect(() => {
    if (diam) return
    let id, mulai
    const jalan = (t) => {
      mulai ??= t
      const p = Math.min((t - mulai) / 1200, 1)
      setN(nilai * (1 - (1 - p) ** 3))
      if (p < 1) id = requestAnimationFrame(jalan)
    }
    id = requestAnimationFrame(jalan)
    return () => cancelAnimationFrame(id)
  }, [nilai])
  return (
    <div>
      <p className={`font-judul text-[56px] leading-none sm:text-[72px] ${terang ? 'text-kertas' : 'text-hitam'}`}>{tulis(n, format)}</p>
      <p className={`mt-1 text-sm font-semibold ${terang ? 'text-kertas/80' : 'text-redup'}`}>{label}</p>
    </div>
  )
}
