// Jalan satu arah: panah di aspal, rambu di pangkal dan ujung, panah di peta, dan peringatan saat pemain melawan arus.
// Arah diambil dari peta asli: ruas e.ow hanya boleh dilalui dari simpul a ke simpul b.
function berpasangan(e) { // bagian dari jalan dua jalur yang dipisah median, bukan jalan satu arah sungguhan
  if (e.pasang !== undefined) return e.pasang; let ada = false; const uji = [.3, .7]; for (const t of uji) { const q = onEdge(e, e.total * t); around(EI, q[0], q[1], f => { if (ada || f === e || !f.ow || f.up !== e.up || f.c > e.c + 1) return; const n = nearEdge(q[0], q[1], o => o === f); if (!n || n.d > 34 + e.w / 2 || n.d < 2) return; const r = onEdge(f, n.s); if (r[2] * q[2] + r[3] * q[3] < -.86) ada = true; }); if (ada) break; } return e.pasang = ada; }
const satuArah = e => e.ow && !e.closed && !e.pl && !berpasangan(e);
// panah putih rata di aspal: ekor lalu kepala
function panahAspal(x, z, dx, dz, k = 1) { const Y = .105, c = '#ece8da', nx = dz, nz = -dx, P_ = (s, o) => [x + dx * s * k + nx * o * k, Y, z + dz * s * k + nz * o * k]; strip(...P_(-1.5, 0).filter((_, i) => i !== 1), ...P_(.3, 0).filter((_, i) => i !== 1), .2 * k, Y, c); const a = P_(1.6, 0), b = P_(.2, .52), d = P_(.2, -.52), n = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]) < 0; T3('solid', a, ...(n ? [d, b] : [b, d]), c); }
function rambuDi(e, s, d, jenis) { // cari titik trotoar kiri lalu kanan yang bebas
  for (let k = 0; k < 8; k++) { const s1 = clamp0(s + (s < e.total / 2 ? 1 : -1) * (k >> 1) * 3, 1, e.total - 1), q = onEdge(e, s1), sd = (k % 2 ? -1 : 1) * d, o = e.w / 2 + .7, x = q[0] + q[3] * o * sd, z = q[1] - q[2] * o * sd; if (diJalan(x, z, .15) || diCelah(x, z) || hitWall(x, z, .25) || diAir(x, z) || dekatKeep(x, z).some(q => Math.hypot(q[0] - x, q[1] - z) < q[2])) continue;
    // muka rambu menghadap pengendara yang datang: arah datang d
    at(x, z, Math.atan2(-q[2] * d, -q[3] * d), () => { cyl(0, 0, 0, .035, .045, 2.75, '#9aa0a3', 7);
      if (jenis === 'arah') { box(0, 2.1, .05, .62, .78, .04, '#f4f5f3', 'solid'); box(0, 2.13, .075, .56, .72, .03, '#1b4fa3', 'solid'); box(0, 2.22, .1, .11, .3, .02, '#fff', 'solid'); tri([-.17, 2.5, .112, .17, 2.5, .112, 0, 2.76, .112], '#fff', 'solid'); sign('SATU ARAH', 0, 1.78, .09, .74, .2, '#1b4fa3', '#fff'); }
      else { cyl(0, 2.42, .05, .36, .36, .04, '#f4f5f3', 22, 'solid', PI / 2); cyl(0, 2.42, .075, .33, .33, .03, '#c8161d', 22, 'solid', PI / 2); box(0, 2.36, .1, .46, .12, .02, '#fff', 'solid'); } }); return true; } return false;
}
const relSearah = relPetak; relPetak = sambungRel(relSearah, function (c, det) {
  const sini = (e, s) => { const q = onEdge(e, s); return ck(q[0], q[1]) === c.k ? q : null; };
  for (const e of EI[c.k] || []) { if (!e.ow || e.up || e.closed || e.pl || e.total < 18 || !e.maj && e.w < 3) continue; const ra = NODE[e.a].r || 0, rb = NODE[e.b].r || 0, n = e.tg ? 0 : lajur(e);
    if (!det) { for (let s = ra + 9; s < e.total - rb - 6; s += e.c < 3 ? 70 : 55) { const q = sini(e, s); if (q) for (let i = 0; i < n; i++) { const o = -e.w / 2 + (i + .5) * e.w / n; panahAspal(q[0] + q[3] * o, q[1] - q[2] * o, q[2], q[3], e.w / n < 2.6 ? .75 : 1); } } continue; }
    if (e.total < 26 || !satuArah(e)) continue; const cabangA = NODE[e.a].e.some(f => f !== e && !(f.ow && f.b === e.a && f.n === e.n)) && NODE[e.a].e.length > 2, cabangB = NODE[e.b].e.length > 2;
    if (cabangA && sini(e, ra + 3)) rambuDi(e, ra + 3, 1, 'arah'); if (cabangB && sini(e, e.total - rb - 2)) rambuDi(e, e.total - rb - 2, -1, 'larang'); }
});
// panah arah di peta: [g, ubah x, ubah z, skala, daftar ruas]
function panahPeta(g, X, Z, s, l, jarak, u) { g.fillStyle = '#2f62b5'; g.beginPath(); for (const e of l) { if (!e.ow || e.up || e.closed || e.total < 20 || !satuArah(e)) continue; for (let t = Math.min(e.total / 2, jarak / 2); t < e.total; t += jarak) { const q = onEdge(e, t), x = X(q[0]), y = Z(q[1]), a = q[2] * u, b = q[3] * u; g.moveTo(x + a, y + b); g.lineTo(x - a * .7 + b * .72, y - b * .7 - a * .72); g.lineTo(x - a * .25, y - b * .25); g.lineTo(x - a * .7 - b * .72, y - b * .7 + a * .72); g.closePath(); } } g.fill(); }
function panahMini(g, s) { const l = new Set(); around(EI, P.x, P.z, e => l.add(e)); panahPeta(g, x => x, z => z, s, l, 42, 5 / s); }
// peringatan melawan arus: harus bergerak maju melawan arah selama beberapa saat, supaya putar balik tidak dianggap salah
const LW = { t: 0, on: '', e: null };
function cekArus(dt) {
  let j = ''; if (P.ride && !P.riding && P.v > 2.2 && (P.y || 0) < 1.5) { const q = nearEdge(P.x, P.z, e => !e.up && !e.closed && !e.pl); if (q && q.d < q.e.w / 2 + .3 && q.s > 5 && q.s < q.e.total - 5) { const e = q.e, r = onEdge(e, q.s), m = Math.sin(P.yaw) * r[2] + Math.cos(P.yaw) * r[3]; if (e.ow) { if (m < -.6) j = berpasangan(e) ? 'jalur' : 'arah'; } else if (e.w > 5.2 && !e.tg && Math.abs(m) > .85) { const lt = ((P.x - r[0]) * r[3] - (P.z - r[1]) * r[2]) * Math.sign(m); if (lt < -.9) j = 'kiri'; } } }
  LW.t = j ? Math.min(6, LW.t + dt) : Math.max(0, LW.t - dt * 3); const batas = j === 'kiri' ? 3.2 : .7, on = j && LW.t > batas ? j : LW.t > 0 && j === '' ? LW.on : j === LW.on ? j : ''; if (on === LW.on) return; LW.on = on; const el = $('arus'); el.hidden = !on; if (on) { el.lastElementChild.textContent = on === 'arah' ? 'Melawan arus. Ini jalan satu arah' : on === 'jalur' ? 'Salah jalur. Pindah ke seberang median' : 'Kamu di jalur lawan arah. Ambil kiri'; if (on !== 'kiri') { tone(620, .12, 'triangle', .07); setTimeout(() => tone(470, .2, 'triangle', .07), 150); } }
}
