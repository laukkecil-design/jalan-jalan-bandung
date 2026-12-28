// Cahaya: langit HDRI, cahaya sekitar dari langit, bayangan bertingkat (3 lapis), kabut menurut jarak dan ketinggian, warna AgX.
// ---------- Tambalan shader (harus sebelum material pertama dipakai) ----------
{
  const C_ = T.ShaderChunk, ganti = (k, a, b) => { if (!C_[k].includes(a)) throw Error('Tambalan cahaya gagal: ' + k); C_[k] = C_[k].replace(a, b); };
  // tiga lampu matahari = tiga lapis bayangan; cahayanya hanya dihitung sekali
  ganti('lights_fragment_begin', '#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )', `#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS == 3 && defined( RE_Direct )
	getDirectionalLightInfo( directionalLights[ 0 ], directLight );
	if ( receiveShadow && dot( geometryNormal, directLight.direction ) > 0. ) directLight.color *= bayangLapis();
	RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#elif ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`);
  C_.shadowmap_pars_fragment += `
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS == 3
float bayangLembut( sampler2D m, vec2 ukur, float bias, float lebar, vec4 k ) {
	vec3 c = k.xyz / k.w; c.z += bias; float px = 1. / ukur.x, q = 6.2831853 * fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( .06711056, .00583715 ) ) ) ), n = 0., z = 0.;
	for ( int i = 0; i < 8; i ++ ) { float a = float( i ) * 2.39996 + q, r = sqrt( ( float( i ) + .5 ) / 8. ) * px * 9.; float d = unpackRGBAToDepth( texture2D( m, c.xy + vec2( cos( a ), sin( a ) ) * r ) ); if ( d < c.z ) { n += 1.; z += d; } }
	if ( n < .5 ) return 1.; float R = clamp( ( c.z - z / n ) * lebar, px * 1.3, px * 14. ), s = 0.;
	for ( int i = 0; i < 14; i ++ ) { float a = float( i ) * 2.39996 + q, r = sqrt( ( float( i ) + .5 ) / 14. ) * R; s += step( c.z, unpackRGBAToDepth( texture2D( m, c.xy + vec2( cos( a ), sin( a ) ) * r ) ) ); }
	return s / 14.;
}
float tepiLapis( vec4 k ) { vec3 c = abs( k.xyz / k.w * 2. - 1. ); return max( c.x, max( c.y, c.z ) ); }
float bayangLapis() {
	float a = tepiLapis( vDirectionalShadowCoord[ 0 ] ), b = tepiLapis( vDirectionalShadowCoord[ 1 ] ), c = tepiLapis( vDirectionalShadowCoord[ 2 ] ), s = 1., t;
	#define LAPIS( i ) getShadow( directionalShadowMap[ i ], directionalLightShadows[ i ].shadowMapSize, directionalLightShadows[ i ].shadowBias, directionalLightShadows[ i ].shadowRadius, vDirectionalShadowCoord[ i ] )
	if ( a < .98 ) { s = directionalLightShadows[ 0 ].shadowRadius > 0. ? bayangLembut( directionalShadowMap[ 0 ], directionalLightShadows[ 0 ].shadowMapSize, directionalLightShadows[ 0 ].shadowBias, directionalLightShadows[ 0 ].shadowRadius, vDirectionalShadowCoord[ 0 ] ) : LAPIS( 0 ); t = smoothstep( .84, .98, a ); if ( t > 0. ) s = mix( s, LAPIS( 1 ), t ); return s; }
	if ( b < .98 ) { s = LAPIS( 1 ); t = smoothstep( .88, .98, b ); if ( t > 0. ) s = mix( s, LAPIS( 2 ), t ); return s; }
	if ( c < .99 ) return mix( LAPIS( 2 ), 1., smoothstep( .85, .99, c ) );
	return 1.;
}
#endif`;
  // cahaya sekitar yang menyebar sama untuk semua bahan; envMapIntensity hanya mengatur pantulan
  ganti('envmap_physical_pars_fragment', 'return PI * envMapColor.rgb * envMapIntensity;', 'return PI * envMapColor.rgb * .9;');
  // HP lemah: bahan kasar (tembok, aspal, daun) tidak menghitung pantulan langit, karena hampir tak terlihat; kaca dan cat mobil tetap memantul
  if (LEMAH.on) ganti('envmap_physical_pars_fragment', 'vec3 reflectVec = reflect( - viewDir, normal );', 'if ( roughness > .55 ) return vec3( 0. ); vec3 reflectVec = reflect( - viewDir, normal );');
  if (LEMAH.on) { ganti('lights_physical_pars_fragment', 'reflectedLight.directSpecular += irradiance * BRDF_GGX(', 'if ( material.roughness < .55 ) reflectedLight.directSpecular += irradiance * BRDF_GGX(');
    ganti('lights_physical_pars_fragment', 'vec3 singleScattering = vec3( 0.0 );', 'if ( material.roughness > .55 ) { reflectedLight.indirectDiffuse += ( material.diffuseColor * .97 + .034 ) * irradiance * RECIPROCAL_PI; return; }\n\tvec3 singleScattering = vec3( 0.0 );'); }
  // mode Ringan (tanpa pascaproses) memakai rumus warna yang sama
  ganti('tonemapping_pars_fragment', 'vec3 CustomToneMapping( vec3 color ) { return color; }', AGX + 'vec3 CustomToneMapping( vec3 color ) { return agx( color * toneMappingExposure ); }');
  // kabut tipis: lebih pekat dekat tanah, hangat ke arah matahari
  C_.fog_fragment = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1. - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth ); vec3 warnaKabut = fogColor;
	#else
		float jauhK = max( vFogDepth - fogNear, 0. ) / fogFar; vec3 warnaKabut = fogColor;
		#if defined( STANDARD ) || defined( LAMBERT )
			vec3 arahK = normalize( vViewPosition ); float turunK = ( vec4( arahK, 0. ) * viewMatrix ).y * length( vViewPosition ), y1K = max( cameraPosition.y, 0. ) / 90., y0K = max( cameraPosition.y - turunK, 0. ) / 90., dK = y1K - y0K;
			jauhK *= abs( dK ) < .02 ? exp( - y1K ) : ( exp( - y0K ) - exp( - y1K ) ) / dK;
			#if NUM_DIR_LIGHTS > 0
				warnaKabut += directionalLights[ 0 ].color * ( .025 * pow( max( dot( - arahK, directionalLights[ 0 ].direction ), 0. ), 6. ) );
			#endif
		#endif
		float fogFactor = 1. - exp( - pow( jauhK, 1.25 ) );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, warnaKabut, fogFactor );
