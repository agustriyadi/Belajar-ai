import { useEffect, useState } from 'react'

// Isi form tetap ada walau halaman dimuat ulang oleh pratinjau Claude.
// Di website biasa, bagian ini tidak melakukan apa-apa.
const hot = typeof window !== 'undefined' ? window.claude?.hot : undefined
const isi = {}

export function useSimpan(kunci, bawaan) {
  const awal = window.__awal?.[kunci]
  const [nilai, setNilai] = useState(awal === undefined ? bawaan : awal)
  useEffect(() => {
    isi[kunci] = nilai
    hot?.snapshot?.(() => isi)
  }, [kunci, nilai])
  return [nilai, setNilai]
}
