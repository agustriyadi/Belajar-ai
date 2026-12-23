#!/usr/bin/env node
// ambil-aset.mjs: cari dan unduh kandidat foto/video bebas lisensi untuk satu desain.
// Sumber: Pexels API dan Pixabay API (resmi). Tanpa pustaka tambahan, butuh Node 22+.
//
// Pakai:
//   node ambil-aset.mjs <kode> [--manifest aset-per-prd.json] [--keluar aset-mentah] [--kandidat 3] [--dry]
// Contoh:
//   node alat/ambil-aset.mjs 15 --kandidat 3
//
// Kunci API (gratis, dibuat sendiri oleh pemilik akun) dibaca dari lingkungan atau file .env.local:
//   PEXELS_API_KEY=...    (pexels.com/api)
//   PIXABAY_API_KEY=...   (pixabay.com/api/docs, setelah masuk akun)
// Jangan simpan kunci di repo. Tambahkan .env.local dan aset-mentah/ ke .gitignore.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opsi = (nama, bawaan) => {
  const i = args.indexOf(`--${nama}`);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : bawaan;
};
const kode = args[0];
const dry = args.includes('--dry');
const manifestPath = opsi('manifest', join(here, 'aset-per-prd.json'));
const keluar = opsi('keluar', 'aset-mentah');
const jumlahKandidat = Number(opsi('kandidat', '3'));
const BATAS_PERMINTAAN = 30; // per jalan; Pexels 200/jam, Pixabay 100/menit

if (!kode || kode.startsWith('--')) {
  console.log('Pakai: node ambil-aset.mjs <kode desain, mis. 15 atau B5> [--kandidat 3] [--dry]');
  process.exit(1);
}

