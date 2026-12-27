// Sungai, kolam, tanah, taman, dan halte BRT.
// Permukaan air berada di bawah tanah: bidang tanah dilubangi dengan stensil, lalu tebing batu dan air tampak di dalamnya.
MAT.lubang = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false, stencilWrite: true, stencilRef: 1, stencilZPass: T.ReplaceStencilOp });
const RIAK = (() => { // tekstur riak: kemiringan muka air, menyambung di keempat sisi
  const N = 128, H = new Float32Array(N * N), d = new Uint8Array(N * N * 4); for (let k = 0; k < 26; k++) { const a = Math.floor(hash(k, 3) * 9) - 4, b = Math.floor(hash(k, 5) * 9) - 4, m = Math.hypot(a, b); if (m < 1) continue; const p = hash(k, 9) * 6.3; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) H[y * N + x] += Math.sin((x * a + y * b) / N * 6.2832 + p) / m; }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, gx = H[y * N + (x + 1) % N] - H[y * N + (x + N - 1) % N], gy = H[(y + 1) % N * N + x] - H[(y + N - 1) % N * N + x]; d[i * 4] = clamp0(128 + gx * 150, 0, 255); d[i * 4 + 1] = clamp0(128 + gy * 150, 0, 255); d[i * 4 + 2] = clamp0(128 + H[i] * 26, 0, 255); d[i * 4 + 3] = 255; }
  const t = new T.DataTexture(d, N, N); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
})();
const AIR = { value: 0 };
MAT.air = std({ roughness: .1, metalness: .02, envMapIntensity: 1.15 });
MAT.air.defines = { ...MAT.air.defines, USE_UV: '' };
MAT.air.onBeforeCompile = s => {
  s.uniforms.wt = AIR; s.uniforms.wn = { value: RIAK };
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 wP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nwP=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <clipping_planes_pars_fragment>', `#include <clipping_planes_pars_fragment>
varying vec3 wP;uniform float wt;uniform sampler2D wn;
vec3 riak(vec2 p,float t){return (texture2D(wn,p*.21-vUv*t*.21).xyz-.5)*1.1+(texture2D(wn,p.yx*.067-vUv.yx*t*.067+wt*.006).xyz-.5)*.8+(texture2D(wn,p*.63-vUv*t*.63-wt*.02).xyz-.5)*.7;}`)
    .replace('#include <color_fragment>', `#include <color_fragment>
float ph=fract(wt*.22),pg=fract(ph+.5);vec3 wr=mix(riak(wP.xz,ph*4.5),riak(wP.xz+11.3,pg*4.5),abs(ph*2.-1.));float ar=length(vUv);
diffuseColor.rgb*=.9+wr.z*(.35+ar*.5);diffuseColor.rgb+=smoothstep(.5,.95,wr.z)*ar*.12;`)
    .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize((viewMatrix*vec4(-wr.x*(.24+ar*.2),1.,-wr.y*(.24+ar*.2),0.)).xyz);');
};
// jenis: 0 sungai, 1 kanal, 2 anak sungai, 3 selokan, 4 kolam atau danau, 5 kolam renang -> dalam, warna, deras
const TIRTA = [[2.1, '#5c6a70', .95], [1.5, '#56697a', .6], [1.25, '#5a6b74', .8], [.6, '#626a6a', .5], [.55, '#4d7488', .06], [.16, '#4fc3d6', .03]];
function perairan(c, r, f) {
  const [D, col, v] = TIRTA[f[0]], jenis = f[0]; polyTop('lubang', r, -.04, '#fff', c.ox, c.oz); const V = [], dir = []; r.forEach((q, n) => { const l = []; for (let i = 0; i < q.length; i += 2) { l.push(new T.Vector2(c.ox + q[i] / 10, c.oz + q[i + 1] / 10)); const a = (f[n + 1]?.[i / 2] || 0) % 36 * PI / 18; dir.push([Math.sin(a) * v, Math.cos(a) * v]); } V.push(l); });
  const all = V.flat(), o = bin('air'), k = rgb(col); for (const t of T.ShapeUtils.triangulateShape(V[0], V.slice(1))) { let [a, b, e] = t; const A = all[a], B = all[b], E = all[e]; if ((B.x - A.x) * (E.y - A.y) - (B.y - A.y) * (E.x - A.x) > 0) [b, e] = [e, b]; for (const i of [a, b, e]) { o.p.push(all[i].x, -D, all[i].y); o.n.push(0, 1, 0); o.c.push(k[0], k[1], k[2]); o.t.push(...dir[i]); } }
  V.forEach((l, n) => {
    let ar = 0, d = 0; for (let i = 0; i < l.length; i++) { const a = l[i], b = l[(i + 1) % l.length]; ar += a.x * b.y - b.x * a.y; } const s = (ar > 0 ? 1 : -1) * (n ? -1 : 1);
    for (let i = 0; i < l.length; i++) {
      const a = l[i], b = l[(i + 1) % l.length], L = Math.hypot(b.x - a.x, b.y - a.y), t = Math.floor((f[n + 1]?.[i] || 0) / 36); if (L < .05 || t === 1) continue; const nx = -(b.y - a.y) / L * s, nz = (b.x - a.x) / L * s, [p, q] = s > 0 ? [b, a] : [a, b], u = d / 2.4; d += L; // sisi dalam menghadap air
      wallQ(jenis === 5 ? 'tile' : 'stone', p.x, p.y, q.x, q.y, -D - .3, t === 2 ? .06 : .02, nx, nz, jenis === 5 ? '#bfe6ec' : t === 2 ? '#6d6a63' : '#b3ab9c', u, 0, u + L / 2.4, (D + .3) / 2.4, .55);
      if (jenis === 3 || jenis === 5) continue; if (t === 0 && L > .3) strip(a.x - nx * .16, a.y - nz * .16, b.x - nx * .16, b.y - nz * .16, .34, .05, '#aaa496'); // bibir turap
      if (t === 2 && L > 1.2 && jenis < 3) { const ry = Math.atan2(b.x - a.x, b.y - a.y), X = (a.x + b.x) / 2 - nx * .1, Z = (a.y + b.y) / 2 - nz * .1; const m = Math.max(1, Math.round(L / 1.8)), S_ = Math.sin(ry), C_ = Math.cos(ry), ada = k => k >= 0 && k < m && !diJalan(X + S_ * (-L / 2 + L * (k + .5) / m), Z + C_ * (-L / 2 + L * (k + .5) / m), .1), pg = Array.from({ length: m }, (_, k) => ada(k)); at(X, Z, ry, () => { for (let k = 0; k <= m; k++) { if (pg[k] || pg[k - 1]) box(0, .1, -L / 2 + L * k / m, .1, .9, .1, '#c9c5b8', 'solid'); if (!pg[k] || pg[k - 1]) continue; let j = k; while (pg[j]) j++; const l = L * (j - k) / m, z = -L / 2 + L * (j + k) / 2 / m; box(0, .1, z, .12, .28, l, '#c9c5b8', 'solid'); box(0, .92, z, .07, .07, l, '#3f6f86', 'solid'); box(0, .62, z, .04, .04, l, '#3f6f86', 'solid'); } }); }
    }
  });
  if (jenis !== 3 && jenis !== 5) for (const l of V.slice(0, 1)) if (Math.abs(luas_(l)) > 5) { const w = poly(l.flatMap(p => [p.x, p.y]), .3); w.air = 1; c.lw.push(w); } // tidak bisa tercebur
}
const luas_ = l => { let s = 0; for (let i = 0; i < l.length; i++) { const a = l[i], b = l[(i + 1) % l.length]; s += a.x * b.y - b.x * a.y; } return s / 2; };
// Tanah di sela bangunan: semen kusam, tanah, dan rumput, supaya tidak tampak seperti trotoar raksasa
// lahan yang jarang bangunannya pada citra atas (kebun, lereng, sawah) menjadi hijau; terisi setelah citra dimuat
const LAHANU = { t: { value: new T.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1) }, b: { value: new T.Vector4(0, 0, 1, 1) } }; LAHANU.t.value.needsUpdate = true; // sawah dan kebun, diisi lahan-nyata.js
const HIJAUT = { t: { value: new T.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1) }, b: { value: new T.Vector4(0, 0, 1, 1) } }; HIJAUT.t.value.needsUpdate = true;
function tanah(m) {
  m.stencilWrite = true; m.stencilRef = 1; m.stencilFunc = T.NotEqualStencilFunc; m.onBeforeCompile = s => {
    s.uniforms.wn = { value: RIAK }; s.uniforms.hjT = HIJAUT.t; s.uniforms.lhT = LAHANU.t; s.uniforms.lhB = LAHANU.b; s.uniforms.hjB = HIJAUT.b; s.uniforms.tnB = { value: TEKG.tanah || (TEKG.tanah = teksGambar(TEKS.tanah.m, true)) }; s.uniforms.uBs = uBasahB; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 gP;').replace('#include <begin_vertex>', '#include <begin_vertex>\ngP=(modelMatrix*vec4(position,1.)).xz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 gP;uniform sampler2D wn,tnB,hjT,lhT;uniform vec4 hjB,lhB;uniform float uBs;float genT;').replace('#include <opaque_fragment>', LANGITB.replace('genB', 'genT') + '#include <opaque_fragment>').replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(roughness,.45,uBs);roughnessFactor=mix(roughnessFactor,.04,genT);').replace('#include <color_fragment>', `#include <color_fragment>
float g1=texture2D(wn,gP*.011).z*.6+texture2D(wn,gP.yx*.037).z*.4,${LEMAH.irit ? 'g2=texture2D(wn,gP*.31).z,g3=g2,' : 'g2=mix(texture2D(wn,gP*.31).z,texture2D(wn,mat2(.8,.6,-.6,.8)*gP*.187).z,.55),g3=texture2D(wn,gP.yx*1.7).z,'}g4=texture2D(hjT,(gP-hjB.xy)*hjB.zw).r;vec2 lh=texture2D(lhT,(gP-lhB.xy)*lhB.zw).rg;float sw=smoothstep(.35,.6,lh.r+(g2-.5)*.2),kb=smoothstep(.3,.65,lh.g+(g2-.5)*.25);g4=max(g4,max(sw,kb));g1+=max(g4*.26,kb*.34);
vec3 gc=mix(vec3(.205,.198,.183),vec3(.262,.254,.236),g2);gc=mix(gc,vec3(.175,.135,.092)*(.75+g3*.5),smoothstep(.5,.6,g1+(g2-.5)*.22));gc=mix(gc,vec3(.095,.128,.045)*(.5+g3),smoothstep(.55,.66,g1+(g2-.5)*.3));gc=mix(gc,gc*vec3(1.12,1.04,.8),g4*${LEMAH.irit ? '.5' : 'texture2D(wn,gP*.006).z'});gc=mix(gc,mix(vec3(.13,.115,.06),vec3(.12,.15,.05),smoothstep(.4,.6,g2))*(.6+g3*.7),sw);vec3 tk=texture2D(tnB,gP*.42).rgb/vec3(.342,.319,.285),tl=${LEMAH.irit ? 'tk' : 'texture2D(tnB,gP.yx*.113+.3).rgb/vec3(.342,.319,.285)'};gc*=mix(tk,tl,.4);genT=0.;if(uBs>.12){float gn=texture2D(wn,gP*.051).z*.62+texture2D(wn,gP.yx*.23).z*.38;genT=smoothstep(.635-.08*uBs,.655-.08*uBs,gn)*smoothstep(.12,.5,uBs);}diffuseColor.rgb=gc*(.88+g3*.24)*mix(1.,.55,uBs)*(1.-genT*.4);`);
  };
}
// ---------- Taman ----------
function isiTaman(c, l) {
  for (const [a, b, deg, k] of l) { const x = c.ox + a / 10, z = c.oz + b / 10, r = deg * PI / 180; if (lapang(x, z) || JALURB(x, z) || dekatKeep(x, z).some(q => Math.hypot(q[0] - x, q[1] - z) < q[2]) || (k === 1 && z < -1733 && z > -1824 && Math.abs(Math.abs(x + 68) - 6.1) < 3) || (k === 1 && diJalan(x, z, 1.6))) continue; at(x, z, r, () => {
    if (k === 0) { bench(0, 0, 0); if (rnd() < .45) at(0, 0, 0, () => stander(rnd(-.5, .5), .1, 0, .5)); }
    else if (k === 1) { box(0, 0, 0, 2.6, .22, 1.1, '#8f8a7e', 'stone'); const w = ['#c9385a', '#e2a12c', '#d9d3e6', '#c4562f'][Math.floor(hash(a, b) * 4)]; for (const u of [-.85, 0, .85]) crown(u, .32, 0, .42, u ? w : '#5d7a38', Math.round(10 * LITE), .6); solid(0, 0, 2.4, .9, .8); }
    else if (k === 2) { cyl(0, 0, 0, .05, .08, 3.1, '#1b2426', 8); put(G.ballLo, '#fff4d6', 0, 3.25, 0, .19, .19, .19, 'glow'); }
    else if (k === 3) { cyl(0, 0, 0, .22, .2, .75, '#2f6b45', 10); cyl(0, .75, 0, .25, .25, .06, '#1f3f2c', 10); }
    else { box(0, 0, 0, 7, .07, 5.5, '#b98f5e', 'solid'); for (const s of [-1.4, 1.4]) for (const q of [-.7, .7]) put(G.box, '#d8412c', s - 1.6, 1.1, q * .8 - .9, .08, 2.4, .08, 'solid', 0, q > 0 ? -.28 : .28); box(-1.6, 2.2, -.9, 3, .09, .09, '#d8412c', 'solid'); for (const s of [-2.2, -1]) { for (const q of [-.22, .22]) box(s + q, .6, -.9, .02, 1.6, .02, '#444', 'solid'); box(s, .55, -.9, .5, .05, .24, '#2470a8', 'solid'); } put(G.box, '#f2b632', 2, .95, .6, .6, .06, 2.5, 'solid', 0, .62); box(2, 0, -.6, .7, 1.65, .7, '#2d8f9e', 'solid'); } }); }
}
function papanTaman() { // nama taman di tepi yang menghadap jalan
  for (const [n, , , , x, z, ry] of MAP.tm) { if (x === undefined || WIS.some(w => dist(w.x, w.z, x, z) < 25) || PLACES.some(p => dist(p.x, p.z, x, z) < 25)) continue; const t = n.toUpperCase(), w = clamp0(t.length * .26, 2.4, 6.5); lm(x, z, () => at(x, z, ry, () => { box(0, 0, -.12, w + .7, .5, .5, '#8f8a7e', 'stone'); box(0, .5, -.1, w + .4, .95, .22, '#3d4a3a', 'solid'); sign(t, 0, .6, .03, w, .72, '#3d4a3a', '#f4eccb'); for (const s of [-1, 1]) crown(s * (w / 2 + .9), .35, 0, .45, '#5d7a38', Math.round(10 * LITE), .7); }), 3); }
}
// ---------- Halte BRT (rencana) ----------
// koridor khusus: bangunan memanjang selebar 2,1 m di tepi jalan, terbuka di kedua ujung sehingga trotoar tetap bisa dilewati
function halteBRT(n, L, besar) {
  const W = 2.1, B = '#1f3f7a', K = '#e9ecee', m = Math.max(2, Math.round(L / 3)); alasHalte(L, W); box(0, 0, 0, L, .035, W, '#b9bdc0', 'solid'); box(0, .035, W / 2 - .28, L, .012, .3, '#e8b92c', 'solid');
  for (let i = 0; i <= m; i++) { const u = -L / 2 + L * i / m; box(u, 0, -W / 2 + .1, .13, 2.95, .13, K, 'solid'); if (i % 2 === 0) box(u, 0, W / 2 - .06, .1, 2.8, .1, K, 'solid'); } // tiang
  for (let i = 0; i < m; i++) { const u = -L / 2 + L * (i + .5) / m; box(u, .5, -W / 2 + .1, L / m - .2, 1.9, .03, '#9fc0c9', 'dark'); if (i % 2) { box(u, .42, -W / 2 + .38, L / m - .7, .07, .36, '#c9a27a', 'solid'); box(u, .1, -W / 2 + .38, .1, .34, .3, '#5b6165', 'solid'); } }
  box(0, 2.95, -.02, L + .7, .16, W + .55, K, 'solid'); box(0, 3.11, -.02, L + .3, .07, W + .1, '#8fa9bd', 'solid'); box(0, 2.7, W / 2 + .32, L + .7, .46, .08, B, 'solid'); sign('BRT ' + n.toUpperCase(), 0, 2.76, W / 2 + .37, Math.min(L * .72, 7), .34, B); sign('RENCANA 2027', L / 2 - .95, 2.79, W / 2 + .375, 1.7, .26, '#e8b92c', '#1b2023');
  at(-L / 2 - .5, .55, 0, () => { box(0, 0, 0, .55, besar ? 5.2 : 3.9, .28, B, 'solid'); const y = besar ? 4.5 : 3.2; for (const r of [0, PI]) sign('BRT', 0, y, r ? -.15 : .15, .5, .4, '#e8b92c', '#1b2023', r); });
}
// peron di tengah jalan (tipe B dan C): panggung beton berujung bulat, papan bahaya, marka serong, dan zebra cross ke kedua trotoar
function peronTengah(n, L, [depan, belakang]) {
  const W = 2.1, E = L / 2 + 1.1, tepi = (z, w) => { const m = Math.round(E * 2 / 1.2); for (let i = 0; i < m; i++) box(-E + (i + .5) * E * 2 / m, 0, z, E * 2 / m, .2, w, i % 2 ? '#1b1d1e' : '#e8b92c', 'solid'); };
  box(0, 0, 0, E * 2, .19, W - .1, '#c9c5b8', 'solid'); tepi(W / 2 - .06, .12); tepi(-W / 2 + .06, .12); for (const s of [-1, 1]) cyl(s * E, 0, 0, W / 2, W / 2, .195, '#e8b92c', 20);
  at(0, 0, 0, () => { halteBRT(n, L, false); }, .17); at(0, 0, 0, () => { stander(-2.2, -.2, .3, 0); stander(1.9, -.1, -.4, 0); stander(4.4, .1, .1, 0); }, .04); solid(0, -W / 2 + .1, L, .08, 2.8);
  for (const s of [-1, 1]) { const X = s * (E + .55); for (const u of [-.4, .4]) box(X, .19, u, .06, .5, .06, '#8a9092', 'solid'); for (let k = 0; k < 6; k++) box(X, .62, -.5 + k * .2, .05, .62, .2, k % 2 ? '#1b1d1e' : '#e8b92c', 'solid'); solid(X, 0, .12, 1.2, 1.2);
    for (let k = 0; k < 9; k++) { const w = 1.9 * (1 - k / 9.5); box(s * (E + 4.6 + k * 1.3), .08, 0, .28, .014, w, '#ece8da', 'solid', .5); } }
  solid(0, 0, E * 2 + W, W, .3); CW[CW.length - 1].mobil = 1; // kendaraan tertahan, pejalan kaki boleh naik
  for (const s of [-1, 1]) for (const [d, a] of [[1, depan], [-1, belakang]]) for (let z = W / 2 + .35; z < a - .3; z += 1.05) box(s * (E - .1), .08, d * z, 2, .014, .55, '#f3f0e4', 'solid');
}

// ---------- Halte Trans Metro Bandung (sudah beroperasi, lima koridor) ----------
// shelter baja biru di atas lantai setinggi pintu bus, dengan tangga di kedua ujung
// halte Trans Metro Bandung menurut foto: peron bertangga, rusuk baja melengkung seperti tabung, dan papan BUS STOP kuning biru
function halteTMB(n, k) {
  const L = 4.6, W = 1.7, B = '#1d3f8f', R = '#4a5357', y = .55; alasHalte(L, W); box(0, 0, 0, L, y, W, '#a9adae', 'solid'); box(0, y, W / 2 - .12, L, .02, .2, '#e8b92c', 'solid'); solid(0, 0, L, W, 0);
  for (const s of [-1, 1]) { for (let i = 0; i < 2; i++) box(s * (L / 2 + .2 + i * .3), 0, 0, .3, y * (2 - i) / 3, W * .7, '#a9adaf', 'solid'); for (const z of [-W * .33, W * .33]) { bar([s * (L / 2 + .02), y + .85, z], [s * (L / 2 + .75), .85, z], .025, '#c9ced0', 'chrome'); bar([s * (L / 2 + .75), 0, z], [s * (L / 2 + .75), .85, z], .025, '#c9ced0', 'chrome'); } }
  // lengkung: dari kaki belakang naik ke puncak lalu turun di atas tepi peron
  const N = 8, lk = [[-W / 2 + .02, y], [-W / 2 - .12, y + .8]]; for (let i = 0; i <= N; i++) { const a = PI - i / N * PI * .86; lk.push([Math.cos(a) * (W / 2 + .14), y + 1.45 + Math.sin(a) * 1.15]); }
  for (let u = -L / 2 + .06; u < L / 2 + .01; u += (L - .12) / 6) for (let i = 1; i < lk.length; i++) bar([u, lk[i - 1][1], lk[i - 1][0]], [u, lk[i][1], lk[i][0]], .035, R);
  for (let i = 1; i < lk.length; i++) { const [a, b] = [lk[i - 1], lk[i]], q = [[-L / 2, a[1], a[0]], [L / 2, a[1], a[0]], [L / 2, b[1], b[0]], [-L / 2, b[1], b[0]]], kaca = i < 3; if (i === 1) continue; for (const r of [[0, 1, 2, 0, 2, 3], [0, 2, 1, 0, 3, 2]]) tri(r.flatMap(m => q[m]), kaca ? '#9fb6bd' : '#7d878b', kaca ? 'dark' : 'solid'); }
  for (const m of [2, 5, 8]) bar([-L / 2, lk[m][1] - .03, lk[m][0]], [L / 2, lk[m][1] - .03, lk[m][0]], .03, R);
  for (const s of [-1, 1]) { box(s * (L / 2 - .02), y, W / 2 - .06, .07, 1.62, .07, R, 'solid'); box(s * 1.5, y + .9, W / 2 - .06, 1.5, .06, .05, R, 'solid'); for (let i = -2; i <= 2; i++) box(s * 1.5 + i * .32, y, W / 2 - .06, .035, .92, .035, R, 'solid'); }
  box(0, y + .42, -W / 2 + .3, L * .8, .07, .32, '#c9ced0', 'solid'); for (const u of [-1.4, 0, 1.4]) box(u, y, -W / 2 + .3, .07, .42, .24, R, 'solid'); sign(n.toUpperCase(), 0, y + 1.72, W / 2 + .1, Math.min(3.4, n.length * .2), .26, '#e8c42c', '#1b2023');
  at(-L / 2 - 1.35, 0, 0, () => { const K = '#d8d3c2'; for (const s of [-1, 1]) box(s * .42, 0, 0, .1, 3.3, .1, K, 'solid'); box(0, 3.22, 0, .94, .1, .12, K, 'solid'); box(0, 2.18, 0, .94, .07, .1, K, 'solid'); box(0, 2.25, 0, .76, .95, .05, B, 'solid'); box(0, .5, 0, .76, 1.5, .05, '#eef0ec', 'solid');
    for (const r of [0, PI]) at(0, 0, r, () => { box(0, 2.62, .03, .5, .5, .01, '#f0cf2e', 'solid'); box(0, 2.76, .04, .36, .24, .01, '#1b2023', 'solid'); box(0, 2.79, .046, .3, .15, .01, '#f0cf2e', 'solid'); for (const s of [-1, 1]) box(s * .12, 2.68, .04, .08, .08, .01, '#1b2023', 'solid'); sign('BUS STOP', 0, 2.42, .032, .66, .18, B); sign(n.toUpperCase(), 0, 1.84, .032, .74, .26, '#f0cf2e', '#1b2023'); sign('RUTE KORIDOR ' + k.replace(/ /g, ''), 0, 1.52, .032, .7, .15, '#eef0ec', '#1b2023'); box(0, .8, .03, .02, .56, .01, '#c22a22'); for (let i = 0; i < 4; i++) box(.02, .82 + i * .17, .034, .07, .05, .01, '#1b2023'); }); });
}

// kolam renang hotel di atap podium
for (const [x, z, y, air, bibir] of KOLAMATAP) lm(x, z, () => { polyTop('solid', bibir, y, '#e9ecea', 0, 0); polyTop('paint', air, y + .08, '#4fc3d6', 0, 0); });
