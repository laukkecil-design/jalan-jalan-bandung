// Penanda ikon kecamatan: papan tinggi, dinding huruf, dan gapura pasar di tepi jalan utama, nama besar di semua sisi gedung yang menghadap jalan,
// serta muka baru untuk ikon yang tadinya polos (Terminal Leuwipanjang menurut foto berita).
const TANDA = {
  // papan tinggi bermuka dua, terbaca dari kedua arah jalan: mal, rumah sakit, toserba, hotel
  T(t, bg, fg, ac, sub) {
    box(0, 0, -.7, 2.6, .5, 1.5, '#6f6a62', 'stone'); box(0, .5, -.7, 1.1, 7, .4, '#8f979b', 'solid'); rimbun(0, .1, 2.5, .5, .4); solid(0, -.7, 2.6, 1.5, 0);
    for (const s of [-1, 1]) at(s * 1, -.6, s * .92, () => { box(0, 3.2, 0, 2.9, 4.1, .24, bg, 'solid'); box(0, 7.3, 0, 3.1, .22, .4, ac, 'solid'); box(0, 3, 0, 3.1, .22, .4, ac, 'solid'); sign(t, 0, sub ? 4.3 : 3.6, .14, 2.7, sub ? 2.7 : 3.4, bg, fg); if (sub) { box(0, 3.25, .02, 2.9, .85, .24, ac, 'solid'); sign(sub, 0, 3.3, .15, 2.6, .74, ac, bg); } });
  },
  // dinding huruf rendah berpondasi batu: kampus, museum, stadion, taman
  D(t, bg, fg, ac, sub) {
    box(0, 0, -.6, 8.8, .5, 1, '#6f6a62', 'stone'); box(0, .5, -.6, 8.4, 2.05, .42, bg, 'solid'); box(0, 2.55, -.6, 8.8, .16, .7, ac, 'solid'); box(-4.45, 0, -.6, .7, 3.5, .8, ac, 'solid'); box(-4.45, 3.5, -.6, .9, .16, 1, bg, 'solid');
    nama(t, .1, sub ? 1.3 : 1.05, -.36, 7.9, 1.05, fg); if (sub) nama(sub, .1, .72, -.36, 7.6, .42, ac); rimbun(.2, .15, 7.8, .02, .4); solid(0, -.6, 9.2, 1, 3);
  },
  // gapura pasar: dua tiang, balok bertulisan di dua muka, atap genteng kecil
  G(t, bg, fg, ac, sub) {
    for (const s of [-1, 1]) { box(s * 4.6, 0, -.55, .8, 4.6, .8, '#eceae0', 'solid'); box(s * 4.6, 0, -.55, 1, .9, 1, ac, 'solid'); box(s * 4.6, 2.2, -.55, .9, .3, .9, ac, 'solid'); solid(s * 4.6, -.55, .9, .9, 0); }
    box(0, 4.45, -.55, 10, 1.6, .5, bg, 'solid'); box(0, 4.3, -.55, 10.2, .18, .66, ac, 'solid'); for (const s of [-1, 1]) { put(G.box, '#9a4a35', 0, 6.42, -.55 + s * .5, 10.8, .12, 1.3, 'solid', 0, s * .68); for (const x of [-5.1, 5.1]) tri(x > 0 ? [x, 6.05, .3, x, 6.05, -1.4, x, 6.8, -.55] : [x, 6.05, -1.4, x, 6.05, .3, x, 6.8, -.55], '#eceae0', 'solid'); } box(0, 6.76, -.55, 11, .16, .3, '#7a3a2a', 'solid');
    for (const r of [0, PI]) at(0, -.55, r, () => { nama(t, 0, sub ? 4.98 : 4.75, .27, 9.4, sub ? .85 : 1.05, fg); if (sub) nama(sub, 0, 4.55, .27, 8, .36, '#ffffff'); });
  }
};
const TITIKTANDA = [], pasangTanda = (j, x, z, ry, ...a) => TITIKTANDA.push([j, x, z, ry, a[0]]) && lm(x, z, () => at(x, z, ry, () => TANDA[j](...a)), j === 'T' ? 6 : 6.5);
for (const q of [
  ['T', -1546.9, -22.5, .092, 'ISTANA\nPLAZA', '#1d2a44', '#f0d08a', '#c9a23a'], ['D', -3360.6, -245, -.244, 'HUSEIN SASTRANEGARA', '#1f5fa8', '#fff', '#f0c02e', 'BANDAR UDARA BANDUNG'],
  ['D', -993.2, 677.4, 3.08, 'STASIUN BANDUNG', '#f1f0ea', '#26327c', '#ee6b1f', 'PINTU UTARA'], ['T', -739, 1166.3, 1.395, 'PASAR\nBARU', '#b8242c', '#fff', '#f0c02e', 'TRADE CENTER'],
  ['G', -2298.1, 1385.3, -.123, 'PASAR ANDIR', '#2f5f9e', '#ffe07a', '#d9b43c'], ['D', -1953.5, 980, -1.6, 'BINUS @BANDUNG', '#1f5fae', '#fff', '#f0892a', 'PASKAL HYPER SQUARE'], ['T', -1922.7, 1095.1, .048, '23\nPASKAL', '#2b2f33', '#fff', '#d6552a', 'SHOPPING'],
  ['G', -2578.8, 914.3, .689, 'PASAR CIROYOM', '#2f5f4a', '#fff', '#e58a2a'], ['G', -5121.6, 2232.2, -.995, 'PASAR CIJERAH', '#24806f', '#fff', '#e58a2a'],
  ['G', -4943.1, 4144.4, 3.035, 'SENTRA KAIN CIGONDEWAH', '#1f5a9a', '#fff', '#d9689a', 'KAIN KILOAN'], ['T', -2636.7, 2498.7, 2.145, 'FESTIVAL\nCITYLINK', '#f4f6f4', '#2f8a3a', '#e8622a'],
  ['D', -823.2, 3422.2, 3.038, 'MUSEUM SRI BADUGA', '#eceade', '#6e2f24', '#9a4a35', 'MUSEUM NEGERI JAWA BARAT'], ['G', -1104.6, 2652.6, 2.441, 'PASAR ANYAR', '#1f6a8a', '#ffe07a', '#d9b43c', 'ASTANA ANYAR'],
  ['T', -596.1, 1867.5, 3.001, 'YOGYA', '#ffffff', '#d3222a', '#1f8a4a', 'KEPATIHAN'], ['G', -3325.5, 4208.4, -.344, 'PASAR INDUK CARINGIN', '#1f6a42', '#ffd84a', '#e58a2a', 'SAYUR DAN BUAH'],
  ['T', -3396.9, 5891.3, -2.195, 'MIKO\nMALL', '#c8202c', '#fff', '#f0c02e', 'KOPO'], ['T', -1743.5, 4348.4, 1.494, 'TERMINAL\nLEUWIPANJANG', '#23344f', '#f0892a', '#c9ab72', 'BUS'],
  ['T', -1686.8, 3223.3, -1.82, 'RS\nIMMANUEL', '#f4f6f4', '#1f4f9a', '#d3222a', 'IGD 24 JAM'], ['G', 3112, 5282.8, -1.226, 'PASAR KORDON', '#1f6a42', '#ffd84a', '#d3222a'],
  ['G', 1316, 6080.3, 1.348, 'PANGHEGAR WATERBOOM', '#1f8ac0', '#fff', '#f0c02e'], ['T', 6440.9, 3560.5, -3.057, 'RS\nAL ISLAM', '#f4f6f4', '#1f7a4a', '#e0a92a', 'IGD 24 JAM'],
  ['T', 6681.2, 3544.2, -3.073, 'DEPO\nBANGUNAN', '#f3c51f', '#c8202c', '#c8202c'], ['D', 3625.8, 4239.2, -2.792, 'UNINUS', '#1f6a42', '#fff', '#e0b12e', 'UNIVERSITAS ISLAM NUSANTARA'],
  ['D', 10445.5, 4614.2, 1.631, 'MASJID RAYA AL JABBAR', '#e9ecec', '#1f5a6a', '#2f9ab0', 'PROVINSI JAWA BARAT'], ['D', 11236, 5806.8, -.016, 'STADION GBLA', '#1f5fae', '#f5d21a', '#e8b62e', 'GELORA BANDUNG LAUTAN API'],
  ['T', 9549.3, 5287.9, -2.729, 'SUMMARECON\nMALL', '#ffffff', '#1f2a2a', '#5a9a3a', 'BANDUNG'], ['D', 11614, 2900.2, -1.1, 'UIN BANDUNG', '#f2f4ef', '#1f6a42', '#e0a92a', 'SUNAN GUNUNG DJATI'],
  ['T', 11041.1, 2166.3, -1.336, 'TRANS\nMART', '#c81f2b', '#fff', '#1f4f9a'], ['D', 10732.6, 3273.2, -3.071, 'UM BANDUNG', '#1f3f8a', '#fff', '#f0c02e', 'UNIVERSITAS MUHAMMADIYAH BANDUNG'],
  ['T', 9473, 840.2, 2.925, 'UBERTOS', '#d6552a', '#fff', '#f0c02e', 'TOWN SQUARE'], ['T', 1532.8, 3163.2, -2.361, 'HOTEL\nHORISON', '#1f3566', '#f0d08a', '#c9a23a'],
  ['D', 211.7, 2488.4, 1.496, 'UNIVERSITAS PASUNDAN', '#1f6a3f', '#f5d21a', '#e0b12e', 'KAMPUS LENGKONG BESAR'], ['D', 3863.5, 3007.4, -1.77, 'PT PINDAD', '#1f4f9a', '#fff', '#c9ced0', 'INDUSTRI ALAT BERAT'],
  ['G', 3716.9, 2180.7, -1.546, 'PASAR KIARACONDONG', '#2a62b8', '#ffe07a', '#d8512c'], ['D', 6898.2, 309.8, 2.838, 'SPORT JABAR ARCAMANIK', '#1f5aa8', '#fff', '#e2752a', 'STADION DAN PUSAT OLAHRAGA'],
  ['T', 4969.8, 1195.6, 2.724, 'GRIYA', '#ffffff', '#1f8a4a', '#d3222a', 'ANTAPANI'], ['T', 6126.1, -250.8, 3.039, 'RS\nHERMINA', '#ffffff', '#1f8a5a', '#1f8a5a', 'IGD 24 JAM'],
  ['D', -61.9, 484.8, 1.52, 'BALAI KOTA BANDUNG', '#f4f2ea', '#23344f', '#2f7a4a', 'PEMERINTAH KOTA BANDUNG'], ['G', 1252.2, 1462.5, .461, 'PASAR KOSAMBI', '#1f6a5a', '#fff', '#e0a92a', 'THE HALLWAY SPACE'],
  ['D', 798.4, -590.5, -1.559, 'LAPANGAN GASIBU', '#b8452c', '#fff', '#f0c02e'], ['T', -41.8, 254.6, -1.566, 'BIP', '#c8202c', '#fff', '#23344f', 'MERDEKA'],
  ['T', -190.4, -873, 1.601, 'BALTOS', '#d3222a', '#fff', '#2fb0a4', 'TAMANSARI'], ['D', 10016.9, 836.4, -.037, 'ALUN-ALUN UJUNGBERUNG', '#7a3f2c', '#f4e7c3', '#d9b43c', 'BANDUNG TIMUR'],
  ['D', 9952.1, 833.6, -.082, 'MASJID BESAR KAUM', '#2f7a4a', '#fff', '#e0b12e', 'UJUNGBERUNG'], ['G', 10105, 840.4, -.062, 'PASAR UJUNGBERUNG', '#7a3f2c', '#f4e7c3', '#d9b43c'],
  ['T', 7135.9, -211.7, -.127, 'BORMA', '#f5c81f', '#c8202c', '#c8202c', 'TOSERBA'], ['T', 6104.6, -276.4, -.103, 'NASUTION\nSQUARE', '#2b2f33', '#f0d08a', '#c9a23a'],
  ['T', 3793.3, 111.5, .483, 'THE\nGATEWAY', '#2f5a6a', '#fff', '#e08a2a', 'APARTEMEN'], ['D', 3623.3, -969.9, -1.601, 'UNIVERSITAS WIDYATAMA', '#1f3f8a', '#fff', '#f0a92a'],
  ['D', 1630.2, -615, .02, 'PUSDAI JAWA BARAT', '#eceade', '#7a3f2c', '#2f7a6a', 'PUSAT DAKWAH ISLAM'], ['D', 2850.3, -910.6, -.226, 'ITENAS', '#e8622a', '#fff', '#23344f', 'INSTITUT TEKNOLOGI NASIONAL BANDUNG'],
  ['T', -750, -1405.6, -1.631, 'CI\nWALK', '#4a7a2f', '#fff', '#e08a2a', 'CIHAMPELAS'], ['G', -334.6, -1780.2, 1.546, 'KEBUN BINATANG BANDUNG', '#3f6a2f', '#ffe07a', '#c98a3a', 'TAMANSARI'],
  ['T', 230.9, -1333.2, -1.638, 'RS\nBORROMEUS', '#f4f6f4', '#1f4f9a', '#d3222a', 'IGD 24 JAM'], ['D', -1799.1, -5019.6, 2.073, 'VILLA ISOLA', '#f7f7f4', '#23344f', '#c8202c', 'UNIVERSITAS PENDIDIKAN INDONESIA'],
  ['D', -684.8, -3570.8, -1.786, 'UNPAR', '#23344f', '#fff', '#e8582c', 'UNIVERSITAS KATOLIK PARAHYANGAN'], ['T', -1185.3, -6908.7, -1.125, 'THE GAIA\nHOTEL', '#3a3f3a', '#e9dcc0', '#8a9a5a'],
  ['T', -1562.8, -1731.4, 1.61, 'PARIS\nVAN JAVA', '#2b2f33', '#f0d9a0', '#c9a23a', 'PVJ'], ['D', -1171.8, -705.7, -.031, 'BIO FARMA', '#0f7a8a', '#fff', '#e8a21c', 'SEJAK 1890'],
  ['D', 3263.9, 1102.4, 1.691, 'KIARA ARTHA PARK', '#3a5a3a', '#fff', '#e08a2a', 'AIR MANCUR MENARI'],
  ['D', -3285.3, -2163.4, 1.524, 'MARANATHA', '#23344f', '#fff', '#c9a23a', 'UNIVERSITAS KRISTEN MARANATHA'],
]) pasangTanda(...q);
// Nama besar di setiap sisi panjang yang menghadap jalan; sisi depan yang sudah bernama dilewati
const namaKeliling = (c, b, o) => { const p = outline(c, b), F = o.semua ? -1 : depanMasjid(c, b, p, 1).i, H = o.H || b[1] / 10; sisi(p, (L, i) => {
  if (i === F || L < (o.min || 15)) return; let ada = 0; for (let d = 4, R = L > 35 ? 170 : 90; d < R && !ada; d += 5) { const q = titikR(0, 0, d); if (diJalan(q[0], q[2], -.4)) ada = 1; } if (!ada) return;
  const h = clamp0(L * .62 / (o.t.length * .62), .9, Math.min(3, H * .22)), w = Math.min(L * .72, o.t.length * h * .74), y = o.H || H < 26 ? Math.min(H - h * 1.7, 15) : H - h * 1.9;
  box(0, y - h * .28, .3, w + h * .9, h * 1.56, .3, o.d, 'solid'); box(0, y - h * .28 - .14, .34, w + h * .9, .14, .34, o.a || o.k, 'solid'); nama(o.t, 0, y, .47, w, h, o.k); }); };
