// Pengolah gambar: bayangan sudut (GTAO), pendar cahaya, tone mapping film, dan koreksi warna.
const FX = { on: SENTUH ? 1 : 2, w: 0 }; // 2 lengkap, 1 tanpa bayangan sudut, 0 langsung
// Rumus warna AgX dengan sedikit tambahan kontras; dipakai pascaproses dan mode Ringan
const AGX = `vec3 agx(vec3 c){c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c;c=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859)*c;
c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);vec3 q=c*c,z=q*q;c=15.5*z*q-40.14*z*c+31.96*z-6.868*q*c+.4298*q+.1191*c-.00232;
c=pow(max(c,0.),vec3(1.22));float l=dot(c,vec3(.2126,.7152,.0722)),hj=clamp((c.g-max(c.r,c.b))*5.,0.,1.);c=max(mix(vec3(l),c,1.2-hj*.86),0.);l=dot(c,vec3(.2126,.7152,.0722));c*=mix(.78,1.42,smoothstep(.34,.74,l));
c=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405)*c;c=pow(max(c,0.),vec3(2.2));
return clamp(mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c,0.,1.);}
`;
const VS = 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
function fxInit() {
  const q = (fs, u) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false }), V2 = () => ({ value: new T.Vector2() }), N = () => ({ value: null }); FX.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); FX.quad = new T.Mesh(new T.PlaneGeometry(2, 2)); FX.quad.frustumCulled = false; FX.sc = new T.Scene(); FX.sc.add(FX.quad);
  const DALAM = `varying vec2 v;uniform highp sampler2D d;uniform vec2 px;uniform vec4 pr;uniform vec2 nf;
float Z(vec2 u){float z=texture2D(d,u).r;return nf.x*nf.y/(nf.y-z*(nf.y-nf.x));}
`;
  // GTAO: cakrawala terbuka dihitung pada dua irisan; titik contoh selalu tepat di tengah piksel supaya dinding miring tidak bergaris
  FX.ao = q(DALAM + `vec3 P(vec2 u){u=(floor(u/px)+.5)*px;float z=Z(u);return vec3((u*2.-1.)*pr.xy*z,-z);}
void main(){vec2 c0=(floor(v/px)+.5)*px;vec3 p=P(c0);if(-p.z>160.){gl_FragColor=vec4(1.);return;}
vec3 a=P(c0+vec2(px.x,0.))-p,b=p-P(c0-vec2(px.x,0.)),c=P(c0+vec2(0.,px.y))-p,e=p-P(c0-vec2(0.,px.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e)),V=normalize(-p);
float r=.7+min(2.3,-p.z*.05),t=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),t2=fract(t*7.13+.31),o=0.;vec2 sr=min(vec2(r)/(-p.z*pr.xy)*.5,vec2(.22,.22*pr.x/pr.y));
for(int i=0;i<2;i++){float f=3.14159265*(float(i)+t)*.5;vec2 w=vec2(cos(f),sin(f));vec3 D=vec3(w,0.),O=D-dot(D,V)*V,A=normalize(cross(D,V)),pn=n-A*dot(n,A);float l=max(length(pn),1e-4),cn=clamp(dot(pn,V)/l,-1.,1.),N=sign(dot(O,pn))*acos(cn);
vec2 H=vec2(-1.);for(int k=0;k<5;k++){float q=(float(k)+t2)/5.;q=q*q+.006;vec2 du=w*sr*q;vec3 g=P(c0+du)-p,h=P(c0-du)-p;float lg=length(g),lh=length(h);H.x=max(H.x,mix(-1.,dot(g/max(lg,1e-4),V)-.03,smoothstep(r,r*.35,lg)));H.y=max(H.y,mix(-1.,dot(h/max(lh,1e-4),V)-.03,smoothstep(r,r*.35,lh)));}
float h1=N+min(acos(clamp(H.x,-1.,1.))-N,1.5708),h2=N+max(-acos(clamp(H.y,-1.,1.))-N,-1.5708);o+=l*.25*(cn*2.+2.*(h1+h2)*sin(N)-cos(2.*h1-N)-cos(2.*h2-N));}
o=pow(clamp(o*.5,0.,1.),1.35);gl_FragColor=vec4(mix(o,1.,smoothstep(100.,160.,-p.z)));}`, { d: N(), px: V2(), pr: { value: new T.Vector4() }, nf: V2() });
  FX.halus = q(DALAM + `uniform sampler2D a;uniform vec2 ar;void main(){float z=Z(v),s=0.,k=0.,g1=Z(v+ar)-z,g2=z-Z(v-ar),g=abs(g1)<abs(g2)?g1:g2;for(int i=-5;i<=5;i++){vec2 u=v+ar*float(i);float w=exp(-float(i*i)*.07)*max(0.,1.-abs(Z(u)-z-g*float(i))/(z*.03+.08));w+=1e-4;s+=texture2D(a,u).r*w;k+=w;}gl_FragColor=vec4(s/k);}`, { a: N(), ar: V2(), d: N(), px: V2(), pr: FX.ao.uniforms.pr, nf: FX.ao.uniforms.nf });
  // Pantulan pada genangan dan aspal basah: sinar pantul ditelusuri di gambar yang sudah jadi (hanya saat jalan basah)
  FX.pantul = q(DALAM + `uniform sampler2D a,wn;uniform mat4 iv;uniform vec3 up,cp,lg;uniform float bs;
vec3 P(vec2 u){u=(floor(u/px)+.5)*px;float z=Z(u);return vec3((u*2.-1.)*pr.xy*z,-z);}
void main(){gl_FragColor=vec4(0.);vec2 c0=(floor(v/px)+.5)*px;vec3 p=P(c0);if(-p.z>75.)return;vec3 n=normalize(cross(P(c0+vec2(px.x,0.))-p,P(c0+vec2(0.,px.y))-p));if(abs(dot(n,up))<.8)return;
vec3 w=(iv*vec4(p,1.)).xyz;if(w.y>cp.y-.7)return;float gn=texture2D(wn,w.xz*.051).z*.62+texture2D(wn,w.zx*.23).z*.38,g=smoothstep(.635-.08*bs,.655-.08*bs,gn)*smoothstep(.12,.5,bs);
vec3 V=normalize(-p);float F=(.02+.98*pow(1.-clamp(dot(V,up),0.,1.),5.))*max(g,bs*.38)*smoothstep(75.,40.,-p.z);{F*=step(.75,texture2D(a,v).a);}if(F<.012)return;float t=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
vec3 N=normalize(up+(1.-g)*.022*vec3(t-.5,fract(t*7.3)-.5,fract(t*3.7)-.5)),D=reflect(-V,N);float s=.25+t*.25-p.z*.02,q=0.;vec2 u=v;bool kena=false;
for(int i=0;i<26;i++){q=s;s=s*1.17+.12;vec3 r=p+D*s;if(r.z>-.15)break;u=r.xy/(-r.z*pr.xy)*.5+.5;if(u.x<0.||u.x>1.||u.y>1.||u.y<0.)break;float z=Z(u);if(-r.z>z+.02&&-r.z<z+.5+(s-q)*1.6){kena=true;break;}}
if(!kena)return;for(int i=0;i<5;i++){float m=(q+s)*.5;vec3 r=p+D*m;u=r.xy/(-r.z*pr.xy)*.5+.5;if(-r.z>Z(u))s=m;else q=m;}
vec2 e=smoothstep(vec2(0.),vec2(.08),u)*smoothstep(vec2(0.),vec2(.08),1.-u);gl_FragColor=vec4((min(texture2D(a,u).rgb,vec3(3.))-lg)*F*e.x*e.y,1.);}`, { a: N(), wn: { value: RIAK }, iv: { value: null }, up: { value: new T.Vector3() }, cp: { value: null }, lg: { value: null }, bs: uBasahB, d: N(), px: V2(), pr: FX.ao.uniforms.pr, nf: FX.ao.uniforms.nf });
  FX.blur = q('varying vec2 v;uniform sampler2D a;uniform vec2 px;void main(){vec4 c=texture2D(a,v)*.2270;c+=(texture2D(a,v+px*1.385)+texture2D(a,v-px*1.385))*.3162;c+=(texture2D(a,v+px*3.231)+texture2D(a,v-px*3.231))*.0703;gl_FragColor=c;}', { a: N(), px: V2() });
  FX.pick = q('varying vec2 v;uniform sampler2D a;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);c+=min(texture2D(a,v+o*px).rgb,vec3(5.));}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.7,4.2,l),1.);}', { a: N(), px: V2() });
  FX.mix = q(`varying vec2 v;uniform sampler2D a,o,b,p;uniform float pk;uniform float ex,night,ao,t;
${AGX}void main(){vec3 c=texture2D(a,v).rgb;if(pk>0.)c=max(c+texture2D(p,v).rgb,0.);float k=mix(1.,texture2D(o,v).r,ao);c*=mix(vec3(k),vec3(1.),dot(c,vec3(.3))*.12);c+=texture2D(b,v).rgb*(.2+night*.7);c=agx(c*ex);vec2 q=v-.5;c*=1.-dot(q,q)*.3;
c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));c+=(fract(sin(dot(gl_FragCoord.xy+t,vec2(12.9898,78.233)))*43758.5453)-.5)*.012;gl_FragColor=vec4(c,1.);}`, { a: N(), o: N(), b: N(), p: N(), pk: { value: 0 }, ex: { value: 1 }, night: { value: 0 }, ao: { value: 1 }, t: { value: 0 } });
}
// Tepi halus akhir (FXAA) sesudah tone mapping: merapikan sisa gerigi kabel, pagar, dan kusen yang lolos dari MSAA
const FXAA = `varying vec2 v;uniform sampler2D a;uniform vec2 px;float L(vec2 u){return dot(texture2D(a,u).rgb,vec3(.299,.587,.114));}
void main(){vec3 m=texture2D(a,v).rgb;float M=dot(m,vec3(.299,.587,.114)),n=L(v+vec2(0.,px.y)),s=L(v-vec2(0.,px.y)),e=L(v+vec2(px.x,0.)),w=L(v-vec2(px.x,0.)),hi=max(M,max(max(n,s),max(e,w))),lo=min(M,min(min(n,s),min(e,w))),r=hi-lo;if(r<max(.045,hi*.11)){gl_FragColor=vec4(m,1.);return;}
float ne=L(v+px),nw=L(v+vec2(-px.x,px.y)),se=L(v+vec2(px.x,-px.y)),sw=L(v-px);bool h=abs(nw+sw-2.*w)+2.*abs(n+s-2.*M)+abs(ne+se-2.*e)>=abs(nw+ne-2.*n)+2.*abs(w+e-2.*M)+abs(sw+se-2.*s);float A=h?n:e,B=h?s:w,ga=abs(A-M),gb=abs(B-M);vec2 st=h?vec2(0.,px.y):vec2(px.x,0.);if(gb>ga)st=-st;float g=max(ga,gb)*.25,avg=.5*(M+(gb>ga?B:A));vec2 c=v+st*.5,d=h?vec2(px.x,0.):vec2(0.,px.y),p=c+d,q=c-d;float lp=L(p)-avg,lq=L(q)-avg;bool dp=abs(lp)>=g,dq=abs(lq)>=g;
for(int i=0;i<9;i++){float k=i<3?1.:i<6?2.:4.;if(!dp){p+=d*k;lp=L(p)-avg;dp=abs(lp)>=g;}if(!dq){q-=d*k;lq=L(q)-avg;dq=abs(lq)>=g;}if(dp&&dq)break;}
float x=h?p.x-v.x:p.y-v.y,y=h?v.x-q.x:v.y-q.y,t=min(x,y)/(x+y);bool lt=M-avg<0.,ok=(x<y?lp<0.:lq<0.)!=lt;float o=ok?.5-t:0.,sb=clamp(abs((2.*(n+s+e+w)+ne+nw+se+sw)/12.-M)/r,0.,1.);sb=smoothstep(0.,1.,sb);o=max(o,sb*sb*.6);gl_FragColor=vec4(texture2D(a,v+st*o).rgb,1.);}`;
function fxSize() {
  const s = R.getDrawingBufferSize(new T.Vector2()); if (FX.w === s.x && FX.h === s.y) return; for (const k of ['rt', 'a1', 'a2', 'b1', 'b2', 'pt', 'ak']) FX[k]?.dispose(); FX.rt?.depthTexture?.dispose(); FX.w = s.x; FX.h = s.y; const H = T.HalfFloatType, w = s.x >> 1 || 1, h = s.y >> 1 || 1;
  FX.rt = new T.WebGLRenderTarget(s.x, s.y, { type: H, samples: 4, stencilBuffer: true }); FX.rt.depthTexture = new T.DepthTexture(s.x, s.y, T.UnsignedInt248Type, undefined, undefined, undefined, undefined, undefined, undefined, T.DepthStencilFormat); FX.a1 = new T.WebGLRenderTarget(w, h, { depthBuffer: false }); FX.a2 = FX.a1.clone(); FX.b1 = new T.WebGLRenderTarget(w >> 1 || 1, h >> 1 || 1, { type: H, depthBuffer: false }); FX.b2 = FX.b1.clone(); FX.pt = new T.WebGLRenderTarget(w, h, { type: H, depthBuffer: false }); FX.ak = new T.WebGLRenderTarget(s.x, s.y, { depthBuffer: false }); FX.fxaa = FX.fxaa || new T.ShaderMaterial({ vertexShader: VS, fragmentShader: FXAA, uniforms: { a: { value: null }, px: { value: new T.Vector2() } }, depthTest: false, depthWrite: false, toneMapped: false });
}
// orang yang berdiri di antara kamera dan pemain, atau menempel di lensa, tidak dilukis pada gambar itu
function sisihkanOrang() {
  if (typeof me === 'undefined' || !me || mode !== 'play' || V.fp || V.top) return null; const l = [], a = cam.position, bx = P.x, by = P.y + 1.1, bz = P.z, dx = bx - a.x, dy = by - a.y, dz = bz - a.z, L2 = dx * dx + dy * dy + dz * dz; if (L2 > 400 || L2 < .5) return null;
  for (const o of scene.children) { if (!o.visible || o === me || !o.userData.a) continue; const p = o.position, x = p.x - a.x, z = p.z - a.z; if (Math.abs(x) > 12 || Math.abs(z) > 12) continue; const y = p.y + 1.1 - a.y, t = Math.max(0, Math.min(1, (x * dx + y * dy + z * dz) / L2)), d = Math.hypot(x - dx * t, z - dz * t), s = (1 - t) * Math.sqrt(L2); if ((s > .28 && d < .6 && Math.abs(y - dy * t) < 1.5) || Math.hypot(x, z) < .9 && Math.abs(y) < 1.6) { o.visible = false; l.push(o); } }
  return l;
}
const _vB = new THREE.Vector3();
function draw() { aturDekat(); const k = angkat(), m = sisihkanOrang(); { const on = uLensa.value === 1 && mode === 'play' && me?.visible; if (on) { cam.updateMatrixWorld(); const v = _vB.set(me.position.x, me.position.y + 1, me.position.z).applyMatrix4(cam.matrixWorldInverse); uBadan.value.set(v.x, v.y, v.z, 1); } else uBadan.value.w = 0; } lukis(); if (DASAR.on) DASAR.u.z = 0; /* peta cahaya dan layar lain digambar tanpa geseran */ if (m) for (const o of m) o.visible = true; if (k) turunkan(); }
function lukis() {
  dasarLukis();
  uTandaR.value = FX.on ? .5 : 1; /* tanpa pengolah akhir, tanda ini akan membuat rumput tembus ke latar halaman (hijau pucat) */
  if (!FX.on) { R.setRenderTarget(null); R.render(scene, cam); return; } fxSize(); const pass = (m, t) => { FX.quad.material = m; R.setRenderTarget(t); R.render(FX.sc, FX.cam); }, au = R.shadowMap.autoUpdate, u = FX.ao.uniforms, bl = (x, y, w, h) => { FX.blur.uniforms.a.value = x.texture; FX.blur.uniforms.px.value.set(w, h); pass(FX.blur, y); };
  R.setRenderTarget(FX.rt); R.render(scene, cam); R.shadowMap.autoUpdate = false;
  if (FX.on > 1) { const ty = Math.tan(cam.fov * PI / 360); u.d.value = FX.rt.depthTexture; u.px.value.set(1 / FX.w, 1 / FX.h); u.pr.value.set(ty * cam.aspect, ty, 0, 0); u.nf.value.set(cam.near, cam.far); pass(FX.ao, FX.a1); const h = FX.halus.uniforms; h.d.value = u.d.value; for (const [x, y, w, t] of [[FX.a1, FX.a2, 1 / FX.a1.width, 0], [FX.a2, FX.a1, 0, 1 / FX.a1.height]]) { h.a.value = x.texture; h.ar.value.set(w, t); pass(FX.halus, y); } }
  FX.pick.uniforms.a.value = FX.rt.texture; FX.pick.uniforms.px.value.set(1.5 / FX.w, 1.5 / FX.h); pass(FX.pick, FX.b1); for (const k of [1.2, 2.6]) { bl(FX.b1, FX.b2, k / FX.b1.width, 0); bl(FX.b2, FX.b1, 0, k / FX.b1.height); }
  const bs = FX.on > 1 && uBasahB.value > .12 && scene.fog; if (bs) { const r = FX.pantul.uniforms; r.a.value = FX.rt.texture; r.d.value = u.d.value; r.px.value.copy(u.px.value); r.iv.value = cam.matrixWorld; r.cp.value = cam.position; r.lg.value = LGT.basahan || (LGT.basahan = new T.Color()); LGT.basahan.copy(scene.fog.color).multiplyScalar(1.05); r.up.value.set(0, 1, 0).transformDirection(cam.matrixWorldInverse); pass(FX.pantul, FX.pt); } FX.mix.uniforms.p.value = FX.pt.texture; FX.mix.uniforms.pk.value = bs ? 1 : 0;
  const m = FX.mix.uniforms; m.a.value = FX.rt.texture; m.o.value = FX.a1.texture; m.b.value = FX.b1.texture; m.ao.value = FX.on > 1 ? 1 : 0; m.ex.value = R.toneMappingExposure; m.night.value = night; m.t.value = (m.t.value + 1.7) % 97; if (FX.on > 1) { pass(FX.mix, FX.ak); FX.fxaa.uniforms.a.value = FX.ak.texture; FX.fxaa.uniforms.px.value.set(1 / FX.w, 1 / FX.h); pass(FX.fxaa, null); } else pass(FX.mix, null); R.shadowMap.autoUpdate = au;
}
