// Tekstur prosedural dan material. Semua tekstur dibuat di peramban, tidak ada berkas gambar.
// Layar sentuh: juga tablet yang dipasangi keyboard, touchpad, atau pena, dan tablet yang memakai "situs desktop" (di situ penunjuk utamanya bukan jari)
const SENTUH = matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints > 0 && (/android|harmony|huawei|iphone|ipad|mobile|tablet/i.test(navigator.userAgent) || /arm|aarch/i.test(navigator.platform)) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
const LITE = SENTUH ? .6 : 1; // kerapatan di ponsel
const T = THREE, PI = Math.PI;
// Mode HP lemah: dikenali dari chip grafis (Mali-G68 pada Samsung A35, Mali-G5x, Adreno 6 kecil, PowerVR, chip Huawei), tablet Huawei, atau memori kecil; pilihan pemain di Setelan selalu menang
const LEMAH = (() => {
  let p = null; try { p = localStorage.getItem('jalan-bandung-1-lemah'); } catch (e) { } const o = { on: p === '1' || p === 'a', oto: p === null || p === 'a', chip: '', irit: false, pemula: false }; if (LITE === 1) return o;
  try { const g = document.createElement('canvas').getContext('webgl'), x = g.getExtension('WEBGL_debug_renderer_info'); o.chip = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER)); g.getExtension('WEBGL_lose_context')?.loseContext(); } catch (e) { }
  o.on = /mali-(t|g[3-6]\d\b|g7[1-8]\b|g310|g510)|maleoon|adreno.*\b([3-5]\d\d|6[0-4]\d|70\d|71\d)\b|powervr|xclipse 5\d\d/i.test(o.chip) || /huawei|harmony|hmscore|arkweb/i.test(navigator.userAgent) || (navigator.deviceMemory || 8) <= 4;
  // chip kelas pemula (Huawei MatePad SE dan MatePad T: Adreno 610 atau Mali-G51/G52; HP sejutaan): langsung memakai tingkat paling ringan
  o.pemula = /mali-(t|g3\d\b|g5[127]\b|g310)|adreno.*\b([3-5]\d\d|61\d)\b|powervr/i.test(o.chip) || /\bAG[SR]\d?\d-|kirin ?710/i.test(navigator.userAgent) || (navigator.deviceMemory || 8) <= 3;
  if (p !== null) o.on = p === '1' || p === 'a'; else if (o.pemula) o.on = true; try { o.irit = o.on && o.oto && (o.pemula || localStorage.getItem('jalan-bandung-1-irit') === '1'); } catch (e) { } return o;
})(), jmlHP = (biasa, hp, lemah) => LEMAH.on ? LEMAH.irit ? Math.ceil(lemah * .78) : lemah : LITE < 1 ? hp : biasa;
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const mod = (a, n) => ((a % n) + n) % n;
function noise(x, y, p) { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), h = (a, b) => hash(mod(a, p), mod(b, p) + p * 7); return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v; }
const fbm = (x, y, p) => noise(x * p, y * p, p) * .5 + noise(x * p * 2, y * p * 2, p * 2) * .3 + noise(x * p * 4, y * p * 4, p * 4) * .2;
// fn(u,v) mengembalikan [r,g,b,tinggi], semuanya 0..1 dan bisa diulang tanpa sambungan
function bake(fn, bump, n = 512) {
  const mk = () => { const c = document.createElement('canvas'); c.width = c.height = n; return c; }, a = mk(), b = mk(), ga = a.getContext('2d'), gb = b.getContext('2d'), A = ga.createImageData(n, n), N = gb.createImageData(n, n), H = new Float32Array(n * n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const r = fn(x / n, y / n), i = y * n + x; A.data.set([r[0] * 255, r[1] * 255, r[2] * 255, 255], i * 4); H[i] = r[3]; }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x, dx = (H[y * n + (x + 1) % n] - H[y * n + (x + n - 1) % n]) * bump, dy = (H[((y + 1) % n) * n + x] - H[((y + n - 1) % n) * n + x]) * bump, l = Math.hypot(dx, dy, 1); N.data.set([(-dx / l * .5 + .5) * 255, (dy / l * .5 + .5) * 255, (1 / l * .5 + .5) * 255, 255], i * 4); }
  ga.putImageData(A, 0, 0); gb.putImageData(N, 0, 0);
  const t = c => { const q = new T.CanvasTexture(c); q.wrapS = q.wrapT = T.RepeatWrapping; q.anisotropy = 8; return q; }, map = t(a); map.colorSpace = T.SRGBColorSpace; return { map, normalMap: t(b) };
}
const g3 = (v, h) => [v, v, v, h];
const blocks = (u, v, nx, ny, off, gap) => { const row = Math.floor(v * ny), x = u * nx + (row % 2) * off, col = mod(Math.floor(x), nx), fx = x - Math.floor(x), fy = v * ny - row, e = Math.min(fx * ny / nx, (1 - fx) * ny / nx, fy, 1 - fy); return { t: hash(col + 3, row + 9), e: Math.min(1, e / gap) }; };
const PAT = {
  asphalt: [(u, v) => { const n = fbm(u, v, 5), g = hash(Math.floor(u * 512), Math.floor(v * 512)), w = noise(u * 7 + n * 2, v * 7 + n, 7), cr = Math.abs(fbm(u + .3, v + .1, 4) - .5) < .003 && w > .6 ? 1 : 0, patch = u > .1 && u < .32 && v > .55 && v < .85 ? -.05 : 0; const c = .37 + (n - .5) * .2 + (g - .5) * .15 + patch - cr * .17; return [c * 1.01, c, c * .98, g * .3 + n * .3 - cr]; }, 1.6, 9],
  pave: [(u, v) => { const b = blocks(u, v, 6, 12, .5, .07), n = fbm(u, v, 8), c = (.74 + b.t * .16 + (n - .5) * .22) * (.62 + .38 * b.e); return [c, c * .94, c * .85, b.e * .6 + n * .2]; }, 2.2, 2.2],
  tile: [(u, v) => { const b = blocks(u, v, 4, 4, 0, .025), n = fbm(u, v, 6), c = (.86 + b.t * .1 + (n - .5) * .16) * (.72 + .28 * b.e); return g3(c, b.e * .4 + n * .1); }, 1.4, 1.6],
  andesite: [(u, v) => { const b = blocks(u, v, 8, 16, .5, .13), n = fbm(u, v, 16), g = hash(Math.floor(u * 512), Math.floor(v * 512)), c = (.36 + b.t * .17 + (n - .5) * .24 + (g - .5) * .07) * (.45 + .55 * b.e); return [c, c * 1.01, c * 1.04, b.e + n * .3]; }, 3, 2.4],
  roof: [(u, v) => { const ny = 10, nx = 12, r = Math.floor(v * ny), fy = v * ny - r, x = u * nx, c0 = Math.floor(x), fx = x - c0, t = hash(mod(c0, nx), r + 5), wave = Math.sin(fx * PI), n = fbm(u, v, 6), c = (.66 + t * .24 + (n - .5) * .3) * (.62 + .38 * wave) * (fy > .86 ? .55 : 1); return [c, c * .97, c * .95, wave * .7 + (1 - fy) * .5]; }, 3.2, 2.9],
  thatch: [(u, v) => { const n = noise(u * 128, v * 10, 640), m = fbm(u, v, 6), c = .5 + n * .42 + (m - .5) * .3 - (mod(v * 5, 1) > .92 ? .2 : 0); return [c, c * .95, c * .85, n]; }, 2.4, 4],
  wall: [(u, v) => { const n = fbm(u, v, 5), s = noise(u * 38, v * 3, 114), g = hash(Math.floor(u * 512), Math.floor(v * 512)), c = .99 - Math.max(0, n - .5) * .17 - Math.max(0, s - .72) * .13 + (g - .5) * .05; return [c, c * .99, c * .965, n * .3 + g * .25]; }, .7, 5],
  stone: [(u, v) => { const k = 7; let a = 9, b = 9, id = 0; const X = u * k, Y = v * k; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const x = Math.floor(X) + i, y = Math.floor(Y) + j, q = hash(mod(x, k), mod(y, k)), w = hash(mod(x, k) + 19, mod(y, k)), d = Math.hypot(x + .15 + q * .7 - X, y + .15 + w * .7 - Y); if (d < a) { b = a; a = d; id = q; } else if (d < b) b = d; } const e = Math.min(1, (b - a) / .12), n = fbm(u, v, 12), c = (.5 + id * .26 + (n - .5) * .3) * (.4 + .6 * e); return [c, c * .97, c * .91, e + n * .3]; }, 3, 3],
  grass: [(u, v) => { const n = fbm(u, v, 7), g = noise(u * 170, v * 85, 170), m = noise(u * 60, v * 60, 60), c = .6 + (n - .5) * .5 + (g - .5) * .5 + (m - .5) * .2; return [c * .93, c, c * .72, g]; }, 1.8, 5]
};
const UVS = {}, MAT = {};
const std = o => new T.MeshStandardMaterial({ vertexColors: true, roughness: .9, metalness: 0, envMapIntensity: .45, ...o });
for (const k in PAT) { const [fn, b, s] = PAT[k], t = bake(fn, b); UVS[k] = 1 / s; MAT[k] = std({ ...t, roughness: k === 'tile' || k === 'andesite' ? .68 : .92 }); }
// Atlas jendela dan etalase: empat ragam, dipilih dari posisinya
function atlas(draw, w = 256, h = 256) {
  const a = document.createElement('canvas'), b = document.createElement('canvas'); a.width = b.width = w * 4; a.height = b.height = h; const g = a.getContext('2d'), e = b.getContext('2d'); e.fillRect(0, 0, w * 4, h);
  for (let i = 0; i < 4; i++) { g.save(); e.save(); g.translate(i * w, 0); e.translate(i * w, 0); for (const q of [g, e]) { q.beginPath(); q.rect(0, 0, w, h); q.clip(); } draw(g, e, i, w, h); g.restore(); e.restore(); }
  const t = c => { const q = new T.CanvasTexture(c); q.colorSpace = T.SRGBColorSpace; q.anisotropy = 8; return q; }; return std({ map: t(a), emissiveMap: t(b), emissive: 0xffffff, emissiveIntensity: 0, roughness: .35, envMapIntensity: .9 });
}
const sheen = (g, x, y, w, h) => { const l = g.createLinearGradient(x, y, x + w * .4, y + h); l.addColorStop(0, '#8fb2bf'); l.addColorStop(.35, '#4d6e7a'); l.addColorStop(.6, '#263d46'); l.addColorStop(1, '#3a565f'); g.fillStyle = l; g.fillRect(x, y, w, h); };
MAT.glass = atlas((g, e, i, w, h) => {
  const f = ['#f4efe2', '#e9e2d0', '#5b4331', '#f7f4ea'][i]; g.fillStyle = f; g.fillRect(0, 0, w, h);
  if (i === 1) { // daun krepyak kolonial di kiri dan kanan
    for (const x of [10, 184]) { g.fillStyle = '#3f6a5a'; g.fillRect(x, 12, 62, h - 24); for (let y = 20; y < h - 22; y += 9) { g.fillStyle = '#274a3f'; g.fillRect(x + 7, y, 48, 4); g.fillStyle = '#5d8b79'; g.fillRect(x + 7, y + 4, 48, 2); } }
  }
  const x0 = i === 1 ? 80 : 14, W = w - x0 * 2, nx = i === 1 ? 2 : i === 3 ? 3 : 2, ys = [[14, 58], [80, h - 94]];
  for (const [y, k] of ys) for (let c = 0; c < nx; c++) { const pw = (W - (nx - 1) * 9) / nx, x = x0 + c * (pw + 9); sheen(g, x, y, pw, k); if (i !== 2) { e.fillStyle = i === 3 ? '#ffc777' : '#ffb75c'; e.fillRect(x, y, pw, k); } if ((i === 0 || i === 3) && y > 60) { g.fillStyle = '#e9dcc3bb'; const q = c ? x + pw * .55 : x; g.fillRect(q, y, pw * .45, k); e.fillStyle = '#0004'; e.fillRect(q, y, pw * .45, k); } g.strokeStyle = '#0006'; g.lineWidth = 3; g.strokeRect(x, y, pw, k); }
  g.fillStyle = '#0003'; g.fillRect(0, h - 8, w, 8);
});
// Etalase: 0 toko umum, 1 minimarket terang, 2 pintu gulung, 3 butik dan kantor
MAT.shop = atlas((g, e, i, w, h) => {
  g.fillStyle = ['#5b4a3c', '#e9ebea', '#d9d4c6', '#22282b'][i]; g.fillRect(0, 0, w, h);
  if (i === 2) { for (let y = 0; y < h; y += 8) { g.fillStyle = y % 16 ? '#9aa3a4' : '#b9c0bf'; g.fillRect(8, y, 330, 8); g.fillStyle = '#6d7677'; g.fillRect(8, y + 7, 330, 1.5); } g.fillStyle = '#555'; g.fillRect(150, h - 26, 50, 8); g.fillStyle = '#4b4238'; g.fillRect(350, 10, 154, h - 10); for (let q = 0; q < 16; q++) { g.fillStyle = ['#c9471d', '#d9b03c', '#35506b', '#8b9294'][q % 4]; g.fillRect(358 + (q % 4) * 36, 40 + (q >> 2) * 48, 28, 30); } e.fillStyle = '#ffce86'; e.globalAlpha = .7; e.fillRect(350, 10, 154, h - 10); e.globalAlpha = 1; return; }
  const back = ['#e2cfa6', '#f6f7f3', '', '#cfc3b2'][i], bg = (x, k) => { const l = g.createLinearGradient(0, 10, 0, h); l.addColorStop(0, back); l.addColorStop(1, ['#8d6b45', '#c9d0cf', '', '#6f6154'][i]); g.fillStyle = l; g.fillRect(x, 10, k, h - 20); e.fillStyle = ['#ffd08a', '#eef6ff', '', '#ffdcae'][i]; e.fillRect(x, 10, k, h - 20); for (let q = 0; q < k / 40; q++) { g.fillStyle = '#fff'; g.fillRect(x + 10 + q * 40, 18, 24, 5); } };
  for (const [x, k] of [[8, 162], [176, 162]]) { bg(x, k);
    if (i === 3) for (let q = 0; q < 3; q++) { const X = x + 28 + q * 50, c = ['#7a2f3c', '#27405a', '#e8e2d4', '#3f5a45', '#b98a3e', '#2a2a2c'][(q + x) % 6]; for (const c2 of [g, e]) { c2.fillStyle = c2 === g ? c : '#0007'; c2.beginPath(); c2.moveTo(X - 13, 96); c2.lineTo(X + 13, 96); c2.lineTo(X + 17, 176); c2.lineTo(X - 17, 176); c2.fill(); c2.fillStyle = c2 === g ? '#e6d8c4' : '#0005'; c2.beginPath(); c2.arc(X, 82, 9, 0, 7); c2.fill(); c2.fillRect(X - 7, 176, 5, 46); c2.fillRect(X + 3, 176, 5, 46); } }
    else for (let r = 0; r < 4; r++) { const y = 84 + r * 42; g.fillStyle = i ? '#aeb6b8' : '#6b4c33'; g.fillRect(x + 4, y, k - 8, 4); let X = x + 6, q = 0; while (X < x + k - 14) { const z = (i ? 12 : 9) + hash(q, r + i * 3) * 12, t = 10 + hash(q + 3, r + x) * 15, c = i ? ['#d3222a', '#ffd42a', '#1d6fc0', '#f3f3f0', '#2f9a57', '#f08a24'] : ['#a4482f', '#d9b45a', '#5a7f86', '#e6dcc6', '#7d5a78', '#8a9a5a']; g.fillStyle = c[Math.floor(hash(q + r * 7, x + i) * 6)]; const n = 1 + Math.floor(hash(q, x) * 3); g.fillRect(X, y - t, z * n * .7, t); g.fillStyle = '#fff5'; g.fillRect(X, y - t, z * n * .7, 3); X += z * n * .7 + 3; q++; } }
    g.globalAlpha = .2; g.fillStyle = '#d9ecf4'; g.beginPath(); g.moveTo(x, h - 10); g.lineTo(x + 70, 10); g.lineTo(x + 110, 10); g.lineTo(x + 40, h - 10); g.fill(); g.globalAlpha = 1; }
  bg(350, 154); for (const c of [g, e]) { c.fillStyle = c === g ? ['#3f2f24', '#7f8a8d', '', '#16191a'][i] : '#000'; for (const x of [346, 424, 502]) c.fillRect(x, 8, 6, h); c.fillRect(346, 34, 160, 5); } g.fillStyle = '#dfe4e4'; g.fillRect(414, 120, 5, 48); g.fillRect(434, 120, 5, 48); if (i === 1) { g.fillStyle = '#d3222a'; g.fillRect(8, 150, 162, 9); g.fillStyle = '#ffd42a'; g.fillRect(8, 159, 162, 5); }
  g.fillStyle = '#f8f0dc'; g.fillRect(362, 60, 46, 22); g.fillStyle = '#b4412c'; g.font = '800 15px sans-serif'; g.fillText('BUKA', 364, 77);
}, 512, 256);
// Dinding kaca gedung modern
// jendela besi tinggi berkisi khas art deco Braga: kusen gelap, hijau, krem, cokelat
MAT.lajur = atlas((g, e, i, w, h) => { const k = ['#2b2d2e', '#3f7a63', '#e4dfd0', '#5a3c2a'][i], l = g.createLinearGradient(0, 0, w * .6, h); l.addColorStop(0, '#7f98a3'); l.addColorStop(.4, '#33444c'); l.addColorStop(1, '#5d737d'); g.fillStyle = l; g.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 2; x++) { const q = hash(x + i * 3, y + 7); g.fillStyle = q < .5 ? '#0003' : '#ffffff18'; g.fillRect(x * 128, y * 32, 128, 32); } e.fillStyle = '#ffd79a88'; if (i !== 1) e.fillRect(14, h * .35, w - 28, h * .3); g.fillStyle = k; for (let y = 0; y <= 8; y++) g.fillRect(0, y * 32 - 3, w, 6); g.fillRect(118, 0, 20, h); g.fillRect(0, 0, 20, h); g.fillRect(w - 20, 0, 20, h); for (const c of [e]) { c.fillStyle = '#000'; for (let y = 0; y <= 8; y++) c.fillRect(0, y * 32 - 3, w, 6); c.fillRect(118, 0, 20, h); } });
// rolling door dan pintu lipat ruko
MAT.pintu = atlas((g, e, i, w, h) => { g.fillStyle = ['#a9adad', '#5d7f96', '#8a9a86', '#c9bfa6'][i]; g.fillRect(0, 0, w, h); if (i === 3) for (let x = 0; x < w; x += 16) { g.fillStyle = '#0003'; g.fillRect(x, 0, 5, h); g.fillStyle = '#fff4'; g.fillRect(x + 6, 0, 3, h); } else for (let y = 18; y < h; y += 9) { g.fillStyle = '#0003'; g.fillRect(0, y, w, 3); g.fillStyle = '#ffffff3a'; g.fillRect(0, y + 4, w, 2); } for (let q = 0; q < 90; q++) { g.fillStyle = hash(q, i + 9) < .7 ? '#00000012' : '#7a4a2a14'; g.fillRect(hash(q, i) * w, hash(q, i + 3) * h, 1 + hash(q, 5) * 3, 20 + hash(q, 6) * 150); } g.fillStyle = '#4c5050'; g.fillRect(0, 0, w, 16); g.fillRect(0, 0, 7, h); g.fillRect(w - 7, 0, 7, h); g.fillRect(0, h - 9, w, 9); g.fillRect(w / 2 - 14, h - 40, 28, 7); });
// jendela rumah: ventilasi di atas, nako, gorden
MAT.nako = atlas((g, e, i, w, h) => { const k = ['#5b3a26', '#d9dcdb', '#7a5234', '#3a3f41'][i]; g.fillStyle = '#3f5058'; g.fillRect(0, 0, w, h); g.fillStyle = ['#d8cdb8', '#b9c7c4', '#cbb79c', '#c6c9cc'][i]; g.fillRect(16, 60, 44, h - 70); g.fillRect(w - 60, 60, 44, h - 70); g.fillRect(100, 60, 24, h - 70); e.fillStyle = '#ffd59a'; if (i % 2 === 0) e.fillRect(16, 60, w - 32, h - 70); if (i === 1) for (let y = 64; y < h; y += 17) { g.fillStyle = '#ffffff45'; g.fillRect(12, y, w - 24, 7); g.fillStyle = '#0004'; g.fillRect(12, y + 8, w - 24, 3); } g.fillStyle = k; g.fillRect(0, 0, w, 11); g.fillRect(0, h - 11, w, 11); for (const x of [0, w / 3 - 5, w * 2 / 3 - 5, w - 11]) g.fillRect(x, 0, 11, h); g.fillRect(0, 46, w, 11); g.fillStyle = '#0006'; for (let x = 20; x < w - 16; x += 14) g.fillRect(x, 17, 6, 24); });
MAT.tirai = atlas((g, e, i, w, h) => { const a = [['#9fc0cf', '#3c5f70'], ['#a9b9bd', '#4b5a60'], ['#8fb3ac', '#2f5550'], ['#b4c4d6', '#3f5478']][i], l = g.createLinearGradient(0, 0, w * .5, h); l.addColorStop(0, a[0]); l.addColorStop(.55, a[1]); l.addColorStop(1, a[0]); g.fillStyle = l; g.fillRect(0, 0, w, h); for (let x = 0; x < 4; x++) for (let y = 0; y < 2; y++) { const q = hash(x + i * 5, y + 2); g.fillStyle = q < .5 ? '#0002' : '#fff1'; g.fillRect(x * 64, y * 128, 64, 128); if (q > .45) { e.fillStyle = q > .8 ? '#ffe2b0' : '#ffc98099'; e.fillRect(x * 64 + 3, y * 128 + 3, 58, 122); } } g.fillStyle = '#d7dcdd'; for (let x = 0; x <= 4; x++) g.fillRect(x * 64 - 2, 0, 4, h); g.fillRect(0, 0, w, 5); g.fillRect(0, 126, w, 3); });
// Daun: gugus daun dengan latar tembus pandang
function leafTex(palm) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  for (let i = 0; i < 620; i++) { const a = hash(i, 1) * 7, r = Math.sqrt(hash(i, 2)) * 116, x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r, v = 120 + hash(i, 4) * 135 | 0; g.save(); g.translate(x, y); g.rotate(hash(i, 3) * 7); g.fillStyle = `rgb(${v * .96 | 0},${v},${v * .8 | 0})`; g.beginPath(); g.ellipse(0, 0, 9.5, 3.9, 0, 0, 7); g.fill(); g.strokeStyle = '#0003'; g.beginPath(); g.moveTo(-9, 0); g.lineTo(9, 0); g.stroke(); g.restore(); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
MAT.leaf = std({ map: leafTex(), alphaTest: .45, side: T.DoubleSide, envMapIntensity: .3 });
MAT.solid = std({ roughness: .8 });
MAT.dark = std({ roughness: .08, metalness: .25, envMapIntensity: 1.5, emissive: 0xffc56b, emissiveIntensity: 0 });
MAT.paint = SENTUH ? std({ roughness: .25, metalness: .2, envMapIntensity: 1.1 }) : new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .42, metalness: .35, clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: 1 });
MAT.chrome = std({ roughness: .2, metalness: .9, envMapIntensity: 1.2 });
MAT.glow = std({ emissive: 0xffe2a0, emissiveIntensity: 0, roughness: .3 });
