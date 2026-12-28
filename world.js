// Dunia: pembuat bentuk, jalan, landmark, kendaraan, orang. Utara = -z, timur = +x.
let seed = 7;
const rnd = (a = 1, b) => { seed = (seed * 16807) % 2147483647; const r = seed / 2147483647; return b === undefined ? r * a : a + r * (b - a); };
const pick = a => a[Math.floor(rnd(a.length))];

const scene = new T.Scene();
scene.fog = new T.Fog(0xcfe3ea, 90, 420);

// ---------- Pembuat bentuk: semua digabung per petak agar ringan ----------
let one = false, SG = null, CW = [], CL = []; // petak yang sedang dibangun
let winV = -1; // ragam jendela; -1 = dipilih per bangunan
let out = {}, base = new T.Matrix4(), whole = false;
const world = new T.Group(); scene.add(world);
const flat = g => { const n = g.index ? g.toNonIndexed() : g; n.computeBoundingBox(); return n; };
const G = { box: flat(new T.BoxGeometry(1, 1, 1)), ball: flat(new T.IcosahedronGeometry(1, 2)), blob: flat(new T.IcosahedronGeometry(1, 1)), cyl: {}, limb: flat(new T.CapsuleGeometry(.5, 1, 5, 12)) };
const _c = new T.Color(), _v = new T.Vector3(), _m = new T.Matrix4(), _n = new T.Matrix3(), _e = new T.Euler(), _q = new T.Quaternion();
let chromeAs = 0; // pada kendaraan, krom digabung dengan kaca agar hemat panggilan gambar
// Benda tegak (tiang, kolom, batang pohon, daun pagar) dicatat selama petak dibangun, lalu diberi badan seukuran bentuknya supaya tidak bisa ditembus pemain
let TEGAK = null; const TEMBUS_ = /leaf|daun|glass|shop|kaca|pintu|glow|neon|air|rumput|decal|warga|tirai/;
function catatTegak(geo, layer) {
  const m = _m.elements, b = geo.boundingBox; if (Math.abs(m[4]) + Math.abs(m[6]) > .35 * m[5] || !b || TEMBUS_.test(layer) || geo === G.ball || geo === G.blob) return;
  const y0 = m[13] + b.min.y * m[5], y1 = m[13] + b.max.y * m[5]; if (y0 > .75 || y1 < 1.35 || y0 < -3) return; const a = Math.hypot(m[0], m[2]), c = Math.hypot(m[8], m[10]), w = (b.max.x - b.min.x) * a, d = (b.max.z - b.min.z) * c; if (w > 1.6 || d > 1.6 || w < .02 || d < .02) return;
  TEGAK.push([m[12], m[14], m[0] / a, m[2] / a, Math.max(w, .1) / 2, Math.max(d, .1) / 2, y1]);
}
const _s = new T.Vector3(), WARNAC = new Map(), warnaC = k => { let q = WARNAC.get(k); if (!q) { _c.set(k); q = [_c.r, _c.g, _c.b]; if (typeof k === 'string') { if (WARNAC.size > 6000) WARNAC.clear(); WARNAC.set(k, q); } } return q; };
// dipanggil puluhan ribu kali per petak: hitungan ditulis langsung, tanpa objek baru, supaya petak kota jadi lebih cepat di HP
function put(geo, col, x, y, z, sx, sy, sz, layer = 'solid', ry = 0, rx = 0, rz = 0) {
  if (chromeAs && layer === 'chrome') layer = chromeAs;
  _m.compose(_v.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), _s.set(sx, sy, sz)).premultiply(base);
  const k = layer;
  if (TEGAK && !whole && sy > .7) catatTegak(geo, layer); geo = HEMAT.pilih(geo, Math.max(sx, sy, sz));
  const o = out[k] || (out[k] = { p: [], n: [], c: [], t: [], layer }), us = UVS[layer], at4 = layer === 'glass' || layer === 'shop';
  _n.getNormalMatrix(_m); const [cr, cg, cb] = warnaC(at4 ? '#fff' : col), v4 = at4 ? layer === 'glass' && winV >= 0 ? winV : Math.floor(hash(Math.round(base.elements[12] * 3), Math.round(base.elements[14] * 3)) * 4) : 0;
  const A = geo.attributes, U = A.uv, b = geo.boundingBox, h = b.max.y - b.min.y || 1, by = b.min.y, n = A.position.count, m = _m.elements, q = _n.elements, op = o.p, on = o.n, oc = o.c, ot = o.t, teduh = layer === 'solid' || layer === 'wall';
  const m0 = m[0], m1 = m[1], m2 = m[2], m4 = m[4], m5 = m[5], m6 = m[6], m8 = m[8], m9 = m[9], m10 = m[10], m12 = m[12], m13 = m[13], m14 = m[14], q0 = q[0], q1 = q[1], q2 = q[2], q3 = q[3], q4 = q[4], q5 = q[5], q6 = q[6], q7 = q[7], q8 = q[8];
  const P = datar3(A.position), N = datar3(A.normal), T2 = U && (!us || at4) ? datar3(U) : null;
  for (let i = 0, j = 0; i < n; i++, j += 3) {
    const a = P[j], e = P[j + 1], f = P[j + 2], X = m0 * a + m4 * e + m8 * f + m12, Y = m1 * a + m5 * e + m9 * f + m13, Z = m2 * a + m6 * e + m10 * f + m14, s = teduh ? .82 + .18 * (e - by) / h : 1; op.push(X, Y, Z);
    const g = N[j], r = N[j + 1], t = N[j + 2]; let u = q0 * g + q3 * r + q6 * t, v = q1 * g + q4 * r + q7 * t, w = q2 * g + q5 * r + q8 * t; const L = 1 / (Math.sqrt(u * u + v * v + w * w) || 1); u *= L; v *= L; w *= L; on.push(u, v, w); oc.push(cr * s, cg * s, cb * s);
    if (us) { // proyeksi mendatar dan searah kemiringan, ukuran dalam meter
      let tx = w, tz = -u, l = Math.sqrt(tx * tx + tz * tz); if (l < .05) { ot.push(X * us, -Z * us); continue; } tx /= l; tz /= l;
      ot.push((X * tx + Z * tz) * us, (X * v * tz + Y * (w * tx - u * tz) - Z * v * tx) * us);
    } else if (at4) ot.push((T2[i * 2] * .98 + .01 + v4) / 4, T2[i * 2 + 1]); else T2 ? ot.push(T2[i * 2], T2[i * 2 + 1]) : ot.push(0, 0);
  }
}
// bola pembatas dihitung langsung dari deret angka (hasil sama dengan computeBoundingSphere, tanpa panggilan per titik)
function batasBola(g) { const a = g.attributes.position.array, n = a.length; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < n; i += 3) { const x = a[i], y = a[i + 1], z = a[i + 2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z; } const X = (x0 + x1) / 2, Y = (y0 + y1) / 2, Z = (z0 + z1) / 2; let m = 0; for (let i = 0; i < n; i += 3) { const x = a[i] - X, y = a[i + 1] - Y, z = a[i + 2] - Z, d = x * x + y * y + z * z; if (d > m) m = d; } g.boundingSphere = new T.Sphere(new T.Vector3(X, Y, Z), Math.sqrt(m)); }
const datar3 = a => { if (!a.isInterleavedBufferAttribute && !a.normalized) return a.array; const q = a.itemSize, r = new Float32Array(a.count * q); for (let i = 0; i < a.count; i++) for (let k = 0; k < q; k++) r[i * q + k] = a.getComponent ? a.getComponent(i, k) : [a.getX(i), a.getY(i), q > 2 ? a.getZ(i) : 0][k]; return r; };
// satu lapisan petak kota menjadi mesh; lapisan besar dipecah. Pada HP lemah data dipadatkan (arah 4 bita, warna 4 bita) dan salinannya di memori dibuang setelah terkirim
function flushLapis(group, k, tunda) {
  if (!out[k].a && FLAT.has(k)) belahDasar(out[k]); const o = out[k], N = o.p.length / 3, X = LEMAH.on ? 24000 : 60000, B = N > X * 1.5 ? Math.ceil(N / Math.ceil(N / X) / 3) * 3 : N; if (!N) { delete out[k]; return true; }
  for (let a = o.a || 0; a < N; a += B) {
    const g = new T.BufferGeometry(), b = Math.min(N, a + B), s = (l, q) => B === N ? l : l.slice(a * q, b * q); g.setAttribute('position', new T.Float32BufferAttribute(s(o.p, 3), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(s(o.t, 2), 2));
    if (LEMAH.on) for (const [n, l, A, m] of [['normal', o.n, Int8Array, 127], ['color', o.c, Uint8Array, 255]]) { const d = new A((b - a) * 4); for (let i = a, j = 0; i < b; i++, j += 4) { d[j] = l[i * 3] * m; d[j + 1] = l[i * 3 + 1] * m; d[j + 2] = l[i * 3 + 2] * m; } g.setAttribute(n, new T.InterleavedBufferAttribute(new T.InterleavedBuffer(d, 4), 3, 0, true)); }
    else { g.setAttribute('normal', new T.Float32BufferAttribute(s(o.n, 3), 3)); g.setAttribute('color', new T.Float32BufferAttribute(s(o.c, 3), 3)); }
    batasBola(g); if (LEMAH.on) for (const n in g.attributes) { const q = g.attributes[n], d = q.data || q; d.onUpload(function () { this.array = null; }); }
    const m = new T.Mesh(g, MAT[k]); m.castShadow = !FLAT.has(k); m.receiveShadow = true; if (k === 'lubang') m.renderOrder = -10; if (tunda) { m.visible = false; TAMPIL.push(m); } group.add(m); if (tunda && a + B < N) { o.a = a + B; return false; }
  } delete out[k]; return true;
}
function flush(group) {
  for (const k in out) {
    const o = out[k], g = new T.BufferGeometry(); for (const [n, a, q] of [['position', o.p, 3], ['normal', o.n, 3], ['color', o.c, 3], ['uv', o.t, 2]]) g.setAttribute(n, new T.Float32BufferAttribute(a, q));
    const m = new T.Mesh(g, MAT[o.layer]); m.castShadow = !FLAT.has(o.layer); m.receiveShadow = true; if (o.layer === 'lubang') m.renderOrder = -10; group.add(m);
  }
  out = {}; return group;
}
// Buat objek bergerak sendiri (kendaraan, orang) dari fungsi bentuk yang sama
function model(fn) {
  const so = out, sb = base, sw = whole; out = {}; base = new T.Matrix4(); whole = true;
  fn(); const g = flush(new T.Group()); out = so; base = sb; whole = sw; return g;
}
function at(x, z, ry, fn, y = 0) {
  const s = base; base = s.clone().multiply(new T.Matrix4().makeRotationY(ry).setPosition(x, y, z)); const e = base.elements; if (one && KT.h === null && adaKontur(e[12], e[14])) utuh(tinggi(e[12], e[14]), fn); else fn(); base = s;
}
// y selalu berarti sisi bawah
// dinding besar otomatis memakai tekstur plester
function box(x, y, z, w, h, d, c, l, ry) {
  if (!l && !whole && h >= 1.8 && Math.max(w, d) >= 4) l = c === C.stone ? 'stone' : 'wall';
  // hamparan tipis: hijau menjadi rumput sungguhan; abu-abu di permukaan tanah menjadi aspal atau ubin beton
  if (!whole && !chromeAs && (!l || l === 'solid') && h <= .2 && w * d >= 12 && Math.min(w, d) >= 2) { const [r, g, b] = rgb(c), t = Math.max(r, g, b), n = Math.min(r, g, b); if (g > r * 1.08 && r > b * 1.35 && g < .5) { l = 'grass'; c = '#7d8a50'; } else if (y + h < .4 && t - n < t * .3) { if (t < .17) { l = 'asphalt'; c = '#dcdcd6'; } else if (t < .7) l = 'tile'; } }
  if (!l && !whole && h < 1.8 && Math.max(w, d) >= 5 && c === C.stone) l = 'stone';
  put(G.box, c, x, y + h / 2, z, w, h, d, l, ry);
  if (l === 'glass' && d < .2 && w > 1 && !whole) { put(G.box, '#efe8d8', x, y - .05, z + d * .3 * Math.sign(z || 1), w + .24, .1, .3); put(G.box, '#efe8d8', x, y + h + .05, z, w + .24, .1, .22); }
}
const ball = (x, y, z, r, c, sy = 1, l) => put(G.ball, c, x, y, z, r, r * sy, r, l);
const blob = (x, y, z, r, c, sy = .8) => put(G.blob, c, x, y, z, r, r * sy, r, 'solid', rnd(6));
function cyl(x, y, z, rt, rb, h, c, seg = 10, l, rx = 0, rz = 0) {
  if (seg >= 6 && !whole && Math.max(rt, rb) > .5) seg = Math.max(seg, 18); if (seg > 4) seg = sisiHemat(Math.max(rt, rb), seg);
  const k = [rt, rb, seg].join(); const g = G.cyl[k] || (G.cyl[k] = flat(new T.CylinderGeometry(rt, rb, 1, seg)));
  put(g, c, x, y + h / 2, z, 1, h, 1, l, 0, rx, rz);
}
function hip(x, y, z, w, h, d, c, gable, layer = whole ? 'paint' : 'roof') {
  if (!whole && h > 1.5) box(x, y - .12, z, w * .99, .12, d * .99, '#e9e0cc', 'solid');
  const turn = d > w; if (turn) [w, d] = [d, w];
  const a = w / 2, b = d / 2, r = gable ? a : a - b;
  const A = [-a, 0, b], B = [a, 0, b], C = [a, 0, -b], D = [-a, 0, -b], R = [-r, h, 0], S = [r, h, 0];
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute([A, B, S, A, S, R, C, D, R, C, R, S, B, C, S, D, A, R].flat(), 3));
  g.computeVertexNormals(); g.computeBoundingBox(); put(g, c, x, y, z, 1, 1, 1, layer, turn ? PI / 2 : 0);
}
// ---------- Papan tulisan ----------
const texCache = {};
function signTex(text, bg, fg, w, h) {
  const k = [text, bg, fg, w, h].join('|'); if (texCache[k]) return texCache[k];
  const c = document.createElement('canvas'); const S = h < 1.2 && w / h > 2 ? 64 : 128; c.height = S; c.width = Math.min(1024, Math.round(S * w / h));
  const g = c.getContext('2d'); if (bg) { g.fillStyle = bg; g.fillRect(0, 0, c.width, S); }
  const lines = text.split('\n'); let s = S * .72 / lines.length; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = fg;
  g.font = s + 'px Righteous, sans-serif';
  const mw = Math.max(...lines.map(t => g.measureText(t).width)); if (mw > c.width * .92) s *= c.width * .92 / mw;
  g.font = s + 'px Righteous, sans-serif';
  lines.forEach((t, i) => g.fillText(t, c.width / 2, S * .53 + (i - (lines.length - 1) / 2) * s * 1.2));
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  const m = new T.MeshStandardMaterial({ roughness: .7,  map: t, transparent: !bg, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .12 }); m.userData = { k, n: 0 }; return texCache[k] = m;
}
const signMats = () => Object.values(texCache);
function sign(text, x, y, z, w, h, bg = '#12454f', fg = '#fff', ry = 0, group = SG || world) {
  if (!text && !bg || !(w > 0 && h > 0)) return new T.Mesh(); // papan kosong tidak perlu digambar
  const m = new T.Mesh(new T.PlaneGeometry(w, h), signTex(text, bg, fg, w, h));
  m.applyMatrix4(base.clone().multiply(new T.Matrix4().makeRotationY(ry).setPosition(x, y + h / 2, z))); if (one) m.position.y += KT.h ?? tinggi(m.position.x, m.position.z); group.add(m); m.material.userData.n++; return m;
}
function freeSigns(g) { g.traverse(o => { const u = o.material?.userData; if (u?.k && --u.n <= 0) { delete texCache[u.k]; o.material.map.dispose(); o.material.dispose(); } }); }
// benda sementara (avatar lama, arena permainan) dibuang tuntas dari kartu grafis. Bahan bersama tidak dibuang supaya program gambar tidak disusun ulang; geometri atau gambar bersama yang ikut terbuang dikirim lagi sendiri saat dipakai
const GAMBAR_BAHAN = ['map', 'emissiveMap', 'bumpMap', 'normalMap', 'roughnessMap', 'alphaMap'];
function buangObjek(r, simpanGambar) {
  if (!r) return; r.removeFromParent(); freeSigns(r); const tetap = new Set(Object.values(MAT));
  r.traverse(o => { if (o.geometry && !o.isSprite) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); o.skeleton?.dispose(); if (simpanGambar) return; for (const m of [].concat(o.material || [])) if (!tetap.has(m) && !m.userData.k) for (const n of GAMBAR_BAHAN) m[n]?.dispose(); });
}
// ---------- Tabrakan ----------
// tapak padat mengikuti putaran dan skala yang sedang berlaku
function solid(x, z, w, d, h = 6) { const e = base.elements, q = []; for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const X = x + a * w / 2, Z = z + b * d / 2; q.push(e[0] * X + e[8] * Z + e[12], e[2] * X + e[10] * Z + e[14]); } CW.push(poly(q, h * e[5])); }
const solidAt = solid, slab = (x0, x1, z0, z1, y, c, l) => { const g = l || (LAWN.includes(c) ? 'grass' : 'solid'); box((x0 + x1) / 2, y - .2, (z0 + z1) / 2, x1 - x0, .2, z1 - z0, g === 'grass' ? '#7d8a50' : c, g); };
const C = { road: '#565b60', walk: '#c9beab', grass: '#6f8650', white: '#e9e6dc', roof: '#8f4a34', roofDark: '#6d3a2c', wood: '#8a5a34', stone: '#9c9a92', deep: '#12454f' };

