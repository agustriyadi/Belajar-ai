// Stempel status, turun saat halaman proyek terbuka.
export default function Stempel({ teks, warna = 'text-tab-merah border-tab-merah' }) {
  return (
    <span className={`inline-block -rotate-8 rounded-md border-[3px] px-3 py-1 font-ketik text-lg font-bold ${warna} motion-safe:animate-[cap_.5s_ease-out_both]`}>
      {teks}
    </span>
  )
}
