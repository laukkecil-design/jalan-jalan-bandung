// Hanya di website: memasang ikon di layar depan dan menyimpan seluruh game supaya bisa dimainkan tanpa internet, termasuk di iPhone dan tablet Huawei.
(() => {
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1, huawei = /huawei|harmony|hmscore|arkweb/i.test(ua), sentuh = matchMedia('(any-pointer:coarse)').matches, terpasang = navigator.standalone === true || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
  const dekat = document.getElementById('slots'), buat = (id, gaya) => { const e = document.createElement(id[0]); e.id = id[1]; if (gaya) { e.setAttribute('role', 'status'); e.style.cssText = 'margin:8px 0 0;font-size:14px;line-height:1.4'; } e.hidden = true; return e; };
  const p = buat(['button', 'pasangIkon']), pk = buat(['p', 'ketIkon'], 1), b = buat(['button', 'simpanOffline']), k = buat(['p', 'ketOffline'], 1); dekat.after(p, pk, b, k); p.textContent = 'Pasang ikon di layar depan';
  // Ikon: Chrome, Edge, dan Samsung Internet punya jendela pasang sendiri; browser Huawei, Safari, dan Firefox lewat menunya
  let ajak = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); ajak = e; if (!terpasang) p.hidden = false; }); addEventListener('appinstalled', () => { p.hidden = true; pk.textContent = 'Ikon "Jalan2 Bandung" sudah ada di layar depan.'; pk.hidden = false; });
  if (sentuh && !terpasang) p.hidden = false;
  p.onclick = async () => {
    if (ajak) { const a = ajak; ajak = null; a.prompt(); const h = await a.userChoice.catch(() => null); if (h && h.outcome === 'accepted') { p.hidden = true; pk.textContent = 'Ikon "Jalan2 Bandung" sedang dipasang di layar depan.'; } else pk.textContent = 'Belum jadi dipasang. Bisa juga lewat menu browser, lalu "Tambahkan ke layar utama".'; pk.hidden = false; return; }
    pk.textContent = ios ? 'Di Safari: tekan tombol Bagikan, lalu "Tambah ke Layar Utama".' : huawei ? 'Di Browser Huawei: buka menu (titik empat atau titik tiga), pilih "Tambahkan ke layar utama" atau "Add to home screen", lalu "Tambahkan". Buka game dari ikon barunya.' : 'Buka menu browser (titik tiga), pilih "Tambahkan ke layar utama" atau "Instal aplikasi". Buka game dari ikon barunya.'; pk.hidden = false;
  };
  if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
  const tulis = t => { k.textContent = t; k.hidden = !t; }, siap = () => { b.hidden = true; tulis('Tersimpan. Game ini bisa dimainkan tanpa internet.'); };
  const cara = ios && !terpasang; b.hidden = false; b.textContent = cara ? 'Main offline di iPhone' : 'Simpan untuk main offline (±39 MB)';
  navigator.serviceWorker.addEventListener('message', e => { const d = e.data || {}; if (d.j === 'maju') { b.disabled = true; tulis(`Menyimpan ${d.p} persen. Jangan tutup halaman ini dulu.`); } if (d.j === 'siap') siap(); if (d.j === 'gagal') { b.disabled = false; tulis('Belum tersimpan semua. Periksa internet atau sisa memori HP, lalu tekan lagi.'); } });
  const kirim = j => navigator.serviceWorker.ready.then(r => r.active.postMessage({ j }));
  if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange', () => kirim('cek'));
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => { kirim('cek'); const m = document.getElementById('menu'), i = setInterval(() => { if (m.hidden) return; clearInterval(i); setTimeout(() => navigator.onLine && r.update().catch(() => { }), 3000); }, 1000); /* setelah semua berkas termuat, supaya pekerja lama sudah senggang dan bisa diganti */ }).catch(() => { b.hidden = true; });
  b.onclick = () => { if (cara) return tulis('Di Safari: tekan tombol Bagikan, pilih Tambah ke Layar Utama. Lalu buka game dari ikon barunya dan tekan "Simpan untuk main offline".'); b.disabled = true; tulis('Mulai menyimpan…'); navigator.storage?.persist?.(); kirim('simpan'); };
})();
