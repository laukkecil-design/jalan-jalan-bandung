// Pusat belanja, rumah sakit, dan dua kampus Tamansari, digambar sendiri dengan acuan foto detikcom dan ANTARA:
// Trans Studio Mall, Trans Luxury, Pasar Baru Trade Center, Cihampelas Walk, RSHS, Unpas, dan Unisba. Denah tetap dari data peta.
// memilih sisi denah yang paling panjang ke arah tertentu (0 = selatan, PI/2 = timur)
const sisiKe = (p, arah) => { let m = -1e9, k = 0; p.forEach((a, i) => { const e = p[(i + 1) % p.length], L = Math.hypot(e[0] - a[0], e[1] - a[1]); if (L < 1) return; const n = Math.atan2((e[1] - a[1]) / L, -(e[0] - a[0]) / L), s = L * Math.max(-.2, Math.cos(n - arah) ** 3); if (s > m) { m = s; k = i; } }); return k; };
const badan = (p, y0, y1, W, atap) => { CW.push(poly(p.flat(), y1)); datar(p, y1 - .5, atap); sisi(p, L => { box(0, y0, -.25, L + .25, y1 - y0, .5, W, 'wall'); }); };
const baris = (L, jarak, fn) => { const n = Math.max(1, Math.round(L / jarak)); for (let i = 0; i < n; i++) fn((i + .5) * L / n - L / 2, L / n, i, n); };

// ---------- Trans Studio Mall: kotak biru tua, bingkai merah berkisi, serambi kaca, limas kaca di atap ----------
function tsm(c, b) {
  const p = outline(c, b), N = '#3a4959', H = 27, S = sisiKe(p, -PI / 2); CW.push(poly(p.flat(), H)); datar(p, H - .8, '#aeb7b6');
  sisi(p, (L, i) => {
    box(0, 8.4, -.3, L + .3, H - 8.4, .6, N, 'solid'); box(0, 0, -1.4, L, 8.4, .3, KACA, 'dark'); box(0, 7.4, .5, L + .6, 1, 2.6, '#cfc8b8', 'solid'); box(0, 0, .3, L, .3, 3, '#b9b2a4', 'tile');
    baris(L, 8, (x, w) => { box(x, .3, .9, .9, 7.2, .9, '#cbbfa6', 'solid'); box(x, 8.4, .03, .08, H - 8.4, .06, '#2a3744', 'solid'); }); for (const y of [13, 17.6, 22.2]) box(0, y, .03, L, .08, .06, '#2a3744', 'solid');
    if (i === S) { const w = Math.min(38, L * .6), R = '#c8202c', X = L * .16; box(X, 8.6, .9, w, 1.4, 1.8, R, 'solid'); box(X, 20.4, .9, w, 1.7, 1.8, R, 'solid'); for (const s of [-1, 1]) box(X + s * (w / 2 - .8), 8.6, .9, 1.6, 13.4, 1.8, R, 'solid'); box(X, 10, .1, w - 3, 10.4, .1, '#33222a', 'solid'); for (let k = 0; k < 11; k++) box(X, 10.3 + k * .94, .5, w - 3, .2, .7, '#a9493f', 'solid'); baris(w - 3, 2.6, x => box(X + x, 10, .4, .14, 10.4, .5, '#8d3a35', 'solid')); sign('TRANS STUDIO MALL', X, 22.9, .1, w * .8, 2.6, '', '#f3f4f4'); }
    if (i === S) { for (const x of [-L * .37]) { sign('TSM', x, 18.4, .1, 11, 5, '', '#f3f4f4'); sign('TRANS STUDIO MALL', x, 16.4, .1, 11, 1.2, '', '#f3f4f4'); }
      const kupu = (x, y, r) => { for (const s of [-1, 1]) { put(G.ball, '#5fd0d8', x + s * r * .55, y + r * .35, .15, r * .6, r * .5, .12, 'solid', 0, 0, s * .5); put(G.ball, '#8f7fe0', x + s * r * .4, y - r * .35, .15, r * .4, r * .4, .12, 'solid', 0, 0, -s * .4); } box(x, y - r * .5, .25, r * .1, r, .1, '#171d24', 'solid'); }; kupu(-L * .37, 12.8, 2.4); kupu(L * .43, 17, 2.6); }
  });
  at(2832, 2086, -.15, () => { const s = 15, a = [[-s, s], [s, s], [s, -s], [-s, -s]]; for (let i = 0; i < 4; i++) { const u = a[i], v = a[(i + 1) % 4]; tri([u[0], H, u[1], v[0], H, v[1], 0, H + 17, 0], i % 2 ? '#7fb5ad' : '#93c4bb', 'solid'); for (let k = 1; k < 6; k++) { const f = k / 6, m = [(u[0] + v[0]) / 2 * (1 - f), (u[1] + v[1]) / 2 * (1 - f)]; box(m[0], H + 17 * f, m[1], u[0] === v[0] ? .2 : 2 * s * (1 - f), .16, u[0] === v[0] ? 2 * s * (1 - f) : .2, '#5d8f88', 'solid'); } } });
}
// menara berlapis pita kaca dan terakota, mahkota kaca di puncak
function pitaMenara(c, b, y0, y1, W, nama) { const p = outline(c, b), n = Math.round((y1 - y0) / 3.6), h = (y1 - y0) / n, S = sisiKe(p, 0); badan(p, y0, y1, W, '#a9b0b0'); sisi(p, (L, i) => { for (let k = 0; k < n; k++) { box(0, y0 + k * h + 1.1, .03, L, 1.7, .1, KACA, 'dark'); box(0, y0 + k * h + .82, .12, L + .2, .22, .4, '#d9d2c4', 'solid'); } baris(L, 5, x => box(x, y0, .1, .5, y1 - y0, .3, W, 'solid')); box(0, y1, .1, L + 1, 2.4, .4, '#8fb9b4', 'solid'); box(0, y1 + 2.4, .3, L + 1.6, .4, 1.2, '#e6e8e6', 'solid'); if (i === S && nama && L > 8) sign(nama, 0, y1 + .5, .4, L * .8, 1.6, '', '#fff'); }); }

