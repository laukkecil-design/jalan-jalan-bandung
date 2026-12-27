// Viaduk Kebon Kawung (akhir 1930-an): dek beton putih di atas dua jalan dan Ci Kapundung, pilar melebar ke atas berkaki hitam, tanggul berdinding plester di kedua ujungnya.
// Bentuk menurut foto detikJabar; sumbu dan tinggi rel menurut data rel yang sama dengan keretanya.
const VIA = (() => {
  const T2 = [102, 103].map(i => { const [q, h] = REL.t[i], l = h.map((y, k) => [q[2 * k] / 10, q[2 * k + 1] / 10, y / 10]).filter(p => p[0] > -640 && p[0] < -200); return l.sort((a, b) => a[0] - b[0]); });
  const f = (l, x) => { let k = 1; while (k < l.length - 1 && l[k][0] < x) k++; const a = l[k - 1], b = l[k], t = clamp0((x - a[0]) / (b[0] - a[0]), 0, 1); return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
  return x => { const a = f(T2[0], x), b = f(T2[1], x); return { z: (a[0] + b[0]) / 2, h: Math.max(a[1], b[1]), r: Math.abs(a[0] - b[0]) / 2 + 2.55 }; };
})();
const VIAX = [-612, -456, -378, -240], VIAP = [-445, -433.3, -422.7, -400.3, -389.9]; // awal tanggul, awal dek, akhir dek, akhir tanggul; baris pilar
const diViaduk = (x, z) => x > VIAX[0] - 8 && x < VIAX[3] + 8 && Math.abs(z - VIA(x).z) < 9;
function buatViaduk() {
  const PUT = '#f3f1ea', PUTB = '#e0ddd2', GELAP = '#b9b4a6', HIT = '#26282a', DIN = '#e2ddcf';
  const R = x => { const a = VIA(x - 1.5), b = VIA(x + 1.5), L = Math.hypot(3, b.z - a.z), c = VIA(x); return { ...c, x, tx: 3 / L, tz: (b.z - a.z) / L }; }; // titik sumbu dan arahnya
  const P3 = (c, s, y) => [c.x - c.tz * s, y, c.z + c.tx * s]; // s: ke samping (positif ke selatan)
  const muka = (a, b, c, d, n, col) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - b[0], c[1] - b[1], c[2] - b[2]], k = (u[1] * v[2] - u[2] * v[1]) * n[0] + (u[2] * v[0] - u[0] * v[2]) * n[1] + (u[0] * v[1] - u[1] * v[0]) * n[2]; k > 0 ? Q4('solid', a, b, c, d, col) : Q4('solid', d, c, b, a, col); };
  const batang = (A, B, s0, s1, y0a, y1a, y0b, y1b, col, bawah = true) => { // balok memanjang antara dua penampang
    const n = [-A.tz, 0, A.tx]; muka(P3(A, s1, y0a), P3(A, s1, y1a), P3(B, s1, y1b), P3(B, s1, y0b), n, col); muka(P3(A, s0, y0a), P3(A, s0, y1a), P3(B, s0, y1b), P3(B, s0, y0b), [-n[0], 0, -n[2]], col);
    muka(P3(A, s0, y1a), P3(A, s1, y1a), P3(B, s1, y1b), P3(B, s0, y1b), [0, 1, 0], col); if (bawah) muka(P3(A, s0, y0a), P3(A, s1, y0a), P3(B, s1, y0b), P3(B, s0, y0b), [0, -1, 0], col); };
  const ruas = (x0, x1, L, fn) => { const n = Math.ceil((x1 - x0) / L); for (let i = 0; i < n; i++) { const A = R(x0 + (x1 - x0) * i / n), B = R(x0 + (x1 - x0) * (i + 1) / n), m = R((A.x + B.x) / 2); lm(m.x, m.z, () => fn(A, B, m, i), 3); } };
  // tanggul: dinding plester, bibir, dan pilaster
  for (const [x0, x1] of [[VIAX[0], VIAX[1]], [VIAX[2], VIAX[3]]]) ruas(x0, x1, 5, (A, B, m, i) => {
    if (m.h < .35) return; const w = m.r; batang(A, B, -w, w, -.1, A.h + .03, -.1, B.h + .03, DIN, false);
    for (const s of [-1, 1]) { const a = s > 0 ? w - .3 : -w - .12, b = a + .42; batang(A, B, a, b, A.h - .02, A.h + .34, B.h - .02, B.h + .34, PUT); if (m.h > 1) batang(A, B, s > 0 ? w : -w - .06, s > 0 ? w + .06 : -w, 0, .38, 0, .38, '#5d5a52', false); }
    if (m.h > 1.4) for (const s of [-1, 1]) at(...(q => [q[0], q[2]])(P3(A, s * (w + .02), 0)), Math.atan2(A.tx, A.tz), () => box(0, 0, 0, .26, A.h, .55, PUTB, 'solid'));
    if (m.h > .9) at(m.x, m.z, Math.atan2(m.tx, m.tz), () => solid(0, 0, w * 2, Math.hypot(B.x - A.x, B.z - A.z) + .05, m.h));
    if (m.h > 2.2 && hash(i, x0) < .3) for (const s of [-1, 1]) if (hash(i, s) < .6) { const q = P3(m, s * (w + .25), 0); crown(q[0], m.h - .35, q[2], .95, hash(i, s * 7) < .4 ? '#b8477a' : '#55703a', Math.round(16 * LITE), .75); }
  });
  // dek: tepi rata, perut melengkung menebal di atas pilar
  const TIT = [VIAX[1], ...VIAP, VIAX[2]], tebal = x => { let k = 1; while (k < TIT.length - 1 && TIT[k] < x) k++; const a = TIT[k - 1], b = TIT[k], u = Math.min(x - a, b - x), t = clamp0(u / Math.min(4.2, (b - a) * .36), 0, 1), D = b - a > 15 ? 1.75 : 1.3; return D + (.72 - D) * t; };
  for (let k = 1; k < TIT.length; k++) ruas(TIT[k - 1], TIT[k], 1.6, (A, B, m, i) => {
    const w = m.r, a = tebal(A.x), b = tebal(B.x); batang(A, B, -w + .35, w - .35, A.h - a, A.h + .03, B.h - b, B.h + .03, PUTB);
    for (const s of [-1, 1]) { const q = s > 0 ? w - .35 : -w, Q = q + .35; batang(A, B, q, Q, A.h - Math.max(.95, a - .1), A.h + .3, B.h - Math.max(.95, b - .1), B.h + .3, PUT); const o = s > 0 ? w : -w - .1; batang(A, B, o, o + .1, A.h + .16, A.h + .34, B.h + .16, B.h + .34, PUT); batang(A, B, s * (w - .16) - .025, s * (w - .16) + .025, A.h + .82, A.h + .87, B.h + .82, B.h + .87, '#4a4f52'); }
    if (i % 2 === 0) for (const s of [-1, 1]) { const q = P3(A, s * (w - .16), 0); cyl(q[0], A.h + .3, q[2], .025, .025, .55, '#4a4f52', 6, 'solid'); }
  });
  // pilar: tiga tiang tiap baris, melebar ke atas, kaki hitam
  for (const x of VIAP) { const c = R(x); lm(c.x, c.z, () => { for (const s of [-c.r + 1.25, 0, c.r - 1.25]) { const cari = u => { const d = R(x + u), q = P3(d, s, 0); return ![[0, 0], [.8, .5], [-.8, .5], [.8, -.5], [-.8, -.5]].some(v => aspalDi(q[0] + v[0], q[2] + v[1], .15)) && q; }, q = [0, .5, -.5, 1, -1, 1.5, -1.5, 2, -2, 2.5, -2.5, 3, -3].map(cari).find(q => q) || P3(c, s, 0); at(q[0], q[2], Math.atan2(c.tx, c.tz), () => {
    const t = c.h - tebal(x) + .05, cn = (y, a, b) => [[-a, y, -b], [a, y, -b], [a, y, b], [-a, y, b]], kot = (y0, a0, b0, y1, a1, b1, col) => { const p = cn(y0, a0, b0), r = cn(y1, a1, b1), e = base.elements, W = v => [e[0] * v[0] + e[8] * v[2] + e[12], v[1], e[2] * v[0] + e[10] * v[2] + e[14]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, mx = p[i][0] + p[j][0], mz = p[i][2] + p[j][2], n = [e[0] * mx + e[8] * mz, 0, e[2] * mx + e[10] * mz]; muka(W(p[i]), W(p[j]), W(r[j]), W(r[i]), n, col); } };
    kot(0, .78, .5, .34, .79, .51, HIT); kot(.34, .77, .49, t, .98, .72, s === 0 ? PUTB : PUT); solid(0, 0, 1.56, 1, 5); }); } }, 3); }
  // kepala tanggul, tempat dek bertumpu
  for (const x of [VIAX[1], VIAX[2]]) { const c = R(x), d = x === VIAX[1] ? 1 : -1; lm(c.x, c.z, () => { muka(P3(c, -c.r, -.1), P3(c, c.r, -.1), P3(c, c.r, c.h), P3(c, -c.r, c.h), [d * c.tx, 0, d * c.tz], PUTB); }, 3); }
  // rambu batas tinggi di atas kedua jalan
  for (const x of [-428, -395]) for (const s of [-1, 1]) { const c = R(x), q = P3(c, s * (c.r + .06), 0); lm(q[0], q[2], () => at(q[0], q[2], Math.atan2(-c.tz * s, c.tx * s), () => { box(0, c.h - .8, 0, 2.4, .6, .06, '#f0b81f', 'solid'); for (const u of [-.98, -.6, .6, .98]) put(G.box, HIT, u, c.h - .5, .035, .14, .62, .02, 'solid', 0, 0, -.45); sign('TINGGI TERBATAS', 0, c.h - .5, .05, 1.05, .26, '#f0b81f', '#1b1d1e'); }), 3); }
}
