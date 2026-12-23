// Tautan WhatsApp berisi pesan terisi. Ganti NOMOR dengan nomor usaha (format 62...).
export const NOMOR = ''
export const tautanWa = (pesan) =>
  `https://wa.me/${NOMOR}?text=${encodeURIComponent(pesan)}`

export const rupiah = (n) => 'Rp' + Math.round(n).toLocaleString('id-ID')
