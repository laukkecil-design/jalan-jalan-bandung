// Air. Alur sungai kecil di data peta hanya garis tengah yang meleset beberapa meter; sudah digeser ke celah di antara tapak rumah, dan kolam yang kini jadi
// bangunan sudah dikeringkan menurut citra Sentinel-2 (enam tanggal bebas awan, Juli sampai September 2026). Berkas ini menjaga supaya tidak ada benda yang berdiri di atas air.
const KOLAMATAP = [[-656,718,4.6,[[-6506,7152,-6520,7138,-6581,7138,-6609,7158,-6613,7172,-6614,7203,-6513,7215,-6507,7201]],[[-6500,7150,-6518,7132,-6583,7132,-6614,7154,-6619,7171,-6620,7208,-6509,7222,-6501,7202]]],[-81,1757,14.8,[[-877,17512,-888,17603,-738,17620,-728,17529]],[[-882,17505,-895,17608,-733,17627,-721,17524]]]]; // kolam hotel di atap podium: x, z, tinggi, cincin air, cincin bibir
// apakah titik ini di atas air? Sungai, selokan, dan kolam di petaknya
const kotakAir = d => d.wk || (d.wk = (d.w || []).map(r => { let a = 1e9, b = 1e9, c = -1e9, e = -1e9; const q = r[0]; for (let i = 0; i < q.length; i += 2) { a = Math.min(a, q[i]); c = Math.max(c, q[i]); b = Math.min(b, q[i + 1]); e = Math.max(e, q[i + 1]); } return [a, b, c, e]; }));
function jenisAir(x, z) { const d = CELLS[ck(x, z)]; if (!d || !d.w || !d.w.length) return -1; const X = (x - Math.floor(x / CS) * CS) * 10, Z = (z - Math.floor(z / CS) * CS) * 10; const n = kotakAir(d).findIndex((b, i) => X > b[0] && X < b[2] && Z > b[1] && Z < b[3] && inRing(d.w[i][0], X, Z) && !d.w[i].slice(1).some(h => inRing(h, X, Z))); return n < 0 ? -1 : (d.wf[n] || [0])[0]; }
const diAirMurni = (x, z) => jenisAir(x, z) >= 0;
// tempat yang tidak boleh ditanami atau ditaruhi apa pun: air dan rel
const diAir = (x, z) => diAirMurni(x, z) || diRel(x, z);
// sama, tetapi untuk titik dalam kerangka gambar yang sedang aktif
const jalanDi = (x, z, r = .4) => airDi(x, z, (a, b) => diJalan(a, b, r)); // titik dalam kerangka gambar aktif ada di badan jalan
const airDi = (x, z, f = diAir) => { const e = base.elements; return f(e[0] * x + e[8] * z + e[12], e[2] * x + e[10] * z + e[14]); };
// sisi bangunan dari a ke e: 0 tidak menghadap air, 1 hanya selokan kecil (ditutup pelat beton seperti di depan toko), 2 sungai, kanal, atau kolam
function tepiAir(a, e, nx, nz) { const d = CELLS[ck((a[0] + e[0]) / 2 + nx, (a[1] + e[1]) / 2 + nz)]; if (!d || !d.w || !d.w.length) return 0; const L = Math.hypot(e[0] - a[0], e[1] - a[1]), n = Math.max(2, Math.ceil(L / 1.1)); let r = 0; for (const j of [.4, 1, 1.8]) for (let i = 0; i <= n; i++) { const t = jenisAir(a[0] + (e[0] - a[0]) * i / n + nx * j, a[1] + (e[1] - a[1]) * i / n + nz * j); if (t === 3) r = 1; else if (t >= 0) return 2; } return r; }
// pelat beton penutup selokan, dalam kerangka muka bangunan
function pelat(L, D = 2.3) { box(0, -.12, D / 2, L, .19, D, '#b9b4a8', 'stone'); for (let x = -L / 2 + 1.2; x < L / 2; x += 1.2) box(x, .065, D / 2, .05, .012, D, '#7f7b72', 'solid'); }
// halte yang kebetulan di atas aliran air berdiri di atas pelat jembatan kecil
const alasHalte = (L, W = 3) => { if ([-1, -.5, 0, .5, 1].some(u => [-1, 0, 1].some(v => airDi(u * L / 2, v * W / 2, diAirMurni)))) box(0, -.2, 0, L + 1.6, .22, W + .4, '#aaa598', 'stone'); };