const NAMAIKON = {
  '-11,-1:1': { t: 'ISTANA PLAZA', k: '#f0d08a', d: '#1d2a44' }, '-13,6:0': { t: '23 PASKAL', k: '#fff', d: '#2b2f33', a: '#d6552a' }, '-4,12:0': { t: 'YOGYA', k: '#d3222a', d: '#ffffff', a: '#1f8a4a', semua: 1 },
  '-22,27:39': { t: 'PASAR INDUK CARINGIN', k: '#ffd84a', d: '#1f6a42' }, '-18,5:25': { t: 'PASAR CIROYOM', k: '#fff', d: '#2f5f4a' }, '67,5:17': { t: 'PASAR UJUNGBERUNG', k: '#f4e7c3', d: '#7a3f2c', semua: 1 },
  '43,25:0': { t: 'LOTTE MART', k: '#fff', d: '#d6202c', a: '#f1f1ee' }, '74,13:12': { t: 'TRANSMART', k: '#fff', d: '#c81f2b', a: '#1f4f9a' }, '8,9:14': { t: 'PASAR KOSAMBI', k: '#fff', d: '#1f6a5a' },
  '33,8:47': { t: 'GRIYA', k: '#1f8a4a', d: '#ffffff', a: '#d3222a', semua: 1 }, '41,-2:14': { t: 'RS HERMINA', k: '#fff', d: '#1f8a5a', semua: 1 }, '63,18:10': { t: 'PASAR CIMOL GEDEBAGE', k: '#fff', d: '#1f4f9a' },
  '25,0:38': { t: 'THE GATEWAY', k: '#fff', d: '#2f5a6a', a: '#e08a2a', H: 16, semua: 1 }, '-9,-7:8': { t: 'RS HASAN SADIKIN', k: '#1f6a5a', d: '#f4f6f4', a: '#e0b12e', H: 18, semua: 1 }, 
  '-34,15:1': { t: 'PASAR CIJERAH', k: '#fff', d: '#24806f' },
};
const khasTanda = khas; khas = function (c, b) { khasTanda(c, b); const o = NAMAIKON[c.k + ':' + c.d.b.indexOf(b)]; if (!o) return; const f = b.kh; b.kh = (c, b) => { if (f) f(c, b); namaKeliling(c, b, o); }; };
// ---------- Muka baru ----------
const deretKaca = (L, y0, y1, g, k = '#e9eef0', z = .1) => { const n = Math.max(1, Math.round(L / g)), s = L / n; box(0, y0, z, L - .2, y1 - y0, .1, KACA, 'glass'); for (let i = 0; i <= n; i++) box(-L / 2 + i * s, y0, z + .08, .12, y1 - y0, .12, k, 'solid'); for (let y = y0; y <= y1 + .01; y += Math.max(1.2, (y1 - y0) / Math.max(1, Math.round((y1 - y0) / 1.7)))) box(0, Math.min(y, y1 - .1), z + .08, L - .2, .1, .12, k, 'solid'); };
// Terminal Leuwipanjang menurut foto: panel aluminium abu terang, dua lantai kaca, tiang abu, huruf jingga, dan menara panel batik awan mega mendung emas di atas hitam
const megaMendung = (W, H, z) => { box(0, 0, z, W, H, .1, '#c9ab72', 'solid'); const m = Math.max(2, Math.round(H / 1.7)); for (let r = 0; r < m; r++) for (let q = 0; q < 2; q++) { const s = (r + q) % 2 ? 1 : -1, X = (q - .5) * W * .48 + s * .12, Y = (r + .5) * H / m, R = Math.min(W * .22, H / m * .5); for (const [f, k] of [[1, '#17191c'], [.68, '#c9ab72'], [.42, '#17191c']]) { for (const [u, v, g] of [[0, 0, .82], [-.62 * s, -.18, .5], [.6 * s, .12, .46], [.1 * s, .42, .44]]) put(G.ball, k, X + u * R, Y + v * R, z + .05 + (1 - f) * .09, R * g * f, R * g * f * .82, .05, 'solid'); } put(G.box, '#17191c', X + s * R * .95, Y - R * .42, z + .08, R * .9, .1, .05, 'solid', 0, 0, s * .35); } };
bangunkan('-13,28:29', { k: 3, pl: 1, kol: '#cfd5d8', H: 9.6, gy: 0, rt: 0, fn: (c, b) => {
  sisi(outline(c, b), (L, i) => { const H = b[1] / 10; if (L < 3) return; deretKaca(L, .3, 3.5, 2.4); box(0, 3.6, .2, L, 1.5, .36, '#b9c1c5', 'solid'); deretKaca(L, 5.2, 7.5, 1.7); box(0, 7.6, .2, L, H - 7.4, .36, '#dfe3e5', 'solid'); for (let u = -L / 2 + 2.4; u < L / 2; u += 2.4) for (const y of [3.6, 7.6]) box(u, y, .39, .04, y > 5 ? H - 7.4 : 1.5, .02, '#98a1a6', 'solid'); for (let u = -L / 2 + 1; u < L / 2; u += 7) box(u, 0, .3, .8, 3.6, .7, '#8b9499', 'solid');
    if (i !== 2 && i !== 5) return; const X = -L / 2 + 3.6, Y = i === 2 ? 3 : 0, D = 4, w = Math.min(L - 11, 34), U = X + 3.6 + (L - 7.2 - w) / 2 + w / 2; at(X, .9, 0, () => { box(0, 0, -.3, 6.4, H + 2.2, .9, '#1f2c40', 'solid'); at(0, .22, 0, () => megaMendung(5.4, H + 1.3, 0), .4); }); // sisi pintu masuk timur (2) dan muka panjang selatan (5)
    box(U, 7.7, .24, w, H - 5.6 - Y * .2, .4, '#e3e7e9', 'solid'); huruf3('TERMINAL LEUWIPANJANG', U, 8.6, .52, w * .96, Math.min(1.7, w * .065), '#ef8a22'); cyl(X + 4.4, 10.1, .56, .5, .5, .1, '#26327c', 18, 'solid', PI / 2); box(U, 4.3, D / 2, w * .8, .35, D, '#dfe3e5', 'solid'); for (const s of [-1, 1]) { const u = U + s * w * .34; box(u, 0, D - .5, .7, 4.3, .7, '#8b9499', 'solid'); solid(u, D - .5, .8, .8, 0); } });
  muka(c, b, (L, H, F) => { if (F > 7) for (let i = 0; i < 4; i++) { const u = L * .34 + i * 3.6; if (u + 1.3 < L / 2) busParkir(u, 5.8, 0, ['#f1f1ee', '#1f3f8a', '#8a2a2a', '#f1f1ee'][i], ['#8a2a2a', '#f1f1ee', '#e7e2d6', '#1f4f9a'][i]); } }, 1); } });
