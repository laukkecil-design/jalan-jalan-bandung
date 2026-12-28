// Motor dan mobil parkir di depan deretan toko, seperti di foto jalan. Tempatnya selalu di antara batu tepi dan muka toko: tidak di badan jalan, tidak menutup gang, halte, atau sisa jalur jalan kaki 1 meter.
const PKJ = {
  // peluang satu celah antarpohon terisi: jalan dagang padat, jalan biasa, dan jalan yang trotoarnya memang bersih
  padat: /\b(Otto Iskandardinata|Otista|ABC|Banceuy|Dalem Kaum|Kepatihan|Suniaraja|Cibadak|Gardujati|Jendral Sudirman|Astana ?Anyar|Pungkur|Kelenteng|Pasir ?kaliki|Kebon Kawung|Burangrang|Buah Batu|Karapitan|Lengkong|Cihampelas|Sultan Agung|Trunojoyo|Tirtayasa|Cihapit|Purnawarman|Kopo|Cibaduyut|Ahmad Yani|A\. Yani|Kiaracondong|Ibrahim Adjie|Sukajadi|Setiabudi|Gegerkalong|Cikutra|Tubagus Ismail|Dipatiukur|Dipati Ukur|Surapati|Jamika|Pagarsih|Cijerah|Cigondewah|Ujung ?berung|A\.? ?H\.? Nasution|Antapani|Terusan Jakarta|Jakarta|Lodaya|Martanegara|Reog|Ciwastra|Riung|Saturnus|Margahayu|Baladewa|Pajajaran|Rajawali|Ciroyom|Holis|Peta|Moch\.? Toha|Mohamad Toha|Ciateul|Gurame|Emong|Gatot Subroto)\b/i,
  bersih: /Asia Afrika|Ganesha|Diponegoro|Juanda|Jl\. Merdeka|Layang|\bTol\b|Pasupati|Wastukencana|Aceh|Cikapayang|Bandara/i,
  K: ['#b8241d', '#17191a', '#1f4f9a', '#e9e9e4', '#2b2f33', '#17191a', '#5c6468', '#8a1f2a', '#17191a', '#3a4a5a'],
  n: { motor: 0, mobil: 0 }, T: []
};
{
  // toko di petak ini dan sekitarnya: titik tengah bangunan jenis toko
  const toko = c => c.pkT || (c.pkT = [-1, 0, 1].flatMap(i => [-1, 0, 1].flatMap(j => { const q = cells[(c.i + i) + ',' + (c.j + j)]; return q ? (q.d.b || []).filter(b => b[0] === 1 || b[0] === 2 || b.jr === 1 || b.big).map(b => { let x = 0, z = 0; const n = (b.length - 5) / 2; for (let k = 5; k < b.length; k += 2) { x += b[k] / n; z += b[k + 1] / n; } return [q.ox + x / 10, q.oz + z / 10]; }) : []; })));
  const benda = c => c.pkF || (c.pkF = [-1, 0, 1].flatMap(i => [-1, 0, 1].flatMap(j => { const q = cells[(c.i + i) + ',' + (c.j + j)]; return q ? (q.d.f || []).concat(q.d.h || []).map(f => [q.ox + f[0] / 10, q.oz + f[1] / 10]) : []; }))), HL = {}; let hl = 0;
  const halte = (x, z) => { if (!hl) { hl = 1; for (const s of STOPS) (HL[ck(s[1], s[2])] || (HL[ck(s[1], s[2])] = [])).push(s); } const i = Math.floor(x / CS), j = Math.floor(z / CS); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const s of HL[(i + a) + ',' + (j + b)] || []) if (Math.hypot(s[1] - x, s[2] - z) < 11) return true; return false; };
  // titik pijak parkir: di luar semua jalan dan gang, datar setinggi trotoar, tidak menyentuh dinding, pagar, air, atau rel
  const boleh = (x, z, r) => { if (diJalan(x, z, r) || diBadan(x, z, r) || hitWall(x, z, r) || diAir(x, z) || diRel(x, z)) return false; const g = groundY(x, z); return g > -.02 && g < .32; };
  const kotak = (x, z, nx, nz, l, w) => { for (const u of [-l / 2, 0, l / 2]) for (const v of [-w / 2, w / 2]) if (!boleh(x - nz * u + nx * v, z + nx * u + nz * v, .12)) return false; return true; };
  // sudut simpang dan zebra cross dibiarkan bebas
  const CB = {}; for (const e of EDGE) if (!e.up) { CB[e.a] = (CB[e.a] || 0) + 1; CB[e.b] = (CB[e.b] || 0) + 1; }
  const bebas = n => { const r = NODE[n] && NODE[n].r || 0; return CB[n] > 2 ? Math.max(9, r + 9) : 9; };
  function parkirJalan(c) {
    const lm = LEMAH.on, sisa = { motor: lm ? 10 : 32, mobil: lm ? 1 : 6 }; let D = null, F = null;
    for (const e of EI[c.k] || []) {
      if (e.up || e.c > 4 || !e.n || PKJ.bersih.test(e.n) || e.total < 16) continue; const padat = PKJ.padat.test(e.n); if (e.c > 3 && !padat) continue; const p = (padat ? .82 : .5) * (lm ? .55 : 1);
      const t0 = bebas(e.a), t1 = e.total - bebas(e.b); for (const s of [-1, 1]) for (let t = t0; t < t1; t += 7.4) {
        const q = onEdge(e, t); if (ck(q[0], q[1]) !== c.k) continue; const h = hash(Math.round(q[0] * 1.7) + s * 31, Math.round(q[1] * 1.3)); if (h > p) continue;
        const nx = q[3] * s, nz = -q[2] * s, o = e.w / 2, X = q[0] + nx * o, Z = q[1] + nz * o; if (halte(X, Z) || dekatKeep(X, Z).some(k => Math.hypot(k[0] - X, k[1] - Z) < k[2] + 3)) continue;
        let R = 0; for (let d = .5; d < 8.2; d += .3) { if (hitWall(X + nx * d, Z + nz * d, .1) || diJalan(X + nx * d, Z + nz * d, 0) && d > .6) break; R = d; } if (R < 2.1) continue;
        D = D || toko(c); if (!D.some(b => Math.abs(b[0] - X - nx * (R + 4)) < 9 && Math.abs(b[1] - Z - nz * (R + 4)) < 9)) continue;
        // celah bebas di antara pohon, tiang, dan gerobak sepanjang batu tepi
        F = F || benda(c); let a0 = -3.6, a1 = 3.6; for (const f of F) { const dx = f[0] - X, dz = f[1] - Z, v = dx * nx + dz * nz, u = -dx * nz + dz * nx; if (v < -1.4 || v > 3.4 || Math.abs(u) > 5.4) continue; if (u < 0) a0 = Math.max(a0, u + 1.25); else a1 = Math.min(a1, u - 1.25); } const L = a1 - a0, m = (a0 + a1) / 2, h2 = h * 37 % 1, W = (u, v) => [X - nz * u + nx * v, Z + nx * u + nz * v], muka = Math.atan2(-nx, -nz);
        if (L > 5.1 && R > 4.4 && sisa.mobil > 0 && h2 < .42) { const w = W(m, 1.5); if (!kotak(w[0], w[1], nx, nz, 4.5, 2)) continue; mobilParkir(w[0], w[1], muka + PI / 2 * (h2 < .32 ? 1 : -1), h * 53 % 1); at(w[0], w[1], muka, () => solid(0, 0, 4.3, 1.8, 1.5)); sisa.mobil--; PKJ.n.mobil++; if (PKJ.catat) PKJ.T.push([w[0], w[1], 'mobil']); continue; }
        if (sisa.motor <= 0) continue; const sejajar = R < 3.15, v = sejajar ? .62 : 1.24, lebar = sejajar ? 2.05 : .78, n = Math.min(lm ? 3 : 8, sisa.motor, Math.floor(L / lebar)); if (n < 1) continue; const mrg = (h2 < .5 ? 1 : -1) * (.45 + h2 * .25), isi = [];
        for (let k = 0; k < n; k++) { const u = m + (k - (n - 1) / 2) * lebar, g = hash(Math.round(X * 3) + k * 17, Math.round(Z * 3)); if (!sejajar && g < .1) continue; const w = W(u, v + (g - .5) * .14); if (!kotak(w[0], w[1], nx, nz, sejajar ? 1.9 : 1, sejajar ? .8 : 1.7)) continue; isi.push([w[0], w[1], sejajar ? muka + PI / 2 + (g > .5 ? PI : 0) : muka + mrg + (g - .5) * .16 + (h2 > .3 ? PI : 0), g, u]); }
        if (!isi.length) continue; for (const w of isi) at(w[0], w[1], w[2], () => motorR(PKJ.K[Math.floor(w[3] * 97) % 10]), Math.max(0, groundY(w[0], w[1]))); sisa.motor -= isi.length; PKJ.n.motor += isi.length; if (PKJ.catat) for (const w of isi) PKJ.T.push([w[0], w[1], 'motor']);
        const u0 = isi[0][4], u1 = isi[isi.length - 1][4], w = W((u0 + u1) / 2, v); at(w[0], w[1], muka, () => solid(0, 0, Math.abs(u1 - u0) + (sejajar ? 1.8 : .9), sejajar ? .7 : 1.5, 1));
      }
    }
  }
  const r0 = relPetak; relPetak = sambungRel(r0, function (c, det) { if (det) parkirJalan(c); });
}