// ---------- Pasar Baru: panel putih, lajur merah marun, kaca tegak, serambi krem dengan huruf besar ----------
function pasarBaru(c, b) {
  const p = outline(c, b), H = 26, W = '#efece6', M = '#9c3a44', K = '#dcd3bd', S = sisiKe(p, PI / 2); badan(p, 0, H, W, '#b8b4aa');
  sisi(p, (L, i) => {
    for (const y of [8.6, 17]) { box(0, y, .25, L + .4, .5, .9, '#f8f6f1', 'solid'); box(0, y - .3, .12, L + .2, .3, .5, '#cfc9bd', 'solid'); } box(0, H - .4, .3, L + .6, .9, 1.1, '#f8f6f1', 'solid'); if (L < 6) return;
    baris(L, 7.4, (x, w, k) => { if (i === S && Math.abs(x) < 17) return; box(x - w * .27, 9.1, .08, 1.3, 16.4, .2, M, 'solid'); box(x + w * .27, 9.1, .08, 1.3, 16.4, .2, M, 'solid'); if (k % 2) { box(x, 9.6, .06, 1.9, 15.4, .14, KACA, 'dark'); for (let j = 1; j < 7; j++) box(x, 9.6 + j * 2.2, .16, 1.9, .1, .08, '#cfd6d4', 'solid'); } box(x, .4, .04, w * .74, 4.4, .12, k % 3 ? KACA : '#6a625a', 'dark'); box(x, 5.2, .5, w * .86, 1.3, .2, ['#1f7a4a', '#2c5aa0', '#c43a2e', '#e4e0d4'][k % 4], 'solid'); box(x - w / 2, 0, .3, .9, 8.4, .8, K, 'solid'); });
    if (i === S) { // gerbang utama ke Jalan Otto Iskandar Dinata
      for (const x of [-15, -9.4, -5.4, 5.4, 9.4, 15]) box(x, 9.1, .1, 1.7, 16.4, .3, M, 'solid'); for (const x of [-12.2, 12.2, 0]) { const w = x ? 1.8 : 6; box(x, 9.6, .08, w, 15.6, .2, KACA, 'dark'); for (let j = 1; j < 8; j++) box(x, 9.6 + j * 1.95, .2, w, .12, .1, '#dfe4e2', 'solid'); if (!x) for (const q of [-1, 1]) box(q, 9.6, .2, .12, 15.6, .1, '#dfe4e2', 'solid'); }
      box(0, 6.7, 2.4, 33, 1.1, 5.4, '#f8f6f1', 'solid'); box(0, 7.8, 2.6, 34.4, .5, 6, '#f8f6f1', 'solid'); box(0, 5.9, 2.2, 32, .8, 4.8, '#cfc9bd', 'solid'); for (const x of [-14.4, -5.6, 5.6, 14.4]) { box(x, 0, 1.7, 2.2, 5.9, 1.7, K, 'solid'); box(x, 0, 1.7, 2.4, .9, 1.9, '#5a4038', 'solid'); solid(x, 1.7, 2.2, 1.8, 6); } box(0, .1, .06, 28, 5.6, .1, '#2d2b2c', 'dark');
      sign('PASAR BARU TRADE CENTER', 0, 8.45, 5.2, 27, 2.1, '', '#7d8286'); sign('PASAR BARU TRADE CENTER', -.08, 8.52, 5.3, 27, 2.1, '', '#fbfbfa'); for (const [x, w, k] of [[-10, 5, '#e9edf0'], [10, 5, '#3c79ae'], [0, 7, '#c9322f']]) box(x, 4.3, 3.5, w, 1.4, .2, k, 'solid'); }
  });
}
// ---------- Cihampelas Walk: bingkai putih miring berlangit-langit kayu dengan lampu, balkon kafe dua lantai ----------
function ciwalk(c, b) { const p = outline(c, b); CW.push(poly(p.flat(), 12)); at(-631.5, -1390.5, -.55, () => {
  const W = '#f0f1ef', Y = '#a9713c'; // tampak depan melebar ke atas kanan
  for (let i = 0; i < 5; i++) box(0, i * .16, 8.4 + (5 - i) * .42, 30, .16, .5, '#a7a39a', 'solid'); box(0, 0, 0, 30, .8, 17, '#b5b0a5', 'tile');
  const sudut = [[-13, .8], [-10.8, 13.4], [16.6, 11], [13, .8]]; for (let i = 0; i < 3; i++) { const [x0, y0] = sudut[i], [x1, y1] = sudut[i + 1], L = Math.hypot(x1 - x0, y1 - y0); put(G.box, W, (x0 + x1) / 2, (y0 + y1) / 2 - (i === 1 ? 0 : 0), 0, L + .7, .7, 17, 'solid', 0, 0, Math.atan2(y1 - y0, x1 - x0)); put(G.box, Y, (x0 + x1) / 2 + (i === 0 ? .42 : i === 2 ? -.42 : 0), (y0 + y1) / 2 - (i === 1 ? .42 : 0), .1, L - .4, .16, 16.4, 'solid', 0, 0, Math.atan2(y1 - y0, x1 - x0)); }
  box(1, .8, -6.6, 24.6, 9.8, .5, '#6d4526', 'solid'); for (const x of [-9, -4.6, 0, 4.6, 9]) box(x, 1, -6.2, 3.7, 3.6, .1, KACA, 'dark'); for (const x of [-7, -1.5, 4, 9.6]) box(x, 6.2, -6.2, 4.4, 2.7, .1, KACA, 'dark');
  box(0, 5, -1.6, 23.6, .7, 10, W, 'solid'); box(-2.4, 5, 3.4, 9, .7, 4, W, 'solid'); for (const x of [-10, -5.6, -.6, 5, 10]) cyl(x, .8, 3, .36, .36, 4.3, W, 14); for (const x of [-5.6, .9]) cyl(x, .8, 4.7, .36, .36, 4.3, W, 14);
  for (let i = 0; i < 30; i++) box(-6.8 + i * .3, 5.7, 5.3, .12, 2.1, .12, '#8a5a30', 'solid'); for (const [x, w] of [[-9.3, 4.6], [7, 9.4]]) { box(x, 5.7, 3.3, w, .1, .1, '#d9b98c', 'solid'); box(x, 6.6, 3.3, w, .1, .1, '#d9b98c', 'solid'); baris(w, .4, q => box(x + q, 5.7, 3.3, .05, .9, .05, '#e8d6b8', 'solid')); }
  box(6.9, 8.6, .4, 9.6, .5, 6, '#a5461f', 'solid'); sign('Cihampelas Walk', 3.6, 9.4, 3.6, 8, 1.3, '', '#c6e08a'); sign('RESTORAN', -2.4, 8, 5.4, 6, .9, '', '#fff3d8'); sign('KAFE', -5.4, 4, 3.5, 3.6, .8, '', '#fff3d8');
  for (let i = 0; i < 9; i++) for (let k = 0; k < 4; k++) { const x = -9.6 + i * 2.9 + (k % 2) * 1.2; if (x < 14.5) put(G.ball, '#fff0c0', x, 12.55 - (x + 10.8) * .0876, 6.4 - k * 3.2, .16, .08, .16, 'solid'); }
  semak(-13.6, 9.4, 3); semak(13.6, 9.4, 3); }); }

