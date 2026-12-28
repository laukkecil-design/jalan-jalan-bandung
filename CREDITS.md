# Sumber dan lisensi

## Aset grafis
| Aset | Pembuat | Sumber | Lisensi | Dipakai untuk |
|---|---|---|---|---|
| Table Mountain 1 (Pure Sky), HDRI 2K | Greg Zaal, suntingan langit Jarod Guest | https://polyhaven.com/a/table_mountain_1_puresky | CC0 | Langit matahari rendah, cahaya sekitar, pantulan |
| asphalt_04, tekstur | Jenelle van Heerden, Sergej Majboroda | https://polyhaven.com/a/asphalt_04 | CC0 | Aspal |
| asphalt_02, tekstur | Rob Tuytel | https://polyhaven.com/a/asphalt_02 | CC0 | Aspal |
| concrete_pavement_02, tekstur | Charlotte Baglioni | https://polyhaven.com/a/concrete_pavement_02 | CC0 | Lantai beton dan ubin |
| pavement_03, tekstur | Dario Barresi, Charlotte Baglioni | https://polyhaven.com/a/pavement_03 | CC0 | Trotoar |
| brick_pavement_02, tekstur | Charlotte Baglioni | https://polyhaven.com/a/brick_pavement_02 | CC0 | Jalan paving |
| leafy_grass, tekstur | Charlotte Baglioni | https://polyhaven.com/a/leafy_grass | CC0 | Rumput |
| dirt, tekstur | Charlotte Baglioni | https://polyhaven.com/a/dirt | CC0 | Tanah |
| painted_plaster_wall, tekstur | Amal Kumar | https://polyhaven.com/a/painted_plaster_wall | CC0 | Dinding plester |
| red_brick_03, tekstur | Rob Tuytel | https://polyhaven.com/a/red_brick_03 | CC0 | Bata |
| stone_wall, tekstur | Dario Barresi, Charlotte Baglioni | https://polyhaven.com/a/stone_wall | CC0 | Batu kali |
| roof_09, tekstur | Rob Tuytel | https://polyhaven.com/a/roof_09 | CC0 | Genteng |
| corrugated_iron_02, tekstur | Jenelle van Heerden, Sergej Majboroda | https://polyhaven.com/a/corrugated_iron_02 | CC0 | Atap seng |
| painted_metal_shutter, tekstur | Dario Barresi, Rico Cilliers, Charlotte Baglioni | https://polyhaven.com/a/painted_metal_shutter | CC0 | Pintu rolling |
| bark_willow, tekstur | Dario Barresi, Dimitrios Savva | https://polyhaven.com/a/bark_willow | CC0 | Kulit pohon |
| jacaranda_tree dan island_tree_02, gambar daun | Poly Haven | https://polyhaven.com/models | CC0 | Daun pohon, diolah menjadi `daun-data.js` |
| Tubuh, baju, rambut, kulit | Komunitas MakeHuman | https://github.com/makehumancommunity/makehuman (paket npm makehuman-data 0.0.2) | CC0 (LICENSE.ASSETS.md) | 12 jenis warga, dirakit `alat/orang.py`, disederhanakan `alat/orang.js`. Hijab, gamis, dan peci dibuat sendiri; logo di kaos dihapus |

Catatan: HDRI ini difoto saat matahari terbit. Mataharinya setinggi 13 derajat, sama seperti sore di game, dan warnanya dihangatkan. `alat/langit.py` mengecilkan bagian langitnya menjadi `langit-data.js`.

## Kode
| Pustaka | Lisensi |
|---|---|
| three.js r160 | MIT |
| meshoptimizer (hanya alat pembuat data, tidak ikut di game) | MIT |

Rumus warna AgX mengikuti versi three.js (dari Filament, Apache 2.0, dan Benjamin Wrensch, MIT).