const leafQ = flat(new T.PlaneGeometry(1, 1));
// tajuk: kartu daun menghadap ke luar dengan bayangan seperti bola
function crown(x, y, z, r, c, n, sy = .8) {
  const k = 'leaf', o = out[k] || (out[k] = { p: [], n: [], c: [], t: [], layer: 'leaf' }), X = new T.Vector3(), a = new T.Vector3(), b = new T.Vector3(), d = new T.Vector3(), w = new T.Vector3();
  for (let i = 0; i < n; i++) {
    const u = rnd(-.75, 1), t = rnd(PI * 2), q = Math.sqrt(1 - u * u), f = rnd(.62, 1.02); d.set(Math.cos(t) * q, u, Math.sin(t) * q); X.set(x + d.x * r * f, y + d.y * r * sy * f, z + d.z * r * f); w.set(d.x + rnd(-.6, .6), d.y + rnd(-.6, .6), d.z + rnd(-.6, .6)).normalize(); a.set(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).cross(w).normalize(); b.crossVectors(w, a); const s = r * rnd(.62, .9);
    _c.set(c); const sh = (.8 + .2 * (u * .5 + .5)) * (.78 + .22 * f) * rnd(.88, 1.1); const v = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]; for (const [m, e] of v) { w.copy(X).addScaledVector(a, m * s * .5).addScaledVector(b, e * s * .5).applyMatrix4(base); o.p.push(w.x, w.y, w.z); w.copy(d).transformDirection(base); o.n.push(w.x, Math.max(w.y, -.1) + .55, w.z); o.c.push(_c.r * sh, _c.g * sh, _c.b * sh); o.t.push(m * .5 + .5, e * .5 + .5); }
  }
}
function tree(x, z, s = 1, kind = 'rain', far) {
  if (airDi(x, z)) return;
  at(x, z, rnd(6), () => {
    if (kind === 'palm') { for (let i = 0; i < 6; i++) cyl(Math.sin(i * .3) * .14, i * 1.36 * s, 0, .19 - i * .012, .23 - i * .012, 1.4 * s, i % 2 ? '#8d7a62' : '#9c8a70', 9); for (let i = 0; i < 13; i++) { const a = i / 13 * PI * 2, up = i % 2 ? .5 : .1; for (let k = 0; k < 5; k++) { const r = .3 + k * .62, y = 8.2 * s + up * k * .55 - k * k * .13; put(G.box, k % 2 ? '#3f6b34' : '#4c7a3b', Math.cos(a) * r, y, Math.sin(a) * r, .68, .03, .62 - Math.abs(k - 1.5) * .12, 'solid', -a, 0, up * .5 - k * .22); } } }
    else {
      const c = kind === 'flower' ? '#6fa04c' : pick(['#56703a', '#617a40', '#4a6536', '#6b8045']), H = 4.4 * s; cyl(0, 0, 0, .11 * s, .2 * s, H, '#6b5644', 9);
      for (let i = 0; i < 4; i++) { const a = i * 1.6 + rnd(.5), t = [Math.cos(a) * 1.6 * s, H + 1.7 * s, Math.sin(a) * 1.6 * s]; bar([0, H - .3, 0], t, .09, '#6b5644'); crown(t[0], t[1], t[2], 1.75 * s, c, 15); }
      crown(0, H + 2.7 * s, 0, 2.1 * s, c, 22); if (kind === 'flower') crown(0, H + 2.5 * s, 0, 2.75 * s, '#f0592a', 20);
    }
  });
  solid(x, z, .5, .5, 0);
}
function bush(x, z, c = '#56703a') { at(x, z, 0, () => { crown(0, .55, 0, .85, c, 18); crown(0, .65, 0, .9, pick(['#b5563a', '#c09a3c', '#a84a60']), 4); }); }
function bench(x, z, ry) { at(x, z, ry, () => { box(0, .45, 0, 2, .1, .6, C.wood); box(0, .6, -.28, 2, .5, .08, C.wood); box(-.8, .1, 0, .1, .4, .5, '#333'); box(.8, .1, 0, .1, .4, .5, '#333'); }); }