// ---------- RSHS, Gedung Ibu dan Anak: dua menara putih berjendela biru, lobi berkolom krem, dinding motif batik ----------
const jendelaRS = (p, y0, y1, S) => { const n = Math.floor((y1 - y0 - 1.6) / 3.7); sisi(p, (L, i) => { if (L > 5) baris(L, 4.6, (x, w, k) => { for (let j = 0; j < n; j++) { const y = y0 + 1 + j * 3.7; box(x, y, .03, 2.5, 2.3, .1, '#5f9fc4', 'dark'); box(x, y, .1, .1, 2.3, .06, '#eef0ec', 'solid'); box(x, y + 1.5, .1, 2.5, .1, .06, '#eef0ec', 'solid'); } box(x - w / 2, y0, .12, .35, y1 - y0, .3, '#e3e1d9', 'solid'); }); box(0, y1 - .9, .2, L + .5, .9, .5, '#8d6b52', 'solid'); box(0, y1, .3, L + .9, .35, .9, '#f4f3ee', 'solid'); baris(L, 1.1, x => put(G.box, '#d9c3a2', x, y1 - .45, .47, .34, .34, .05, 'solid', 0, 0, PI / 4)); }); };
function rshsBawah(c, b) { const p = outline(c, b), W = '#ecebe4', K = '#e6dcc4', S = sisiKe(p, -PI / 2); badan(p, 0, 11, W, '#c3c1b8'); sisi(p, (L, i) => {
  box(0, 10.5, .4, L + .8, .7, 1.2, '#6d4b45', 'solid'); if (L < 6) return; if (i !== S) { baris(L, 4.4, x => { for (const y of [1, 5.8]) box(x, y, .03, 2.7, 3, .1, '#5f9fc4', 'dark'); }); return; }
  const w = L * .62; box(0, .2, .05, w, 8.6, .12, '#6db8c4', 'dark'); box(0, 8.8, 2, w + 1.4, 1.9, 4.4, K, 'solid'); box(0, 10.7, 2, w + 2, .35, 5, '#6d4b45', 'solid'); baris(w, 4.4, (x, q, k, n) => { box(x - q / 2, 0, 3.4, 1.1, 8.8, 1.1, K, 'solid'); solid(x - q / 2, 3.4, 1.1, 1.1, 9); if (k === n - 1) { box(x + q / 2, 0, 3.4, 1.1, 8.8, 1.1, K, 'solid'); solid(x + q / 2, 3.4, 1.1, 1.1, 9); } });
  for (const s of [-1, 1]) { const x = s * (w / 2 + (L - w) / 4); box(x, 1, .1, (L - w) / 2 - 1.4, 7.4, .16, '#23415c', 'solid'); for (let r = 0; r < 6; r++) baris((L - w) / 2 - 1.6, 1.2, (q, _, k) => put(G.ball, (r + k) % 2 ? '#f1f1ec' : '#7fb0c8', x + q, 1.7 + r * 1.2, .2, .5, .24, .06, 'solid', 0, 0, (r + k) % 2 ? .6 : -.6)); }
  sign('RS HASAN SADIKIN', 2, 12.9, 4.2, 14, 1.5, '', '#0b5f78'); sign('GEDUNG IBU DAN ANAK', 0, 11.2, 4.2, 18, 1.5, '', '#22313b'); put(G.ball, '#21a08c', -6.8, 13.9, 4.2, .75, .4, .1); put(G.ball, '#b4cf3a', -7.6, 13.3, 4.2, .4, .75, .1); }); }
