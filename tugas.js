// Kegiatan kota: tempat ramai yang berganti tiap hari, order obat dan titipan belanja, belanja di mal, dan jejak tambahan.
BAJU.push({ id: 'distro', n: 'Hudi distro', p: 55000, lg: '#2b2d31', cl: '#5f7488', sp: '#f4f1ea', panjang: 1, d: 'Hudi hitam gaya distro Bandung.' }, { id: 'rajut', n: 'Rajut Binong', p: 60000, lg: '#b04f38', cl: '#d9c7a2', sp: '#7a4a2c', panjang: 1, d: 'Sweter rajutan bergaris, hangat untuk malam Dago.' });
const VIRAL = ['merak', 'jando', 'square', 'bacimut', 'hartono', 'bagelicious', 'taichan', 'macan', 'buburdpr', 'kentang', 'rochi', 'natuna', 'drunk', 'maranggi', 'abongulung', 'cantel', 'djaya', 'madalangu', 'harja', 'bonbake', 'tamim', 'umbira', 'ant', 'lemak', 'sejoli', 'moms', 'jalajiva', 'bask', 'tsukamie'].filter(i => KUL.some(k => k.id === i));
const MAL = WIS.filter(w => w.t === 'Belanja'), viral = () => KUL.find(k => k.id === VIRAL[(S.hari * 7 + 3) % VIRAL.length]), antarN = k => (S.antar || {})[k] || 0;
JEJAK.push(
  { id: 'kapundung', n: 'Susur Ci Kapundung', d: 'Ikuti sungai yang membelah kota, dari curug di utara sampai jalan lingkar di selatan.', p: [[...W_('curug').slice(0, 3), 'Sungai ini datang dari pegunungan di utara Lembang. Di Dago atas ia jatuh menjadi curug kecil sebelum masuk kota.'], [...W_('teras').slice(0, 3), 'Di Jalan Siliwangi tepian sungainya dibuka jadi ruang duduk warga, tepat di seberang hutan kota.'], ['Kolong Pasupati', -487, -813, 'Jalan layang Pasupati menyeberangi lembah sungai ini. Di bawahnya kampung Tamansari berdiri rapat di dua sisi.'], ['Viaduct', -411, 866, 'Di sini rel kereta, jalan, dan sungai bersilangan bertumpuk.'], [...W_('riverspot').slice(0, 3), 'Di samping Gedung Merdeka sungai lewat di pusat kota lama. Asia Afrika menyeberanginya lewat jembatan pendek.'], ['Jembatan Soekarno-Hatta', 1198, 4725, 'Dari jalan lingkar selatan ini sungai terus mengalir ke Citarum. Kamu sudah menyusuri kota dari hulu ke hilir.']] },
  { id: 'mal', n: 'Keliling Mal', d: `Kunjungi 15 dari ${MAL.length} pusat belanja dan sentra di Bandung.`, tot: 15, h: () => MAL.filter(w => S.wis.includes(w.id)).length },
  { id: 'viral', n: 'Berburu Viral', d: `Cicipi 12 dari ${VIRAL.length} tempat makan yang sedang ramai.`, tot: 12, h: () => VIRAL.filter(i => S.kul.includes(i)).length },
  { id: 'kurir', n: 'Kurir Sehat', d: 'Antarkan 8 pesanan obat dari rumah sakit ke rumah pasien.', tot: 8, h: () => antarN('obat') });