## Data peta
- OpenStreetMap, © kontributor OpenStreetMap, ODbL
- Overture Maps (bangunan, jalan, dan penggunaan lahan untuk mengenali kompleks), ODbL
- Google Open Buildings dan Open Buildings 2.5D Temporal, CC BY 4.0
- Microsoft Building Footprints, ODbL
- Copernicus Sentinel
- Jenis lahan terbuka (sawah, ladang, kebun, rumput, halaman): © ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium, CC BY 4.0, https://esa-worldcover.org ; dipilah lagi dengan median Sentinel-2 2023-2025. Bentuk petak dan susunan tanamannya buatan sendiri.
- Terrain Tiles (AWS Open Data; SRTM dan sumber lain) untuk bentuk gunung dan ketinggian tanah Bandung utara

## Huruf
- Barlow, Barlow Condensed, Alfa Slab One: SIL Open Font License
- Yellowtail: Apache 2.0

## Trailer (tidak ikut di dalam game)
- Musik dan efek suara: dibuat dari kode (`alat/video/musik.py`).
- Narasi `kirim/Trailer-dengan-narasi.mp4`: suara Piper `id_ID-news_tts-medium` (rhasspy/piper-voices), data INDSP News TTS, lisensi CC BY-NC-SA 4.0, hanya untuk nonkomersial.
- Gerbang utama ITB (Jl. Ganesha): bentuk dibuat sendiri dengan acuan tiga foto kiriman pemain; keterangan bunga Petrea volubilis dari IDN Times (2015) dan itb.ac.id. Tidak ada foto yang disertakan di dalam game.
- Ikon kampus ITB lain (Salman, Labtek XI, Perpustakaan, Plaza Widya, Titik Gaung, Tugu Soekarno): bentuk dibuat sendiri dengan acuan foto pada artikel IDN Times "Mengumbar 8 Lokasi Ajaib dari Kampus Ganesha ITB" (2015). Tidak ada foto yang disertakan.
- Aula Barat dan Aula Timur ITB: bentuk dibuat sendiri dengan acuan dua foto pada artikel itb.ac.id "West Hall and East Hall of ITB, the Timeless Twin Building" (2013). Tidak ada foto yang disertakan.
- Semua gedung kampus ITB Ganesha: bentuk dibuat sendiri dengan acuan peta kampus resmi (itb.ac.id, map-itb-ganesha.pdf), artikel Wikipedia bahasa Indonesia "Kampus ITB Ganesha", dan foto-foto Wikimedia Commons pada artikel itu. Tidak ada foto yang disertakan di dalam game.
- 20 permainan kampus ITB: semua bentuk, lagu, dan bunyi dibuat dari kode. Bentuk pulau pada Kolam Indonesia disederhanakan sendiri dari koordinat umum. Fakta sejarah 1920 pada Mesin Waktu mengacu pada itb.ac.id/history, Good News From Indonesia (3 Juli 2020), dokumen MWA ITB "Peresmian TH Bandoeng", dan Wikipedia "Bandung Technical College".
- Keterangan kegunaan 56 tempat di ITB (`gedung-info.js`): ditulis ulang dengan kalimat sendiri. Letak dan nomor gedung dari peta resmi ITB (map-itb-ganesha.pdf, KK Inderaja dan SIG FITB ITB, foto udara Desember 2016, terbit 2017). Kegunaan dari Wikipedia bahasa Indonesia "Kampus ITB Ganesha" (CC BY-SA 4.0) dan itb.ac.id: berita 3039 (Oktagon, TVST), 3048 (Sunken Court), 5451 (Labtek III), 56529 (Labtek I), 57266 (GKU), 62709 (Labtek XV), 62869 (dua aula), halaman Sekolah Farmasi, dan situs FTMD, SITH, Teknik Fisika. Julukan tempat (Intel, Plawid, Labtek Biru, Lapmir, Lapcin, Titik Gema) dari IDN Times, Mojok, dan Kumparan. Kegunaan gedung bisa berubah sewaktu-waktu.
- Jalan Dago di sekitar ITB (`dago.js`): bentuk dibuat sendiri dengan acuan foto Wikimedia Commons: Jalan_Ir._H._Djuanda,_Bandung.jpg (RasyaAbhirama13, CC BY-SA 4.0), Car_Free_Day_di_Dago_-_panoramio.jpg (Vebra, CC BY 3.0), Angkot_Kalapa_Dago_at_Dago_Street_in_2012.jpg (Mohd Fazlin Mohd Effendy Ooi, CC BY 2.0), dan berita detik.com serta liputan6.com tentang trotoar Dago. Tidak ada foto yang disertakan di dalam game.
- Trotoar radius 3 km (`trotoar.js`): bentuk, lantai, pohon, dan lampu dibuat sendiri dengan acuan foto jalanan KartaView (kontributor KartaView, CC BY-SA 4.0, kebanyakan 2015 sampai 2020), serta foto dan keterangan di bandungdiary.id, agungsmail.wordpress.com, detik.com, kumparan.com, metrum.co.id, antaranews.com, dan metrotvnews.com. Tidak ada foto yang disertakan di dalam game. Kondisi trotoar di lapangan bisa sudah berubah.
- Trailer kampus ITB (`kirim/Trailer-ITB.mp4`): direkam langsung dari game. Musik dan efek suara dari kode (`alat/video/musik-itb.py`), narasi Piper `id_ID-news_tts-medium` (INDSP News TTS, CC BY-NC-SA 4.0, hanya untuk nonkomersial).
- Tujuh kecamatan di selatan dan timur (`kawasan7.js`): bentuk, pohon, tiang, median, dan permukaan jalan dibuat sendiri dengan acuan foto jalanan KartaView (kontributor KartaView, CC BY-SA 4.0, 2015 sampai 2024). Tidak ada foto yang disertakan.
- Seluruh 30 kecamatan (`kawasan3.js`, `kawasan7.js`, `kawasan20.js`, `pinggiran.js`, `pagar-reklame.js`): jalan, pohon, kabel, emper, pagar, dan muka gedung dibuat sendiri dengan acuan foto jalanan KartaView (kontributor KartaView, CC BY-SA 4.0, 2015 sampai 2024), foto gedung di KF Map (kfmap.asia) dan serbabandung.com, serta detikJabar. Gedung yang tidak ditemukan foto bebasnya memakai bentuk wajar untuk jenisnya (pabrik, kampus, kantor, toserba), dengan nama asli dari data peta. Isi iklan pada papan reklame adalah rekaan.
- Taman kota dan parkiran (`taman-rancang.js`, `parkir-taman.js`): letak dan luas taman dari OpenStreetMap (ODbL). Suasana Alun-alun Bandung, Taman Superhero, Taman Foto, Taman Inklusi, dan Taman Tongkeng mengacu pada foto di detikJabar. Susunan jalur dan bangku di taman yang tidak ada fotonya, serta petak parkir di halaman gedung, adalah taksiran.
- ITB menurut keadaan 2026 (`itb-baru.js`, `itb-2026.js`): bentuk dibuat sendiri. Acuan: foto udara dan peta resmi ITB; itb.ac.id "Mengenal Monumen Perjuangan Warga Ganesa 10" (monumen karya Budiono Kuswa), "Labtek XV dan Ruang Inspirasi Alumni", berita Tugu Soekarno, Labtek XVII; detikJabar, Liputan6, TelusuRI, dan Tribun Jabar tentang Museum ITB; potongan gambar video YouTube "KAMPUS ITB" (AQlhW7Rpwxs), "Taman Ganesha ITB walking tour" (iAU6zEUG2EI), dan sebelas video lain. Tidak ada foto atau video yang disertakan. Game ini buatan penggemar, bukan produk resmi ITB.
- Ikon aplikasi: gambar kiriman pemain.

