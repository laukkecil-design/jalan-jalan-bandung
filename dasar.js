// Naik-turun tanah seluruh kota: tinggi asli (SRTM yang dihaluskan, tiap 150 m) ditambahkan kartu grafis pada setiap titik yang digambar.
// Perhitungan permainan tetap datar. Yang dipakai selisih tinggi terhadap tempat kamera, jadi kamera, lampu, dan bayangan tidak perlu diubah.
const DASAR = { on: false, d: null, k: 1, u: null, x0: DASARU.x0, z0: DASARU.z0, w: DASARU.w, h: DASARU.h };
{ const b = atob(DASARU.d), q = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) q[i] = b.charCodeAt(i); DASAR.d = Float32Array.from(new Uint16Array(q.buffer), v => v / 50); }
// segitiga tetap per petak 150 m (diagonal x - z), sama persis dengan rumus di kartu grafis
function dasar(x, z) {
  const D = DASAR, u = Math.max(0, Math.min(D.w - 1.001, (x - D.x0) / 150)), v = Math.max(0, Math.min(D.h - 1.001, (z - D.z0) / 150)), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, n = j * D.w + i, p = D.d[n], s = D.d[n + D.w + 1];
  if (a > b) { const e = D.d[n + 1]; return p + (e - p) * a + (s - e) * b; } const g = D.d[n + D.w]; return p + (g - p) * b + (s - g) * a;
}
// tinggi sebuah titik terhadap tempat kamera, untuk tulisan yang ditempel di layar
const selisihDasar = (x, z) => DASAR.s ? dasar(x, z) - DASAR.u.y : 0;
try { DASAR.on = localStorage.getItem('bdg-tanah') !== '0' && !!document.createElement('canvas').getContext('webgl2'); } catch (e) { }
if (DASAR.on) {
  const t = new T.DataTexture(DASAR.d, DASAR.w, DASAR.h, T.RedFormat, T.FloatType); t.minFilter = t.magFilter = T.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true; t.clone = () => t;
  const u = DASAR.u = new T.Vector3(0, 0, 0); u.clone = () => u; // y tinggi di tempat kamera, z skala (0 mati)
  const C = T.ShaderChunk, g = (k, a, b) => { if (!C[k].includes(a)) throw Error('Tambalan tanah gagal: ' + k); C[k] = C[k].replace(a, b); };
  C.logdepthbuf_pars_vertex += `
uniform highp sampler2D dasarT; uniform highp vec3 dasarU;
float dasarDi( highp vec2 p ) {
	if ( dasarU.z == 0. ) return 0.;
	highp vec2 q = clamp( ( p - vec2( ${DASAR.x0}., ${DASAR.z0}. ) ) / 150., vec2( 0. ), vec2( ${DASAR.w - 1}.001, ${DASAR.h - 1}.001 ) - .002 ); ivec2 i = ivec2( floor( q ) ); q -= floor( q );
	highp float a = texelFetch( dasarT, i, 0 ).r, c = texelFetch( dasarT, i + ivec2( 1 ), 0 ).r, e = texelFetch( dasarT, i + ( q.x > q.y ? ivec2( 1, 0 ) : ivec2( 0, 1 ) ), 0 ).r;
	return ( a + ( e - a ) * max( q.x, q.y ) + ( c - e ) * min( q.x, q.y ) - dasarU.y ) * dasarU.z;
}`;
  g('project_vertex', 'mvPosition = modelViewMatrix * mvPosition;', 'float dasarK = dasarDi( ( modelMatrix * mvPosition ).xz );\nmvPosition = modelViewMatrix * mvPosition; mvPosition.xyz += viewMatrix[ 1 ].xyz * dasarK;');
  g('worldpos_vertex', 'worldPosition = modelMatrix * worldPosition;', 'worldPosition = modelMatrix * worldPosition; worldPosition.y += dasarK;');
  { const s = T.ShaderLib.sprite, a = 'vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );'; if (!s.vertexShader.includes(a)) throw Error('Tambalan tanah gagal: sprite'); s.vertexShader = s.vertexShader.replace(a, a + ' mvPosition.xyz += viewMatrix[ 1 ].xyz * dasarDi( modelMatrix[ 3 ].xz );'); s.uniforms.dasarT = { value: t }; s.uniforms.dasarU = { value: u }; }
  for (const k in T.ShaderLib) { const q = T.ShaderLib[k]; if (q.vertexShader.includes('project_vertex')) { q.uniforms.dasarT = { value: t }; q.uniforms.dasarU = { value: u }; } }
  // pemilihan benda yang terlihat memakai letak setelah diangkat
  const S = new T.Sphere(), F = T.Frustum.prototype, f0 = F.intersectsObject; F.intersectsObject = function (o) {
    if (!u.z) return f0.call(this, o); if (o.boundingSphere !== undefined) { if (o.boundingSphere === null) o.computeBoundingSphere(); S.copy(o.boundingSphere); } else { const q = o.geometry; if (q.boundingSphere === null) q.computeBoundingSphere(); S.copy(q.boundingSphere); }
    S.applyMatrix4(o.matrixWorld); const c = S.center; c.y += (dasar(c.x, c.z) - u.y) * u.z; S.radius *= 1.06; return this.intersectsSphere(S); };
}
// dipanggil sebelum melukis: k 0 untuk ruang dalam, arena permainan melayang, dan peta udara
function dasarLukis() {
  DASAR.s = 0; if (!DASAR.on) return; const main = typeof P !== 'undefined' && P && mode !== 'menu', c = cam.position; if (main && P.dalam) { DASAR.u.set(0, 0, 0); return; }
  const px = main ? P.x : c.x, pz = main ? P.z : c.z, d = dasar(px, pz), naik = main ? Math.max(0, dasar(c.x, c.z) - d - Math.max(0, c.y - .35)) : 0; DASAR.u.set(0, d + naik, 1); DASAR.s = 1; // naik: kamera di sisi tanjakan tidak terbenam
  if (typeof beacon !== 'undefined' && beacon) beacon.children[1].position.y = .8 + selisihDasar(beacon.position.x, beacon.position.z); tanahLipat();
}
// alas di bawah kaki ikut dibelah di lipatan; disusun ulang tiap pemain berpindah 10 m
function tanahLipat() {
  const g = groundM; if (!g) return; const X = g.position.x = Math.round(g.position.x / 10) * 10, Z = g.position.z = Math.round(g.position.z / 10) * 10; if (g.userData.dx === X && g.userData.dz === Z) return; g.userData.dx = X; g.userData.dz = Z; const R_ = g.userData.R || (g.userData.R = g.geometry.parameters.radius); let L = [[]]; for (let i = 0; i < 64; i++) L[0].push([X + Math.cos(i * PI / 32) * R_, 0, Z + Math.sin(i * PI / 32) * R_, 0]); for (const v of L[0]) v[3] = v[0] - v[2];
  for (const [ax, o, r] of [[0, X, R_], [2, Z, R_], [3, X - Z, R_ * 1.42]]) for (let q = Math.ceil((o - r) / 150) * 150; q < o + r; q += 150) { const M = []; for (const P_ of L) for (const s of belah(P_, ax, q)) if (s.length > 2) M.push(s); L = M; }
  const p = [], n = [], t = []; for (const P_ of L) for (let q = 1; q + 1 < P_.length; q++) for (const v of [P_[0], P_[q + 1], P_[q]]) { p.push(v[0] - X, -(v[2] - Z), 0); n.push(0, 0, 1); t.push(.5 + (v[0] - X) / R_ / 2, .5 - (v[2] - Z) / R_ / 2); }
  const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(p, 3)); G.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); G.setAttribute('uv', new T.Float32BufferAttribute(t, 2)); g.geometry.dispose(); g.geometry = G; g.updateMatrixWorld();
}
// pita penunjuk jalan
function pitaDasar(v) { if (!DASAR.on) return v; const o = []; for (let i = 0; i < v.length; i += 9) { let L = [[0, 3, 6].map(j => [v[i + j], v[i + j + 1], v[i + j + 2], v[i + j] - v[i + j + 2]])]; for (const ax of [0, 2, 3]) { const w = L[0].map(p => p[ax]); if (L.length > 1) for (const P_ of L) for (const p of P_) w.push(p[ax]); const b = Math.max(...w); for (let q = Math.ceil(Math.min(...w) / 150) * 150; q < b; q += 150) L = L.flatMap(P_ => belah(P_, ax, q)).filter(P_ => P_.length > 2); } for (const P_ of L) for (let q = 1; q + 1 < P_.length; q++) for (const p of [P_[0], P_[q], P_[q + 1]]) o.push(p[0], p[1], p[2]); } return o; }
// lapisan tanah yang melintasi lipatan segitiga dibelah di lipatannya supaya jalan, trotoar, dan tanah tetap sebidang
function belahDasar(o) {
  if (!DASAR.on) return; const n = o.p.length / 3; let N = null; const lintas = (a, b, c) => { const l = Math.min(a, b, c), h = Math.max(a, b, c), q = Math.floor((l + .02) / 150); return h - .02 > (q + 1) * 150; };
  for (let i = 0; i < n; i += 3) {
    const p = o.p, j = i * 3, X = [p[j], p[j + 3], p[j + 6]], Z = [p[j + 2], p[j + 5], p[j + 8]], s = [lintas(...X), lintas(...Z), lintas(X[0] - Z[0], X[1] - Z[1], X[2] - Z[2])];
    if (!s[0] && !s[1] && !s[2]) { if (N) for (const [q, w] of [['p', 3], ['n', 3], ['c', 3], ['t', 2]]) for (let k = i * w; k < (i + 3) * w; k++) N[q].push(o[q][k]); continue; }
    if (!N) { N = {}; for (const [q, w] of [['p', 3], ['n', 3], ['c', 3], ['t', 2]]) N[q] = o[q].slice(0, i * w); }
    let L = [[0, 1, 2].map(k => { const q = i + k; return [p[q * 3], p[q * 3 + 1], p[q * 3 + 2], o.n[q * 3], o.n[q * 3 + 1], o.n[q * 3 + 2], o.c[q * 3], o.c[q * 3 + 1], o.c[q * 3 + 2], o.t[q * 2], o.t[q * 2 + 1], p[q * 3] - p[q * 3 + 2]]; })];
    for (const ax of [0, 2, 11]) { let l = 1e9, h = -1e9; for (const P_ of L) for (const v of P_) { l = Math.min(l, v[ax]); h = Math.max(h, v[ax]); } for (let q = (Math.floor((l + .02) / 150) + 1) * 150; q < h - .02; q += 150) { const M = []; for (const P_ of L) for (const s of belah(P_, ax, q)) if (s.length > 2) M.push(s); L = M; } }
    for (const P_ of L) for (let q = 1; q + 1 < P_.length; q++) for (const v of [P_[0], P_[q], P_[q + 1]]) { N.p.push(v[0], v[1], v[2]); N.n.push(v[3], v[4], v[5]); N.c.push(v[6], v[7], v[8]); N.t.push(v[9], v[10]); }
  }
  if (N) Object.assign(o, N);
}
