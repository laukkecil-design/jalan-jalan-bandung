// Tidak ada pohon di tengah jalan: batang di badan jalan, di atas aspal, di celah sempit antara dua jalur, atau di ujung sudut simpang tidak ditanam.
// Yang tetap: pembatas lebar jalan besar (Pasteur dan sejenisnya) yang aslinya memang berpohon. Disaring paling akhir, jadi berlaku untuk pohon dari sumber mana pun.
const MEDIANPOHON = /Pasteur|Djunjunan|Surapati|Mustof|Nasution|Amir Machmud|Wastukancana|Sutami|Rajawali/i;
function diBidangAspal(x, z) { const i = Math.floor(x / CS), j = Math.floor(z / CS); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const q = CELLS[(i + a) + ',' + (j + b)]; if (!q || !q.a) continue; const X = (x - (i + a) * CS) * 10, Z = (z - (j + b) * CS) * 10; for (const r of q.a) { let on = false; for (const h of r) if (inRing(h, X, Z)) on = !on; if (on) return true; } } return false; }
function pohonTengah(x, z) {
  { const d = deckAt(x, z, 0, 2.6); if (d && d.h > .8 && d.h < 16) return true; } // pucuknya akan menembus lantai jalan layang
  if (diBadan(x, z, .12) || diPemisah(x, z, .1) || GANG.di(x, z, 0) || LORONG.di(x, z, 0)) return true; if (diBidangAspal(x, z)) return true; if (!diBadan(x, z, 6)) return false;
  let g = 99; for (let k = 0; k < 4; k++) { const c = Math.cos(k * PI / 4), s = Math.sin(k * PI / 4); let A = 0, B = 0; for (let r = .5; r < 6 && !(A && B); r += .5) { if (!A && diBadan(x + c * r, z + s * r, 0)) A = r; if (!B && diBadan(x - c * r, z - s * r, 0)) B = r; } if (A && B) g = Math.min(g, A + B); } if (g > 98) return false;
  const e = nearEdge(x, z); return !(e && e.e.c <= 1 && e.e.ow && g >= 3.5 && MEDIANPOHON.test(e.e.n || ''));
}
{ const c0 = cell; cell = k => { const c = c0(k); if (c.phB || !cells[k]) return c; c.phB = 1; const di = f => pohonTengah(c.ox + f[0] / 10, c.oz + f[1] / 10), F = c.d.f, H = c.d.h; if (F && F.some(f => slotTree(f) && (f.tgh ??= di(f))) || H && H.some(di)) c.d = { ...c.d, f: F && F.filter(f => !slotTree(f) || !(f.tgh ??= di(f))), h: H && H.filter(h => !di(h)) }; return c; };
  const d0 = daftarPohon; daftarPohon = c => { const l = d0(c); if (c.phC) return l; c.phC = 1; return c.phH = l.filter(p => !pohonTengah(p[0], p[1])); }; }
// Pintu terakhir saat menggambar: beberapa pembuat pohon menggeser batang sesudah daftar disusun, jadi letak akhirnya diuji sekali lagi.
{ const L = new Map(), di = (x, z) => { const e = base.elements, X = e[0] * x + e[8] * z + e[12], Z = e[2] * x + e[10] * z + e[14]; if (Math.abs(X) + Math.abs(Z) < 1) return false; const k = X + ',' + Z; let v = L.get(k); if (v === undefined) { if (L.size > 3e4) L.clear(); L.set(k, v = pohonTengah(X, Z)); } return v; };
  for (const j in PERAWAKAN) { const f = PERAWAKAN[j]; PERAWAKAN[j] = (k, ...r) => di(0, 0) ? 0 : f(k, ...r); }
  const f0 = farTree; farTree = (x, z, ...r) => di(x, z) ? 0 : f0(x, z, ...r); const j0 = TROTOAR.jauh; TROTOAR.jauh = (q, x, z, ...r) => di(x, z) ? 0 : j0(q, x, z, ...r); }