const rshsMenara = y1 => (c, b) => { const p = outline(c, b); badan(p, 11, y1, '#f0efe9', '#c9c7be'); jendelaRS(p, 11, y1); };

// ---------- Universitas Pasundan, Tamansari: bingkai panel perak, kaca biru, huruf emas ----------
function unpas(c, b) { const p = outline(c, b), H = 19, W = '#c9ccce', G_ = '#f0bb3c', S = sisiKe(p, -PI / 2); badan(p, 0, H, '#d6d7d5', '#b9bcbc'); sisi(p, (L, i) => {
  if (L < 5) return; if (i !== S) { baris(L, 6, (x, w, k) => { for (let j = 0; j < 4; j++) { box(x, 1.2 + j * 4.5, .03, w * .7, 2.3, .1, '#35566c', 'dark'); box(x, .8 + j * 4.5, .2, w * .8, .3, .5, '#c9a24a', 'solid'); } }); return; }
  const w = Math.min(25, L); box(0, 0, 2.6, w - 3, H - 1, .2, '#2f5574', 'dark'); for (const s of [-1, 1]) box(s * (w / 2 - 1.5), 0, 2, 3, H + 1, 4, W, 'solid'); box(0, H - 3.4, 2, w, 4.4, 4, W, 'solid'); box(0, H + 1, 2, w + 1, .4, 5, '#e4e6e6', 'solid'); box(0, H - .4, 4.04, w - 6, .9, .06, '#2f5574', 'dark'); for (const y of [4.8, 8.2, 11.6]) box(0, y, 2.9, w - 6, .9, .5, W, 'solid'); baris(w - 6, 2.2, x => box(x, 5.7, 2.75, .1, 9.9, .1, '#1f3a52', 'solid')); for (let y = 2; y < H; y += 2.4) for (const s of [-1, 1]) box(s * (w / 2 - 1.5), y, 4.02, 3, .06, .04, '#9da2a5', 'solid');
  sign('UNIVERSITAS PASUNDAN', 0, H - 2.7, 4.1, w * .8, 1.9, '', G_); box(0, 0, 4.2, 5, 9, 1.6, W, 'solid'); box(0, 3.4, 5.04, 3.4, 4.6, .1, '#d9a92f', 'solid'); put(G.cylR || (G.cylR = flat(new T.CylinderGeometry(1, 1, 1, 24).rotateX(PI / 2))), '#4a3a1c', 0, 6.3, 5.1, 1.2, 1.2, .08); put(G.cylR, '#e9c65a', 0, 6.3, 5.13, .9, .9, .1); sign('UNIVERSITAS PASUNDAN', 0, 3.7, 5.12, 3.2, .7, '', '#3a2c12'); box(0, 0, 5.05, 2.4, 2.7, .1, KACA, 'dark'); solid(0, 2.2, w, 4.4, H);
  for (const s of [-1, 1]) if (L > 34) { const X = s * (w / 2 + (L - w) / 4); baris((L - w) / 2, 5, x => { for (let j = 0; j < 4; j++) { box(X + x, 1.2 + j * 4.5, .03, 3.6, 2.3, .1, '#35566c', 'dark'); box(X + x, .8 + j * 4.5, .3, 4.4, .35, .8, '#c9a24a', 'solid'); } }); } }); }
