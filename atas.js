// Tampak atas: kamera dari udara di atas pemain, dengan nama tempat, halte, dan jalur. Tetap bisa jalan atau mengemudi.
Object.assign(V, { top: false, h: 170, hh: 20, ty: PI, tt: .02 });
const ATAS = { l: [], t: 0, cap: 0, v: new T.Vector3() }, TMAX = LITE < 1 ? 290 : 420;
function atas(on = !V.top) {
  if (mode !== 'play') return; V.top = on; if (on) { V.ty = PI; V.tt = .02; V.hh = 12; V.back = V.yaw; } else { V.yaw = P.ride ? P.yaw : V.back ?? P.yaw; cam.up.set(0, 1, 0); camSnap(); V.yaw = P.yaw; }
  $('bAtas').setAttribute('aria-pressed', on); $('bAtas').firstChild.textContent = on ? 'Kembali ke jalan' : 'Tampak atas'; $('zAtas').hidden = $('atas').hidden = !on; ATAS.t = 0;
}
const naik = k => { V.h = clamp(V.h * k, 45, TMAX); };
function kameraAtas(dt) {
  V.hh += (V.h - V.hh) * Math.min(1, dt * 4); V.yaw = V.ty; if (cam.fov !== 50) { cam.fov = 50; cam.updateProjectionMatrix(); } const X = P.riding ? KN().x : P.x, Z = P.riding ? KN().z : P.z, h = V.hh, d = h * Math.tan(V.tt);
  cam.up.set(0, 1, 0); cam.position.set(X - Math.sin(V.ty) * d, h + P.y, Z - Math.cos(V.ty) * d); cam.lookAt(X, P.y, Z); 
}
const PENTING = { Halte: 0, BRT: 0, Wisata: 1, Kuliner: 3, Gedung: 2 };
function gambarAtas(dt) {
  const c = $('atas'); if (!V.top || mode !== 'play') { if (!c.hidden) c.hidden = true; return; } c.hidden = false; const D = Math.min(2, devicePixelRatio), W = innerWidth, H = innerHeight; if (c.width !== Math.round(W * D) || c.height !== Math.round(H * D)) { c.width = Math.round(W * D); c.height = Math.round(H * D); }
  const g = c.getContext('2d'), v = ATAS.v, pr = (x, y, z) => { v.set(x, y + selisihDasar(x, z), z).project(cam); return [(v.x + 1) * W / 2, (1 - v.y) * H / 2, v.z]; }; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); cam.updateMatrixWorld(); const X = P.riding ? KN().x : P.x, Z = P.riding ? KN().z : P.z, R_ = V.hh * 1.1 + 30;
  if ((ATAS.t -= dt) < 0) { ATAS.t = .6; ATAS.l = mapIndex().filter(p => PENTING[p.k] !== undefined && Math.abs(p.x - X) < R_ && Math.abs(p.z - Z) < R_).sort((a, b) => PENTING[a.k] - PENTING[b.k] || dist(a.x, a.z, X, Z) - dist(b.x, b.z, X, Z)).slice(0, 70); }
  g.lineCap = g.lineJoin = 'round'; if (way && !P.riding) for (const [w, col] of [[9, '#0d4fa8'], [5.5, '#3b93ff']]) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); let on = false; for (const q of way.pts) { if (Math.abs(q[0] - X) > 900 || Math.abs(q[1] - Z) > 900) { on = false; continue; } const s = pr(q[0], .3, q[1]); if (s[2] > 1) { on = false; continue; } on ? g.lineTo(s[0], s[1]) : g.moveTo(s[0], s[1]); on = true; } g.stroke(); }
  g.textAlign = 'center'; g.textBaseline = 'middle'; const pk = [[W / 2 - 24, H / 2 - 24, W / 2 + 24, H / 2 + 24]]; let n = 0; for (const p of ATAS.l) { if (n > 26) break; const s = pr(p.x, p.k === 'Gedung' ? 9 : 3, p.z); if (s[2] > 1 || s[0] < 0 || s[1] < 0 || s[0] > W || s[1] > H) continue; const h = p.k === 'Halte' || p.k === 'BRT'; g.font = `600 ${h ? 14 : 13}px Barlow,sans-serif`; const L = g.measureText(p.n).width / 2 + 5, r = [s[0] - L, s[1] - 22, s[0] + L, s[1] + 7]; if (pk.some(q => q[0] < r[2] && q[2] > r[0] && q[1] < r[3] && q[3] > r[1])) continue; pk.push(r); n++;
    const col = CAT[p.k]; if (h) { g.fillStyle = col; g.beginPath(); g.roundRect(s[0] - L, s[1] - 22, L * 2, 19, 5); g.fill(); g.fillStyle = '#fff'; g.fillText(p.n, s[0], s[1] - 12); } else { g.lineWidth = 3.5; g.strokeStyle = '#10161ad0'; g.strokeText(p.n, s[0], s[1] - 12); g.fillStyle = '#fff'; g.fillText(p.n, s[0], s[1] - 12); } if (col) { g.fillStyle = '#fff'; g.beginPath(); g.arc(s[0], s[1] + 2, 5, 0, 7); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(s[0], s[1] + 2, 3.5, 0, 7); g.fill(); } }
  const s = pr(X, P.y + 1, Z), a = V.ty - (P.riding ? KN().yaw : P.yaw); g.save(); g.translate(s[0], s[1]); g.fillStyle = '#2f8dff44'; g.beginPath(); g.arc(0, 0, 20, 0, 7); g.fill(); g.rotate(a); g.fillStyle = '#1766d6'; g.strokeStyle = '#fff'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(0, -13); g.lineTo(9, 10); g.lineTo(0, 5); g.lineTo(-9, 10); g.closePath(); g.fill(); g.stroke(); g.restore();
}
