const PAUD_CURRICULUM = {
  worlds: [
    { key: 'huruf', title: 'Dunia Huruf', icon: '🔤', desc: 'Mengenal huruf A–Z & kata awal' },
    { key: 'angka', title: 'Dunia Angka', icon: '🔢', desc: 'Berhitung benda & angka dasar' },
    { key: 'warna', title: 'Dunia Warna', icon: '🎨', desc: 'Kartu warna, kuis & campuran' },
    { key: 'bentuk', title: 'Dunia Bentuk', icon: '🔷', desc: 'Lingkaran, segitiga, persegi' },
    { key: 'hewan', title: 'Dunia Hewan', icon: '🦁', desc: 'Mengenal hewan & suaranya' },
    { key: 'hijaiyah', title: 'Huruf Hijaiyah', icon: '🕌', desc: 'Alif sampai Ya & harakat' },
    { key: 'quran', title: 'Juz 30 Ceria', icon: '📖', desc: 'Dengar & hafal surat pendek' },
    { key: 'menggambar', title: 'Studio Gambar', icon: '🖍️', desc: 'Bebas melukis & mewarnai' },
    { key: 'puzzle', title: 'Teka-Teki Puzzle', icon: '🧩', desc: 'Putar & susun keping gambar' },
    { key: 'musik', title: 'Panggung Musik', icon: '🎹', desc: 'Mainkan nada do-re-mi' }
  ],

  huruf: [
    { level: 1, title: 'Level 1 • Mengenal Huruf', prompt: 'APEL', emoji: '🍎', options: ['A', 'B', 'C'], answer: 'A' },
    { level: 2, title: 'Level 2 • Mengenal Huruf', prompt: 'BOLA', emoji: '⚽', options: ['D', 'B', 'P'], answer: 'B' },
    { level: 3, title: 'Level 3 • Mengenal Huruf', prompt: 'CICAK', emoji: '🦎', options: ['C', 'G', 'S'], answer: 'C' },
    { level: 4, title: 'Level 4 • Mengenal Huruf', prompt: 'DOMBA', emoji: '🐑', options: ['B', 'D', 'K'], answer: 'D' },
    { level: 5, title: 'Level 5 • Mengenal Huruf', prompt: 'ELANG', emoji: '🦅', options: ['A', 'I', 'E'], answer: 'E' },
    { level: 6, title: 'Level 6 • Mengenal Huruf', prompt: 'FOTO', emoji: '📷', options: ['F', 'V', 'P'], answer: 'F' },
    { level: 7, title: 'Level 7 • Mengenal Huruf', prompt: 'GAJAH', emoji: '🐘', options: ['J', 'G', 'K'], answer: 'G' },
    { level: 8, title: 'Level 8 • Mengenal Huruf', prompt: 'HARIMAU', emoji: '🐯', options: ['H', 'M', 'R'], answer: 'H' },
    { level: 9, title: 'Level 9 • Mengenal Huruf', prompt: 'IKAN', emoji: '🐟', options: ['E', 'I', 'U'], answer: 'I' },
    { level: 10, title: 'Level 10 • Mengenal Huruf', prompt: 'JERUK', emoji: '🍊', options: ['G', 'C', 'J'], answer: 'J' },
    { level: 42, title: 'Level 42 • Mengenal Huruf', prompt: 'VAS BUNGA', emoji: '🏺', options: ['C', 'V', 'N'], answer: 'V' },
    { level: 43, title: 'Level 43 • Mengenal Huruf', prompt: 'WORTEL', emoji: '🥕', options: ['L', 'W', 'S'], answer: 'W' }
  ],

  angka: [
    { level: 1, title: 'Level 1 • Hitung Benda', prompt: 'Berapa jumlah apel?', emoji: '🍎', options: ['1', '2', '3'], answer: '1' },
    { level: 2, title: 'Level 2 • Hitung Benda', prompt: 'Berapa jumlah bintang?', emoji: '⭐⭐', options: ['1', '2', '4'], answer: '2' },
    { level: 3, title: 'Level 3 • Hitung Benda', prompt: 'Berapa jumlah balon?', emoji: '🎈🎈🎈', options: ['2', '3', '5'], answer: '3' },
    { level: 4, title: 'Level 4 • Hitung Benda', prompt: 'Berapa jumlah mobil?', emoji: '🚗🚗🚗🚗', options: ['3', '4', '6'], answer: '4' },
    { level: 5, title: 'Level 5 • Hitung Benda', prompt: 'Berapa jumlah bunga?', emoji: '🌻🌻🌻🌻🌻', options: ['4', '5', '7'], answer: '5' }
  ],

  warna: {
    items: [
      { name: 'Merah', hex: '#ef4444', emoji: '🍎', desc: 'Merah seperti buah apel' },
      { name: 'Biru', hex: '#3b82f6', emoji: '🐳', desc: 'Biru seperti langit cerah' },
      { name: 'Kuning', hex: '#facc15', emoji: '🍌', desc: 'Kuning seperti buah pisang' },
      { name: 'Hijau', hex: '#22c55e', emoji: '🐸', desc: 'Hijau seperti daun segar' },
      { name: 'Oranye', hex: '#f97316', emoji: '🍊', desc: 'Oranye seperti jeruk manis' },
      { name: 'Ungu', hex: '#a855f7', emoji: '🍇', desc: 'Ungu seperti buah anggur' },
      { name: 'Merah Muda', hex: '#ec4899', emoji: '🌸', desc: 'Merah muda seperti bunga sakura' },
      { name: 'Cokelat', hex: '#92400e', emoji: '🧸', desc: 'Cokelat seperti boneka beruang' }
    ],
    levels: [
      { level: 1, title: 'Level 1 • Tebak Warna', prompt: 'Merah', color: '#ef4444', options: ['Merah', 'Biru', 'Kuning'], answer: 'Merah' },
      { level: 2, title: 'Level 2 • Tebak Warna', prompt: 'Biru', color: '#3b82f6', options: ['Hijau', 'Biru', 'Ungu'], answer: 'Biru' },
      { level: 3, title: 'Level 3 • Tebak Warna', prompt: 'Kuning', color: '#facc15', options: ['Merah', 'Oranye', 'Kuning'], answer: 'Kuning' },
      { level: 4, title: 'Level 4 • Tebak Warna', prompt: 'Hijau', color: '#22c55e', options: ['Hijau', 'Biru', 'Cokelat'], answer: 'Hijau' },
      { level: 27, title: 'Level 27 • Warna Lanjutan', prompt: 'Turkis', color: '#40e0d0', options: ['Turkis', 'Zaitun', 'Koral'], answer: 'Turkis' }
    ]
  },

  bentuk: [
    { level: 1, title: 'Level 1 • Bentuk Dasar', prompt: 'Lingkaran', emoji: '⭕', options: ['Lingkaran', 'Persegi', 'Segitiga'], answer: 'Lingkaran' },
    { level: 2, title: 'Level 2 • Bentuk Dasar', prompt: 'Segitiga', emoji: '🔺', options: ['Bintang', 'Segitiga', 'Lingkaran'], answer: 'Segitiga' },
    { level: 3, title: 'Level 3 • Bentuk Dasar', prompt: 'Persegi', emoji: '🟧', options: ['Persegi', 'Hati', 'Segitiga'], answer: 'Persegi' },
    { level: 4, title: 'Level 4 • Bentuk Dasar', prompt: 'Bintang', emoji: '⭐', options: ['Lingkaran', 'Bintang', 'Persegi'], answer: 'Bintang' }
  ],

  hewan: [
    { level: 1, title: 'Level 1 • Mengenal Hewan', prompt: 'Kucing', emoji: '🐱', soundText: 'Meong! Aku kucing yang lucu.', options: ['Kucing', 'Anjing', 'Sapi'], answer: 'Kucing' },
    { level: 2, title: 'Level 2 • Mengenal Hewan', prompt: 'Sapi', emoji: '🐮', soundText: 'Mooo! Aku sapi penghasil susu.', options: ['Kambing', 'Sapi', 'Kuda'], answer: 'Sapi' },
    { level: 3, title: 'Level 3 • Mengenal Hewan', prompt: 'Bebek', emoji: '🦆', soundText: 'Kwek kwek! Aku bebek suka berenang.', options: ['Ayam', 'Burung', 'Bebek'], answer: 'Bebek' },
    { level: 4, title: 'Level 4 • Mengenal Hewan', prompt: 'Singa', emoji: '🦁', soundText: 'Auuuuum! Aku singa raja hutan.', options: ['Singa', 'Gajah', 'Kelinci'], answer: 'Singa' }
  ],

  hijaiyah: [
    { level: 1, title: 'Level 1 • Huruf Hijaiyah', arabic: 'ا', prompt: 'Alif', options: ['Alif', 'Ba', 'Ta'], answer: 'Alif' },
    { level: 2, title: 'Level 2 • Huruf Hijaiyah', arabic: 'ب', prompt: 'Ba', options: ['Tsa', 'Ba', 'Jim'], answer: 'Ba' },
    { level: 3, title: 'Level 3 • Huruf Hijaiyah', arabic: 'ت', prompt: 'Ta', options: ['Ta', 'Nun', 'Ya'], answer: 'Ta' },
    { level: 4, title: 'Level 4 • Huruf Hijaiyah', arabic: 'ث', prompt: 'Tsa', options: ['Ba', 'Tsa', 'Syin'], answer: 'Tsa' },
    { level: 5, title: 'Level 5 • Huruf Hijaiyah', arabic: 'ج', prompt: 'Jim', options: ['Ha', 'Kha', 'Jim'], answer: 'Jim' }
  ],

  quran: [
    {
      surah: 'Al-Fatihah (Ayat 1)',
      arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      latin: 'Bismillaahir rahmaanir rahiim',
      arti: 'Dengan nama Allah Yang Maha Pengasih, Maha Penyayang.',
      audioUrl: 'https://everyayah.com/data/Alafasy_128kbps/001001.mp3'
    },
    {
      surah: 'Al-Ikhlas (Ayat 1)',
      arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
      latin: 'Qul huwallaahu ahad',
      arti: 'Katakanlah (Muhammad), Dialah Allah, Yang Maha Esa.',
      audioUrl: 'https://everyayah.com/data/Alafasy_128kbps/112001.mp3'
    },
    {
      surah: 'Al-Falaq (Ayat 1)',
      arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',
      latin: "Qul a'uudzu birabbil falaq",
      arti: 'Katakanlah, Aku berlindung kepada Tuhan yang menguasai subuh.',
      audioUrl: 'https://everyayah.com/data/Alafasy_128kbps/113001.mp3'
    },
    {
      surah: 'An-Nas (Ayat 1)',
      arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
      latin: "Qul a'uudzu birabbin naas",
      arti: 'Katakanlah, Aku berlindung kepada Tuhannya manusia.',
      audioUrl: 'https://everyayah.com/data/Alafasy_128kbps/114001.mp3'
    }
  ]
};