HARIAN.push(['b', 1, 'Belanja di 1 mal atau sentra'], ['v', 1, 'Makan di tempat ramai hari ini'], ['r', 1, 'Antar 1 obat atau titipan']);
Object.assign(JENISORDER, { obat: 'Antar obat', titip: 'Titip belanja' });
const mal_buka = () => pukulAntara(10, 21.5), sekitar = (l, r) => l.filter(q => dist(q.x, q.z, P.x, P.z) < r);
// jenis order tambahan: titik jemput di rumah sakit atau mal yang sungguh ada di sekitar pemain
function orderKota(k) { const l = sekitar(k === 'obat' ? SEHAT : MAL, 2600), q = l.length && one_(l); if (!q) return null; return { a: { ...near2(q.x, q.z), n: q.n }, t: k === 'obat' ? 'Obat dari ' + q.n : 'Titipan dari ' + q.n }; }
// tujuan penumpang mengikuti jam: siang menjenguk ke rumah sakit, sore ke mal
function tujuanJam(a) { const l = pukulAntara(10, 13) || pukulAntara(16, 19) ? [...SEHAT, ...MAL] : mal_buka() ? MAL : null; if (!l || R0() > .4) return null; const c = l.filter(q => { const d = dist(q.x, q.z, a.x, a.z); return d > 500 && d < 4200; }); return c.length ? one_(c) : null; }
// dipanggil setiap ada kejadian
function tugasKota(j, id) {
  if (j === 'order' && (id === 'obat' || id === 'titip')) { S.hr.r = (S.hr.r || 0) + 1; (S.antar || (S.antar = {}))[id] = antarN(id) + 1; }
  if (j === 'makan' && id === viral().id) { S.hr.v = 1; if (S.vr !== S.hari) { S.vr = S.hari; S.boost = 6; antre.push(() => earn(20000, 'Ulasan tempat ramai dibayar')); } }
  for (const q of JEJAK) if (q.h && q.id !== 'malam' && q.h() >= q.tot && !S.jjs.includes(q.id) && !antre.some(f => f.j === q.id)) { const f = () => jejakTamat(q); f.j = q.id; antre.push(f); }
}
function belanja(w) {
  if (!mal_buka()) return dialog(`<h2>${esc(w.n)}</h2><p>Tokonya buka pukul 10.00 sampai 21.30. Sekarang masih tutup.</p>`, [{ t: 'Nanti kembali' }]);
  const l = BAJU.filter(b => !b.s && !S.lemari.includes(b.id)).reverse().slice(0, 4), h = b => Math.round(b.p * .8 / 1000) * 1000, sudah = () => { save(); hud(); kejadian('belanja', w.id); };
  dialog(`<h2>Belanja di ${esc(w.n)}</h2><p>Uangmu ${rp(S.money)}. Baju di sini 20% lebih murah daripada di Kartu Warga.</p>${l.length ? '' : '<p>Semua baju sudah ada di lemarimu.</p>'}`, [...l.map(b => ({ t: `${b.n}, ${rp(h(b))}`, f: () => { if (S.money < h(b)) return toast(`Uang kurang ${rp(h(b) - S.money)}.`); S.money -= h(b); S.lemari.push(b.id); S.baju = b.id; setMe(); cheer(); jingle(); sudah(); toast(b.n + ' dibeli dan langsung dipakai.'); } })),
    { t: `Makan di pujasera, ${rp(18000)}`, f: () => { if (S.money < 18000) return toast('Uang belum cukup.'); S.money -= 18000; S.energy = 100; S.boost = Math.max(S.boost, 2); cheer(); sudah(); toast('Kenyang. Tenaga penuh, upah dua order berikutnya naik 15%.'); } }, { t: 'Lihat-lihat saja', off: 1 }]);
}
const ramaiHTML = () => { const k = viral(), ok = S.vr === S.hari; return `<h3>Ramai hari ini</h3><div class="grid lebar"><button id="kevir" class="${ok ? '' : 'no'}">${esc(k.n)}<small>${esc(k.m)}, ${rp(k.p)}, ${km(dist(k.x, k.z, P.x, P.z))} dari sini</small><small><b>${ok ? 'Sudah diulas' : `Makan di sini hari ini: dibayar ${rp(20000)}, upah enam order naik 15%`}</b></small></button></div>`; };
function keViral() { const k = viral(); S.nav = { n: k.n, x: k.x, z: k.z }; rtT = 0; save(); bookOff(); toast('Jalur dibuat ke ' + k.n + '.'); }