// Kampus dan kantor besar: kolom, pita kaca, tangga masuk, kanopi, nama besar
const mukaKampus = (id, o) => bangunkan(id, { k: 3, pl: 1, kol: o.w, H: o.H, gy: 0, at: o.at || '#8c9396', rt: o.at ? 1 : 0, fn: (c, b) => { const H = b[1] / 10, n = Math.max(1, Math.round((H - .6) / 3.6)), g = (H - .6) / n;
  sisi(outline(c, b), L => { if (L < 3) return; const m = Math.max(1, Math.round(L / (o.g || 4))), s = L / m; for (let f = 0; f < n; f++) { const y = .7 + f * g; if (o.pita) { box(0, y + .6, .06, L - .5, g * .52, .1, KACA, 'glass'); box(0, y + .6 + g * .52, .3, L, .16, .6, o.a, 'solid'); } else for (let i = 0; i < m; i++) { const X = -L / 2 + (i + .5) * s; box(X, y + .55, .05, s * .62, g * .56, .1, KACA, 'dark'); box(X, y + .5, .2, s * .7, .12, .3, o.t, 'solid'); box(X, y + .55 + g * .56, .24, s * .74, .14, .4, o.t, 'solid'); } } for (let i = 0; i <= m; i++) box(-L / 2 + i * s, 0, .2, .42, H, .42, i % (o.sel || 1) ? o.w : o.t, 'solid'); box(0, H - .5, .24, L + .2, .7, .5, o.a, 'solid'); box(0, 0, .1, L, .6, .24, '#6f6a62', 'stone'); });
  muka(c, b, (L, H, F) => { const D = clamp0(F - .6, 1.4, 5), W = Math.min(L * .45, 14); for (let i = 0; i < 3; i++) box(0, 0, D / 2 + (2 - i) * .16, W + 1 - i * .3, .14 * (i + 1), D, '#b9b2a4', 'tile'); box(0, 4, D / 2, W + 1, .45, D + .5, o.a, 'solid'); for (const q of [-1, -.34, .34, 1]) { const X = q * (W / 2 - .3); cyl(X, .4, D - .3, .24, .28, 3.6, '#f1f2ee', 12); solid(X, D - .3, .6, .6, 0); } box(0, .4, .24, W * .6, 3.2, .16, KACA, 'glass'); const h = Math.min(1.5, H * .16); huruf3(o.n, 0, H - h * 1.9, .55, Math.min(L * .86, o.n.length * h * .85), h, '#fff', o.a); if (F > 5 && L > 18) tiang(W / 2 + 3, F - 1.2, 8); }, 1); namaKeliling(c, b, { t: o.n, k: '#fff', d: o.a, a: o.t }); } });
