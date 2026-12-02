const PAUD_CURRICULUM = {
  warna: {
    title: 'Dunia Warna',
    icon: '🎨',
    description: 'Kenali warna-warna cerah dan mainkan tebak warna!',
    accent: '#ef4444',
    levels: [
      { difficulty: 'easy', introOnly: true, prompt: 'Ini adalah warna Merah. Merah seperti buah apel!', swatchHex: '#ef4444', colorName: 'Merah', exampleText: 'Contoh: Apel Merah 🍎 & Stroberi 🍓', answer: 'Merah' },
      { difficulty: 'easy', introOnly: true, prompt: 'Ini adalah warna Kuning. Kuning seperti matahari dan pisang!', swatchHex: '#facc15', colorName: 'Kuning', exampleText: 'Contoh: Pisang 🍌 & Matahari ☀️', answer: 'Kuning' },
      { difficulty: 'easy', introOnly: true, prompt: 'Ini adalah warna Biru. Biru seperti langit cerah!', swatchHex: '#3b82f6', colorName: 'Biru', exampleText: 'Contoh: Langit Biru ☁️ & Ikan Paus 🐋', answer: 'Biru' },
      { difficulty: 'easy', introOnly: true, prompt: 'Ini adalah warna Hijau. Hijau seperti daun dan katak!', swatchHex: '#22c55e', colorName: 'Hijau', exampleText: 'Contoh: Daun Hijau 🍃 & Katak 🐸', answer: 'Hijau' },
      { difficulty: 'easy', introOnly: true, prompt: 'Ini adalah warna Oranye. Oranye seperti buah jeruk!', swatchHex: '#f97316', colorName: 'Oranye', exampleText: 'Contoh: Jeruk 🍊 & Wortel 🥕', answer: 'Oranye' },
      { difficulty: 'med', introOnly: true, prompt: 'Ini adalah warna Ungu. Ungu seperti buah anggur!', swatchHex: '#a855f7', colorName: 'Ungu', exampleText: 'Contoh: Anggur 🍇 & Terong 🍆', answer: 'Ungu' }
    ]
  },

  bentuk: {
    title: 'Dunia Bentuk',
    icon: '🔺',
    description: 'Kenali Lingkaran, Persegi, Segitiga, dan Bintang!',
    accent: '#0284c7',
    levels: [
      {
        difficulty: 'easy',
        prompt: 'Sentuh bentuk Lingkaran yang bulat seperti bola!',
        answer: 'Lingkaran',
        shapes: [
          { name: 'Lingkaran', color: '#ef4444' },
          { name: 'Persegi', color: '#3b82f6' },
          { name: 'Segitiga', color: '#22c55e' }
        ]
      },
      {
        difficulty: 'easy',
        prompt: 'Mana bentuk Segitiga yang punya tiga sudut?',
        answer: 'Segitiga',
        shapes: [
          { name: 'Persegi', color: '#f59e0b' },
          { name: 'Segitiga', color: '#10b981' },
          { name: 'Bintang', color: '#a855f7' }
        ]
      },
      {
        difficulty: 'med',
        prompt: 'Cari bentuk Persegi yang keempat sisinya sama panjang!',
        answer: 'Persegi',
        shapes: [
          { name: 'Lingkaran', color: '#ec4899' },
          { name: 'Bintang', color: '#eab308' },
          { name: 'Persegi', color: '#0ea5e9' }
        ]
      },
      {
        difficulty: 'med',
        prompt: 'Sentuh bentuk Bintang yang berkelip di langit malam!',
        answer: 'Bintang',
        shapes: [
          { name: 'Bintang', color: '#facc15' },
          { name: 'Segitiga', color: '#6366f1' },
          { name: 'Lingkaran', color: '#14b8a6' }
        ]
      }
    ]
  },

  ukuran: {
    title: 'Besar & Kecil',
    icon: '🐘',
    description: 'Bandingkan ukuran Besar, Sedang, dan Kecil dengan jelas!',
    accent: '#0ea5e9',
    levels: [
      {
        difficulty: 'easy',
        prompt: 'Sentuh benda yang paling BESAR!',
        answer: 'Besar',
        items: [
          { emoji: '🐘', label: 'Besar', scale: 1.55 },
          { emoji: '🐘', label: 'Sedang', scale: 1.0 },
          { emoji: '🐘', label: 'Kecil', scale: 0.62 }
        ]
      },
      {
        difficulty: 'easy',
        prompt: 'Sentuh buah yang paling KECIL!',
        answer: 'Kecil',
        items: [
          { emoji: '🍎', label: 'Besar', scale: 1.55 },
          { emoji: '🍎', label: 'Sedang', scale: 1.0 },
          { emoji: '🍎', label: 'Kecil', scale: 0.62 }
        ]
      },
      {
        difficulty: 'med',
        prompt: 'Sentuh bola yang ukurannya SEDANG!',
        answer: 'Sedang',
        items: [
          { emoji: '⚽', label: 'Kecil', scale: 0.62 },
          { emoji: '⚽', label: 'Sedang', scale: 1.0 },
          { emoji: '⚽', label: 'Besar', scale: 1.55 }
        ]
      },
      {
        difficulty: 'med',
        prompt: 'Sentuh bintang yang paling BESAR!',
        answer: 'Besar',
        items: [
          { emoji: '⭐', label: 'Sedang', scale: 1.0 },
          { emoji: '⭐', label: 'Besar', scale: 1.55 },
          { emoji: '⭐', label: 'Kecil', scale: 0.62 }
        ]
      }
    ]
  },

  angka: {
    title: 'Dunia Angka',
    icon: '🔢',
    description: 'Belajar berhitung 1 sampai 10 dengan buah ceria!',
    accent: '#16a34a',
    levels: [
      { difficulty: 'easy', prompt: 'Sentuh setiap apel untuk menghitung! Ada berapa apel?', emoji: '🍎', targetCount: 1, options: [1, 2, 3], answer: 1 },
      { difficulty: 'easy', prompt: 'Ayo hitung pisangnya! Ada berapa pisang?', emoji: '🍌', targetCount: 2, options: [1, 2, 4], answer: 2 },
      { difficulty: 'easy', prompt: 'Hitung jumlah bintangnya ya!', emoji: '⭐', targetCount: 3, options: [2, 3, 5], answer: 3 },
      { difficulty: 'med', prompt: 'Ada berapa buah stroberi di keranjang?', emoji: '🍓', targetCount: 4, options: [3, 4, 5], answer: 4 },
      { difficulty: 'med', prompt: 'Hitung semua jeruk manis ini!', emoji: '🍊', targetCount: 5, options: [4, 5, 6], answer: 5 }
    ]
  },

  huruf: {
    title: 'Dunia Huruf',
    icon: '🔤',
    description: 'Kenali huruf alfabet A sampai Z dengan kata bergambar!',
    accent: '#f59e0b',
    levels: [
      { difficulty: 'easy', prompt: 'Huruf A untuk Apel. Sentuh gambar Apel!', letter: 'A', options: ['🍎 Apel', '🍌 Pisang', '🍇 Anggur'], answer: '🍎 Apel' },
      { difficulty: 'easy', prompt: 'Huruf B untuk Bola. Mana gambar Bola?', letter: 'B', options: ['🚗 Mobil', '⚽ Bola', '🐱 Kucing'], answer: '⚽ Bola' },
      { difficulty: 'easy', prompt: 'Huruf C untuk Ceri. Sentuh buah Ceri!', letter: 'C', options: ['🍒 Ceri', '🍉 Semangka', '🦆 Bebek'], answer: '🍒 Ceri' },
      { difficulty: 'med', prompt: 'Huruf D untuk Domba. Mana gambar Domba?', letter: 'D', options: ['🦁 Singa', '🐑 Domba', '🐸 Katak'], answer: '🐑 Domba' },
      { difficulty: 'med', prompt: 'Huruf E untuk Elang. Sentuh burung Elang!', letter: 'E', options: ['🦅 Elang', '🐟 Ikan', '🐢 Kura-kura'], answer: '🦅 Elang' }
    ]
  },

  hewan: {
    title: 'Dunia Hewan',
    icon: '🦁',
    description: 'Sentuh gambar hewan untuk mendengar suara aslinya!',
    accent: '#8b5cf6',
    levels: [
      {
        difficulty: 'easy',
        animalEmoji: '🐱',
        animalName: 'Kucing',
        prompt: 'Sentuh gambar hewan ini untuk mendengar suaranya! Hewan apakah ini?',
        options: ['🐱 Kucing', '🐶 Anjing', '🦆 Bebek'],
        answer: '🐱 Kucing'
      },
      {
        difficulty: 'easy',
        animalEmoji: '🐄',
        animalName: 'Sapi',
        prompt: 'Sentuh gambar hewan penghasil susu ini! Hewan apakah ini?',
        options: ['🐐 Kambing', '🐄 Sapi', '🐓 Ayam'],
        answer: '🐄 Sapi'
      },
      {
        difficulty: 'easy',
        animalEmoji: '🦆',
        animalName: 'Bebek',
        prompt: 'Sentuh gambar hewan yang suka berenang dan berbunyi kwek-kwek!',
        options: ['🦆 Bebek', '🐱 Kucing', '🦁 Singa'],
        answer: '🦆 Bebek'
      },
      {
        difficulty: 'med',
        animalEmoji: '🐓',
        animalName: 'Ayam',
        prompt: 'Sentuh gambar hewan yang berkokok di pagi hari!',
        options: ['🐸 Katak', '🐓 Ayam', '🐄 Sapi'],
        answer: '🐓 Ayam'
      },
      {
        difficulty: 'med',
        animalEmoji: '🐸',
        animalName: 'Katak',
        prompt: 'Sentuh gambar hewan hijau yang suka melompat!',
        options: ['🐸 Katak', '🐶 Anjing', '🦆 Bebek'],
        answer: '🐸 Katak'
      },
      {
        difficulty: 'med',
        animalEmoji: '🦁',
        animalName: 'Singa',
        prompt: 'Sentuh gambar raja hutan yang mengaum gagah!',
        options: ['🐱 Kucing', '🦁 Singa', '🐐 Kambing'],
        answer: '🦁 Singa'
      }
    ]
  },

  kebiasaan: {
    title: 'Kebiasaan Baik',
    icon: '🌟',
    description: 'Belajar hidup bersih, sopan santun, dan mandiri!',
    accent: '#14b8a6',
    levels: [
      { difficulty: 'easy', prompt: 'Sebelum makan, kita harus melakukan apa?', options: ['🧼 Cuci Tangan & Berdoa', '😴 Langsung Tidur', '🏃 Lari-larian'], answer: '🧼 Cuci Tangan & Berdoa' },
      { difficulty: 'easy', prompt: 'Setelah selesai bermain, mainan sebaiknya...', options: ['🧸 Dirapikan Kembali', '🗑️ Dibuang', '🦶 Diinjak'], answer: '🧸 Dirapikan Kembali' },
      { difficulty: 'med', prompt: 'Jika diberi hadiah atau bantuan oleh teman, kita ucapkan...', options: ['🙏 Terima Kasih', '😠 Marah', '😶 Diam Saja'], answer: '🙏 Terima Kasih' },
      { difficulty: 'med', prompt: 'Sebelum tidur malam, kita menjaga kebersihan gigi dengan...', options: ['🪥 Menggosok Gigi', '🍬 Makan Permen', '📺 Menonton TV'], answer: '🪥 Menggosok Gigi' }
    ]
  },

  hijaiyah: {
    title: 'Huruf Arab & Tanda Baca',
    icon: '🕌',
    description: 'Belajar dan praktik pelafalan huruf Hijaiyah & harakat secara berurutan.',
    accent: '#4f46e5',
    levels: [
      { difficulty: 'easy', arabic: 'ا', name: 'Huruf Alif', exampleText: 'Lafalkan: A — Huruf pertama dalam Hijaiyah.' },
      { difficulty: 'easy', arabic: 'ب', name: 'Huruf Ba', exampleText: 'Lafalkan: Ba — Memiliki satu titik di bawah.' },
      { difficulty: 'easy', arabic: 'ت', name: 'Huruf Ta', exampleText: 'Lafalkan: Ta — Memiliki dua titik di atas.' },
      { difficulty: 'easy', arabic: 'ث', name: 'Huruf Tsa', exampleText: 'Lafalkan: Tsa — Memiliki tiga titik di atas.' },
      { difficulty: 'easy', arabic: 'ج', name: 'Huruf Jim', exampleText: 'Lafalkan: Jim — Satu titik di tengah.' },
      { difficulty: 'easy', arabic: 'ح', name: 'Huruf Ha', exampleText: 'Lafalkan: Ha — Bersih tanpa titik.' },
      { difficulty: 'easy', arabic: 'خ', name: 'Huruf Kho', exampleText: 'Lafalkan: Kho — Satu titik di atas.' },
      { difficulty: 'med', arabic: 'بَ', name: 'Tanda Baca Fathah ( ـَ )', exampleText: 'Garis di atas berbunyi vokal "A". Contoh: بَ dibaca "Ba".' },
      { difficulty: 'med', arabic: 'بِ', name: 'Tanda Baca Kasrah ( ـِ )', exampleText: 'Garis di bawah berbunyi vokal "I". Contoh: بِ dibaca "Bi".' },
      { difficulty: 'med', arabic: 'بُ', name: 'Tanda Baca Dhammah ( ـُ )', exampleText: 'Tanda seperti wawu kecil di atas berbunyi "U". Contoh: بُ dibaca "Bu".' },
      { difficulty: 'med', arabic: 'بًا • بٍِ • بٌ', name: 'Tanda Baca Tanwin', exampleText: 'Fathatain (ban), Kasratain (bin), Dhammatain (bun).' },
      { difficulty: 'hard', arabic: 'بْ • بَّ', name: 'Sukun & Tasydid', exampleText: 'Sukun (ـْ) mematikan huruf, Tasydid (ـّ) menggandakan bunyi huruf.' },
      { difficulty: 'hard', arabic: 'بَ تَ ثَ • بِ تِ ثِ • بُ تُ ثُ', name: 'Praktik Baca Berurutan', exampleText: 'Bacalah berurutan: Ba Ta Tsa — Bi Ti Tsi — Bu Tu Tsu.' }
    ]
  },

  juz30: {
    title: 'Hafalan Juz 30',
    icon: '📖',
    isQuran: true,
    description: 'Dengarkan dan hafalkan surat-surat pendek Juz Amma!',
    accent: '#059669',
    surahs: [
      {
        name: 'QS. Al-Fatihah',
        meaning: 'Pembukaan • 7 Ayat',
        verses: [
          { arabic: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ', translit: 'Bismillaahir rahmaanir rahiim', meaning: 'Dengan nama Allah Yang Maha Pengasih, Maha Penyayang.' },
          { arabic: 'اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَۙ', translit: 'Alhamdu lillaahi rabbil aalamiin', meaning: 'Segala puji bagi Allah, Tuhan seluruh alam.' },
          { arabic: 'الرَّحْمٰنِ الرَّحِيْمِۙ', translit: 'Ar-rahmaanir rahiim', meaning: 'Yang Maha Pengasih, Maha Penyayang.' },
          { arabic: 'مٰلِكِ يَوْمِ الدِّيْنِۗ', translit: 'Maaliki yaumid diin', meaning: 'Pemilik hari pembalasan.' }
        ]
      },
      {
        name: 'QS. Al-Ikhlas',
        meaning: 'Memurnikan Keesaan Allah • 4 Ayat',
        verses: [
          { arabic: 'قُلْ هُوَ اللّٰهُ اَحَدٌۚ', translit: 'Qul huwallaahu ahad', meaning: 'Katakanlah (Muhammad), Dialah Allah, Yang Maha Esa.' },
          { arabic: 'اَللّٰهُ الصَّمَدُۚ', translit: 'Allaahush shamad', meaning: 'Allah tempat meminta segala sesuatu.' },
          { arabic: 'لَمْ يَلِدْ وَلَمْ يُوْلَدْۙ', translit: 'Lam yalid wa lam yuulad', meaning: '(Allah) tidak beranak dan tidak pula diperanakkan.' },
          { arabic: 'وَلَمْ يَكُنْ لَّهٗ كُفُوًا اَحَدٌ', translit: 'Wa lam yakul lahuu kufuwan ahad', meaning: 'Dan tidak ada sesuatu yang setara dengan Dia.' }
        ]
      },
      {
        name: 'QS. Al-Falaq',
        meaning: 'Waktu Subuh • 5 Ayat',
        verses: [
          { arabic: 'قُلْ اَعُوْذُ بِرَبِّ الْفَلَقِۙ', translit: 'Qul auudzu birabbil falaq', meaning: 'Katakanlah, Aku berlindung kepada Tuhan yang menguasai subuh.' },
          { arabic: 'مِنْ شَرِّ مَا خَلَقَۙ', translit: 'Min syarri maa khalaq', meaning: 'Dari kejahatan (makhluk yang) Dia ciptakan.' },
          { arabic: 'وَمِنْ شَرِّ غَاسِقٍ اِذَا وَقَبَۙ', translit: 'Wa min syarri ghaasiqin idzaa waqab', meaning: 'Dan dari kejahatan malam apabila telah gelap gulita.' }
        ]
      },
      {
        name: 'QS. An-Nas',
        meaning: 'Manusia • 6 Ayat',
        verses: [
          { arabic: 'قُلْ اَعُوْذُ بِرَبِّ النَّاسِۙ', translit: 'Qul auudzu birabbin naas', meaning: 'Katakanlah, Aku berlindung kepada Tuhannya manusia.' },
          { arabic: 'مَلِكِ النَّاسِۙ', translit: 'Malikin naas', meaning: 'Raja manusia.' },
          { arabic: 'اِلٰهِ النَّاسِۙ', translit: 'Ilaahin naas', meaning: 'Sembahan manusia.' }
        ]
      }
    ]
  }
};
