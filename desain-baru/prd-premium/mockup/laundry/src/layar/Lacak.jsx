import NotaBerlubang from '../komponen/NotaBerlubang.jsx'

export default function Lacak() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h1 className="font-judul text-4xl font-extrabold text-nila sm:text-5xl">Lacak cucian</h1>
          <p className="mt-3 max-w-md text-[17px] text-redup">Nomor nota ada di kertas atau chat yang kami kirim saat cucian ditimbang. Tahapnya diperbarui tiap kali cucian pindah mesin.</p>
          <ul className="mt-8 space-y-3 text-[15px]">
            <li className="rounded-2xl bg-white p-4"><span className="font-semibold">Siap</span> berarti cucian sudah dilipat dan bisa diambil atau diantar.</li>
            <li className="rounded-2xl bg-white p-4"><span className="font-semibold">Nota hilang?</span> Kirim nama dan tanggal antar lewat WhatsApp, kami carikan.</li>
          </ul>
        </div>
        <NotaBerlubang besar />
      </div>
    </section>
  )
}
