// Avatar pemain dari model pemilik game (avatar-glb.js: GLB yang dipadatkan, tanpa animasi). Gerakannya memakai animasi game yang sama (avatar.js):
// kerangka kendali (rig, badan, paha, lutut, lengan, siku, kepala) tetap seperti semula, tulang model menempel padanya.
let MODEL = null;
function muatModel() {
  if (MODEL) return MODEL;
  const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), B = b64(AVATAR_GLB.glb), dv = new DataView(B.buffer), nj = dv.getUint32(12, true), J = JSON.parse(new TextDecoder().decode(B.subarray(20, 20 + nj))), O = 28 + nj;
  const UKR = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }, LBR = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };
  const potong = i => { const v = J.bufferViews[i]; return B.slice(O + (v.byteOffset || 0), O + (v.byteOffset || 0) + v.byteLength); };
  const isi = i => { const a = J.accessors[i], v = J.bufferViews[a.bufferView], C = UKR[a.componentType], n = LBR[a.type], lk = v.byteStride ? v.byteStride / C.BYTES_PER_ELEMENT : n, mentah = new C(potong(a.bufferView).buffer, a.byteOffset || 0); let d = mentah; if (lk !== n) { d = new C(a.count * n); for (let k = 0; k < a.count; k++) for (let q = 0; q < n; q++) d[k * n + q] = mentah[k * lk + q]; } else d = mentah.subarray(0, a.count * n); if (a.skala) { const f = new Float32Array(d.length); for (let k = 0; k < d.length; k++) f[k] = d[k] * a.skala; return new T.BufferAttribute(f, n); } return new T.BufferAttribute(d, n, !!a.normalized); };
  const gambar = url => { const im = new Image(), t = new T.Texture(im); t.colorSpace = T.SRGBColorSpace; t.flipY = false; t.anisotropy = 4; im.onload = () => { t.needsUpdate = true; }; im.src = url; return t; };
  const teks = J.textures.map(q => { const im = J.images[q.source]; return gambar(URL.createObjectURL(new Blob([potong(im.bufferView)], { type: im.mimeType }))); });
  const bahan = J.materials.map(m => { const p = m.pbrMetallicRoughness || {}, q = new T.MeshStandardMaterial({ roughness: p.roughnessFactor ?? .8, metalness: 0, side: T.DoubleSide, envMapIntensity: .5 }); if (p.baseColorFactor) q.color.setRGB(...p.baseColorFactor.slice(0, 3)); if (p.baseColorTexture) q.map = teks[p.baseColorTexture.index]; if (m.name === 'Rambut') { q.emissive.set('#fff'); q.emissiveMap = q.map; q.emissiveIntensity = .07; } q.name = m.name; return q; });
  const geo = J.meshes.map(m => m.primitives.map(p => { const g = new T.BufferGeometry(), a = p.attributes; g.setAttribute('position', isi(a.POSITION)); g.setAttribute('normal', isi(a.NORMAL)); if (a.TEXCOORD_0 !== undefined) g.setAttribute('uv', isi(a.TEXCOORD_0)); g.setAttribute('skinIndex', isi(a.JOINTS_0)); g.setAttribute('skinWeight', isi(a.WEIGHTS_0)); g.setIndex(isi(p.indices)); g.computeBoundingSphere(); return { g, m: p.material }; }));
  // letak dan arah tiap simpul saat diam, dalam ruang tokoh
  const dunia = [], induk = []; J.nodes.forEach((n, i) => (n.children || []).forEach(c => induk[c] = i));
  const hitung = i => dunia[i] || (dunia[i] = (() => { const n = J.nodes[i], m = new T.Matrix4().compose(new T.Vector3(...(n.translation || [0, 0, 0])), new T.Quaternion(...(n.rotation || [0, 0, 0, 1])), new T.Vector3(1, 1, 1)); return induk[i] === undefined ? m : new T.Matrix4().multiplyMatrices(hitung(induk[i]), m); })());
  const T0 = {}; J.skins[0].joints.forEach(i => { const p = new T.Vector3(), q = new T.Quaternion(); hitung(i).decompose(p, q, new T.Vector3()); T0[J.nodes[i].name] = { p, q }; });
  const inv = isi(J.skins[0].inverseBindMatrices).array, ibm = J.skins[0].joints.map((_, k) => new T.Matrix4().fromArray(inv, k * 16));
  return MODEL = { nama: J.skins[0].joints.map(i => J.nodes[i].name), T0, ibm, geo, bahan, senang: gambar('data:image/jpeg;base64,' + AVATAR_GLB.senang), wajah: bahan.find(m => m.name === 'Wajah').map };
}
const girlLama = girl;
girl = function () {
  let M; try { M = muatModel(); } catch (e) { console.warn('avatar', e); return girlLama(); }
  const bj = setelan(), kaus = bj.id === 'kaus', root = new T.Group(), rig = new T.Group(), badan = new T.Group(), V = (x, y, z) => new T.Vector3(x, y, z); root.add(rig); rig.add(badan);
  const hs = PX / KQ, head = new T.Group(); head.position.y = (TNH - KP) * PX; head.scale.setScalar(hs); badan.add(head);
  const jkr = {}; // tulang: ditempel pada kendali "par" yang titik asalnya di "asal", diputar "fix" mengelilingi "pusat"
  const tulang = (nm, par, asal, fix, pusat, skala = 1) => { const { p, q } = M.T0[nm], o = new T.Object3D(), w = p.clone(), r = q.clone(); if (fix) { w.sub(pusat).applyQuaternion(fix).add(pusat); r.premultiply(fix); } o.position.copy(w.sub(asal)).divideScalar(skala); o.quaternion.copy(r); o.scale.setScalar(1 / skala); par.add(o); jkr[nm] = o; };
  const nol = V(0, 0, 0); tulang('rig', rig, nol); tulang('badan', badan, nol); tulang('pinggul', rig, nol); tulang('kepala', head, head.position.clone(), null, null, hs);
  const l = [], lutut = [], a = [], siku = [];
  for (const [k, s] of [['L', -1], ['R', 1]]) {
    const pp = M.T0['paha_' + k].p, pl = M.T0['lutut_' + k].p, g = new T.Group(), kn = new T.Group(); g.position.copy(pp); kn.position.copy(pl).sub(pp); rig.add(g); g.add(kn); tulang('paha_' + k, g, pp); tulang('lutut_' + k, kn, pl); l.push(g); lutut.push(kn);
    // lengan model terbuka miring; diluruskan ke bawah supaya cocok dengan gerakan game
    const pa = M.T0['lengan_' + k].p, pe = M.T0['siku_' + k].p, fix = new T.Quaternion().setFromUnitVectors(pe.clone().sub(pa).normalize(), V(0, -1, 0)), e = pe.clone().sub(pa).applyQuaternion(fix).add(pa), ag = new T.Group(), sk = new T.Group(); ag.position.copy(pa); sk.position.copy(e).sub(pa); badan.add(ag); ag.add(sk); tulang('lengan_' + k, ag, pa, fix, pa); tulang('siku_' + k, sk, e, fix, pa); a.push(ag); siku.push(sk);
  }
  const rangka = new T.Skeleton(M.nama.map(n => jkr[n]), M.ibm), bahan = M.bahan.map(m => m.clone());
  if (!kaus) for (const m of bahan) { const w = { Kaus: bj.lg, Celana: bj.cl, Sepatu: bj.sp, Pink: bj.sp }[m.name]; if (w) { m.map = null; m.color.set(w); } }
  const pasang = (daftar, ke) => { for (const { g, m } of daftar) { const s = new T.SkinnedMesh(g, bahan[m]); s.bind(rangka, new T.Matrix4()); s.castShadow = true; s.frustumCulled = false; ke.add(s); } };
  const tubuh = new T.Group(), sanggul = new T.Group(); root.add(tubuh, sanggul); pasang(M.geo[0], tubuh); pasang(M.geo[1], sanggul);
  // penanda cepol di kepala: topi dan helm menyembunyikannya (dipakai rias.js)
  const bun = new T.Group(); bun.position.set(.05, .4, 0); head.add(bun); Object.defineProperty(bun, 'visible', { get: () => sanggul.visible, set: v => { sanggul.visible = v; } });
  if (bj.tas) { const tali = M1(new T.TorusGeometry(.172, .008, 6, 40), { color: bj.tas }, 0, (TNH - 362) * PX, 0); tali.scale.set(1, 1.3, .8); tali.rotation.z = .62; badan.add(tali); const k = M1(saku(56, 40, 16, 8), { color: bj.tas, roughness: .6 }, .15, (TNH - 440) * PX, .1); k.rotation.y = .35; badan.add(k); }
  const hel = new T.Group(); hel.visible = false; const h1 = M1(new T.SphereGeometry(.437, 36, 26, 0, PI * 2, 0, PI * .56), { color: bj.helm || '#ee9fb0', roughness: .3, envMapIntensity: 1 }, 0, .03, -.03); h1.rotation.x = -.34; const h2 = M1(new T.TorusGeometry(.432, .014, 8, 40), { color: '#fff' }, 0, -.02, -.02); h2.rotation.x = PI / 2 - .34; hel.add(h1, h2); head.add(hel);
  const face = tubuh.children.find(c => c.material.name === 'Wajah'), senang = h => { const m = h ? M.senang : M.wajah; if (face.material.map !== m) face.material.map = m; };
  Object.assign(root.userData, { kedip: () => {}, helm: v => { v = v && !(P.ride && (P.ride.id === 'skuter' || P.ride.id === 'gajah')); hel.visible = v; bun.visible = !v; }, rig, head, face, badan, l, a, lutut, siku, girl: true, mood: senang });
  poseDiam(root.userData); return root;
};