mukaKampus('71,22:12', { n: 'UNIVERSITAS MUHAMMADIYAH BANDUNG', w: '#eef0f0', a: '#1f3f8a', t: '#c9d0d4', pita: 1, H: 34.9, sel: 3 });
mukaKampus('24,28:16', { n: 'UNIVERSITAS ISLAM NUSANTARA', w: '#f1efe4', a: '#1f6a42', t: '#dcd6c2', H: 17.9 });
mukaKampus('1,16:22', { n: 'UNIVERSITAS PASUNDAN', w: '#f0ead6', a: '#1f6a3f', t: '#d9b43c', H: 14.4, sel: 2 });
mukaKampus('25,-7:2', { n: 'UNIVERSITAS WIDYATAMA', w: '#f4f4f0', a: '#1f3f8a', t: '#d9dde0', H: 11.2, at: '#9a4a35' });
mukaKampus('19,-7:9', { n: 'ITENAS BANDUNG', w: '#ece7dc', a: '#e8622a', t: '#a8a294', H: 11.2, g: 3.4 });
mukaKampus('-22,-7:4', { n: 'PT DIRGANTARA INDONESIA', w: '#e9ecee', a: '#1f4f9a', t: '#b9c1c5', pita: 1, H: 11.2, sel: 2 });
mukaKampus('-2,-31:24', { n: 'PADMA HOTEL BANDUNG', w: '#e9dfca', a: '#6b4a32', t: '#8a6a4a', H: 11.2, at: '#7a4634', g: 4.6 });
mukaKampus('-8,-47:3', { n: 'THE GAIA HOTEL', w: '#d8d4c8', a: '#4a4f46', t: '#8a9a5a', pita: 1, H: 28, sel: 2 });
mukaKampus('40,-3:77', { n: 'NASUTION SQUARE', w: '#e6e2d8', a: '#2b2f33', t: '#c9a23a', H: 14.4, sel: 2 });
// Pasar: kios bertutup gulung, kisi angin, tenda, dan nama besar
const mukaPasar = (id, o) => bangunkan(id, { k: 3, pl: 1, kol: o.w, H: o.H, gy: 0, at: o.at || '#8c9396', rt: o.at ? 1 : 0, fn: (c, b) => { const H = b[1] / 10; sisi(outline(c, b), L => { if (L < 4) return; const n = Math.max(1, Math.round(L / 4.2)), g = L / n; box(0, H - .8, .2, L, .9, .5, o.a, 'solid'); for (let k = 0; k < n; k++) { const X = -L / 2 + (k + .5) * g; box(X, .1, .1, g * .86, 2.9, .12, k % 3 ? ['#7d8a90', '#5a7fa0', '#8a9296'][k % 3] : '#2b2320', k % 3 ? 'solid' : 'dark'); if (k % 3) for (let y = .4; y < 2.9; y += .4) box(X, y, .18, g * .84, .06, .04, '#5f6a70', 'solid'); box(X, 3.1, .7, g * .95, .08, 1.3, o.p[k % o.p.length], 'solid'); for (let y = 4.6; y < H - 2; y += 3.4) { box(X, y, .1, g * .72, 1.5, .1, '#4d565a', 'solid'); for (let j = 0; j < 4; j++) box(X, y + .15 + j * .36, .2, g * .72, .1, .1, o.w, 'solid'); } } for (let k = 0; k <= n; k++) box(-L / 2 + k * g, 0, .24, .4, H, .4, o.t, 'solid'); });
  muka(c, b, (L, H, F) => { huruf3(o.n, 0, H - 2.5, .55, Math.min(26, L * .8), Math.min(1.5, L * .045), '#fff', o.a); pasarDepan(L, F, o.p, 14); }, 1); namaKeliling(c, b, { t: o.n, k: '#fff', d: o.a }); } });
