// Bangunan yang dilengkapi menurut foto berlisensi terbuka: Graha Sanusi Hardjadinata (Unpad Dipatiukur) dan prasasti ITB di dalam Gerbang Ganesha.
{
  // Graha Sanusi: dua lantai krem persik, atap pelat putih lebar dengan segitiga rendah, tiang persegi, jendela kisi gelap, tangga hitam lebar. Muka ke timur.
  (PAKU['4,-11'] || (PAKU['4,-11'] = {}))[36] = { ganti: 1, fn: () => at(633, -1541.3, PI / 2, () => {
    const w = 38, d = 61, H = 8.4, z = d / 2, K = '#ecdcc0', PR = '#e2b088', PT_ = '#f4f1e8', G_ = '#33302d'; box(0, 0, 0, w, H, d, K, 'wall'); solid(0, 0, w, d, H); box(0, H, 0, w + 3.4, .55, d + 3.4, PT_, 'solid'); hip(0, H + .55, 0, w - 2, 2.6, d - 4, '#8a5a44', 1);
    for (const s of [-1, 1]) for (let i = 0; i < 12; i++) { const v = -z + (i + .5) * d / 12; box(s * (w / 2 + .12), 0, v - d / 24, .36, H, .5, PR, 'wall'); box(s * (w / 2 + .03), 5, v, .08, 2.3, 3.4, G_, 'solid'); for (let q = 0; q < 5; q++) box(s * (w / 2 + .1), 5.2 + q * .44, v, .06, .09, 3.4, '#5b554d', 'solid'); box(s * (w / 2 + .03), 1, v, .08, 1.9, 2.4, '#39444a', 'dark'); }
    for (let i = 0; i < 8; i++) { const x = -w / 2 + (i + .5) * w / 8; box(x, 5, -z - .03, 3, 2.3, .08, G_, 'solid'); box(x, 1, -z - .03, 2, 1.9, .08, '#39444a', 'dark'); }
    // muka: jendela kisi di lantai atas, pintu kayu berpasangan di bawah
    for (let i = 0; i < 9; i++) { const x = (i - 4) * 4.1; box(x, 4.9, z + .04, 3.3, 2.7, .08, G_, 'solid'); for (let q = 0; q < 6; q++) box(x, 5.05 + q * .43, z + .1, 3.3, .09, .05, '#5b554d', 'solid'); } for (const x of [-8.2, -4.1, 0, 4.1, 8.2]) { box(x, .02, z + .05, 2.7, 3, .1, '#6e4a30', 'solid'); for (const s of [-1, 1]) { box(x + s * .66, .3, z + .12, 1, 2.4, .05, '#8a5f3e', 'solid'); box(x + s * .16, 1.3, z + .17, .05, .4, .05, '#c9b27a', 'chrome'); } } for (const x of [-15, 15]) box(x, .9, z + .05, 4, 2, .08, '#39444a', 'dark');
    // serambi: tiang persegi persik, pelat atap putih, segitiga rendah
    const D = 7.2; for (let i = 0; i < 6; i++) { const x = (i - 2.5) * 4.5; box(x, 0, z + D, .75, H, .75, PR, 'wall'); box(x, 0, z + D, .95, .5, .95, '#b98a68', 'wall'); solid(x, z + D, .75, .75, H); } box(0, 4.1, z + D / 2 + .4, 25.4, .5, D + 1.4, PT_, 'solid'); box(0, H, z + D / 2 + 1, 27.6, .55, D + 3.6, PT_, 'solid');
    for (let i = 0; i < 8; i++) box(0, H + .55 + i * .2, z + D / 2 + 1, 26.8 * (1 - i / 8), .2, D + 2.6, PT_, 'solid');
    { const Z = z + D + 1.2; for (const s of [-1, 1]) bar([s * 1.5, 5, Z], [0, 7.6, Z], .16, '#e2772b'); for (const s of [-1, 1]) bar([s * .8, 5, Z], [0, 6.4, Z], .12, '#e2772b'); box(0, 4.05, Z, 13.6, .8, .1, '#4a2f22', 'solid'); sign('GRAHA SANUSI HARDJADINATA', 0, 4.12, Z + .08, 13, .66, '', '#f1d9a0'); }
    // tangga hitam lebar dan bak tanaman batu kali
    for (let i = 0; i < 4; i++) box(0, 0, z + D + 1.4 + i * .42, 21, .6 - i * .15, .42, i % 2 ? '#26272a' : '#303236', 'andesite'); box(0, 0, z + D / 2 + .6, 24.6, .12, D + 1.2, '#b9b2a4', 'tile'); for (const s of [-1, 1]) { box(s * 13.6, 0, z + D + .4, 4.6, .75, 2.6, '#7d7a72', 'stone'); solid(s * 13.6, z + D + .4, 4.6, 2.6, .75); for (let i = 0; i < 4; i++) crown(s * 13.6 - 1.6 + i * 1.05, 1.05, z + D + .4, .55, i % 2 ? '#4d6d33' : '#64863f', 11, .85); }
  }) };
  // Prasasti ITB: umpak tiga undak, balok batu gelap, lempeng batu terang bertulis
  lm(-15.4, -1443.2, () => at(-15.4, -1443.2, Math.atan2(-.9, -.44), () => { for (let i = 0; i < 3; i++) box(0, i * .16, 0, 3.4 - i * .5, .16, 2 - i * .42, ['#8b8880', '#979389', '#a29e93'][i], 'andesite'); box(0, .48, 0, 2, 1.15, .62, '#3a3b3c', 'stone'); box(0, .62, .33, 1.72, .84, .07, '#d9d5c8', 'solid'); sign('INSTITUT TEKNOLOGI\nBANDUNG', 0, .78, .375, 1.5, .5, '', '#4b4842'); solid(0, 0, 3.4, 2, 1.6); }), 3);
}
