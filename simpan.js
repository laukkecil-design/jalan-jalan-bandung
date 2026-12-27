// Simpanan: tiga slot otomatis, kode cadangan, dan setelan permainan.
const SLOT = n => n > 1 ? 'jalan-bandung-1-s' + n : 'jalan-bandung-1', ATUR = { slot: 1, santai: 0, radio: 1, vol: .8, jarak: 0, teks: 0, pegang: 0, oto: 0, fps: 0, adem: null };
try { Object.assign(ATUR, JSON.parse(localStorage.getItem('jalan-bandung-atur') || '{}')); } catch (e) { }
const simpanAtur = () => { try { localStorage.setItem('jalan-bandung-atur', JSON.stringify(ATUR)); } catch (e) { } };
const BARU = () => ({ xp: 0, hp: 100, kisah: 0, bis: {}, kas: 0, kasT: 0, lenc: [], rek: {}, obby: {}, emas: [], topi: [], topiku: '', main: 0, koin: 0, lolos: 0, tangkap: 0, itb: {}, harian: { d: '', n: 0 }, stat: {}, veh0: 'skuter' });
let simpanGagal = 0; const bisaSimpan = (() => { try { localStorage.setItem('jalan-bandung-uji', '1'); localStorage.removeItem('jalan-bandung-uji'); return true; } catch (e) { return false; } })();
// salinan kedua di IndexedDB: penulisan 'strict' langsung sampai ke disk, jadi tetap ada walaupun aplikasi dimatikan paksa sesaat setelah menyimpan
const DISK = { db: null, sibuk: 0, antre: {}, foto: {} };
DISK.buka = new Promise(r => { try { const q = indexedDB.open('jalan-bandung', 1); q.onupgradeneeded = () => q.result.createObjectStore('simpan'); q.onsuccess = () => { DISK.db = q.result; DISK.db.onversionchange = () => { DISK.db.close(); DISK.db = null; }; r(1); }; q.onerror = q.onblocked = () => r(0); } catch (e) { r(0); } });
function tulisDisk(n, t, isi) {
  DISK.antre[n] = { t, isi }; if (DISK.sibuk || !DISK.db) return;
  try { const x = DISK.db.transaction('simpan', 'readwrite', { durability: 'strict' }), o = x.objectStore('simpan'); for (const k in DISK.antre) o.put(DISK.antre[k], k); DISK.antre = {}; DISK.sibuk = 1; x.oncomplete = x.onerror = x.onabort = () => { DISK.sibuk = 0; const k = Object.keys(DISK.antre)[0]; if (k) tulisDisk(k, DISK.antre[k].t, DISK.antre[k].isi); }; } catch (e) { DISK.sibuk = 0; }
}
// gambar album besar, jadi hanya ditulis saat isinya berubah
function tulisFoto(n, s) { const m = {}; let c = n + ''; for (const f in s.photos || {}) if (s.photos[f].img) { m[f] = s.photos[f].img; c += f + m[f].length + m[f].slice(-24); } if (DISK.foto[n] === c) return; DISK.foto[n] = c; tulisDisk('f' + n, s.t, JSON.stringify(m)); }
// saat game dibuka: bila salinan di disk lebih baru, salinan itu yang dipakai (foto album diambil dari simpanan biasa)
async function pulihSimpan() {
  if (!await Promise.race([DISK.buka, new Promise(r => setTimeout(() => r(0), 1500))]) || !DISK.db) return;
  const ambil = k => new Promise(r => { try { const q = DISK.db.transaction('simpan').objectStore('simpan').get(k); q.onsuccess = () => r(q.result); q.onerror = () => r(); } catch (e) { r(); } });
  await Promise.race([Promise.all([1, 2, 3].map(async n => {
    const d = await ambil(n + ''), k = SLOT(n); let a = null; try { a = JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { } if (!d || d.t <= (a?.t || 0)) return; const f = await ambil('f' + n);
    try { if (!d.isi) return localStorage.removeItem(k); const o = JSON.parse(d.isi), g = JSON.parse(f?.isi || '{}'); for (const q in o.photos || {}) o.photos[q].img = g[q] || a?.photos?.[q]?.img || ''; try { localStorage.setItem(k, JSON.stringify(o)); } catch (e) { localStorage.setItem(k, d.isi); } } catch (e) { }
  })), new Promise(r => setTimeout(r, 1500))]);
}
function hapusSlot(n) { try { localStorage.removeItem(SLOT(n)); } catch (e) { } delete DISK.foto[n]; tulisDisk(n + '', Date.now(), ''); tulisDisk('f' + n, Date.now(), ''); }
// foto album paling makan tempat: bila penyimpanan penuh, gambar terlama dilepas dan nilainya tetap ada
function tulisSimpan(s, slot = ATUR.slot) {
  s.t = Date.now(); tulisDisk(slot + '', s.t, JSON.stringify(s, (k, v) => k === 'img' ? '' : v)); tulisFoto(slot, s); for (let k = 0; k < 30; k++) { try { localStorage.setItem(SLOT(slot), JSON.stringify(s)); simpanGagal = 0; return true; } catch (e) { const f = Object.values(s.photos || {}).filter(f => f.img); if (!f.length) break; for (const q of f.slice(0, 6)) q.img = ''; } } simpanGagal++; return false;
}
const bacaSlot = n => { try { return fix(JSON.parse(localStorage.getItem(SLOT(n)))); } catch (e) { return null; } };
// kode cadangan: teks yang bisa ditempel di perangkat lain
const kodeSimpan = s => { const q = JSON.parse(JSON.stringify(s)); for (const k in q.photos) q.photos[k].img = ''; return 'BDG1.' + btoa(unescape(encodeURIComponent(JSON.stringify(q)))); };
function bacaKode(t) { try { t = String(t).replace(/\s/g, ''); if (!t.startsWith('BDG1.')) return null; const o = JSON.parse(decodeURIComponent(escape(atob(t.slice(5))))); return sah(fix(o)); } catch (e) { return null; } }
// isi kode datang dari luar permainan: hanya bentuk data yang dikenal yang diterima
function sah(o) {
  if (!o) return null; const A_ = FRESH(), r = {}; const teks = v => typeof v === 'string' && v.length < 200 && !/[<>]/.test(v), cek = (v, d) => { if (d > 6) return false; if (v === null || typeof v === 'number' && isFinite(v) || typeof v === 'boolean') return true; if (typeof v === 'string') return teks(v); if (Array.isArray(v)) return v.length < 2000 && v.every(q => cek(q, d + 1)); return typeof v === 'object' && Object.keys(v).length < 2000 && Object.entries(v).every(([k, q]) => teks(k) && k !== '__proto__' && cek(q, d + 1)); };
  for (const k in A_) { if (!(k in o)) { r[k] = A_[k]; continue; } const v = o[k], a = A_[k]; r[k] = cek(v, 0) && (a === null || v === null || Array.isArray(a) === Array.isArray(v) && typeof a === typeof v) ? v : a; } for (const k of ['money', 'x', 'z', 'yaw', 'xp', 'hp', 'time']) if (typeof r[k] !== 'number') r[k] = A_[k]; if (!VEH.some(v => v.id === r.veh)) r.veh = 'skuter'; if (!BAJU.some(b => b.id === r.baju)) r.baju = 'kaus'; return r;
}
const lamaMain = d => { const m = Math.floor(d / 60); return m < 60 ? m + ' menit' : Math.floor(m / 60) + ' jam ' + m % 60 + ' menit'; };