mukaPasar('25,14:119', { n: 'PASAR KIARACONDONG', w: '#e9e2cd', a: '#2a62b8', t: '#f0ead8', H: 8.6, p: ['#d8512c', '#2a62b8', '#efbe2c'], at: '#8a4d3a' });
mukaPasar('-8,17:29', { n: 'PASAR ANYAR', w: '#dfe4da', a: '#1f6a8a', t: '#f2f1ea', H: 11.1, p: ['#2f74b8', '#c9cdce', '#e58a2a'] });
// Depo Bangunan: gudang bahan bangunan kuning merah, pintu gulung tinggi, tumpukan semen dan pipa
bangunkan('44,24:3', { k: 3, pl: 1, kol: '#eceeed', H: 12.5, gy: 0, rt: 0, fn: (c, b) => { sisi(outline(c, b), L => { const H = b[1] / 10; box(0, H - 3, .16, L, 3, .3, '#f3c51f', 'solid'); box(0, H - 3.4, .2, L, .45, .36, '#c8202c', 'solid'); box(0, 0, .1, L, 1, .2, '#8d969a', 'solid'); for (let u = -L / 2 + 2; u < L / 2; u += 4) box(u, 1, .1, .14, H - 4.4, .14, '#c9cdce', 'solid'); });
  muka(c, b, (L, H, F) => { huruf3('DEPO BANGUNAN', 0, H - 2.45, .42, Math.min(34, L * .62), 2, '#c8202c'); box(0, .1, .24, 16, 4.6, .3, KACA, 'glass'); for (let u = -8; u <= 8; u += 2.67) box(u, .1, .42, .18, 4.6, .12, '#c8202c', 'solid'); box(0, 4.8, Math.min(F, 4) / 2, 18, .5, Math.min(F, 4) - .2, '#c8202c', 'solid'); if (F > 3) for (const s of [-1, 1]) { for (let k = 0; k < 3; k++) for (let j = 0; j < 4 - k; j++) box(s * (13 + j * .8 + k * .4), k * .32, 1.2, .74, .3, 1.1, '#c9c4b4', 'solid'); for (let k = 0; k < 6; k++) cyl(s * 19, .2 + (k >> 1) * .3, 1 + (k % 2) * .32, .14, .14, 4, '#e8822a', 8, 'solid', 0, PI / 2); solid(s * 15, 1.2, 4, 1.3, 1.2); } }, 1); namaKeliling(c, b, { t: 'DEPO BANGUNAN', k: '#c8202c', d: '#f3c51f', a: '#c8202c' }); } });
for (const id of ['-22,27:39', '-16,8:8', '-18,5:25', '77,19:80', '63,20:32', '63,18:10', '67,5:17', '74,13:12', '43,25:0', '-34,15:1', '-35,20:31', '20,35:72']) { const [k, i] = id.split(':'); if (PAKU[k] && PAKU[k][i]) PAKU[k][i].pl = 1; } // muka sudah digambar sendiri, tanpa jendela bawaan