- Riung Bandung, Nuansa Mas, Situsari, dan Jalan Buah Batu (`riung.js`, `situsari.js`, `selatan.js`): bentuk dibuat sendiri. Acuan: letak portal, pos, dan gerbang dari OpenStreetMap (ODbL); cuplikan video warga di YouTube (hanya dilihat, tidak disalin); berita penurunan kabel udara Jl. Buah Batu (Jabar Ekspres, Merdeka.com).
- Pencocokan rumah dan lahan seluruh kota (`selatan-data.js`): Overture Maps (ODbL) dan kehijauan dari Contains modified Copernicus Sentinel-2 data 2023-2025.
- Perbandingan 399 tempat wisata, kuliner, taman, kampus, dan sekolah (`uji/`): foto jalanan KartaView (kontributor KartaView, CC BY-SA 4.0) hanya dilihat sebagai pembanding, tidak dimasukkan ke game. Letak, lebar, dan arah jalan: OpenStreetMap lewat Overture Maps (ODbL). Tinggi gedung: Google Open Buildings 2.5D Temporal (CC BY 4.0).
- Gang seluruh kota (`gang-data.js`, `gang.js`): letak gang dari OpenStreetMap lewat Overture Maps (ODbL). Bentuk tembok, papan toko (`muka.js`), dan tempat khusus (`tempat-foto.js`) dibuat sendiri dengan acuan foto jalanan KartaView (kontributor KartaView, CC BY-SA 4.0), hanya dilihat.
- Lorong kendaraan, jalur setapak, dan permukaan jalan (`lorong-data.js`, `gang-data.js`, `permukaan-data.js`): OpenStreetMap lewat Overture Maps (ODbL). Muka jalan dan tembok (`tempat-foto2.js`) dibuat sendiri dengan acuan foto jalanan KartaView (kontributor KartaView, CC BY-SA 4.0), hanya dilihat. Kiara Artha Park, Alun-alun Cicendo, Upside Down World, dan Tsukamie (`tempat-riset.js`) dibuat sendiri dari keterangan tertulis, jadi tata letaknya perkiraan. Letak Tugu Maung menurut berita detikcom. Daftar sumber: `uji/sumber-acuan.csv`.

