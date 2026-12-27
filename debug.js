// Lapisan pengukur: FPS, gambar terlama, draw call, segitiga, geometri, tekstur. Nyalakan di Setelan > Suhu dan baterai > Pengukur lengkap
const pasangUkur = () => {
  const e = document.createElement('div'), I = R.info; let n = 0, t0 = 0, tl = 0, lama = 0, c = 0, s = 0;
  e.id = 'ukur'; e.style.cssText = 'position:fixed;left:50%;top:max(4px,env(safe-area-inset-top));transform:translateX(-50%);z-index:9;pointer-events:none;font:600 11px/1.35 ui-monospace,monospace;color:#d8ffd8;background:#0008;padding:3px 7px;border-radius:6px;white-space:pre';
  document.body.append(e); I.autoReset = false; // satu gambar terdiri dari beberapa lintasan: dijumlahkan, bukan hanya lintasan terakhir
  const ukur = t => {
    if (ATUR.fps !== 2) { e.remove(); I.autoReset = true; pasangUkur.on = 0; return; }
    requestAnimationFrame(ukur); if (!I.render.calls) return; // game sedang melewati gambar ini (batas 30 FPS)
    if (tl) lama = Math.max(lama, t - tl); tl = t; n++; c = I.render.calls; s = I.render.triangles; I.reset();
    if (t - t0 < 500) return;
    e.textContent = `FPS ${Math.round(n * 1000 / (t - t0))}  terlama ${Math.round(lama)} ms\ndraw ${c}  segitiga ${Math.round(s / 1000)}k\ngeometri ${I.memory.geometries}  tekstur ${I.memory.textures}`;
    t0 = t; n = lama = 0;
  };
  requestAnimationFrame(ukur);
};
const ukurLayar = () => { if (ATUR.fps === 2 && R && !pasangUkur.on) { pasangUkur.on = 1; pasangUkur(); } };
