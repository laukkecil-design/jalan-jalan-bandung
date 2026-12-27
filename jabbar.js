// Masjid Raya Al-Jabbar: cangkang putih berpanel kaca 1-2-4-5 tiap sisi, plaza bergaris, selasar lengkung lancip, dan empat menara bilah di danau.
let jauhJ = 0; const JBR = { P: 3.2, H: 38, W: 49.5, n: 3.6 };
function kulitJabbar(u, y) { // titik pada satu sisi cangkang: u -1..1 dari sudut ke sudut, y 0..1 dari lantai ke puncak
  const R_ = JBR.W * Math.pow(Math.max(0, 1 - Math.pow(y, 1.55)), .7), x = u * R_ * Math.pow(2, -1 / JBR.n), z = Math.pow(Math.max(0, Math.pow(R_, JBR.n) - Math.pow(Math.abs(x), JBR.n)), 1 / JBR.n); return [x, JBR.P + y * JBR.H, z];
}
const nJabbar = (u, y) => { const a = kulitJabbar(u - .02, y), b = kulitJabbar(u + .02, y), c = kulitJabbar(u, Math.max(0, y - .01)), d = kulitJabbar(u, Math.min(.995, y + .01)), p = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], q = [d[0] - c[0], d[1] - c[1], d[2] - c[2]], n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], l = Math.hypot(...n) || 1; return n.map(v => v / l); };
function sisiJabbar() {
  const W = '#f1f2f0', putih = [], kaca = {}, emas = [], q4 = (o, a, b, c, d) => o.push(...a, ...b, ...c, ...a, ...c, ...d), T_ = (u, y, o) => { const p = kulitJabbar(u, y), n = nJabbar(u, y); return [p[0] + n[0] * o, p[1] + n[1] * o, p[2] + n[2] * o]; };
  const NU = 36, NY = 26; for (let j = 0; j < NY; j++) for (let i = 0; i < NU; i++) { const u0 = i / NU * 2 - 1, u1 = u0 + 2 / NU, y0 = j / NY, y1 = Math.min(.999, (j + 1) / NY); q4(putih, T_(u0, y0, -.85), T_(u1, y0, -.85), T_(u1, y1, -.85), T_(u0, y1, -.85)); }
  // kelopak: lancip di bawah, melengkung di atas, dibingkai cangkang putih yang menonjol
  const KC = ['#26393f', '#30484e', '#3b575d', '#2a4046', '#4a6b70', '#5f8086'], lebar = t => t < .56 ? Math.pow(t / .56, .82) : Math.sqrt(Math.max(0, 1 - Math.pow((t - .56) / .44, 2)));
  const panel = (uc, hw, y0, y1, bingkai) => {
    const NT = jauhJ ? 6 : 13, NX = jauhJ ? 3 : 7, ts = Array.from({ length: NT + 1 }, (_, i) => i / NT), P_ = (t, s, o) => T_(uc + s * hw * lebar(t), y0 + (y1 - y0) * t, o);
    for (let j = 0; j < NT; j++) for (let i = 0; i < NX; i++) { const s0 = i / NX * 2 - 1, s1 = s0 + 2 / NX, c = KC[Math.floor(hash(uc * 90 + i * 7, y1 * 70 + j * 13) * 6)]; q4(kaca[c] || (kaca[c] = []), P_(ts[j], s0, .3), P_(ts[j], s1, .3), P_(ts[j + 1], s1, .3), P_(ts[j + 1], s0, .3)); }
    for (const s of [-1, 1]) for (let j = 5; j < 20; j++) { const f = k => { const t = k / 20, w = clamp0((t - .24) * 2.6, 0, 1), l = hw * lebar(t), u = uc + s * l, y = y0 + (y1 - y0) * t, a = t < .56 ? 0 : (t - .56) / .44, du = s * (.05 - a * .03) * w, dy = a * .024; return [T_(u, y, .1), T_(u, y, .1 + w * bingkai), T_(u + du, y + dy, .1 + w * bingkai), T_(u + du * 1.9, y + dy * 1.8, -1)]; }, a = f(j), b = f(j + 1); for (let k = 0; k < 3; k++) s > 0 ? q4(putih, a[k], a[k + 1], b[k + 1], b[k]) : q4(putih, a[k + 1], a[k], b[k], b[k + 1]); }
  };
  for (const u of [-.8, -.4, 0, .4, .8]) panel(u, .17, .1, .4, 1.1); for (const u of [-.6, -.2, .2, .6]) panel(u, .2, .12, .665, 1.4); panel(-1, .17, .2, .63, 1.2); for (const u of [-.6, .6]) panel(u, .4, .54, .85, 1.4); panel(0, .66, .55, .97, 1.6);
  // sepuluh pintu lengkung di kaki cangkang
  for (let i = 0; i < 10; i++) { const u = -.9 + i * .2, A = Array.from({ length: 9 }, (_, k) => { const a = k / 8 * PI; return [Math.cos(a) * .066, Math.pow(Math.sin(a), .75) * .085]; }); for (let k = 0; k < 8; k++) { const [a, b] = A[k], [c, d] = A[k + 1]; q4(emas, T_(u + a, 0, .3), T_(u + a, b, .3), T_(u + c, d, .3), T_(u + c, 0, .3)); q4(putih, T_(u + a * 1.02, b, .3), T_(u + a * 1.42, b * 1.32, 1.7), T_(u + c * 1.42, d * 1.32, 1.7), T_(u + c * 1.02, d, .3)); q4(putih, T_(u + a * 1.42, b * 1.32, 1.7), T_(u + a * 1.55, b * 1.7, .05), T_(u + c * 1.55, d * 1.7, .05), T_(u + c * 1.42, d * 1.32, 1.7)); } }
  tri(putih, W, 'paint'); tri(emas, '#b08a4c', 'solid'); for (const c in kaca) tri(kaca[c], c, 'dark');
}
// satu ruas selasar: empat lengkung lancip yang bertemu di puncak
function kubahLancip(o, x, z, w, d, hl, hp) {
  const N = 6, S_ = [[0, d / 2, w / 2, 0], [0, -d / 2, w / 2, PI], [w / 2, 0, d / 2, PI / 2], [-w / 2, 0, d / 2, -PI / 2]]; for (const [cx, cz, h, r] of S_) { const c = Math.cos(r), s = Math.sin(r), L = (a, y, k) => { const q = 1 - k, X = cx * q + a * c * q, Z = cz * q - a * s * q; return [x + X, y, z + Z]; }; const t = (i, k) => { const u = i / N * 2 - 1, y = hl * Math.pow(1 - Math.pow(Math.abs(u), 1.7), .62); return L(u * h, y + (hp - y) * Math.pow(k, k < .9 ? .72 : 1), k); };
    for (let i = 0; i < N; i++) for (const [k0, k1] of [[0, .34], [.34, .7], [.7, 1]]) { const A = t(i, k0), B = t(i + 1, k0), C_ = t(i + 1, k1), D = t(i, k1); o.push(...A, ...B, ...C_, ...A, ...C_, ...D, ...A, ...C_, ...B, ...A, ...D, ...C_); } }
}
function menaraJabbar(x, z, m) { // bilah setinggi 99 meter, pucuknya terpotong miring, satu sisi bermosaik
  at(x, z, m > 0 ? PI / 2 : -PI / 2, () => {
    const B = 5.2, D = 3.1, T0 = 78, T1 = 99, o = [], k = .74, a = [-B, -1.5, 0], b = [0, -1.5, D], c = [B, -1.5, 0], d = [0, -1.5, -D], A = [-B * k, T0, 0], M = [0, (T0 + T1) / 2 - 3, D * k], C_ = [B * .5, T1, 0], E = [0, (T0 + T1) / 2 - 3, -D * k], f = (...p) => { for (let i = 1; i < p.length - 1; i++) o.push(...p[0], ...p[i], ...p[i + 1]); }; f(a, b, M, A); f(b, c, C_, M); f(c, d, E, C_); f(d, a, A, E); f(A, M, C_, E); tri(o, '#eceeec', 'paint');
    const Q = {}, W = [['#7a1f6b', 0], ['#a22a63', .14], ['#d8722a', .3], ['#eeb32e', .46], ['#5b86a8', .64], ['#2b5fa5', .78], ['#1d3f7c', 1]]; for (const s of [-1, 1]) for (let j = 0; j < 46; j++) for (let i = 0; i < 4; i++) { const t = (j + .5) / 46, r1 = hash(j * 3.1 + s, i * 7.7), r2 = hash(j * 5.3, i * 2.9 + s), muka = Math.min(1, t * 6, (1 - t) * 3.2); if ((i + r1 * .8) / 4 > muka) continue; const g = Math.min(.999, Math.max(0, t + (r2 - .5) * .17)); let q = 0; while (q < W.length - 2 && W[q + 1][1] < g) q++; const w = r1 < (g - W[q][1]) / (W[q + 1][1] - W[q][1]) ? W[q + 1][0] : W[q][0], y0 = 4 + j * 1.72, y1 = y0 + 1.72, P_ = (u, y) => { const l = 1 - (1 - k) * y / 80; return [s * u * B * l, y, (1 - u) * D * l + .07]; }, l = Q[w] || (Q[w] = []), u0 = i * .22, u1 = u0 + .22, p = [P_(u0, y0), P_(u1, y0), P_(u1, y1), P_(u0, y1)]; if (s < 0) p.reverse(); l.push(...p[0], ...p[1], ...p[2], ...p[0], ...p[2], ...p[3]); } for (const w in Q) tri(Q[w], w, 'paint');
  });
}
const JABBAR = [10222, 4601, -24.6 * DEG];
function bentukJabbar(jauh) { at(...JABBAR, () => {
  const { P: h } = JBR, W = '#f0f1ee', A = '#b9bcbb';
  jauhJ = jauh; box(79, 0, 0, 142, .07, 152, '#d9dbd7', 'tile'); box(0, 0, 0, 119, .07, 119, '#d9dbd7', 'tile'); box(0, -1, 0, 107, h + 1, 107, '#e4e5e1', 'solid'); for (const q of [0, 1, 2, 3]) at(0, 0, q * PI / 2, sisiJabbar);
  const y = h + JBR.H; cyl(0, y - .8, 0, .25, 1.3, 1.6, '#e9e6dc', 10); cyl(0, y, 0, .09, .16, 6.4, '#c9973a', 8, 'paint'); for (let i = 0; i < 5; i++) ball(0, y + 1 + i * 1.05, 0, .52 - i * .05, '#d5a545', 1, 'paint'); // lima bola tusuk sate
  // tangga lebar menuju plaza dengan bak tanaman
  for (let i = 0; i < 11; i++) box(53.5 + (i + 1) * .85, 0, 0, (i + 1) * 1.7, h - i * .29, 104, i % 2 ? '#dfe0dc' : '#c9cbc9', 'solid'); for (const x of [57.5, 65]) for (let z = -40; z <= 40; z += 16) { const v = z + (x > 60 ? 8 : 0); if (v > 42) continue; box(x, 0, v, 2.8, x > 60 ? 2 : 3.6, 6, '#7f8687', 'solid'); if (!jauh) for (let k = -2; k <= 2; k++) blob(x, x > 60 ? 2.4 : 4, v + k * 1.1, .85, k % 2 ? '#4f7a3c' : '#64893f'); }
  for (let x = 74; x < 137; x += 3.4) { box(x, 0, 0, 1.7, .09, 131, W, 'tile'); if (!jauh) box(x + 1.7, 0, 0, 1.7, .085, 131, A, 'tile'); }
  // selasar di tiga sisi, gerbang besar di tengah tiap sisi
  const o = [], S_ = 8.6; for (const s of [-1, 1]) for (let i = 0; i < 15; i++) kubahLancip(o, 17 + i * S_, s * 70, S_, S_, 5, i % 2 ? 7.4 : 8); for (let i = 0; i < 16; i++) if (Math.abs(i - 7.5) > 1) kubahLancip(o, 142.6, (i - 7.5) * S_, S_, S_, 5, i % 2 ? 7.4 : 8);
  kubahLancip(o, 142.6, 0, 18, 18, 13.5, 24); for (const s of [-1, 1]) { kubahLancip(o, 142.6, s * 14.5, 12, 13, 9, 15); kubahLancip(o, 60, s * 69.5, 17, 16, 12, 21); for (const q of [-1, 1]) kubahLancip(o, 60 + q * 13.5, s * 69.8, 11.5, 12, 8.4, 14); } tri(o, W, 'paint');
  for (const a of [-1, 1]) for (const b of [-1, 1]) menaraJabbar(a > 0 ? 92 : -84, b * 96, a);
}); }
function jabbar() { bentukJabbar(); at(...JABBAR, () => { solid(0, 0, 107, 107, 3); solid(63, 0, 19, 104, 0); for (const s of [-1, 1]) for (let i = 0; i < 16; i++) for (const q of [-1, 1]) solid(12.7 + i * 8.6, s * (70 + q * 4.1), .7, .7, 0); for (let i = 0; i < 17; i++) for (const q of [-1, 1]) if (Math.abs(i - 8) > 1) solid(142.6 + q * 4.1, (i - 8) * 8.6, .7, .7, 0); for (const s of [-1, 1]) for (const q of [-1, 1]) solid(142.6 + q * 8.5, s * 8.7, 1, 1, 0); }); }
PAKU['68,30'] = Object.assign(PAKU['68,30'] || {}, { 1: { ganti: 1, fn: () => { } }, 2: { ganti: 1, fn: () => { } } }); LAPANG.push([10222 + 50 * .909, 4601 + 50 * .416, 65.4 * DEG, 156, 104]);
