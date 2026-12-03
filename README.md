# Tumbuh PAUD Ceria v9

Aplikasi edukasi anak PAUD & TK berbasis web (HTML, CSS, Vanilla JS). Tanpa build step.

## Cara menjalankan
- Buka `index.html` langsung di browser, **atau**
- Untuk mode offline/PWA (service worker), jalankan server lokal: `python3 -m http.server 8080` lalu buka `http://localhost:8080`.

## 11 Dunia Belajar
Puzzle Potong Hewan (level tanpa batas), Dunia Warna (3 mode), Bentuk, Besar & Kecil, Angka, Huruf, Puzzle Logika, Hewan, Kebiasaan Baik, Huruf Arab & Tanda Baca, serta Hafalan Juz 30 + Al-Fatihah (murattal Syekh Al-Husary).

## Yang baru di v9
**Perbaikan bug**
- `kebun_paud.svg` (latar hero) tidak ada di paket sebelumnya, kini dibuat.
- Hadiah Harian memakai tanggal lokal (sebelumnya UTC, sehingga di WIB reset terjadi pukul 07.00).
- Data kurikulum: pilihan jawaban ganda ("Y, D, Y", "Turkis, Zaitun, Turkis", "Y, C, Y"), kunci jawaban salah pada Huruf level 42 (BIOLA) dan 43 (SEMANGKA), soal yang tidak cocok dengan gambar (Singa→L, Pelangi→R, Queen→Q, Rubah Fennec→F, ikon XILOFON bertulis "xylophone"), dan soal Kanguru yang menyebut "telinga panjang".
- Tombol "Berikutnya" pada kartu warna kini membuka kuis (sebelumnya melompat level tersembunyi).
- Audio Qur'an: callback error tidak lagi terpanggil dua kali.
- Tombol suara memakai `currentTarget`; progres puzzle hewan di laporan orang tua dihitung proporsional.
- Zoom pada layar sentuh tidak lagi dikunci (aksesibilitas); font Amiri untuk teks Arab kini dimuat.

**Fitur baru**
- Confetti perayaan (menghormati pengaturan "reduce motion").
- Streak Hadiah Harian: bonus naik hingga +7 bintang untuk hari beruntun.
- Simpan/Pulihkan Cadangan progres (.json) di panel Orang Tua.
- PWA: bisa dipasang & jalan offline (kecuali audio murattal dan ayat yang belum pernah dimuat).
- Navigasi keyboard pada kartu dunia, indikator fokus, ikon aplikasi.

## Catatan teknis
Progres tersimpan di `localStorage` perangkat. Ayat surat yang datanya kosong di `paud-curriculum.js` diambil dari api.alquran.cloud lalu di-cache.
