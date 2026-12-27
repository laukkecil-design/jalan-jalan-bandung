// Tantangan kilat di sela perjalanan, bonus menyelip tipis, dan hadiah sampai tujuan. Semuanya otomatis dan boleh diabaikan.
const TK = { on: null, jeda: 25, lalu: '', deret: 0, ny: 0, nyT: 0, nyK: 0, tuju: null, hit: 0 };
const bebasTK = () => mode === 'play' && (S.kisah > 0 || S.main > 70) && !KS.on && !LB.on && !P.ob && !P.dalam && !P.riding && !TUMPANG && !ORD.cur && !S.trip && !S.nav && !V.top && bintang() < 1 && P.y < 1.5 && P.ride?.k !== 'heli';
const TKJ = {
  koin: () => { const l = KO.l.filter(k => dist(k[0], k[1], P.x, P.z) < 110); if (l.length < 5) return null; return { n: 'Ambil 5 koin', u: 'koin', tot: 5, a: S.koin, lim: 50, h: 6000, x: 25, isi: o => S.koin - o.a, g: () => { let b = null, bd = 1e9; for (const k of KO.l) { const d = dist(k[0], k[1], P.x, P.z); if (d < bd) { bd = d; b = k; } } return b; } }; },
  tempat: () => {
    const r = P.ride ? [160, 1000] : [70, 380]; let b = null, bd = 1e9; for (const [l, s] of [[PLACES, S.stamps], [WIS, S.wis], [KUL, S.kul]]) for (const w of l) { if (s.includes(w.id)) continue; const d = dist(w.x, w.z, P.x, P.z); if (d > r[0] && d < r[1] && d < bd) { bd = d; b = w; } } if (!b) return null;
    const w = gps(P.x, P.z, b.x, b.z, !!P.ride); if (!w || w.len > r[1] * 1.9) return null; return { n: 'Sampai di ' + b.n, u: 'meter lagi', p: [b.x, b.z, w.end], lim: Math.round(w.len / (P.ride ? 6.5 : 3) + 20), h: Math.round((5000 + w.len * (P.ride ? 6 : 18)) / 500) * 500, x: 30, jarak: 1, isi: () => 0, g: () => [b.x, b.z] };
  },
  mulus: () => P.ride && P.v > 3 ? { n: 'Melaju 500 m tanpa benturan', u: 'meter', tot: 500, lim: 110, h: 9000, x: 25, m: 0, isi: o => o.m, g: () => null } : null,
  nyaris: () => P.ride && P.v > 3 && cars.filter(c => !c.off && dist(c.x, c.z, P.x, P.z) < 130).length > 7 ? { n: 'Selip 3 kendaraan dari dekat', u: 'kali selip', tot: 3, a: S.stat.nyaris || 0, lim: 75, h: 10000, x: 30, isi: o => (S.stat.nyaris || 0) - o.a, g: () => null } : null
};
function mulaiKilat() { const l = Object.keys(TKJ).filter(k => k !== TK.lalu).sort(() => R0() - .5); for (const k of l) { const o = TKJ[k](); if (!o) continue; o.k = k; if (ATUR.santai) o.lim = Math.round(o.lim * 1.7); o.sisa = o.lim; TK.on = o; TK.lalu = k; rtT = 0; tone(620, .09, 'triangle', .07); setTimeout(() => tone(930, .12, 'triangle', .07), 110); return true; } return false; }
function akhirKilat(ok) {
  const o = TK.on; TK.on = null; rtT = 0; way = null; $('lomba').hidden = true; if (!ok) { TK.deret = 0; TK.jeda = 55; return; }
  TK.deret++; const kali = 1 + Math.min(4, TK.deret - 1) * .25, u = Math.round(o.h * kali / 500) * 500; S.money += u; naikXp(Math.round(o.x * kali)); catat('kilat'); audio(); if (A.ctx) jingle(); cheer(); spanduk('KILAT!', `${rp(u)}${TK.deret > 1 ? `, beruntun ${TK.deret} kali` : ''}`, '#7fe0a0', 2000); TK.jeda = 24; save(); hud();
}
const kilatGoal = () => { const o = TK.on; if (!o) return null; const g = o.g(); return { n: o.n, s: `Tantangan kilat, ${rp(o.h)}`, x: g ? g[0] : null, z: g ? g[1] : null }; };
// menyelip tipis: badan kendaraan lain lewat kurang dari 0,9 m di samping tanpa bersentuhan
function selipTipis(dt) {
  if (TK.nyT > 0) TK.nyT -= dt; if (!P.ride || P.ride.k === 'heli' || Math.abs(P.v) < 6 || P.ob) return; const lb = P.ride.hw || (P.ride.k === 'car' ? .85 : .38), sn = Math.sin(P.yaw), cs = Math.cos(P.yaw);
  for (const c of cars) { if (c.off || Math.abs(c.y - P.y) > 2) continue; const a = c.x - P.x, b = c.z - P.z; if (Math.abs(a) + Math.abs(b) > 13) { c.dkt = 0; continue; } const f = a * sn + b * cs, s = Math.abs(a * cs - b * sn), sela = s - lb - SEPARUH(c), pj = SETENGAH(c) + .8; if (Math.abs(f) < pj && sela < .9 && sela > -.05) { if (!c.dkt) c.dkt = 1; } else if (c.dkt === 1 && f < -pj) { c.dkt = 0; if (TK.nyT <= 0 && performance.now() - TK.hit > 1500) { TK.nyT = .9; TK.nyK = performance.now() - TK.ny < 5000 ? TK.nyK + 1 : 1; TK.ny = performance.now(); catat('nyaris'); naikXp(Math.min(6, 1 + TK.nyK)); tone(700 + Math.min(6, TK.nyK) * 90, .08, 'triangle', .06); pesanKecil(TK.nyK > 1 ? `Selip tipis ${TK.nyK}×` : 'Selip tipis'); } } else if (c.dkt === 1 && sela <= -.05) c.dkt = 2; }
}
// jalan yang pertama kali dilewati: XP kecil, uang tiap sepuluh jalan
const JB = { t: 0, l: null, s: null, n: '' };
const kodeJalan = n => { let h = 7; for (let i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) % 1679616; return h.toString(36); };
function pesanKecil(t, lama) { const e = $('selip'); e.textContent = t; e.style.animationDuration = (lama || 1) + 's'; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); }
// cuci mata: tempat terkenal yang pertama kali terlihat dari dekat, juga dari jendela angkot dan bus
const CM = { t: 2, l: null, s: null };
function cuciMata(dt) {
  if ((CM.t -= dt) > 0) return; CM.t = 1.1; if (P.ob || P.dalam || P.lo || mode !== 'play' || KS.on) return; if (CM.l !== S) { CM.l = S; CM.s = new Set(S.lht || (S.lht = [])); }
  let q = null, qd = TUMPANG || P.ride ? 60 : 45; for (const p of tempatKe()) { const d = Math.abs(p.x - P.x) + Math.abs(p.z - P.z) > 90 ? 99 : dist(p.x, p.z, P.x, P.z); if (d < qd && !CM.s.has(kodeJalan(p.n))) { qd = d; q = p; } } if (!q) return;
  const k = kodeJalan(q.n); CM.s.add(k); S.lht.push(k); const n = S.lht.length; naikXp(4); CM.t = 3; tone(590, .07, 'triangle', .05); tone(880, .12, 'triangle', .05); pesanKecil(q.n, 2.4); if (n % 10 === 0) { S.money += 15000; setTimeout(() => pesanKecil(`${n} tempat terlihat, ${rp(15000)}`, 2.4), 2500); hud(); }
}
function jalanBaru(dt) {
  if ((JB.t -= dt) > 0) return; JB.t = .7; if (P.ob || P.dalam || P.lo || P.ride?.k === 'heli' || mode !== 'play') return; const e = nearEdge(P.x, P.z, e => e.n && !!e.up === P.y > 1.5); if (!e || e.d > e.e.w / 2 + 3.5 || e.e.n === JB.n) return; JB.n = e.e.n;
  if (JB.l !== S) { JB.l = S; JB.s = new Set(S.jln || (S.jln = [])); } const k = kodeJalan(e.e.n); if (JB.s.has(k)) return; JB.s.add(k); S.jln.push(k); const n = S.jln.length; naikXp(3); if (n % 10 === 0) { S.money += 10000; tone(660, .1, 'triangle', .06); tone(990, .2, 'triangle', .06); pesanKecil(`${n} jalan dijelajahi, ${rp(10000)}`); hud(); } else pesanKecil('Jalan baru');
}
function tantangKilat(dt) {
  selipTipis(dt); jalanBaru(dt); cuciMata(dt); // hadiah sampai di tujuan yang dipilih pemain
  const n = S.nav || S.trip; if (n && TK.tuju?.o !== n) TK.tuju = { o: n, L: dist(n.x, n.z, P.x, P.z), x: n.x, z: n.z }; else if (!n && TK.tuju) { const t = TK.tuju; TK.tuju = null; if (t.L > 220 && dist(t.x, t.z, P.x, P.z) < 45 && !TUMPANG) { const x = Math.round(clamp(t.L / 45, 8, 60)); naikXp(x); S.money += x * 200; hud(); } }
  if (!TK.on) { if (bebasTK()) { if ((TK.jeda -= dt) < 0) TK.jeda = mulaiKilat() ? 30 : 6; } return; }
  const o = TK.on; if (!bebasTK() && mode === 'play') return akhirKilat(0); if (mode !== 'play') return; o.sisa -= dt; if (o.k === 'mulus') o.m += Math.max(0, P.v) * dt;
  if (o.jarak ? dist(o.p[0], o.p[1], P.x, P.z) < 13 || dist(o.p[2][0], o.p[2][1], P.x, P.z) < 7 : o.isi(o) >= o.tot) return akhirKilat(1); if (o.sisa < 0) return akhirKilat(0);
  if ((TK.hudT = (TK.hudT || 0) - dt) < 0) { TK.hudT = .2; const e = $('lomba'); e.hidden = false; e.innerHTML = o.jarak ? `<span>Kilat</span><b>${mmss(o.sisa)}</b>` : `<b>${Math.floor(o.isi(o))}<small>/${o.tot}</small></b><span>${o.u}</span><span>${mmss(o.sisa)}</span>`; }
}
const crashAsliK = crash; crash = function (a, b) { TK.hit = performance.now(); TK.nyK = 0; if (TK.on?.k === 'mulus') TK.on.m = 0; return crashAsliK(a, b); };
