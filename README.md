# Tumbuh Cilik — Game Edukasi Interaktif Anak

**Tumbuh Cilik** adalah aplikasi web edukasi anak (usia 4–9 tahun) yang terinspirasi dari mekanik terbaik game edukasi anak populer seperti *Khan Academy Kids*, *Endless Alphabet*, dan *Lightbot Jr.*

## Pilar Desain Edukasi Anak
1. **Voice-Guided Learning (Narasi Suara Otomatis)**:
   - Menggunakan *Web Speech API* (`id-ID`) untuk membacakan instruksi dan angka secara otomatis sehingga anak yang belum lancar membaca tetap dapat bermain secara mandiri.
2. **Tactile & Positive Reinforcement**:
   - Tombol besar dengan efek tekan 3D (*chunky tactile buttons*), umpan balik positif tanpa hukuman (*gentle retry*), serta sistem hadiah **Bintang** dan **Buku Stiker** yang tersimpan otomatis di `localStorage`.
3. **3 Pilar Kurikulum Terpadu**:
   - **Berhitung & Panen Kebun**: Anak menyentuh objek satu per satu (suara menghitung 1, 2, 3...) sebelum memilih angka jawaban.
   - **Cerita Sains & Alam**: Memahami hubungan sebab-akibat di alam (pertumbuhan tanaman, nektar lebah, metamorfosis kupu-kupu).
   - **Logika & Coding Cilik**: Menyusun urutan langkah (*sequencing*) dan mengenali pola warna (*pattern recognition*).

## Struktur Direktori
```text
Tumbuh-Kids-Edu-Game/
├── index.html                  # Antarmuka utama & modal Buku Stiker
├── README.md                   # Dokumentasi kurikulum & panduan teknis
├── css/
│   ├── kids-theme.css          # Palet warna cerah ramah anak & tipografi bulat
│   └── kids-ui.css             # Tata letak tombol taktil 3D, arena main, & grid stiker
├── js/
│   ├── kids-audio.js           # Narasi suara Indonesia (SpeechSynthesis) & efek nada ceria
│   ├── edu-curriculum.js       # Materi belajar Berhitung, Sains Alam, Logika, & Stiker
│   └── kids-game-engine.js     # Mesin interaksi sentuh, progres bintang, & penyimpanan lokal
└── assets/
    ├── scenes/
    │   └── kebun_belajar.svg   # Ilustrasi latar kebun belajar ceria
    └── stickers/
        └── star_sprout.svg     # Ikon vektor stiker penghargaan
```

## Cara Menjalankan
1. Ekstrak `Tumbuh-Kids-Edu-Game.zip`.
2. Buka `index.html` di browser modern (Chrome, Microsoft Edge, Safari) atau deploy ke GitHub Pages.
