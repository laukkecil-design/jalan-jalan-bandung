// Jalan komplek dan gang: permukaan, selokan tepi, polisi tidur, dan portal; beda dengan jalan besar yang beraspal, berkerb, dan bermarka.
// dalam 3 km dari pusat kota (Km 0 Asia Afrika dan Balai Kota) semua jalan beraspal
const PUSAT3 = (x, z) => Math.hypot(x - 55, z - 1625) < 3100 || Math.hypot(x + 140, z - 731) < 3100;
const jalanKecil = e => !e.maj && !e.up && e.c >= 4 && e.c < 6, jenisKecil = e => { if (e.jk !== undefined) return e.jk; if (PUSAT3(e.p[0][0], e.p[0][1])) return e.jk = 0; const g = /^(Gang|Gg)/.test(e.n), r = hash(e.i % 911, 7); let s = 0; for (let k = 0; k < e.n.length; k++) s = (s * 31 + e.n.charCodeAt(k)) % 997; const t = e.n ? s / 997 : r; return e.jk = g || e.w < 3.15 ? (t < .55 ? 1 : 2) : e.w < 4.7 ? (t < .14 ? 3 : t < .3 ? 2 : 0) : t < .1 ? 3 : 0; }; // 0 aspal, 1 paving gang, 2 rabat beton, 3 paving komplek
const lebarSimpang = n => { let w = 0; for (const f of NODE[n].e) w = Math.max(w, f.w); return w / 2; };
// selokan putus di tempat badan jalan lain menindihnya (simpang serong)
function bagianSelokan(e, a, b, o) {
  if (e.tkg === undefined) { e.tkg = 0; for (let i = 1; i < e.p.length - 1; i++) { const p = e.p[i - 1], q = e.p[i], v = e.p[i + 1], d = Math.atan2(v[0] - q[0], v[1] - q[1]) - Math.atan2(q[0] - p[0], q[1] - p[1]); if (Math.abs(Math.atan2(Math.sin(d), Math.cos(d))) > .45) e.tkg = 1; } }
  const luar = s => { const q = onEdge(e, s), w = o + Math.sign(o) * 1; return diAspal(q[0] + q[3] * w, q[1] - q[2] * w); }; if (luar(a + .3) && luar((a + b) / 2) && luar(b - .3)) return []; const dekat = s => s < 26 || s > e.total - 26; if (!e.tkg && !dekat(a) && !dekat(b)) return [[a, b]]; const l = [], n = Math.max(1, Math.ceil((b - a) / 1.2)); let m = null; const F = [], c = onEdge(e, (a + b) / 2), R = (b - a) / 2; around(EI, c[0], c[1], f => { if (f !== e && !f.up && !f.pl && Math.hypot(f.p[0][0] - c[0], f.p[0][1] - c[1]) < f.total + R + 8 && !F.includes(f)) F.push(f); }); if (e.tkg) F.push({ p: e.p, w: (Math.abs(o) - .25) * 2 });
  const kena = (x, z) => F.some(f => { for (let i = 1; i < f.p.length; i++) { const p = f.p[i - 1], q = f.p[i], dx = q[0] - p[0], dz = q[1] - p[1], t = clamp0(((x - p[0]) * dx + (z - p[1]) * dz) / (dx * dx + dz * dz || 1), 0, 1); if (Math.hypot(x - p[0] - dx * t, z - p[1] - dz * t) < f.w / 2 - .1) return true; } return false; });
  for (let i = 0; i <= n; i++) { const s = a + (b - a) * i / n, q = onEdge(e, s), k = kena(q[0] + q[3] * o, q[1] - q[2] * o); if (k) { if (m !== null && a + (b - a) * (i - 1) / n - m > .3) l.push([m, a + (b - a) * (i - 1) / n]); m = null; } else if (m === null) m = s; } if (m !== null && b - m > .2) l.push([m, b]); return l;
}
function potongKecil(m) {  const [e, s, l] = m, ja = NODE[e.a].e.length > 1 ? lebarSimpang(e.a) + .4 : 0, jb = NODE[e.b].e.length > 1 ? lebarSimpang(e.b) + .4 : 0, a0 = Math.max(s, ja), a1 = Math.min(s + l, e.total - jb), j = jenisKecil(e), besar = n => { let w = 0; for (const f of NODE[n].e) if (f.maj) w = Math.max(w, f.w); return w ? w / 2 + .6 : 0; }, p0 = Math.max(s, besar(e.a)), p1 = Math.min(s + l, e.total - besar(e.b)); if (p1 - p0 < .1) return; const P1 = onEdge(e, p0 + .001), P2 = onEdge(e, p1 - .001);
  if (j) strip(P1[0], P1[1], P2[0], P2[1], e.w, .083, ['', '#a9a196', '#b3b0a8', ['#a89f94', '#9d8f86', '#a39d97'][e.i % 3], '#8f7d66'][j], j === 4 ? 'tanah' : j === 2 ? 'wall' : 'pave');
  if (j === 4) return; // jalan tanah: tanpa selokan, polisi tidur, dan portal
  if (a1 - a0 < .8) return; const A = onEdge(e, a0 + .01), B = onEdge(e, a1 - .01), nx = A[3], nz = -A[2], garis = (o, w, y, c, ly = 'solid') => strip(A[0] + nx * o, A[1] + nz * o, B[0] + nx * o, B[1] + nz * o, w, y, c, ly);
  if (j === 2) for (let u = a0 + 3 - a0 % 3; u < a1; u += 3) { const q = onEdge(e, u); strip(q[0] - q[3] * e.w / 2, q[1] + q[2] * e.w / 2, q[0] + q[3] * e.w / 2, q[1] - q[2] * e.w / 2, .05, .088, '#8d8a82'); }
  const sl = e.w < 3.15 ? .24 : .4; for (const k of e.w < 3.15 ? [e.i % 2 ? 1 : -1] : [1, -1]) { { const o = k * (e.w / 2 - sl / 2); for (const [p, q] of bagianSelokan(e, a0 + .01, a1 - .01, o)) { const U = onEdge(e, p), V = onEdge(e, q), u = [U[0] + nx * o, U[1] + nz * o], v = [V[0] + nx * o, V[1] + nz * o]; strip(u[0], u[1], v[0], v[1], sl, .087, '#a8a49a', 'solid'); strip(u[0], u[1], v[0], v[1], sl * .5, .091, '#3f423f', 'solid'); } } } // selokan bertepi beton
  if (e.w > 3.6 && e.total > 90) for (let u = 45; u < e.total - 30; u += 85) if (u >= s && u < s + l) { const q = onEdge(e, u); at(q[0], q[1], Math.atan2(q[2], q[3]), () => { const w = e.w - .95; for (const [d, h, b] of [[.95, .05, 0], [.62, .075, 0], [.34, .1, 0]]) box(0, .07 + b, 0, w, h, d, '#4a4b4a', 'solid'); for (let i = 0; i < 6; i++) box((i + .5) * w / 6 - w / 2, .172, 0, w / 13, .006, .3, '#e9e4cf', 'solid'); }); } // polisi tidur
  if (e.w > 4.4 && e.total > 45 && e.c === 4) for (const [n, d] of [[e.a, 1], [e.b, -1]]) { if (!NODE[n].e.some(f => f.maj) || hash(n % 977, 3) > .5) continue; const u = d > 0 ? lebarSimpang(n) + 5 : e.total - lebarSimpang(n) - 5; if (u < s || u >= s + l) continue; const q = onEdge(e, u); if (dekatKeep(q[0], q[1]).some(k => Math.hypot(k[0] - q[0], k[1] - q[1]) < k[2])) continue; at(q[0], q[1], Math.atan2(q[2] * d, q[3] * d), () => { const o = e.w / 2 + .12; if (keAspal(o, 0) || keAspal(-o, 0) || dekDi(0, 0, 7, o)) return; for (const k of [-1, 1]) cyl(k * o, 0, 0, .09, .09, 1.15, '#e9e4d6', 9); cyl(o, .75, 0, .06, .06, .5, '#c9302a', 8); for (let i = 0; i < 6; i++) { const y = 1.2 + i * e.w / 6 * .97; at(o, 0, 0, () => cyl(0, y, 0, .045, .045, e.w / 6 * .97, i % 2 ? '#f1ede2' : '#c9302a', 7)); } }); } // portal terbuka
}
// potongan jalan kecil per petak, dipotong di tiap tikungan supaya permukaannya tepat menutup badan jalan
const relAsliK = relPetak; relPetak = sambungRel(relAsliK, function (c, det) {
  if (det) return; for (const e of EI[c.k] || []) { if (!jalanKecil(e)) continue; let s = 0; for (let k = 1; k < e.p.length; k++) { const a = e.p[k - 1], b = e.p[k], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L / 24)); for (let i = 0; i < n; i++) { const t = (i + .5) / n; if (ck(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) === c.k) potongKecil([e, s + L * i / n, L / n]); } s += L; } }
});
// Tiang, teras, dan perabot yang jatuh di aspal tidak digambar atau dipendekkan sampai tepi jalan.
// bebasAspal() dipakai benda yang memang di badan jalan (halte tengah jalan, palang kereta).
const AS = { bebas: 0, log: null }, bebasAspal = fn => { AS.bebas++; fn(); AS.bebas--; }, aspalDi = (x, z, pad) => diBadan(x, z, pad) && !diPemisah(x, z, .3);
function keAspal(x, z, pad = -.15, r = 0) { if (!one || AS.bebas) return false; const e = base.elements; if (e[13] - (KT.h || 0) > 1) return false; for (const u of r ? [0, -r, r] : [0]) if (aspalDi(e[0] * (x + u) + e[8] * z + e[12], e[2] * (x + u) + e[10] * z + e[14], pad)) { if (AS.log) AS.log(); return true; } return false; }
// kedalaman teras atau serambi terbesar yang masih di luar aspal
const muatD = (d, L) => { for (const k of [1, .8, .6, .42, .28]) if (!keAspal(0, d * k, -.1, L * .42)) return d * k; return 0; };
// bagian garis mendatar [u, w] pada kedalaman z yang tidak menyentuh aspal
function potongAspal(u, w, z) { if (!one || AS.bebas) return [[u, w]]; const n = Math.max(2, Math.ceil((w - u) / .6)), o = []; let a = null; for (let i = 0; i <= n; i++) { const x = u + (w - u) * i / n; if (keAspal(x, z, -.05)) { if (a !== null && x - a > .9) o.push([a, u + (w - u) * (i - 1) / n]); a = null; } else if (a === null) a = x; } if (a !== null && w - a > .3) o.push([a, w]); return o; }
// dinding tabrak: tiang di aspal dibuang, pagar panjang dipotong
const solidAsli = solid; solid = function (x, z, w, d, h) {
  if (!one || AS.bebas) return solidAsli(x, z, w, d, h); if (w < 2.4 && d < 2.4) return keAspal(x, z) ? undefined : solidAsli(x, z, w, d, h);
  if (Math.min(w, d) > .4) return solidAsli(x, z, w, d, h); const n = Math.ceil(Math.max(w, d) / 1.2), l = []; for (let i = 0; i < n; i++) { const t = (i + .5) / n - .5; l.push(w > d ? !keAspal(x + t * w, z) : !keAspal(x, z + t * d)); } if (l.every(q => q)) return solidAsli(x, z, w, d, h);
  for (let i = 0, a = -1; i <= n; i++) { if (l[i]) { if (a < 0) a = i; } else if (a >= 0) { const c = (a + i) / 2 / n - .5, p = (i - a) / n; w > d ? solidAsli(x + c * w, z, w * p, d, h) : solidAsli(x, z + c * d, w, d * p, h); a = -1; } }
};
// tempat terbesar untuk lapangan yang seluruhnya di luar jalan: [geser x, geser z, lebar, panjang]
function muatLapangan(W, L) {
  const kena = (ox, oz, w, l) => { for (let i = 0; i <= 8; i++) for (let j = 0; j <= 8; j++) { if (i % 8 && j % 8 && (i + j) % 2) continue; if (keAspal(ox + (i / 8 - .5) * w, oz + (j / 8 - .5) * l, .5)) return true; } return false; };
  for (const f of [1, .93, .86, .78, .7, .62, .54]) { const s = [[0, 0]]; if (f < 1) for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) if (a || b) s.push([a * W * (1 - f) / 2, b * L * (1 - f) / 2]); for (const [a, b] of s) if (!kena(a, b, W * f, L * f)) return [a, b, W * f, L * f]; } return null;
}
// lantai jembatan layang atau ramp yang melintas di atas titik ini, lebih rendah dari `atas` meter: benda di sana akan menembus lantai jembatan
function kenaDek(x, z, atas, pad = 0) { let k = false; around(DK, x, z, s => { if (k) return; const dx = s.b[0] - s.a[0], dz = s.b[1] - s.a[1], t = clamp0(((x - s.a[0]) * dx + (z - s.a[1]) * dz) / (dx * dx + dz * dz || 1), 0, 1); if (s.a[2] + (s.b[2] - s.a[2]) * t < atas && Math.hypot(x - s.a[0] - dx * t, z - s.a[1] - dz * t) < s.w / 2 + pad) k = true; }); return k; }
function dekDi(x, z, atas, pad) { const e = base.elements; if (!one || AS.bebas || e[13] - (KT.h || 0) > 1) return false; return kenaDek(e[0] * x + e[8] * z + e[12], e[2] * x + e[10] * z + e[14], atas, pad); }
const pohonDek = (x, z, s) => dekDi(x, z, 2.5, .7) || dekDi(x, z, 5 * s, 1.8) || dekDi(x, z, 9.5 * s, 2.6 * s);
for (const j in PERAWAKAN) { const f = PERAWAKAN[j]; PERAWAKAN[j] = (s, ...r) => pohonDek(0, 0, s) ? undefined : f(s, ...r); }
{ const f = farTree, t = tree; farTree = function (x, z, s, c) { if (!pohonDek(x, z, s)) return f(x, z, s, c); }; tree = function (x, z, s = 1, ...r) { if (!pohonDek(x, z, s)) return t(x, z, s, ...r); }; }
const cylAsli = cyl; cyl = function (x, y, z, rt, rb, h, ...r) { if (one && y < 2 && y + h > .12 && rt < .5 && (keAspal(x, z) || h > .8 && dekDi(x, z, y + h - .3, -.1))) return; return cylAsli(x, y, z, rt, rb, h, ...r); };
const boxAsli = box; box = function (x, y, z, w, h, d, c, l, ry) {
  if (one && y < 2.5 && h > .09 && !AS.bebas) {
    if (w < 1.3 && d < 1.3) { if (y + h > .35 && keAspal(x, z) || h > .8 && dekDi(x, z, y + h - .3, -.1)) return; }
    else if (!ry && z + d / 2 > .9 && base.elements[0] ** 2 < .999999) for (let k = 0; keAspal(x, z + d / 2, -.1, w * .42); k++) { if (d < .5 || k > 9) return; const t = Math.min(.4, d * .4); d -= t; z -= t / 2; }
  }
  return boxAsli(x, y, z, w, h, d, c, l, ry);
};
