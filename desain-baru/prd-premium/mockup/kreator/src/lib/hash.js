import { useEffect, useState } from 'react'

// Pindah layar lewat hash (#harga, #lacak). Jalan di hosting statis tanpa pengaturan.
export function useLayar(daftar, awal = 'beranda') {
  const baca = () => {
    const h = window.location.hash.replace('#', '')
    return daftar.includes(h) ? h : awal
  }
  const [layar, setLayar] = useState(baca)
  useEffect(() => {
    const ubah = () => { setLayar(baca()); window.scrollTo({ top: 0 }) }
    window.addEventListener('hashchange', ubah)
    return () => window.removeEventListener('hashchange', ubah)
  }, [])
  return layar
}
