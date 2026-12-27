// Simpanan: tiga slot otomatis, kode cadangan, dan setelan permainan.
const SLOT = n => n > 1 ? 'jalan-bandung-1-s' + n : 'jalan-bandung-1', ATUR = { slot: 1, santai: 0, radio: 1, vol: .8, jarak: 0, teks: 0, kendali: 0, fps: 0, adem: null };
try { Object.assign(ATUR, JSON.parse(localStorage.getItem('jalan-bandung-atur') || '{}')); } catch (e) { }
const simpanAtur = () => { try { localStorage.setItem('jalan-bandung-atur', JSON.stringify(ATUR)); } catch (e) { } };
const BARU = () => ({ xp: 0, hp: 100, kisah: 0, bis: {}, kas: 0, kasT: 0, lenc: [], rek: {}, obby: {}, emas: [], topi: [], topiku: '', main: 0, koin: 0, lolos: 0, tangkap: 0, itb: {}, harian: { d: '', n: 0 }, stat: {}, veh0: 'skuter' });
let simpanGagal = 0; const bisaSimpan = (() => { try { localStorage.setItem('jalan-bandung-uji', '1'); localStorage.removeItem('jalan-bandung-uji'); return true; } catch (e) { return false; } })();
// foto album paling makan tempat: bila penyimpanan penuh, gambar terlama dilepas dan nilainya tetap ada
function tulisSimpan(s, slot = ATUR.slot) {
  s.t = Date.now(); for (let k = 0; k < 30; k++) { try { localStorage.setItem(SLOT(slot), JSON.stringify(s)); simpanGagal = 0; return true; } catch (e) { const f = Object.values(s.photos || {}).filter(f => f.img); if (!f.length) break; for (const q of f.slice(0, 6)) q.img = ''; } } simpanGagal++; return false;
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
