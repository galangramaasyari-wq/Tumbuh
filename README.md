# Tumbuh PAUD — Kenalan & Bermain (v10)

Website edukasi anak usia dini berbasis web (HTML, CSS, JavaScript biasa). Tanpa build step, tanpa framework.

## Yang berubah dari v9
- **Tanpa soal.** Tidak ada pilihan ganda, tidak ada jawaban salah, tidak ada tingkat "Mudah/Sedang/Mahir". Anak mengenal, mendengar, dan bermain.
- **Perkenalan diperbanyak.** Setiap kartu punya nama, contoh benda sehari-hari, fakta singkat, dan suara.
- **Level tidak dibatasi.** Semua kartu terbuka sejak awal. Angka berlanjut sampai 999.999. Puzzle hewan tetap tanpa batas level.
- **Tampilan lebih sederhana.** Tombol besar, satu kartu per layar, deretan gambar untuk pindah kartu, dan tombol "Putar Semua".
- **Maskot Tumi** menyapa di halaman utama.

## 14 Dunia
| Kelompok | Dunia |
|---|---|
| Kenalan Dasar | Warna (14 warna + Campur Warna), Bentuk (10), Besar & Kecil (9 lawan kata), Angka (tanpa batas), Huruf A–Z |
| Dunia Sekitarku | Hewan (24), Buah & Sayur (16), Kendaraan (13), Tubuhku (12), Perasaanku (8), Kebiasaan Baik (11 cerita langkah) |
| Bermain | Puzzle Potong Hewan (level tak terbatas) |
| Islami | Huruf Hijaiyah (28 huruf, 5 tanda baca, 27 suku kata), Hafalan Juz 30 + Al-Fatihah (murattal Syekh Al-Husary) |

## Bintang
Anak mendapat 1 bintang setiap mengenal kartu baru (bukan karena menjawab benar). Puzzle yang selesai juga memberi 1 bintang. Progres lama dari v8/v9 (bintang, hafalan ayat, level puzzle) otomatis terbawa.

## Cara menjalankan
- Buka `index.html` di browser, atau
- Mode offline/PWA: jalankan server lokal `python3 -m http.server 8080`, lalu buka `http://localhost:8080`.
- GitHub Pages: unggah isi folder ini ke repositori, lalu aktifkan Pages.

## Menambah materi sendiri
Semua isi kartu ada di `js/paud-konten.js`. Contoh menambah hewan: tambahkan satu baris di `HEWAN_DATA`:

```js
['Bebek', '🦆', 'Kwek... kwek...', 'Biji-bijian', 'Di kolam', 'Bebek pandai berenang.'],
// [nama, emoji, suara, makanan, tempat tinggal, fakta]
```

## Struktur berkas
- `index.html` — halaman
- `css/` — `paud-theme.css`, `paud-ui.css` (dasar), `paud-kenalan.css` (kartu v10)
- `js/paud-konten.js` — seluruh materi kartu
- `js/paud-app.js` — logika aplikasi
- `js/paud-puzzle-data.js` — gambar dan level puzzle hewan
- `js/paud-quran.js` — data surat Juz 30
- `js/paud-audio.js` — suara (pembaca teks Bahasa Indonesia + murattal)
- `sw.js`, `manifest.webmanifest` — PWA/offline

## Catatan teknis
- Suara kartu memakai pembaca teks bawaan perangkat (Bahasa Indonesia). Kualitas suara bergantung pada perangkat.
- Audio murattal dan ayat yang belum pernah dimuat butuh internet. Ayat yang sudah dimuat tersimpan di perangkat.
- Progres tersimpan di `localStorage` perangkat. Ada tombol Simpan/Pulihkan Cadangan di panel Orang Tua.
