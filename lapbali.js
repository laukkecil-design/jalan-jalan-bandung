// Lapangan Bali (lapangan olahraga SMA 3 dan SMA 5): rumput dengan tanah botak di depan gawang, tembok rendah merah muda, pohon besar di sekelilingnya, trembesi condong,
// GOR bermural di ujung tenggara, dan GOR SMA beratap seng limas di ujung barat laut. Bentuk menurut foto panorama (hanya dilihat sebagai pembanding); lukisan muralnya karangan sendiri.
{
  const C = [644.9, 764.3], RY = Math.atan2(.515, .857), PINK = '#dba08f', PINK2 = '#c98876', KREM_ = '#e9e4d5';
  // rumah pengisi yang ternyata berdiri di tepi lapangan: di peta mana pun tidak ada
  const buang = (k, l) => { const q = PAKU[k] || (PAKU[k] = {}); for (const i of l) q[i] = { ganti: 1, fn: () => { } }; };
  buang('4,4', [60, 61, 62, 63, 92, 94, 97, 126]); buang('4,5', [30, 31, 32, 33, 34]); buang('3,4', [35]);
  const W = LEMAH.on ? 1024 : 2048, tM = canvasTex(W, W / 4, g => {
    g.scale(W / 1024, W / 1024); const po = (p, c) => { g.fillStyle = c; g.beginPath(); p.forEach((a, i) => i ? g.lineTo(a[0], a[1]) : g.moveTo(a[0], a[1])); g.fill(); }, bu = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    g.fillStyle = '#efe6d2'; g.fillRect(0, 0, 1024, 256);
    const sx = 400, sy = 62, WS = ['#e2743c', '#f0c23a', '#58a6cf', '#c23a34', '#f0c23a', '#e2743c', '#efe6d2', '#58a6cf']; for (let i = 0; i < 16; i++) { const a = i / 16 * PI * 2, b = (i + 1) / 16 * PI * 2; po([[sx, sy], [sx + Math.cos(a) * 720, sy + Math.sin(a) * 720], [sx + Math.cos(b) * 720, sy + Math.sin(b) * 720]], WS[i % 8]); }
    for (let r = 46, i = 0; r > 4; r -= 8, i++) { for (let k = 0; k < 14; k++) bu(sx + Math.cos(k / 14 * PI * 2 + i * .2) * r, sy + Math.sin(k / 14 * PI * 2 + i * .2) * r, 9, ['#7a2f22', '#d9682f', '#f0c23a'][i % 3]); } bu(sx, sy, 7, '#7a2f22');
    g.fillStyle = '#efe6d2'; g.fillRect(0, 0, 190, 256); po([[760, 0], [900, 0], [880, 90], [905, 160], [850, 256], [740, 256], [770, 130]], '#b8407e'); po([[900, 0], [1024, 0], [1024, 256], [850, 256], [905, 160], [880, 90]], '#3f8fc4');
    // pohon berdaun lingkaran
    po([[78, 256], [92, 180], [70, 130], [82, 126], [100, 168], [118, 120], [130, 126], [112, 184], [126, 256]], '#6a2f28'); for (const [x, y, r] of [[58, 82, 30], [102, 58, 34], [146, 86, 30], [60, 132, 27], [148, 136, 28], [104, 108, 26]]) { bu(x, y, r, '#7fae35'); bu(x, y, r * .8, '#274a8a'); bu(x, y, r * .62, '#e8e0c8'); bu(x, y, r * .5, '#d2352c'); }
    // kupu-kupu
    const kupu = (x, y, s, a) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); for (const m of [-1, 1]) for (const [k, u] of [['#22201e', 1], ['#f2b428', .82]]) { g.fillStyle = k; g.beginPath(); g.ellipse(m * 34, -20, 36 * u, 25 * u, m * -.6, 0, 7); g.fill(); g.beginPath(); g.ellipse(m * 26, 22, 25 * u, 19 * u, m * .6, 0, 7); g.fill(); } g.strokeStyle = '#22201e'; g.lineWidth = 3; for (const m of [-1, 1]) for (const q of [-38, -18, 6, 26]) { g.beginPath(); g.moveTo(0, 0); g.lineTo(m * 56, q); g.stroke(); } g.fillStyle = '#22201e'; g.beginPath(); g.ellipse(0, 0, 5, 30, 0, 0, 7); g.fill(); g.restore(); }; kupu(262, 160, .82, -.35); kupu(520, 142, 1.12, .3);
    // awan ikal dan ombak
    for (let i = 0; i < 30; i++) { const x = 330 + i * 19, y = 236 - Math.sin(i * .55) * 14, r = 17 + i * 7 % 9; bu(x, y, r + 3, '#2f7fb8'); bu(x, y, r, '#f6f4ec'); g.strokeStyle = '#2f7fb8'; g.lineWidth = 2.5; g.beginPath(); g.arc(x, y, r * .5, 0, 4.4); g.stroke(); } for (let i = 0; i < 9; i++) { g.strokeStyle = ['#8fd0e8', '#1f5a9a', '#a9cf4a'][i % 3]; g.lineWidth = 8; g.beginPath(); g.moveTo(870 + i * 5, 256); g.bezierCurveTo(900 + i * 12, 190 - i * 9, 960, 200 - i * 20, 1024, 120 - i * 14); g.stroke(); }
    for (const [x, y] of [[214, 40], [236, 74]]) { bu(x, y, 13, '#7fae35'); bu(x, y, 7, '#efe6d2'); bu(x, y, 3, '#7a2f22'); } for (let i = 0; i < 60; i++) { g.fillStyle = '#6a5a4814'; g.fillRect(hash(i, 3) * 1024, hash(i, 5) * 90, 3 + hash(i, 7) * 5, 60 + hash(i, 9) * 110); } g.fillStyle = '#5a4a3a30'; g.fillRect(0, 244, 1024, 12); });
  MAT.muralB = std({ map: tM, roughness: .85 });
  // GOR bermural: lebar 22,1 m, dalam 12,7 m; muka ke lapangan (barat laut)
  PAKU['4,5'][14] = { ganti: 1, fn: () => at(677.75, 790.75, RY + PI, () => {
    const w = 22.1, d = 12.7, H = 7.2, z = d / 2; box(0, 0, 0, w, H, d, KREM_, 'wall'); solid(0, 0, w, d, H);
    { const e = base.elements, V = u => [e[0] * u + e[8] * (z + .03) + e[12], e[2] * u + e[10] * (z + .03) + e[14]], a = V(w / 2), b = V(-w / 2), m = .002; wallQ('muralB', a[0], a[1], b[0], b[1], e[13] + .12, e[13] + 5.55, e[8], e[10], '#fff', 1 - m, m, m, 1 - m, 1); }
    const WP = ['#d98f86', '#e2743c', '#58a6cf', '#58a6cf', '#f0c23a', '#6f5aa8', '#3f8fc4', KREM_]; for (let i = 0; i <= 7; i++) box(-w / 2 + .15 + i * (w - .3) / 7, 0, z, .34, H, .3, WP[i], 'wall');
    for (const s of [1, -1]) for (let i = 0; i < 7; i++) { const x = -w / 2 + (i + .5) * w / 7; box(x, 5.62, s * (z + .02), 2.55, 1.35, .1, '#7a6a55', 'solid'); for (const [k, y] of [[0, 5.7], [1, 6.34]]) for (const o of [-.83, 0, .83]) box(x + o, y, s * (z + .07), .72, .54, .05, k ? '#2b3234' : '#a9a99c', k ? 'dark' : 'solid'); }
    box(0, H, 0, w + 2.6, .16, d + 2.6, '#6a5546', 'solid'); hip(0, H + .16, 0, w + 2.6, 1.3, d + 2.6, '#7d6a5a'); for (let i = 0; i <= 7; i++) for (const s of [-1, 1]) box(-w / 2 + .15 + i * (w - .3) / 7, H - .22, s * (z + .62), .12, .22, 1.3, '#5a483c', 'solid');
    for (const s of [-1, 1]) { box(s * (w / 2 + .02), 0, 0, .06, 1.1, d, PINK, 'wall'); box(s * (w / 2 + .04), 0, s * 2, .08, 2.3, 2.2, '#5a4436', 'solid'); }
  }) };
  // GOR SMA: dinding krem kusam, atap seng limas, sayap berpintu hijau menghadap lapangan basket
  PAKU['3,4'][28] = { ganti: 1, fn: () => at(599, 725.1, RY, () => { const w = 16, d = 21.8, H = 5.4; box(0, 0, 0, w, H, d, KREM_, 'wall'); solid(0, 0, w, d, H); box(0, H, 0, w + 1.8, .14, d + 1.8, '#8d9294', 'solid'); hip(0, H + .14, 0, w + 1.8, 3.7, d + 1.8, '#a9b0b3', 0, 'seng');
    for (const s of [-1, 1]) { for (let i = 0; i < 6; i++) box(s * (w / 2 + .03), 3.7, -d / 2 + (i + .5) * d / 6, .06, .85, 2.2, '#39444a', 'dark'); for (let i = 0; i < 4; i++) box(-w / 2 + (i + .5) * w / 4, 3.7, s * (d / 2 + .03), 2.2, .85, .06, '#39444a', 'dark'); }
    box(w / 2 + 1.3, 0, 2, 2.6, 3.1, 13, '#f0ede3', 'wall'); solid(w / 2 + 1.3, 2, 2.6, 13, 3.1); box(w / 2 + 1.5, 3.1, 2, 3.2, .18, 13.6, '#d5d2c6', 'solid'); for (const z of [-2, 0, 5]) { box(w / 2 + 2.62, .12, z, .06, 2.2, 1, '#2f6a58', 'solid'); box(w / 2 + 2.66, 1.1, z, .04, 1, .7, '#5d7a72', 'dark'); } }) };
  // dua bidang olahraganya
  lm(C[0], C[1], () => at(C[0], C[1], RY, () => {
    datarLokal([[-40.6, -33.6], [27.2, -33.6], [27.2, 32.8], [3, 32.8], [3, 36], [-37.5, 36], [-39.8, 24], [-41.4, 4], [-42, -14]], .045, '#7f9650', 'grass');
    // tanah botak: depan kedua gawang, tengah lapangan, dan jalur jalan kaki di tepi tembok
    const noda = (x, z, rx, rz, n) => datarLokal(Array.from({ length: 18 }, (_, i) => { const a = i / 18 * PI * 2, k = .72 + hash(i + n, n * 3) * .4; return [x + Math.cos(a) * rx * k, z + Math.sin(a) * rz * k]; }), .06, ['#96785a', '#8f7355', '#9d8062'][n % 3], 'tanah');
    noda(-8, 26, 6.5, 5, 1); noda(-8, -26, 6, 4.5, 2); noda(-9, 2, 8, 12, 3); noda(-17, 14, 4, 7, 4); noda(4, -12, 4, 6, 5); datarLokal([[23.2, -33], [24.3, -33], [24.1, 0], [24.6, 31], [23.6, 31], [22.9, 0]], .058, '#94775a', 'tanah');
    at(-8, 0, 0, () => { for (const s of [-1, 1]) { gawang(s * 30, 6, 2.3, s); for (let i = 0; i <= 10; i++) bar([-3 + i * .6, 2.3, s * 30], [-3 + i * .6, 0, s * 31.7], .012, '#4f79a8'); } });
    // tembok merah muda bertiang, setinggi pinggang; di belakangnya kawat berkarat di sisi timur
    const tembok = (a, b, kawat) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / 3)), r = Math.atan2(b[0] - a[0], b[1] - a[1]); for (let i = 0; i < n; i++) at(a[0] + (b[0] - a[0]) * (i + .5) / n, a[1] + (b[1] - a[1]) * (i + .5) / n, r, () => { const L = l / n; box(0, 0, 0, .14, .98, L, hash(i, 7) < .3 ? PINK2 : PINK, 'wall'); box(0, .98, 0, .2, .07, L, PINK2, 'solid'); box(0, 0, -L / 2, .26, 1.12, .26, PINK2, 'wall'); box(0, 1.12, -L / 2, .32, .06, .32, '#b57a69', 'solid'); solid(0, 0, .2, L, 1.1); if (kawat) { cyl(0, 1.1, -L / 2, .025, .025, 1.3, '#6b4a3a', 6); if (!LEMAH.on) for (const y of [1.4, 1.8, 2.3]) box(0, y, 0, .015, .015, L, '#7a5a48', 'solid'); } }); };
    tembok([26.4, -70], [26.4, -24], 1); tembok([26.4, -20], [26.4, 26], 1); tembok([2.6, 36], [-37.2, 36]); tembok([-37.4, 35.4], [-39.6, 23]); tembok([-39.6, 23], [-41.4, 4]); tembok([-41.4, 4], [-42, -26]); tembok([3, 32.8], [3, 36]);
    for (const z of [-24, -20]) { box(26.4, 0, z, .44, 1.9, .44, PINK2, 'wall'); box(26.4, 1.9, z, .54, .1, .54, '#b57a69', 'solid'); }
  }), 0);
  lm(626.5, 716.4, () => { const s = WLAP.map(q => q); s.forEach((_, i) => WLAP[i] = ['#4f8566', '#467a5d']); try { lapanganOR(2, 626.5, 716.4, .4688, 16.8, 31.1); } finally { s.forEach((q, i) => WLAP[i] = q); } }, 0);
  LAPANG.push([C[0] - .515 * 30, C[1] - .857 * 30, RY, 50, 66], [626.5 - Math.sin(.4688) * 12.5, 716.4 - Math.cos(.4688) * 12.5, .4688, 18.3, 32.6]);
  // pohon besar berjajar di dalam tembok, ditambah trembesi condong yang menonjol di sisi timur
  const PH = []; for (let t = -62, i = 0; t < 26; t += 6.4, i++) if (Math.abs(t + 22) > 3.4) PH.push([24.6 - hash(i, 3) * .8, t, 1.05 + hash(i, 5) * .4, i]); for (let t = -26, i = 20; t < 34; t += 5.6, i++) PH.push([(t < 4 ? -39.6 : t < 23 ? -38.6 : -36.2) + hash(i, 3) * .7, t, 1.1 + hash(i, 5) * .45, i]); for (let u = -31, i = 40; u < 1; u += 7, i++) PH.push([u, 34.2, 1 + hash(i, 5) * .3, i]);
  for (const [u, t, s, i] of PH) { const x = C[0] + .857 * u + .515 * t, z = C[1] - .515 * u + .857 * t; lm(x, z, () => at(x, z, 0, () => { PERAWAKAN[['mahoni', 'trembesi', 'mahoni', 'angsana'][i % 4]](s, .3, .9, HIJAUP[i % 5]); tajukJ = 1; solid(0, 0, .5, .5, 4); }), 0); }
  { const u = 20.5, t = 6, x = C[0] + .857 * u + .515 * t, z = C[1] - .515 * u + .857 * t; lm(x, z, () => at(x, z, 0, () => { PERAWAKAN.trembesi(1.7, -.86, .5, HIJAUP[2]); tajukJ = 1; solid(0, 0, .8, .8, 4); }), 0); }
}