// ---------- Unisba: gedung putih berjendela bundar, rangka baja biru, tugu batu di gerbang ----------
const unisba = (y0, y1, depan) => (c, b) => { const p = outline(c, b), W = '#eef0ee', B = '#3f6f94', S = sisiKe(p, 1.2), n = Math.round((y1 - y0) / 3.7), h = (y1 - y0) / n; G.cylR || (G.cylR = flat(new T.CylinderGeometry(1, 1, 1, 24).rotateX(PI / 2))); badan(p, y0, y1, W, '#b9bdbc'); sisi(p, (L, i) => {
  box(0, y1, .1, L + .6, .4, .9, B, 'solid'); if (L < 4) return; for (let j = 0; j < n; j++) { const y = y0 + j * h; for (const s of L > 12 ? [-1, 1] : []) { put(G.cylR, '#cfd5d6', s * (L / 2 - 1.6), y + 1.9, .06, .92, .92, .16); put(G.cylR, '#26343f', s * (L / 2 - 1.6), y + 1.9, .12, .74, .74, .14); } const l = L > 12 ? L - 6 : L - 1.4; box(0, y + 1.1, .03, l, 1.8, .1, KACA, 'dark'); baris(l, 2.4, x => box(x, y + 1.1, .1, .1, 1.8, .06, W, 'solid')); box(0, y + 3.2, .2, l, .18, .6, B, 'solid'); }
  if (i === S && depan) { const m = Math.max(2, Math.round(L / 6)); for (let k = 0; k <= m; k++) { const x = -L / 2 + 1 + k * (L - 2) / m; if (!jalanDi(x, 3.6)) { cyl(x, 0, 3.6, .22, .22, y1 - 2, B, 12); solid(x, 3.6, .5, .5, 0); } box(x, y1 - 2.2, 1.8, .2, .2, 3.6, B, 'solid'); box(x, 4, 1.8, .2, .2, 3.6, B, 'solid'); } for (const y of [4, 7.7, y1 - 2.2]) box(0, y, 3.6, L - 1.6, .24, .24, B, 'solid'); box(0, 4.1, 1.9, L - 2, .14, 3.4, '#9fb7c6', 'solid'); sign('UNIVERSITAS ISLAM BANDUNG', 0, y1 + .5, .5, Math.min(26, L * .8), 1.7, '', '#1d4a70');
    at(-L / 2 + 3, 7, 0, () => { box(0, 0, 0, 2, 2.2, 1.1, '#77746e', 'stone'); box(0, 2.2, 0, 1.9, 2.3, 1, '#3a3d40', 'solid'); box(0, 4.5, 0, 2.3, .3, 1.4, '#e8e8e4', 'solid'); hip(0, 4.8, 0, 2.3, .5, 1.4, '#dcdcd6'); sign('UNISBA', 0, 2.75, .53, 1.7, .5, '', '#f2f2ee'); put(G.cylR, '#e8e8e4', 0, 3.85, .5, .5, .5, .06); put(G.cylR, '#3a3d40', 0, 3.85, .53, .4, .4, .06); solid(0, 0, 2.2, 1.3, 5); }); } }); };

