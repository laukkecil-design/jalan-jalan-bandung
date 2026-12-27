// Bahan nyata (PBR): tekstur Poly Haven, pemecah pola berulang, noda besar, aspal retak bertambal, cat jalan aus, dan basah serta genangan setelah hujan
const uBasahB = { value: 0 }, uTandaR = { value: 1 }, TEKG = {}; // basah 0..1 diisi oleh cuaca()
// di ponsel gambar bahan dikecilkan supaya memori grafis tidak habis (penyebab layar hitam di awal main)
function kecilHP(i, maks = LEMAH.on ? 256 : 512) { if (LITE === 1 || Math.max(i.width, i.height) <= maks) return i; try { const k = maks / Math.max(i.width, i.height), c = document.createElement('canvas'); c.width = Math.round(i.width * k); c.height = Math.round(i.height * k); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, c.width, c.height); return c; } catch (e) { return i; } }
function teksGambar(src, warna) { const t = new T.Texture(); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = LEMAH.on ? 2 : 8; if (warna) t.colorSpace = T.SRGBColorSpace; const i = new Image(); i.onload = () => { t.image = kecilHP(i); t.needsUpdate = true; bahanSiap.n--; }; i.onerror = () => { bahanSiap.n--; }; bahanSiap.n++; i.src = src; return t; }
const bahanSiap = { n: 0 };
const UKURB = { asphalt: 4, pave: 2, tile: 1.8, andesite: 2, grass: 2.6, roof: 2.9, stone: 2, wall: 2.6, tanah: 2.4, bata: 1.15, seng: 2.7, kulit: 1, rolling: 2 };
const MUKAH = { // potongan shader bersama
  depan: `#include <common>
varying vec3 gW;uniform sampler2D wnB,retakB;uniform float uBs,uTandaR;
float genB=0.;vec3 nTx=vec3(.5,.5,.8);
float risB(vec2 p){return texture2D(wnB,p).z;}`,
  normal: T.ShaderChunk.normal_fragment_maps.replace('vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;', 'vec3 mapN=vec3(nTx.xy*2.-1.,0.);mapN.xy*=1.-genB;mapN.z=sqrt(max(.05,1.-dot(mapN.xy,mapN.xy)));')
};
if (!MUKAH.normal.includes('nTx')) console.warn('bahan: chunk normal berubah');
const LANGITB = `\n#ifdef USE_FOG\n{vec3 ub=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);float cb=clamp(dot(normalize(vViewPosition),ub),0.,1.),fb=(.02+.98*pow(1.-cb,5.))*smoothstep(.75,.95,dot(normalize(vNormal),ub));outgoingLight=mix(outgoingLight,fogColor*1.05,fb*max(genB,uBs*.38));}\n#endif\n`; // pantulan langit pada genangan dan aspal basah
function pasangBahan(m, k, o = {}) {
  const t = TEKS[k]; if (LEMAH.irit) o = { ...o, pecah: 0 }; m.map = teksGambar(t.m, true); m.normalMap = teksGambar(t.n); m.normalScale = new T.Vector2(o.nk || 1, o.nk || 1); m.roughness = o.rg || 1; UVS[o.nama || k] = 1 / UKURB[k]; const lama = m.onBeforeCompile; m.customProgramCacheKey = () => 'bahan' + k + (o.kunci || '');
  m.onBeforeCompile = (s, r) => { if (lama) lama(s, r); s.uniforms.wnB = { value: RIAK }; s.uniforms.uBs = uBasahB; s.uniforms.uTandaR = uTandaR; s.uniforms.retakB = { value: k === 'asphalt' ? TEKG.retak || (TEKG.retak = teksGambar(TEKS.retak.m, true)) : RIAK };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 gW;').replace('#include <project_vertex>', '#include <project_vertex>\ngW=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', MUKAH.depan).replace('#include <normal_fragment_maps>', MUKAH.normal).replace('#include <map_fragment>', `
vec4 tx=texture2D(map,vMapUv);nTx=texture2D(normalMap,vNormalMapUv).xyz;
${o.pecah ? `{vec2 u1=mat2(.8,-.6,.6,.8)*vMapUv*.77+vec2(.37,.71);float pb=smoothstep(.42,.58,risB(gW.xz*.043)*.6+risB(gW.zx*.17)*.4);tx=mix(tx,texture2D(map,u1),pb);vec3 n1=texture2D(normalMap,u1).xyz;n1.xy=mat2(.8,.6,-.6,.8)*(n1.xy-.5)+.5;nTx=mix(nTx,n1,pb);}` : ''}
diffuseColor*=tx;`).replace('#include <color_fragment>', `#include <color_fragment>
${o.datar ? `{float a1=risB(gW.xz*.0113),a2=risB(gW.zx*.037),a3=${LEMAH.irit ? 'a2' : 'risB(gW.xz*.21)'};diffuseColor.rgb*=.74+.30*a1+.22*a2;` + (k === 'asphalt' && LEMAH.irit ? '' : k === 'asphalt' ? `
float tb=smoothstep(.60,.63,a2*.55+a1*.45);diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(retakB,gW.xz*.31).rgb*diffuseColor.rgb*8.2,tb*.75);
diffuseColor.rgb*=1.-.22*smoothstep(.56,.72,a3)*smoothstep(.5,.6,a2);` : k === 'grass' ? `
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.115,.085,.05)*(tx.g*1.5),smoothstep(.59,.68,a1*.4+a3*.35+a2*.25)*.75);diffuseColor.rgb*=mix(vec3(1.),vec3(1.12,1.03,.74),smoothstep(.45,.6,a2));` : `diffuseColor.rgb*=1.-.3*smoothstep(.55,.7,a3*.6+a2*.4);`) + `}
if(uBs>.12){float gn=risB(gW.xz*.051)*.62+risB(gW.zx*.23)*.38;genB=smoothstep(.635-.08*uBs,.655-.08*uBs,gn)*smoothstep(.12,.5,uBs)*step(.7,abs(normalize(cross(dFdx(gW),dFdy(gW))).y))${k === 'grass' ? '*.0' : ''};}diffuseColor.rgb*=mix(1.,.52,uBs*.85);diffuseColor.rgb*=1.-genB*.45;` : ''}`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor=roughness*clamp(nTx.z*${(o.kr || 1).toFixed(2)},.05,1.);${o.datar ? 'roughnessFactor=mix(roughnessFactor,roughnessFactor*.5,uBs);roughnessFactor=mix(roughnessFactor,.035,genB);' : ''}`); if (o.datar) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', (k === 'grass' ? '' : LANGITB) + '#include <opaque_fragment>' + (k === 'grass' ? '\ngl_FragColor.a = uTandaR; // tanda rumput untuk pengolah akhir: tidak memantul saat basah\n' : '')); };
  m.needsUpdate = true; return m;
}
{ const D_ = { datar: 1 }; pasangBahan(MAT.asphalt, 'asphalt', { ...D_, pecah: 1, nk: .9 }); pasangBahan(MAT.grass, 'grass', { ...D_, pecah: 1, nk: 1.1 }); pasangBahan(MAT.pave, 'pave', D_); pasangBahan(MAT.tile, 'tile', D_); pasangBahan(MAT.andesite, 'andesite', D_); pasangBahan(MAT.roof, 'roof', { nk: 1.2 }); pasangBahan(MAT.stone, 'stone', { nk: 1.3 }); pasangBahan(MAT.wall, 'wall', { nk: .5 }); }
MAT.tanah = pasangBahan(std({}), 'tanah', { datar: 1, pecah: 1 }); MAT.bata = pasangBahan(std({}), 'bata', { nk: 1.2 }); MAT.seng = pasangBahan(std({ metalness: .25 }), 'seng', { nk: 1.1, kr: .8 }); MAT.kulit = pasangBahan(std({}), 'kulit', { nk: 1.4 }); MAT.rolling = pasangBahan(std({ metalness: .2 }), 'rolling', { nk: 1.2, kr: .8 }); FLAT.add('tanah');
// cat jalan: aus dan terkelupas, tidak putih rata
MAT.cat = std({ roughness: .7, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }); MAT.cat.onBeforeCompile = s => { s.uniforms.wnB = { value: RIAK }; s.uniforms.uBs = uBasahB; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 gW;').replace('#include <project_vertex>', '#include <project_vertex>\ngW=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 gW;uniform sampler2D wnB;uniform float uBs;').replace('#include <color_fragment>', `#include <color_fragment>
float cw=texture2D(wnB,gW.xz*.9).z*.45+texture2D(wnB,gW.zx*.13).z*.55,ch=fract(sin(dot(floor(gW.xz*90.),vec2(12.9898,78.233)))*43758.5453);if(cw>.6&&ch<smoothstep(.6,.72,cw)&&distance(gW,cameraPosition)<45.)discard;diffuseColor.rgb*=mix(1.,.62,smoothstep(.42,.66,cw))*(.86-.3*uBs);`); };
FLAT.add('cat');
// batu tepi jalan: beton bercat hitam putih yang kusam, bernoda ban di bagian bawah
{ const c = document.createElement('canvas'); c.width = 512; c.height = 64; const g = c.getContext('2d'), d = g.createImageData(512, 64); for (let y = 0; y < 64; y++) for (let x = 0; x < 512; x++) { const u = x / 512, v = y / 64, p = Math.floor(u * 4) % 2, n = fbm(u, v * .125, 16), q = noise(u * 64, v * 8, 64), h = hash(x, y); let k = p ? .74 : .13; const aus = Math.max(0, n * .7 + q * .5 - .62) * 3.2; k = k + (.5 - k) * Math.min(1, aus); k *= .86 + h * .14; k *= .55 + .45 * Math.min(1, (1 - v) * 3.2); const s = Math.abs(mod(u * 4, 1) - .5) > .492 ? .6 : 1; const i = (y * 512 + x) * 4; d.data[i] = k * s * 252; d.data[i + 1] = k * s * 247; d.data[i + 2] = k * s * 236; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; t.repeat.set(.5, 1); MAT.kerb.map = t; MAT.kerb.needsUpdate = true; }