#endif`;
}
// ---------- Langit ----------
const LGT = { hdr: null, sc: null, rt: null, pm: null, jam: -9, kunci: '', w: 0, K: [30, 105, 400], lampu: [], n: 0, px: [1e9, 1e9, 1e9], pz: [0, 0, 0], arah: new T.Vector3(0, 1, 0), t: [0, 0, 0], sisi: new T.Color(.62, .66, .7) };
const SKYL = `uniform vec3 a,b,s,g,ts,tn,hz;uniform float t,w,n,hw,hs,hu,hm,hg,tu;uniform sampler2D hd;varying vec3 p;
float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fb(vec2 q){float r=0.,k=.5;for(int i=0;i<5;i++){r+=k*ns(q);q=q*2.03+vec2(17.,9.);k*=.5;}return r;}
void main(){vec3 d=normalize(p);if(tu>0.&&d.y<0.){gl_FragColor=vec4(tn,1.);return;}
float y=max(d.y,0.),e=pow(clamp(y*1.25+.01,0.,1.),.5);vec3 c=mix(b,a,e);float k=max(dot(d,s),0.);c+=g*(pow(k,6.)*.14+pow(k,40.)*.25);float tp=0.;
if(hw<.999&&d.y>.015){vec2 q=d.xz/(d.y+.14)*1.15+vec2(t*.006,t*.002);float f=fb(q),z=smoothstep(.47-w*.35,.78-w*.3,f),f2=fb(q+s.xz*.16);float li=clamp((f-f2)*2.6+.62,.0,1.);vec3 cl=mix(b*.62,vec3(1.)*max(max(b.r,b.g),b.b)*1.08+g*.2,li);cl=mix(cl,b*.75,w*.6);tp=z*smoothstep(.015,.2,d.y);c=mix(c,cl,tp*(.88-n*.45));}
if(hw>.001){float el=asin(clamp(d.y,0.,1.)),se=clamp(asin(s.y),.09,.62),v=el<se?el/se*hs:hs+(el-se)/(1.5708-se)*(1.5708-hs);vec2 u=vec2(hu+(atan(d.z,d.x)-atan(s.z,s.x))/6.2831853+t*.00004,clamp(v/1.5708,.004,.998));
vec3 q=pow(textureLod(hd,u,0.).rgb,vec3(hg))*hm;q=mix(vec3(dot(q,vec3(.3,.55,.15))),q,tu>0.?.36:.8)*.84;float tepi=1.-smoothstep(0.,.35,d.y);q*=mix(vec3(1.),ts,.35+.65*tepi);q=mix(q,hz+g*pow(k,8.)*.3,(1.-smoothstep(.0,.13,d.y))*.75);c=mix(c,q,hw);tp*=1.-hw;}
c=mix(c,hz,1.-smoothstep(-.02,.012,d.y));
if(tu<=0.){float m=smoothstep(.99985,.99996,k);c+=g*(m*22.+pow(k,900.)*1.3)*(1.-tp)*smoothstep(-.01,.02,d.y);}else c=min(c,vec3(5.));
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
function langitBaru() {
  const V3 = () => ({ value: new T.Color() }), N_ = v => ({ value: v }), t = new T.Texture(); t.colorSpace = T.NoColorSpace; t.wrapS = T.RepeatWrapping; t.generateMipmaps = false; t.minFilter = t.magFilter = T.LinearFilter; LGT.hdr = t; LGT.siap = false;
  const im = new Image(); im.onload = () => { t.image = im; t.needsUpdate = true; LGT.siap = true; LGT.kunci = ''; }; im.src = LANGIT_HDR.s; LGT.tunggu = im.decode().catch(() => { });
  const u = { a: V3(), b: V3(), s: { value: new T.Vector3(0, 1, 0) }, g: V3(), ts: V3(), tn: V3(), hz: V3(), t: N_(0), w: N_(0), n: N_(0), hw: N_(0), hs: N_(LANGIT_HDR.e), hu: N_(LANGIT_HDR.u), hm: N_(LANGIT_HDR.m), hg: N_(LANGIT_HDR.g), tu: N_(0), hd: N_(t) };
  const bikin = uu => new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, depthTest: false, fog: false, uniforms: uu, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: SKYL });
  const m = new T.Mesh(new T.SphereGeometry(1000, 32, 20), bikin(u)); m.renderOrder = -100; m.frustumCulled = false;
  LGT.sc = new T.Scene(); LGT.sc.add(new T.Mesh(new T.SphereGeometry(40, 32, 20), bikin({ ...u, tu: N_(1) }))); LGT.pm = new T.PMREMGenerator(R); return m;
}
// cahaya sekitar dibuat ulang dari langit bila jam atau cuaca berubah cukup banyak
function envLangit() {
  const k = [Math.round(S.time * 4), Math.round(awan * 6), Math.round(wet * 3), LGT.siap].join(); if (k === LGT.kunci) return; const now = performance.now(); if (LGT.kunci && now - LGT.jam < 2500 && !LGT.paksa) return; LGT.kunci = k; LGT.jam = now;
  const u = sky.material.uniforms, sk = Math.max(.12, LGT.arah.y), G_a = sun.color, I = sun.intensity / PI * sk * (.35 + .3 * sk); u.tn.value.setRGB(.24 * (u.hz.value.r * .8 + G_a.r * I), .225 * (u.hz.value.g * .8 + G_a.g * I), .2 * (u.hz.value.b * .8 + G_a.b * I));
  const lama = LGT.rt; LGT.rt = LGT.pm.fromScene(LGT.sc, 0, .1, 100); scene.environment = LGT.rt.texture; lama?.dispose();
}
// ---------- Bayangan bertingkat ----------
const RENTANG = 620;
function lampuMatahari() {
  const kecil = touch || LITE < 1; for (let i = 0; i < 3; i++) { const l = new T.DirectionalLight('#fff', i ? 0 : 3); l.castShadow = true; l.shadow.mapSize.setScalar(kecil ? 1024 : 2048); l.shadow.autoUpdate = false; l.shadow.needsUpdate = true; const c = l.shadow.camera; c.near = 1; c.far = RENTANG * 2; scene.add(l, l.target); LGT.lampu.push(l); } pilahBayang(); return LGT.lampu[0];
}
// Satu titik bayangan selebar 6 cm, 20 cm, dan 80 cm pada lapis dekat, tengah, dan jauh. Benda yang lebih kecil dari itu, atau yang menempel di tembok, tidak digambar ke lapis tersebut.
// Angka: 1 dekat + 2 tengah + 4 jauh
const LAPISB = { tirai: 0, glow: 0, tail: 0, neon: 0, iklan: 0, papan: 0, muralB: 3, cat: 0, dpintu: 1, pintu: 1, jeruji: 1, dark: 1, chrome: 1, warga: 1, stone: 3, paint: 3, kulit: 3, seng: 3 }, NAMAB = new Map();
function saringBayang(i) {
  const bit = 1 << i, L = saringBayang.l; for (const k in cells) { const c = cells[k]; for (const j of ['base', 'far', 'det']) { const g = c[j]; if (!g || !g.visible || !g.children) continue; for (const m of g.children) { if (!m.isMesh) continue; let b = m.userData.lb; if (b === undefined) { if (NAMAB.get(m.material) === undefined) { NAMAB.clear(); for (const n in MAT) NAMAB.set(MAT[n], n); if (!NAMAB.has(m.material)) NAMAB.set(m.material, ''); } b = m.castShadow ? LAPISB[NAMAB.get(m.material)] ?? 7 : 0; if (j === 'det') b &= 3; m.userData.lb = b; } m.castShadow = (b & bit) > 0; } } }
  if (!i) return; const tutup = o => { if (o && o.visible) { o.visible = false; L.push(o); } }; tutup(me); for (const w of walkers) tutup(w.o); for (const f of FOLK) tutup(f.o); for (const s of still) tutup(s); if (i > 1) for (const c of cars) tutup(c.o);
}
saringBayang.l = [];
// kelopak mata, tali sepatu, dan jahitan tidak perlu bayangan sendiri: bayangannya jatuh di badan yang sama
function bayangTokoh(o) { o.updateMatrixWorld(true); o.traverse(m => { if (!m.isMesh || !m.castShadow) return; const g = m.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); if (g.boundingSphere.radius * m.matrixWorld.getMaxScaleOnAxis() < .07) m.castShadow = false; }); }
// kumpulan benda berulang yang sedang kosong (koin, percikan, daun gugur) dilewati seluruhnya
const lewatiKosong = m => { let v = true; Object.defineProperty(m, 'visible', { configurable: true, get: () => v && m.count > 0, set: q => { v = q; } }); return m; };
// Jarak gambar terdekat: makin besar makin teliti kedalamannya, sehingga garis jalan dan papan nama di kejauhan tidak berkedip. Diperkecil lagi begitu ada tembok, kendaraan, atau pemain yang dekat dengan lensa
function aturDekat() {
  const p = cam.position, h = p.y - (P.y || 0); let n = .3; if (V.top && h > 14) n = clamp(h * .06, .8, 40);
  else if (mode === 'play' && !P.dalam && !P.ob && !V.fp && V.cd > 2.4 && h > 1.1 && !hitWall(p.x, p.z, 1.3)) { n = .8; for (const c of cars) if (!c.off && Math.abs(c.x - p.x) < 6 && Math.abs(c.z - p.z) < 6 && Math.hypot(c.x - p.x, c.z - p.z) < SETENGAH(c) + 2.2) { n = .3; break; } }
  if (Math.abs(n - cam.near) > .02) { cam.near = n; cam.updateProjectionMatrix(); }
}
function pilahBayang() {
  const M = R.shadowMap, r0 = M.render; M.render = function (lampu, sc, k) {
    if (sc !== scene || !lampu.length) return r0.call(M, lampu, sc, k); const lain = lampu.filter(l => !LGT.lampu.includes(l)); if (lain.length) r0.call(M, lain, sc, k);
    for (let i = 0; i < 3; i++) { const l = LGT.lampu[i]; if (!lampu.includes(l) || !l.shadow.needsUpdate) continue; saringBayang(i); try { r0.call(M, [l], sc, k); } finally { for (const o of saringBayang.l) o.visible = true; saringBayang.l.length = 0; } }
  };
}
function kualitasBayang() { const v = FX.on, by = LGT.lampu[0].castShadow; LGT.lampu[1].visible = LGT.lampu[2].visible = by; /* lampu kedua dan ketiga hanya untuk lapis bayangan; tanpa bayangan keduanya dimatikan supaya cahaya tidak dihitung tiga kali */ for (let i = 0; i < 3; i++) LGT.lampu[i].shadow.radius = 0; if (v > 1) LGT.lampu[0].shadow.radius = 1; LGT.px.fill(1e9); }
const _lx = new T.Vector3(), _ly = new T.Vector3(), _lf = new T.Vector3(), _lp = new T.Vector3();
function bayangan(dt) {
  const D = LGT.arah, tinggi = Math.max(0, cam.position.y - 12); _lx.set(0, 1, 0).cross(D).normalize(); _ly.copy(D).cross(_lx); cam.getWorldDirection(_lf); const turun = Math.max(0, -_lf.y), fl = Math.hypot(_lf.x, _lf.z) || 1; LGT.n++;
  const maju = tinggi > 0 ? Math.min(cam.position.y / Math.max(turun, .25) * fl, cam.position.y * 2.5) : 0;
  for (let i = 0; i < 3; i++) {
    const l = LGT.lampu[i], h = Math.round(Math.max(LGT.K[i], tinggi * [1.1, 2, 3.4][i]) / 15) * 15, o = maju + h * (tinggi > 0 ? .1 : .72), x = cam.position.x + _lf.x / fl * o, z = cam.position.z + _lf.z / fl * o; LGT.t[i] += dt;
    const g = Math.hypot(x - LGT.px[i], z - LGT.pz[i]), ganti = h !== l.userData.h, hm = adem(), perlu = ganti || (i === 0 ? !hm || P.v > 2.5 || LGT.n % 2 === 0 : i === 1 ? LGT.n % (hm ? 6 : 3) === 1 : (g > 40 || LGT.t[2] > (hm ? 3 : 1.2) || g > 1e5) && LGT.n % 2 === 1); if (!perlu) continue; LGT.t[i] = 0; LGT.px[i] = x; LGT.pz[i] = z;
    const c = l.shadow.camera; if (ganti) { l.userData.h = h; c.left = c.bottom = -h; c.right = c.top = h; c.updateProjectionMatrix(); const px = h * 2 / l.shadow.mapSize.x; l.shadow.normalBias = px * (i ? 1.6 : 1.4) + .01; l.shadow.bias = -(.03 + px * .6) / (RENTANG * 2); if (l.shadow.radius) l.shadow.radius = RENTANG * 2 / (h * 2) * .03; }
    const s = h * 2 / l.shadow.mapSize.x, a = Math.round(_lp.set(x, 0, z).dot(_lx) / s) * s, b = Math.round(_lp.dot(_ly) / s) * s, d = _lp.dot(D); _lp.set(0, 0, 0).addScaledVector(_lx, a).addScaledVector(_ly, b).addScaledVector(D, d); l.target.position.copy(_lp); l.position.copy(_lp).addScaledVector(D, RENTANG); l.updateMatrixWorld(); l.target.updateMatrixWorld(); l.shadow.needsUpdate = true;
  }
}

// daun: arah permukaan dilunakkan ke atas dan sedikit tembus cahaya, supaya tajuk tidak belang hitam
MAT.leaf.onBeforeCompile = s => {
  s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize(normal*.55+(viewMatrix*vec4(0.,1.,0.,0.)).xyz*.7);').replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
#if NUM_DIR_LIGHT_SHADOWS == 0
reflectedLight.directDiffuse*=.5;reflectedLight.directSpecular*=.06;
#define TEMBUSD .3
#else
#define TEMBUSD 1.
#endif
reflectedLight.directSpecular*=.12;{float pd=dot(reflectedLight.directDiffuse,vec3(.3,.6,.1));reflectedLight.directDiffuse/=1.+max(0.,pd-.16)*2.2;}
reflectedLight.directDiffuse+=TEMBUSD*diffuseColor.rgb*vec3(1.05,1.15,.55)*directionalLights[0].color*smoothstep(-.12,.12,directionalLights[0].color.r-directionalLights[0].color.b)*(.05+.16*pow(max(dot(-normalize(vViewPosition),directionalLights[0].direction),0.),3.));
#endif`);
};
tambalDaun();