// Baca .env.local sederhana (KUNCI=nilai per baris)
if (existsSync('.env.local')) {
  for (const baris of (await readFile('.env.local', 'utf8')).split('\n')) {
    const m = baris.match(/^\s*([A-Z_]+)\s*=\s*(.+?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}
const PEXELS = process.env.PEXELS_API_KEY;
const PIXABAY = process.env.PIXABAY_API_KEY;
if (!dry && !PEXELS && !PIXABAY) {
  console.error('Tidak ada kunci API. Isi PEXELS_API_KEY dan/atau PIXABAY_API_KEY di .env.local. Pakai --dry untuk melihat rencana saja.');
  process.exit(1);
}

const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
const desain = manifest.desain.find((d) => d.kode.toLowerCase() === kode.toLowerCase());
if (!desain) { console.error(`Kode ${kode} tidak ada di manifest.`); process.exit(1); }
if (!desain.slot.length) { console.log(`${desain.nama}: tidak butuh aset stok. Selesai.`); process.exit(0); }

let permintaan = 0;
const jeda = (ms) => new Promise((r) => setTimeout(r, ms));
async function ambilJson(url, headers = {}) {
  if (permintaan >= BATAS_PERMINTAAN) throw new Error('Batas permintaan per jalan tercapai.');
  permintaan++;
  await jeda(400);
  const res = await fetch(url, { headers });
  if (res.status === 429) throw new Error('Kena batas API (429). Coba lagi nanti.');
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} dari ${new URL(url).host}`);
  return res.json();
}

const KATA_ORANG = /\b(man|woman|men|women|person|people|boy|girl|child|kid|face|portrait|couple)\b/i;
const KATA_AI = /\b(ai generated|ai-generated|generated|midjourney|stable diffusion)\b/i;

async function cariPexels(slot, q) {
  if (!PEXELS) return [];
  const orient = { landscape: 'landscape', portrait: 'portrait', square: 'square' }[slot.orientasi] || '';
  const h = { Authorization: PEXELS };
  if (slot.jenis === 'video') {
    const d = await ambilJson(`https://api.pexels.com/v1/videos/search?query=${encodeURIComponent(q)}&per_page=10&orientation=${orient}`, h);
    return (d.videos || []).filter((v) => v.duration <= 20).map((v) => {
      const mp4 = (v.video_files || []).filter((f) => f.file_type === 'video/mp4' && f.width >= 1280 && f.width <= 1920)
        .sort((a, b) => a.width - b.width)[0];
      return mp4 && {
        sumber: 'pexels', id: String(v.id), jenis: 'video', url_unduh: mp4.link, ekstensi: 'mp4',
        lebar: mp4.width, tinggi: mp4.height, durasi: v.duration, url_halaman: v.url,
        pembuat: v.user?.name, url_pembuat: v.user?.url, poster: v.image, teks: v.url,
        lisensi: 'Pexels License', url_lisensi: 'https://www.pexels.com/license/',
      };
    }).filter(Boolean);
  }
  const d = await ambilJson(`https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=10&orientation=${orient}`, h);
  return (d.photos || []).filter((p) => p.width >= 1600).map((p) => ({
    sumber: 'pexels', id: String(p.id), jenis: 'foto', url_unduh: `${p.src.original}?auto=compress&cs=tinysrgb&w=2400`,
    ekstensi: 'jpg', lebar: p.width, tinggi: p.height, url_halaman: p.url, pembuat: p.photographer,
    url_pembuat: p.photographer_url, warna_rata: p.avg_color, teks: p.alt || '',
    lisensi: 'Pexels License', url_lisensi: 'https://www.pexels.com/license/',
  }));
}

async function cariPixabay(slot, q) {
  if (!PIXABAY) return [];
  const base = `key=${PIXABAY}&q=${encodeURIComponent(q)}&safesearch=true&per_page=10`;
  if (slot.jenis === 'video') {
    const d = await ambilJson(`https://pixabay.com/api/videos/?${base}`);
    return (d.hits || []).filter((v) => v.duration <= 20).map((v) => {
      const f = v.videos?.large?.url ? v.videos.large : v.videos?.medium;
      const ok = f?.url && (slot.orientasi !== 'portrait' ? f.width >= f.height : f.height > f.width);
      return ok && {
        sumber: 'pixabay', id: String(v.id), jenis: 'video', url_unduh: f.url, ekstensi: 'mp4', lebar: f.width,
        tinggi: f.height, durasi: v.duration, url_halaman: v.pageURL, pembuat: v.user,
        url_pembuat: `https://pixabay.com/users/${v.user}-${v.user_id}/`, poster: f.thumbnail, teks: v.tags || '',
        lisensi: 'Pixabay Content License', url_lisensi: 'https://pixabay.com/service/license/',
      };
    }).filter(Boolean);
  }
  const orient = slot.orientasi === 'portrait' ? 'vertical' : slot.orientasi === 'landscape' ? 'horizontal' : 'all';
  const d = await ambilJson(`https://pixabay.com/api/?${base}&image_type=photo&orientation=${orient}&min_width=1600`);
  return (d.hits || []).map((p) => ({
    sumber: 'pixabay', id: String(p.id), jenis: 'foto', url_unduh: p.largeImageURL, ekstensi: 'jpg',
    lebar: p.imageWidth, tinggi: p.imageHeight, url_halaman: p.pageURL, pembuat: p.user,
    url_pembuat: `https://pixabay.com/users/${p.user}-${p.user_id}/`, teks: p.tags || '',
    lisensi: 'Pixabay Content License', url_lisensi: 'https://pixabay.com/service/license/',
  }));
}

const kredit = [];
for (const slot of desain.slot) {
  console.log(`\n[${desain.kode}] slot "${slot.id}" (${slot.jenis}): ${slot.dipakai}`);
  if (dry) { console.log(`  akan mencari: ${slot.q.join(' | ')}`); continue; }
  let kandidat = [];
  for (const q of slot.q) {
    if (kandidat.length >= jumlahKandidat * 2) break;
    try {
      kandidat.push(...(await cariPexels(slot, q)), ...(await cariPixabay(slot, q)));
    } catch (e) { console.warn(`  lewati "${q}": ${e.message}`); }
  }
  const unik = new Map();
  for (const k of kandidat) {
    if (KATA_AI.test(k.teks)) continue;            // tolak gambar buatan AI
    k.cek_orang = KATA_ORANG.test(k.teks);
    if (!slot.orang && k.cek_orang) continue;      // slot tanpa orang
    unik.set(`${k.sumber}-${k.id}`, k);
  }
  const pilih = [...unik.values()].slice(0, jumlahKandidat);
  if (!pilih.length) { console.log('  tidak ada kandidat yang lolos. Pakai foto asli usaha atau latar polos.'); continue; }
  const folder = join(keluar, desain.kode, slot.id);
  await mkdir(folder, { recursive: true });
  for (const k of pilih) {
    const nama = `${slot.id}-${k.sumber}-${k.id}.${k.ekstensi}`;
    const res = await fetch(k.url_unduh);
    if (!res.ok) { console.warn(`  gagal unduh ${nama}`); continue; }
    await writeFile(join(folder, nama), Buffer.from(await res.arrayBuffer()));
    const catatan = {
      file: join(desain.kode, slot.id, nama), desain: desain.nama, slot: slot.id, dipakai_di: slot.dipakai,
      sumber: k.sumber, id: k.id, url_halaman: k.url_halaman, pembuat: k.pembuat, url_pembuat: k.url_pembuat,
      lisensi: k.lisensi, url_lisensi: k.url_lisensi, tanggal_unduh: new Date().toISOString().slice(0, 10),
      lebar: k.lebar, tinggi: k.tinggi, durasi: k.durasi ?? null, warna_rata: k.warna_rata ?? null,
      cek_orang: k.cek_orang, status: 'kandidat', diubah: [],
    };
    kredit.push(catatan);
    console.log(`  + ${nama} (${k.lebar}x${k.tinggi}) oleh ${k.pembuat}`);
  }
}

if (!dry && kredit.length) {
  await mkdir(keluar, { recursive: true });
  const fileKredit = join(keluar, 'kredit.json');
  const lama = existsSync(fileKredit) ? JSON.parse(await readFile(fileKredit, 'utf8')) : [];
  await writeFile(fileKredit, JSON.stringify([...lama, ...kredit], null, 2));
  // Lembar kontak sederhana untuk memilih kandidat
  const kartu = kredit.map((k) => k.file.endsWith('.mp4')
    ? `<figure><video src="${k.file}" muted controls width="320"></video><figcaption>${k.file}<br>${k.pembuat} / ${k.sumber}</figcaption></figure>`
    : `<figure><img src="${k.file}" width="320" loading="lazy" alt=""><figcaption>${k.file}<br>${k.pembuat} / ${k.sumber}</figcaption></figure>`).join('\n');
  await writeFile(join(keluar, `pilih-${desain.kode}.html`),
    `<!doctype html><meta charset="utf-8"><title>Pilih aset ${desain.nama}</title><style>body{font-family:sans-serif;display:flex;flex-wrap:wrap;gap:16px}figure{margin:0;width:320px;font-size:12px}</style>\n${kartu}\n`);
  console.log(`\nSelesai: ${kredit.length} kandidat. Catatan di ${fileKredit}, lembar kontak ${join(keluar, `pilih-${desain.kode}.html`)}. Permintaan API: ${permintaan}.`);
}