- Jalan layang Laswi, Bandung Creative Hub, Taman Pramuka, Hotel Horison, ISBI, Bank Muamalat, PT Len, Lapangan Bali (`flyover-laswi.js`, `tempat-des28.js`, `lapbali.js`): bentuk dibuat sendiri. Foto berita dan cuplikan video hanya dilihat, tidak disalin. Muka Bank Muamalat dan PT Len: perkiraan.
- Nama toko tambahan (`nama-nyata.js`): Overture Maps Places (CDLA Permissive 2.0).

- Larangan belok, lebar, dan bentuk simpang (`belok-data.js`, `pulau-simpang.js`, `map.js`): OpenStreetMap lewat Overture Maps (ODbL). Hiasan simpang, SPBU, dan toko Riung (`simpang-hias.js`): dibuat sendiri dengan acuan foto KartaView (kontributor KartaView, CC BY-SA 4.0), tidak ada foto yang disertakan.
- Trayek angkot, Trans Metro Bandung, Metro Jabar Trans, dan rencana BRT (`trayek.js`, `rute.js`): disusun sendiri menurut daftar jalan di infobdg.com, Wikipedia bahasa Indonesia, IDN Times, Moovit, dan detikJabar.
- Letak dan ukuran papan reklame besar (`reklame-nyata.js`): dicatat dari pengamatan foto jalanan KartaView (kontributor KartaView, CC BY-SA 4.0). Fotonya tidak dimasukkan; gambar iklan, bando, dan mural Antapani dibuat sendiri. Nama usaha di papan kecil: Overture Maps.
- Avatar pemain (`avatar-glb.js`): model 3D dan teksturnya diberikan oleh pemilik game.
- Huruf aksara Sunda: Noto Sans Sundanese, SIL Open Font License 1.1
