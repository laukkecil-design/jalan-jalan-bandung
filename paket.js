// Kota dibagi menjadi paket 1,5 km; tiap paket diambil dan dibuka saat pemain mendekat.
const CELLS = {}, PAKS = {}, PAKN = 10;
const pakOf = k => { const [i, j] = k.split(','); return Math.floor(i / PAKN) + '_' + Math.floor(j / PAKN); };
const siap = k => { const p = pakOf(k); return !MAP.pak.has(p) || PAKS[p]?.ok; };
// petak di tepi paket baru dibangun setelah data tetangganya ada: aspal di sebelah menentukan pohon mana yang tidak boleh ditanam
const siapT = (i, j) => { const u = (i % PAKN + PAKN) % PAKN, v = (j % PAKN + PAKN) % PAKN; if (u && v && u < PAKN - 1 && v < PAKN - 1) return true; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (!siap((i + a) + ',' + (j + b))) return false; return true; };
// pembuka deflate cadangan untuk peramban tanpa DecompressionStream
function buka(s) {
  let o = new Uint8Array(s.length * 6), n = 0, p = 0, bb = 0, bc = 0; const room = k => { if (n + k > o.length) { const q = new Uint8Array(o.length * 2 + k); q.set(o); o = q; } };
  const bits = k => { while (bc < k) { bb |= s[p++] << bc; bc += 8; } const v = bb & ((1 << k) - 1); bb >>>= k; bc -= k; return v; };
  const tree = l => { const c = new Uint16Array(16), f = new Uint16Array(16), y = new Uint16Array(l.length); for (const x of l) c[x]++; c[0] = 0; for (let i = 1; i < 16; i++) f[i] = f[i - 1] + c[i - 1]; l.forEach((x, i) => { if (x) y[f[x]++] = i; }); return { c, y }; };
  const sym = t => { let c = 0, f = 0, i = 0; for (let l = 1; l < 16; l++) { c |= bits(1); const k = t.c[l]; if (c - k < f) return t.y[i + c - f]; i += k; f = (f + k) << 1; c <<= 1; } throw Error('data peta rusak'); };
  const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LE = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], OR = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
  for (let last = 0; !last;) {
    last = bits(1); const ty = bits(2); if (ty === 0) { bb = bc = 0; const k = s[p] | s[p + 1] << 8; p += 4; room(k); o.set(s.subarray(p, p + k), n); p += k; n += k; continue; }
    let A, B; if (ty === 1) { A = tree([...Array(288).keys()].map(i => i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8)); B = tree(Array(30).fill(5)); }
    else { const h = bits(5) + 257, d = bits(5) + 1, c = bits(4) + 4, q = Array(19).fill(0), l = []; for (let i = 0; i < c; i++) q[OR[i]] = bits(3); const C = tree(q); while (l.length < h + d) { const x = sym(C); if (x < 16) l.push(x); else { const v = x === 16 ? l[l.length - 1] : 0; for (let k = x === 16 ? 3 + bits(2) : x === 17 ? 3 + bits(3) : 11 + bits(7); k--;) l.push(v); } } A = tree(l.slice(0, h)); B = tree(l.slice(h)); }
    for (;;) { const x = sym(A); if (x === 256) break; if (x < 256) { room(1); o[n++] = x; continue; } const k = LB[x - 257] + bits(LE[x - 257]), y = sym(B), d = DB[y] + bits(y < 2 ? 0 : (y >> 1) - 1); room(k); for (let i = 0; i < k; i++, n++) o[n] = o[n - d]; }
  }
  return o.subarray(0, n);
}
async function PAKET(id, t) { const s = atob(t), b = new Uint8Array(s.length); for (let i = 0; i < b.length; i++) b[i] = s.charCodeAt(i); let u; try { u = await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text(); } catch (e) { u = new TextDecoder().decode(buka(b)); } const o = JSON.parse(u); betulkanPeron(o); Object.assign(CELLS, o); const p = PAKS[id]; if (p) { p.ok = 1; p.k = Object.keys(o); } }
// satu berkas memuat empat paket bertetangga
const KOTA = window.KOTA || (window.KOTA = {}), FILES = {};
function berkas(id) { const [a, b] = id.split('_').map(Number), f = 'k' + ((a >> 1) + 8) + '_' + ((b >> 1) + 8); return FILES[f] || (FILES[f] = new Promise(ok => { const s = document.createElement('script'); s.src = 'kota/' + f + '.js'; s.onload = () => { s.remove(); ok(); }; s.onerror = () => { s.remove(); delete FILES[f]; ok(); }; document.head.append(s); })); }
const isi = id => KOTA[id] || document.getElementById('K' + id)?.textContent;
function muat(id) {
  if (!MAP.pak.has(id)) return Promise.resolve(); if (PAKS[id]) return PAKS[id].p; const q = PAKS[id] = {}; return q.p = (async () => { for (let n = 0; n < 4 && !isi(id); n++) { if (n) await new Promise(r => setTimeout(r, 900)); await berkas(id); } if (isi(id)) await PAKET(id, isi(id)); else delete PAKS[id]; })();
}
function paksIn(x, z, r) { const l = [], L = CS * PAKN; for (let a = Math.floor((x - r) / L); a <= Math.floor((x + r) / L); a++) for (let b = Math.floor((z - r) / L); b <= Math.floor((z + r) / L); b++) if (MAP.pak.has(a + '_' + b)) l.push(a + '_' + b); return l; }
const need = (x, z, r = 460) => Promise.all(paksIn(x, z, r).map(muat));
function buang(x, z) { const l = Object.keys(PAKS).filter(i => PAKS[i].ok); if (l.length < 9) return; const L = CS * PAKN; for (const id of l) { const [a, b] = id.split('_').map(Number); if (Math.hypot((a + .5) * L - x, (b + .5) * L - z) < 2900) continue; for (const k of PAKS[id].k) { delete CELLS[k]; } delete PAKS[id]; } }
// batas Kota Bandung
const dalam = (x, z) => MAP.kota.some(q => { let c = false; for (let i = 0, j = q.length - 2; i < q.length; j = i, i += 2) if ((q[i + 1] > z) !== (q[j + 1] > z) && x < (q[j] - q[i]) * (z - q[i + 1]) / (q[j + 1] - q[i + 1]) + q[i]) c = !c; return c; });
