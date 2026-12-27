// Hanya di website: menyimpan seluruh game di HP supaya bisa dimainkan tanpa internet, termasuk di iPhone lewat Layar Utama.
(() => {
  if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1, terpasang = navigator.standalone === true || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
  const dekat = document.getElementById('slots'), b = document.createElement('button'), k = document.createElement('p'); b.id = 'simpanOffline'; k.id = 'ketOffline'; k.setAttribute('role', 'status'); k.style.cssText = 'margin:8px 0 0;font-size:14px;line-height:1.4'; k.hidden = true; dekat.after(b, k);
  const tulis = t => { k.textContent = t; k.hidden = !t; }, siap = () => { b.hidden = true; tulis('Tersimpan. Game ini bisa dimainkan tanpa internet.'); };
  const cara = ios && !terpasang; b.textContent = cara ? 'Main offline di iPhone' : 'Simpan untuk main offline (±37 MB)';
  navigator.serviceWorker.addEventListener('message', e => { const d = e.data || {}; if (d.j === 'maju') { b.disabled = true; tulis(`Menyimpan ${d.p} persen. Jangan tutup halaman ini dulu.`); } if (d.j === 'siap') siap(); if (d.j === 'gagal') { b.disabled = false; tulis('Belum tersimpan semua. Periksa internet atau sisa memori HP, lalu tekan lagi.'); } });
  const kirim = j => navigator.serviceWorker.ready.then(r => r.active.postMessage({ j }));
  if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange', () => kirim('cek'));
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => { kirim('cek'); const m = document.getElementById('menu'), i = setInterval(() => { if (m.hidden) return; clearInterval(i); setTimeout(() => navigator.onLine && r.update().catch(() => { }), 3000); }, 1000); /* setelah semua berkas termuat, supaya pekerja lama sudah senggang dan bisa diganti */ }).catch(() => { b.hidden = true; });
  b.onclick = () => { if (cara) return tulis('Di Safari: tekan tombol Bagikan, pilih Tambah ke Layar Utama. Lalu buka game dari ikon barunya dan tekan "Simpan untuk main offline".'); b.disabled = true; tulis('Mulai menyimpan…'); navigator.storage?.persist?.(); kirim('simpan'); };
})();