{ const T_ = (k, o) => { PAKU[k] = Object.assign(PAKU[k] || {}, o); }, G1 = fn => ({ ganti: 1, fn }), kosong = G1(() => { });
  T_('18,14', { 1: G1(tsm), 6: kosong, 7: kosong, 8: kosong, 9: kosong, 10: kosong, 11: kosong });
  T_('18,13', { 5: { k: 3, kol: '#cfa258', gy: 2 } });
  T_('18,15', { 29: { k: 3, kol: '#cbbfa6', gy: 2 }, 35: G1((c, b) => pitaMenara(c, b, 28.1, 82, '#a9705a', 'THE TRANS LUXURY HOTEL')) });
  T_('-6,8', { 64: G1(pasarBaru), 66: { kol: '#efece6', gy: 2 } });
  T_('-5,-10', { 8: { k: 3, kol: '#f0efea', gy: 1 }, 9: G1(ciwalk) });
  T_('-10,-8', { 5: G1(rshsBawah), 15: G1(rshsMenara(37)), 16: G1(rshsMenara(37)) });
  T_('-2,-2', { 1: G1(unpas) }); T_('-3,-3', { 91: G1(unisba(0, 11.1, 1)), 94: G1(unisba(11.1, 34.9)), 20: { k: 3, kol: '#eef0ee', gy: 2 } });
  LAPANG.push([-631.5, -1390.5, -.55, 34, 40]); }
