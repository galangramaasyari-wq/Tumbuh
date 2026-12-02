TUMBUH — The Little World Adventure
1. Deskripsi Game
TUMBUH — The Little World Adventure adalah game petualangan edukasi 2D berbasis web yang dirancang khusus untuk anak usia 6–12 tahun. Dalam game ini, anak berperan sebagai petualang cilik yang menjelajahi enam wilayah belajar, membantu warga desa, menyelesaikan tantangan interaktif, dan membangun fasilitas desa seperti Rumah, Kebun, Perpustakaan, dan Laboratorium Alam.
Game ini dibangun menggunakan HTML5, CSS3, dan Vanilla JavaScript (ES6 Modules) tanpa ketergantungan framework berat, tanpa iklan, tanpa pembelian dalam aplikasi, dan tanpa pelacakan data pribadi anak.
---
2. Tujuan Pendidikan
TUMBUH mendukung 10 pilar pembelajaran anak secara menyenangkan:
Literasi dan Bahasa (membaca pemahaman, menyusun kalimat efektif, kosakata bahasa Indonesia & Inggris).
Matematika dan Numerasi (penjumlahan, pengurangan, perkalian, pembagian, satuan ukur, keliling, luas, dan pecahan).
Logika dan Pemecahan Masalah (pola bilangan, urutan langkah/algoritma, penalaran deduktif, memori visual).
Sains dan Pengetahuan Alam (kebutuhan makhluk hidup, perubahan wujud, siklus air, fotosintesis, energi terbarukan).
Literasi Keuangan (kebutuhan vs keinginan, uang saku, menabung, anggaran belanja, dan modal usaha sederhana).
Kemandirian dan Life Skills (merapikan tempat tidur, memilah sampah, manajemen waktu).
Kreativitas dan Imajinasi (pembangunan desa dan eksplorasi eksperimen).
Empati, Komunikasi, dan Keterampilan Sosial (pengenalan emosi, komunikasi santun/asertif, resolusi konflik).
Kesehatan dan Kebiasaan Positif (cuci tangan, gizi seimbang, keselamatan jalan, P3K dasar).
Berpikir Kritis dan Pengambilan Keputusan (keamanan digital, kewaspadaan tawaran tidak wajar, keselamatan tim).
---
3. Fitur Utama
Pembuatan Karakter Ramah Anak: Pilih nama panggilan, avatar sahabat (Raka, Sari, Bima, Nadia), aksesori, serta kelompok usia (6–8, 9–10, dan 11–12 tahun).
6 Wilayah Petualangan: Desa Kehidupan, Kerajaan Pengetahuan, Hutan Penemuan, Kota Perdagangan, Pulau Persahabatan, dan Pegunungan Keberanian.
72 Misi Edukatif Terstruktur: Konten dibedakan per kelompok usia dengan 8 jenis mini-game interaktif (Pilihan Ganda, Input Matematika, Mencocokkan Pasangan, Susun Kalimat, Urutan/Drag-and-Drop, Kartu Memori, Simulasi Anggaran, dan Tantangan Dunia Nyata/Offline Challenge).
Pembangunan Desa & Tas Koleksi: Kumpulkan Kayu, Batu, Benih, dan Kristal untuk membangun Perpustakaan, Kebun, Laboratorium, dan Taman Desa.
Buku Pengetahuan (Ensiklopedia Mini): Merangkum setiap penjelasan dari misi yang telah diselesaikan anak.
Dashboard Orang Tua dengan Gerbang Verifikasi: Memantau waktu bermain, riwayat belajar, kategori yang perlu latihan, serta fitur Export/Import Backup JSON.
Penyimpanan Lokal IndexedDB: Progres tersimpan otomatis di browser perangkat tanpa memerlukan akun atau koneksi cloud.
---
4. Struktur Folder
```text
TUMBUH/
├── index.html
├── README.md
├── .gitignore
├── assets/
│   ├── images/          # Logo utama TUMBUH
│   ├── characters/      # Ilustrasi vektor karakter anak
│   ├── backgrounds/     # Ilustrasi 6 wilayah petualangan
│   ├── icons/           # Ikon statistik, mata uang, dan bahan
│   ├── items/           # Ilustrasi bangunan desa
│   └── audio/           # Dokumentasi synthesizer Web Audio lokal
├── css/
│   ├── style.css        # Tema warna, tipografi, dan komponen dasar
│   ├── game.css         # Tampilan peta dunia, mini-game, dan desa
│   └── responsive.css   # Penyesuaian layar desktop, tablet, dan HP
├── js/
│   ├── main.js          # Titik masuk aplikasi & pemuat data JSON
│   ├── game.js          # Pengelola status utama permainan
│   ├── player.js        # Profil karakter, level, XP, dan statistik latihan
│   ├── missions.js      # Filter misi & pembelajaran adaptif
│   ├── learning.js      # Mesin 8 jenis mini-game interaktif
│   ├── rewards.js       # Pemberian bintang, XP, dan bahan bangunan
│   ├── world.js         # Data bangunan desa & progres wilayah
│   ├── inventory.js     # Pengelolaan bahan dan kartu pengetahuan
│   ├── achievements.js  # Sistem lencana pencapaian
│   ├── database.js      # Penyimpanan IndexedDB + fallback + backup JSON
│   ├── settings.js      # Pengaturan suara, aksesibilitas, & batas waktu
│   └── ui.js            # Antarmuka seluruh 12 layar permainan
└── data/
    ├── worlds.json      # Data 6 wilayah petualangan
    ├── missions.json    # 72 misi pembelajaran terstruktur per usia
    ├── questions.json   # Bank penjelasan untuk Buku Pengetahuan
    ├── items.json       # Katalog bahan bangunan dan kartu koleksi
    └── achievements.json# Daftar lencana pencapaian
```
---
5. Cara Menjalankan Game
Cara 1: Melalui GitHub Pages (Paling Direkomendasikan)
Buka tautan GitHub Pages repositori Anda di browser HP, tablet, atau laptop. Game langsung siap dimainkan.
Cara 2: Di Komputer Lokal
Karena game menggunakan modul JavaScript (`type="module"`) dan memuat data dari folder `data/*.json`, jalankan menggunakan server lokal sederhana:
Menggunakan VS Code: Klik kanan `index.html` lalu pilih Open with Live Server.
Menggunakan Python: Buka terminal di dalam folder `TUMBUH` lalu jalankan:
```bash
  python -m http.server 8080
  ```
