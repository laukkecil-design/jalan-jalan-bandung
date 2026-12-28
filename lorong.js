// Lorong kendaraan di dalam kompleks ruko, mal, pabrik, dan perumahan (3,2 m), serta jalan tanah di kebun dan sawah. Letak dari peta terbuka (lorong-data.js); hanya lantai, tanpa tembok, tidak pernah di badan jalan umum.
{ const r0 = relPetak, LT = [['#8d8d89', 'asphalt'], ['#a9a297', 'pave'], ['#b3b0a8', 'wall']];
  // jenis lantai seragam per lingkungan (blok 300 m)
  const lantai = (x, z) => LT[(q => q < .5 ? 0 : q < .78 ? 1 : 2)(hash(Math.floor(x / 300) * 7 + 3, Math.floor(z / 300) * 5 + 1))];
  // petak parkir sudah punya lantai dan garis sendiri
  const parkiran = (x, z) => { const k = ck(x, z), c = cells[k]; return !!c && (LAHAN[k] || []).some(l => l[0].some(r => inRing(r, (x - c.ox) * 10, (z - c.oz) * 10))); };
  relPetak = sambungRel(r0, function (c, det) {
    if (det || !LORONGD[c.k]) return; const lm = LEMAH.on;
    for (const g of LORONG.garis(c.k)) {
      const t = g.jl !== 'a', w = t ? .75 : 1.6, n = g.p.length, N = [], [k, m] = g.jl === 'f' ? ['#b0a99d', 'pave'] : t ? ['#93806a', 'tanah'] : lantai(...g.p[0]);
      for (let i = 0; i < n; i++) { const a = g.p[Math.max(0, i - 1)], b = g.p[i], e = g.p[Math.min(n - 1, i + 1)]; let x0 = b[0] - a[0], z0 = b[1] - a[1], x1 = e[0] - b[0], z1 = e[1] - b[1], l0 = Math.hypot(x0, z0), l1 = Math.hypot(x1, z1); if (!l0) { x0 = x1; z0 = z1; l0 = l1; } if (!l1) { x1 = x0; z1 = z0; l1 = l0; } if (!l0) { N.push([1, 0]); continue; } let tx = x0 / l0 + x1 / l1, tz = z0 / l0 + z1 / l1; const l = Math.hypot(tx, tz) || 1; tx /= l; tz /= l; const s = Math.min(1.6, 1 / Math.max(.4, tx * x1 / l1 + tz * z1 / l1)); N.push([tz * s, -tx * s]); }
      for (let i = 1; i < n; i++) { const a = g.p[i - 1], b = g.p[i], l = g.s[i] - g.s[i - 1], M = Math.max(1, Math.ceil(l / 14)); if (l < .05) continue;
        for (let j = 0; j < M; j++) { const u = j / M, v = (j + 1) / M, P = q => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, q ? q === 1 ? N[i] : [(b[1] - a[1]) / l, (a[0] - b[0]) / l] : N[i - 1]], A = P(u), B = P(v), X = (A[0] + B[0]) / 2, Z = (A[1] + B[1]) / 2; if (dekatKeep(X, Z).some(q => Math.hypot(q[0] - X, q[1] - Z) < q[2]) || parkiran(X, Z) || lapang(X, Z) || diAir(X, Z)) continue;
          const y = t ? .0785 : .0795, q = (R, f, h) => [R[0] + R[2][0] * f, h, R[1] + R[2][1] * f];
          Q4(m, q(A, w, y), q(A, -w, y), q(B, -w, y), q(B, w, y), k); if (!t && !lm) for (const s of [-1, 1]) Q4('solid', q(A, s * w + .07, y + .006), q(A, s * w - .07, y + .006), q(B, s * w - .07, y + .006), q(B, s * w + .07, y + .006), '#a5a299'); } }
    }
  }); }