const rep = (t, n) => { const q = t.clone(); q.repeat.set(n, n); q.needsUpdate = true; return q; };
const GROUND = { [C.road]: 'asphalt', [C.walk]: 'pave', '#8f5f4c': 'andesite', '#d8c3a2': 'tile' }, LAWN = ['#76a850', '#74b44d', '#7fbe57'];
let groundM;
function buildGround() { const g = groundM = new T.Mesh(new T.CircleGeometry(RB + 26, 64), new T.MeshStandardMaterial({ color: '#a8a49b', roughness: 1, envMapIntensity: .3, map: rep(MAT.wall.map, 300) })); g.rotation.x = -PI / 2; g.position.y = -.04; g.receiveShadow = true; g.renderOrder = LEMAH.on ? 4 : -5; /* HP lemah: tanah digambar terakhir, jadi bagian yang tertutup jalan dan gedung tidak ikut dihitung */ tanah(g.material); scene.add(g); MAT.bumi = g.material; }

// ---------- Landmark (depan bangunan = +z lokal) ----------
const ARC = {};
// lengkung Moor: kaca, kisi kipas, bingkai batu, dan batu kunci
function arch(x, y, z, w, h, c) {
  const r = w / 2, f = Math.sign(z || 1), g = c && c !== '#27424b', yy = y + h - r; g ? box(x, y, z, w, h - r, .12, c, 'dark') : box(x, y, z, w, h - r, .12, '#fff', 'glass'); put(ARC.h || (ARC.h = flat(new T.CircleGeometry(1, 20, 0, PI))), c || '#2c4650', x, yy, z + f * .062, r, r, 1, 'dark', f < 0 ? PI : 0);
  const k = w.toFixed(2), t = ARC[k] || (ARC[k] = flat(new T.TorusGeometry(r + .06, .1, 5, 16, PI))); put(t, '#efe6d2', x, yy, z + f * .05, 1, 1, 1); for (const s of [-1, 1]) box(x + s * (r + .06), y, z + f * .05, .17, h - r, .18, '#efe6d2', 'solid'); for (let i = 1; i < 4; i++) { const a = i / 4 * PI; put(G.box, '#efe6d2', x + Math.cos(a) * r / 2, yy + Math.sin(a) * r / 2, z + f * .07, r, .05, .05, 'solid', 0, 0, a); } box(x, y + h - .04, z + f * .1, .22, .32, .2, '#d9ccb0', 'solid');
}
const plaza = (x0, x1, z0, z1, c = '#dccfb6') => slab(x0, x1, z0, z1, .12, c, 'tile');