Lalu buka `http://localhost:8080` di browser.
---
6. Cara Mengedit Konten Pembelajaran
Semua materi misi tersimpan rapi di file `data/missions.json`. Anda dapat membuka file tersebut menggunakan Notepad, VS Code, atau editor teks apa pun untuk mengubah cerita, pertanyaan, pilihan jawaban, atau penjelasan pembahasan.
---
7. Cara Menambahkan Misi Baru
Buka file `data/missions.json`.
Salin salah satu objek misi yang sudah ada (misalnya `"id": "math_01"`).
Tempel di bagian akhir daftar (sebelum tanda `]`) dan pastikan dipisahkan tanda koma `,`.
Ubah `id` menjadi unik (misalnya `"math_13"`), pilih `worldId`, `category`, `ageGroup` (`"6-8"`, `"9-10"`, atau `"11-12"`), `miniGameType`, isi `challenge`, dan tulis `explanation`.
Tambahkan juga ringkasan penjelasannya ke `data/questions.json` agar muncul di Buku Pengetahuan.
---
8. Cara Menambahkan Aset Visual Baru
Simpan gambar baru (disarankan format `.svg` atau `.png` ringan) ke folder yang sesuai di dalam `assets/` (misalnya `assets/characters/` atau `assets/items/`).
Gunakan path relatif seperti `./assets/items/nama-file.svg` pada file JSON atau kode tampilan.
---
9. Cara Backup dan Restore Progres
Data permainan disimpan secara lokal di browser perangkat menggunakan IndexedDB (data tidak otomatis tersinkronisasi antarperangkat berbeda).
Backup: Buka menu Orang Tua -> selesaikan verifikasi perkalian -> klik Export Backup JSON untuk mengunduh file cadangan `.json`.
Restore: Di menu Orang Tua, klik Import Backup JSON dan pilih file cadangan yang pernah disimpan.
---
10. Cara Mengunggah ke GitHub
Buat akun gratis di github.com lalu login.
Klik tombol + di pojok kanan atas -> pilih New repository.
Beri nama repositori (misalnya `tumbuh-edu-game`), pilih Public, lalu klik Create repository.
Klik uploading an existing file, seret seluruh isi folder `TUMBUH` (pastikan `index.html`, `css/`, `js/`, `data/`, `assets/`, `README.md`, dan `.gitignore` ikut terunggah), lalu klik Commit changes.
---
11. Cara Mengaktifkan GitHub Pages
Buka repositori Anda di GitHub, lalu klik tab Settings.
Di menu sebelah kiri, klik Pages.
Pada bagian Build and deployment -> Source, pilih Deploy from a branch.
Pada bagian Branch, pilih `main` dan folder `/ (root)`, lalu klik Save.
Tunggu sekitar 1–2 menit, lalu segarkan halaman. Tautan website game Anda akan muncul di bagian atas halaman Pages.
---
12. Troubleshooting (Pemecahan Masalah)
Halaman hanya menampilkan pesan "Memuat dunia petualangan TUMBUH...": Pastikan Anda membuka game melalui server lokal (`Live Server` / `http.server`) atau GitHub Pages, bukan klik ganda `file://` secara langsung, karena kebijakan keamanan browser memblokir `fetch()` JSON pada protokol `file://`.
Suara tidak terdengar: Klik salah satu tombol di layar terlebih dahulu karena browser modern mewajibkan interaksi klik pengguna sebelum mengaktifkan Web Audio, dan pastikan pengaturan Efek Suara (SFX) dalam keadaan aktif.
Gambar tidak muncul: Pastikan struktur folder `assets/` tidak berubah nama dan menggunakan huruf kecil sesuai standar Linux/GitHub Pages.
---
13. Daftar Keterbatasan
Penyimpanan progres bersifat lokal per browser/perangkat menggunakan IndexedDB; sinkronisasi cloud lintas perangkat belum tersedia pada versi ini.
Audio menggunakan synthesizer Web Audio API ringan agar ukuran proyek sangat kecil tanpa ketergantungan file musik eksternal.
Verifikasi orang tua menggunakan soal perkalian dasar sebagai pengaman akses antarmuka agar tidak terbuka secara tidak sengaja oleh anak.
---
14. Roadmap Pengembangan
Penambahan mode cerita bersambung (Story Chapters) dengan ilustrasi adegan penuh.
Penambahan dukungan dwibahasa (Indonesia – Inggris) penuh pada seluruh antarmuka menu.
Paket soal tambahan untuk topik literasi sains lingkungan dan literasi digital lanjutan.