// Gedung Sate, ukuran ditaksir dari foto: sayap dua lantai beratap dua tingkat, menara putih berhias batu mirip candi, galeri bertiang, tiga atap tumpang
function atapSusun(x, y, z, w, d, w2, d2, h, c = '#4a413b') {
  const q = [[-1, 1], [1, 1], [1, -1], [-1, -1]], A = q.map(p => [p[0] * w / 2, 0, p[1] * d / 2]), B = q.map(p => [p[0] * w2 / 2, h, p[1] * d2 / 2]), v = [];
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; v.push(A[i], A[j], B[j], A[i], B[j], B[i]); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v.flat(), 3)); g.computeVertexNormals(); g.computeBoundingBox(); put(g, c, x, y, z, 1, 1, 1, whole ? 'paint' : 'roof');
  box(x, y - .16, z, w, .16, d, '#2f2925', 'solid'); if (whole) return;
  const n = Math.round(w / 1.4), m = Math.round(d / 1.4); for (const s of [-1, 1]) { for (let i = 0; i < n; i++) box(x + ((i + .5) / n - .5) * w, y - .5, z + s * (d / 2 - .75), .22, .34, 1.3, '#3a322c', 'solid'); for (let i = 0; i < m; i++) box(x + s * (w / 2 - .75), y - .5, z + ((i + .5) / m - .5) * d, 1.3, .34, .22, '#3a322c', 'solid'); }
}
function gedungSate() {
  const W = '#ffffff', K = '#ece9e1', B = '#66655b', D = '#26302f', R = '#4a413b';
  // satu ruas muka: selasar lengkung, jendela persegi bertiang, dan lima celah di lantai atas
  const ruas = (x, z, z2) => { arch(x, 1.1, z, 2.8, 4.3, '#3b2c22'); box(x, 6.3, z, 2, 1.7, .1, D, 'dark'); for (const o of [-1.1, 0, 1.1]) box(x + o, 6.3, z + .06, .2, 1.7, .2, K, 'solid'); box(x, 6.05, z + .08, 2.7, .22, .35, K, 'solid'); if (z2) { for (let i = -2; i <= 2; i++) box(x + i * .56, 13.7, z2, .34, 1.8, .1, D, 'dark'); box(x, 13.45, z2 + .06, 3, .2, .26, K, 'solid'); } };
  at(859, -443, PI - .02, () => {
    box(0, 0, 0, 104, 13, 17, W, 'wall'); box(0, 12, 0, 101, 4.3, 17, W, 'wall');
    for (const s of [-1, 1]) {
      box(s * 32, 0, 0, 45, 1.05, 24.6, '#8b887c', 'stone'); box(s * 32, 1.05, 0, 44, 8.4, 24, W, 'wall'); solid(s * 32, 0, 45, 24.6, 17); atapSusun(s * 32, 9.45, 0, 47.6, 27.6, 38, 16.8, 3.7, R);
      for (let i = 0; i < 10; i++) { const x = s * (12.9 + i * 4.24); ruas(x, 12.02, i < 9 ? 8.52 : 0); at(x, 0, PI, () => ruas(0, 12.02, i < 9 ? 8.52 : 0)); }
      at(s * 54, 0, s * PI / 2, () => { for (let i = -2; i <= 2; i++) ruas(i * 4.3, .02); }); for (const z of [-8.6, 8.6]) box(s * 50.4, 12.4, z, .9, 3.9, .7, K, 'solid');
    }
    atapSusun(0, 16.3, 0, 106, 21.4, 86, .5, 4.1, R); for (let i = -34; i <= 34; i++) if (Math.abs(i) > 7) box(i * 1.24, 20.35, 0, .5, .4, .4, '#3a322c', 'solid');
    // menara tengah
    box(0, 0, 0, 19, 23, 20.4, W, 'wall'); solid(0, 0, 19, 20.4, 40); box(0, 21.7, 0, 19.8, .3, 21.2, K, 'solid'); box(0, 22.7, 0, 20.4, .35, 21.8, K, 'solid');
    for (const s of [-1, 1]) { for (let i = -9; i <= 9; i++) { box(i, 23.05, s * 10.7, .55, .75, .28, W, 'solid'); box(s * 10, 23.05, i * 1.07, .28, .75, .55, W, 'solid'); } box(0, 23.8, s * 10.7, 20, .2, .4, K, 'solid'); box(s * 10, 23.8, 0, .4, .2, 21.4, K, 'solid'); for (const q of [-1, 1]) { const X = s * 9.9, Z = q * 10.6; cyl(X, 18.6, Z, .75, .25, 1, K, 12); box(X, 19.5, Z, 1.35, 4.7, 1.35, W, 'solid'); box(X, 24.2, Z, 1.65, .3, 1.65, K, 'solid'); ball(X, 24.9, Z, .6, W, 1.1); } }
    for (const r of [0, PI]) at(0, 0, r, () => { // hiasan batu berundak mirip candi di atas jendela tinggi
      const Z = 10.2; box(0, 8, Z, 5.2, 6.8, .7, B, 'stone'); box(0, 8.6, Z + .2, 3.8, 5.7, .5, D, 'dark'); for (const o of [-.95, 0, .95]) box(o, 8.6, Z + .35, .3, 5.7, .4, B, 'solid'); box(0, 14.3, Z + .1, 6.6, 1, 1.1, B, 'stone'); for (let i = 0; i < 7; i++) { box(0, 15.3 + i * .62, Z + .05, 5.6 - i * .68, .44, .95 - i * .06, B, 'stone'); box(0, 15.74 + i * .62, Z, 5 - i * .68, .2, .7, '#4c4b43', 'solid'); } box(0, 19.6, Z, .8, 1.2, .6, B, 'stone'); box(0, 20.8, Z, 1.15, .35, .7, B, 'stone'); });
    // galeri bertiang dan tiga atap tumpang
    box(0, 23, 0, 14.6, 1.5, 14.6, W, 'solid'); box(0, 24.5, 0, 11, 3, 11, '#5d7f80', 'dark'); for (const r of [0, PI / 2, PI, -PI / 2]) at(0, 0, r, () => { for (let i = 0; i < 6; i++) { const x = -6.5 + i * 2.6; box(x, 24.5, 6.5, .75, 2.7, .75, W, 'solid'); box(x, 24.5, 6.5, 1, .3, 1, K, 'solid'); box(x, 26.7, 6.5, 1.05, .25, 1.05, K, 'solid'); } }); box(0, 26.95, 0, 14.4, .6, 14.4, W, 'solid');
    atapSusun(0, 27.6, 0, 18.8, 18.8, 11, 11, 1.9, R); box(0, 29.3, 0, 10.4, .8, 10.4, '#3a322c', 'solid'); atapSusun(0, 30.1, 0, 13.8, 13.8, 7, 7, 1.7, R); box(0, 31.6, 0, 6.6, .7, 6.6, '#3a322c', 'solid'); atapSusun(0, 32.3, 0, 8.9, 8.9, .8, .8, 2, R);
    cyl(0, 34.2, 0, .22, .75, .8, '#a7ccc6', 12); cyl(0, 34.8, 0, .16, .2, 4.6, '#a7ccc6', 8); for (let i = 0; i < 6; i++) ball(0, 35.3 + i * .72, 0, .42 - i * .025, '#b9dad4', .72); cyl(0, 39.2, 0, .03, .12, 2.6, '#a7ccc6', 6); // tusuk sate
    // serambi masuk
    for (let i = 0; i < 4; i++) box(0, 0, 19.2 + i * .45, 15 - i * .3, 1 - i * .25, .5, '#a5a195', 'stone'); box(0, 0, 14.6, 15.4, 1, 9, '#a5a195', 'stone'); for (const x of [-6.6, -2.5, 2.5, 6.6]) { box(x, 1, 18, 1.1, 4.6, 1.1, W, 'solid'); solid(x, 18, 1.1, 1.1, 5); } box(0, 5.2, 14.4, 15.2, .8, 8.6, W, 'solid'); atapSusun(0, 6.05, 14.6, 18.6, 11, 9, 1, 2.1, R); for (const x of [-4.4, 0, 4.4]) arch(x, 1.05, 10.25, 2.9, 4.1, '#4a3122');
    // sayap belakang
    box(0, 0, -33, 38, 1, 42.4, '#8b887c', 'stone'); box(0, 1, -33, 37.4, 9, 42, W, 'wall'); solid(0, -33, 38, 42.4, 12); atapSusun(0, 10, -33, 41, 45.4, 1, 6, 5.4, R); for (const s of [-1, 1]) at(s * 18.7, -33, s * PI / 2, () => { for (let i = -4; i <= 4; i++) ruas(i * 4.4, .02); }); at(0, -54, PI, () => { for (let i = -3; i <= 3; i++) ruas(i * 4.9, .02); });
    // tiang bendera, palem, dan pagar tanaman di halaman
    cyl(0, 0, 26, .5, .7, .8, '#d8d4c8', 12); cyl(0, .8, 26, .07, .12, 15, '#e8e8e4', 8); box(1.35, 14.4, 26, 2.6, .85, .05, '#d8262c', 'solid'); box(1.35, 13.55, 26, 2.6, .85, .05, '#ffffff', 'solid'); solid(0, 26, 1, 1, 2);
    for (let i = 0; i < 14; i++) for (const o of [-1, 0, 1]) box(o * 3.3, .06, 30.5 + i * 5, 3.24, .13, 4.94, (i + o) % 2 ? '#cbc7bc' : '#d6d2c8', 'tile'); for (const s of [-1, 1]) box(s * 5.2, 0, 63, .3, .32, 70, '#eceae2', 'solid');
    for (const s of [-1, 1]) { for (const z of [26, 40, 54]) { tree(s * 15.5, z, 1.05, 'palm'); } for (let i = 0; i < 16; i++) { if (i === 5 || i === 6) continue; box(s * 13.4, 0, 27 + i * 2.1, .9, .7, 2, i % 2 ? '#4c7a34' : '#5b8a3c', 'solid'); } }
  });
}
function monju() {
  plaza(28, 92, -141, -101, '#d9cdb7');
  at(60, -124, 0, () => {
    box(0, 0, 0, 44, 1.2, 16, '#8d8c85'); box(0, 1.2, 0, 40, 3, 12, '#a7a59b'); solid(0, 0, 44, 16, 20);
    // lima batang menyerupai bambu
    for (const [x, h, r] of [[0, 27, 2.5], [-5, 22, 2], [5, 22, 2], [-9.3, 16, 1.7], [9.3, 16, 1.7]]) { cyl(x, 4, 0, r * .82, r, h, '#cfccc0', 8); for (let y = 8; y < h + 2; y += 4) cyl(x, y, 0, r * 1.06, r * 1.06, .4, '#a7a59b', 8); cyl(x, h + 4, 0, .1, r * .85, 2.6, '#b7b4a8', 8); }
    sign('MONUMEN PERJUANGAN', 0, 1.8, 6.05, 18, 1.6, '#4b5a5c'); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { box(s * (11.5 + i * 2.2), 1.9, 6.06, 1.5, 1.7, .1, '#7c6b52'); }
  });
  for (const x of [32, 40, 80, 88]) { tree(x, -106, .8, 'palm'); bush(x + 2, -112); }
}
function jembatanKutipan() { // membentang penuh di atas empat lajur, menara tangga berdiri di trotoar kiri dan kanan
  at(-60, 150, 0, () => {
    const Z = 9.95, B = '#c7b99c'; for (const s of [-1, 1]) { box(0, 0, s * Z, 4.4, 5.6, 1.05, B); solid(0, s * Z, 4.4, 1.05, 0); box(0, 1, s * (Z + .54), 1.6, 3.2, .06, '#6a5a44', 'solid'); box(0, 8.6, s * Z, 5, .35, 1.4, '#8f4a30', 'solid'); for (const q of [-1, 1]) box(q * 2.1, 6.1, s * Z, .3, 2.5, 1.05, B); } box(0, 5.6, 0, 4.4, .5, Z * 2 + 1.05, B);
    for (const s of [-1, 1]) { box(s * 2.15, 6.1, 0, .22, 2.4, Z * 2 - 1.5, '#a8412c'); sign('BUMI PASUNDAN LAHIR\nKETIKA TUHAN SEDANG TERSENYUM', s * 2.3, 5.85, 0, Z * 2 - 2, 2.5, '#7c2f24', '#ffeec9', s * PI / 2); sign('M.A.W. BROUWER', s * 2.27, 5.1, 0, 5, .6, '#c7b99c', '#5a2a1e', s * PI / 2); }
  });
}
function saungUdjo() {
  at(0, 0, 0, () => {
    solid(0, -4, 34, 22, 12); box(0, 0, -4, 34, .8, 22, '#9b7a4c'); for (let i = 0; i < 9; i++) for (const z of [-14, 6]) cyl(-16 + i * 4, .8, z, .2, .2, 5.4, '#d2ad62', 7); box(0, .8, -13, 32, 5, .3, '#c49a55');
    hip(0, 6, -4, 40, 7, 28, '#a27a4c', false, 'thatch'); hip(0, 9.2, -4, 24, 6, 17, '#b0885a', false, 'thatch');
    for (let i = 0; i < 15; i++) { const h = 1 + (i % 5) * .32; for (const q of [0, .24]) cyl(-10 + i * 1.4 + q, 3.6 - h, 6.3, .09, .09, h, '#e6c67c', 6); } box(0, 3.6, 6.3, 22, .12, .12, '#8f6a40');
    sign('SAUNG ANGKLUNG UDJO', 0, 4.2, 6.6, 16, 1.7, '#5a3a1e', '#ffdf94');
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const x = s * (20 + rnd(4)), z = 10 + rnd(5); put(G.box, '#7fa548', x, 5, z, .16, 10, .16, 'solid', 0, rnd(-.12, .12), rnd(-.12, .12)); crown(x, 9, z, 1.4, '#8db54e', 14, 1.4); }
  });
}
// ---------- Bangunan kota biasa ----------
const PAL = ['#f4e4c4', '#f0b98d', '#9cc7c4', '#f2d06b', '#e98e6b', '#d5e0c3', '#fbf4e6', '#b7cfe0', '#e7a7a0'];
// ---------- Gunung ----------
const hillMat = [], hills = new T.Group(); scene.add(hills);
function mountains() {
  const ridge = (R, a0, a1, prof, c) => {
    const p = [], n = 70; for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, q = t => { const a = a0 + (a1 - a0) * t; return [Math.sin(a) * R, -Math.cos(a) * R, prof(t)]; }, A = q(t0), Bq = q(t1); p.push(A[0], -5, A[1], Bq[0], -5, Bq[1], Bq[0], Bq[2], Bq[1], A[0], -5, A[1], Bq[0], Bq[2], Bq[1], A[0], A[2], A[1]); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); const m = new T.MeshBasicMaterial({ color: c, side: T.DoubleSide, fog: false, toneMapped: false }); m.userData.c = new T.Color(c); m.onBeforeCompile = s => { s.uniforms.hz = sky.material.uniforms.hz; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float yG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nyG=position.y;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float yG;uniform vec3 hz;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb=mix(hz,diffuseColor.rgb,smoothstep(2.,95.,yG)*.75+.05);'); }; hillMat.push(m); hills.add(new T.Mesh(g, m));
  };
  const bump = (t, c, w) => Math.exp(-(((t - c) / w) ** 2)), wob = (t, k) => Math.sin(t * 31 * k) * 2.5 + Math.sin(t * 73 * k) * 1.4;
  // Tangkuban Parahu di utara: puncak datar seperti perahu terbalik
  ridge(800, -1.15, 1.15, t => { const u = Math.abs(t - .47), f = u < .11 ? 1 : Math.max(0, 1 - (u - .11) / .27); return 22 + 100 * f * f * (3 - 2 * f) + 58 * bump(t, .12, .08) + 28 * bump(t, .84, .12) + wob(t, 1); }, '#7ea3b4');
  ridge(760, .9, 2.7, t => 18 + 88 * bump(t, .42, .15) + 34 * bump(t, .8, .12) + wob(t, 1.2), '#86abb8');
  ridge(780, 2.5, 5.4, t => 22 + 72 * bump(t, .28, .12) + 84 * bump(t, .55, .14) + 40 * bump(t, .85, .1) + wob(t, 1.6), '#8bb0bb');
  ridge(660, 0, PI * 2, t => 20 + 9 * Math.sin(t * 25) + 5 * Math.sin(t * 61), '#6f9a86');
}

function stallModel(name, c) {
  box(0, .55, 0, 2.2, .8, 1.1, c); box(0, 1.35, 0, 2.1, .06, 1, '#c9ced0', 'chrome'); for (const X of [-1.02, 1.02]) for (const Z of [-.48, .48]) box(X, 1.35, Z, .05, .75, .05, '#e9e4d6'); box(0, 1.4, .47, 2, .42, .02, '#8fb0b6', 'dark'); for (let i = 0; i < 9; i++) ball(-.85 + i * .21, 1.52, rnd(-.2, .25), .1, pick(['#d9a55a', '#c47a3a', '#e8c98a']), .8); cyl(.6, 1.4, -.3, .22, .2, .3, '#b9bfc2', 14, 'chrome'); box(0, 2.08, 0, 2.5, .06, 1.4, '#fff'); for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { box(-1.12 + i * .28, 1.95, s * .71, .28, .18, .02, i % 2 ? '#f6efdf' : c); } hip(0, 2.14, 0, 2.6, .45, 1.5, c, true, 'solid'); wheel(-1.12, 0, .34, .1); wheel(1.12, 0, .34, .1); sign(name, 0, .62, .57, 2, .62, '#fff8e6', c); solid(0, 0, 2.4, 1.3, 2.4);
}

