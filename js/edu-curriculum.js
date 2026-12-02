const EDU_CURRICULUM = {
  "counting": {
    "title": "Matematika & Berhitung",
    "badge": "🍎 Matematika",
    "emoji": "🍎",
    "colorClass": "green",
    "desc": "20 Level: Membilang 1–10, bentuk geometri, jam, nilai mata uang, perkalian, & pecahan.",
    "stickerId": "petani_cilik",
    "levels": [
      {
        "ageGroup": "4-5",
        "type": "count",
        "prompt": "Sentuh setiap apel merah satu per satu untuk menghitungnya! Ada berapa apel di kebun?",
        "itemEmoji": "🍎",
        "count": 3,
        "options": [
          2,
          3,
          4
        ],
        "answer": 3,
        "successMsg": "Hebat! Ada 3 apel merah yang segar!",
        "funFact": "Apel kaya akan vitamin dan serat yang membuat tubuh anak kuat dan sehat."
      },
      {
        "ageGroup": "4-5",
        "type": "count",
        "prompt": "Hitung jumlah wortel oranye yang dipanen kelinci! Sentuh setiap wortelnya ya.",
        "itemEmoji": "🥕",
        "count": 5,
        "options": [
          4,
          5,
          6
        ],
        "answer": 5,
        "successMsg": "Pintar sekali! Semuanya ada 5 wortel!",
        "funFact": "Wortel mengandung vitamin A yang sangat baik untuk kesehatan mata kita."
      },
      {
        "ageGroup": "4-5",
        "type": "count",
        "prompt": "Bintang malam bersinar terang! Ayo hitung ada berapa bintang di langit?",
        "itemEmoji": "⭐",
        "count": 7,
        "options": [
          6,
          7,
          8
        ],
        "answer": 7,
        "successMsg": "Cerdas! Kamu berhasil menghitung 7 bintang!",
        "funFact": "Bintang terlihat kecil karena jaraknya sangat jauh dari planet Bumi."
      },
      {
        "ageGroup": "4-5",
        "type": "count",
        "prompt": "Ikan-ikan kecil berenang di kolam! Sentuh dan hitung ada berapa ikan semuanya?",
        "itemEmoji": "🐠",
        "count": 9,
        "options": [
          8,
          9,
          10
        ],
        "answer": 9,
        "successMsg": "Luar biasa! Ada 9 ikan berenang riang!",
        "funFact": "Ikan bernapas di dalam air menggunakan insang di sisi kepalanya."
      },
      {
        "ageGroup": "4-5",
        "type": "count",
        "prompt": "Sepuluh jari tangan kita siap berhitung! Sentuh semua kepik lucu di daun ini.",
        "itemEmoji": "🐞",
        "count": 10,
        "options": [
          8,
          9,
          10
        ],
        "answer": 10,
        "successMsg": "Sempurna! Ada 10 kepik kecil di atas daun!",
        "funFact": "Kepik membantu petani karena memakan kutu daun yang merusak tanaman."
      },
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Bentuk geometri manakah yang memiliki 3 sisi dan 3 sudut runcing seperti potongan pizza?",
        "visual": "🔺  vs  🟦  vs  🔴",
        "options": [
          {
            "label": "🔺 Segitiga",
            "value": "segitiga"
          },
          {
            "label": "🟦 Persegi",
            "value": "persegi"
          },
          {
            "label": "🔴 Lingkaran",
            "value": "lingkaran"
          }
        ],
        "answer": "segitiga",
        "successMsg": "Betul! Segitiga memiliki 3 sisi dan 3 sudut!",
        "funFact": "Atap rumah sering dibuat berbentuk segitiga agar air hujan mudah mengalir turun."
      },
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Bandingkan ukuran dua hewan ini! Hewan manakah yang tubuhnya LEBIH BESAR?",
        "visual": "🐘 Gajah   vs   🐁 Tikus",
        "options": [
          {
            "label": "🐘 Gajah",
            "value": "gajah"
          },
          {
            "label": "🐁 Tikus",
            "value": "tikus"
          },
          {
            "label": "⚖️ Sama Besar",
            "value": "sama"
          }
        ],
        "answer": "gajah",
        "successMsg": "Pintar! Gajah jauh lebih besar daripada tikus!",
        "funFact": "Gajah adalah hewan darat terbesar di dunia dan menggunakan belalainya untuk minum."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Bandingkan dua kelompok buah ini! Mana yang jumlahnya LEBIH BANYAK?",
        "visual": "🍓🍓🍓🍓  vs  🍌🍌🍌🍌🍌🍌",
        "options": [
          {
            "label": "🍓 4 Stroberi",
            "value": "stroberi"
          },
          {
            "label": "🍌 6 Pisang",
            "value": "pisang"
          },
          {
            "label": "⚖️ Sama Banyak",
            "value": "sama"
          }
        ],
        "answer": "pisang",
        "successMsg": "Tepat sekali! 6 pisang lebih banyak daripada 4 stroberi!",
        "funFact": "Membandingkan jumlah benda melatih kemampuan logika matematika dasar."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Di keranjang ada 3 jeruk, lalu Ibu menambahkan 2 jeruk lagi. Berapa jumlah jeruk sekarang?",
        "visual": "🍊🍊🍊  +  🍊🍊  =  ❓",
        "options": [
          {
            "label": "4 Jeruk",
            "value": "4"
          },
          {
            "label": "5 Jeruk",
            "value": "5"
          },
          {
            "label": "6 Jeruk",
            "value": "6"
          }
        ],
        "answer": "5",
        "successMsg": "Hebat! 3 ditambah 2 sama dengan 5 jeruk!",
        "funFact": "Penjumlahan artinya menggabungkan dua kelompok benda menjadi satu kelompok lebih besar."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Ada 6 kue donat di piring, lalu 2 donat dimakan adik. Berapa sisa donat sekarang?",
        "visual": "🍩🍩🍩🍩🍩🍩  −  🍩🍩  =  ❓",
        "options": [
          {
            "label": "3 Donat",
            "value": "3"
          },
          {
            "label": "4 Donat",
            "value": "4"
          },
          {
            "label": "5 Donat",
            "value": "5"
          }
        ],
        "answer": "4",
        "successMsg": "Pintar! 6 dikurangi 2 sisanya adalah 4 donat!",
        "funFact": "Pengurangan berarti mengambil sebagian benda dari kelompok semula."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Lengkapi lompatan bilangan kelipatan 2 berikut ini: 2, 4, 6, ...",
        "visual": "🐰 2  ➔  4  ➔  6  ➔  ❓",
        "options": [
          {
            "label": "7",
            "value": "7"
          },
          {
            "label": "8",
            "value": "8"
          },
          {
            "label": "10",
            "value": "10"
          }
        ],
        "answer": "8",
        "successMsg": "Keren! Setiap lompatan bertambah 2, jadi setelah 6 adalah 8!",
        "funFact": "Membilang loncat membantu anak lebih cepat memahami perkalian di sekolah dasar."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Pada bilangan 27, angka 2 menempati nilai tempat...",
        "visual": "🔢  27  =  20 + 7",
        "options": [
          {
            "label": "Puluhan (20)",
            "value": "puluhan"
          },
          {
            "label": "Satuan (2)",
            "value": "satuan"
          },
          {
            "label": "Ratusan (200)",
            "value": "ratusan"
          }
        ],
        "answer": "puluhan",
        "successMsg": "Cerdas! Pada bilangan 27, angka 2 bernilai 20 (puluhan) dan angka 7 bernilai satuan!",
        "funFact": "Memahami puluhan dan satuan memudahkan penjumlahan bilangan dua angka."
      },
      {
        "ageGroup": "6-7",
        "type": "match",
        "prompt": "Pasangkan setiap soal penjumlahan di kiri dengan hasil yang benar di kanan!",
        "pairs": [
          {
            "left": "2 + 3",
            "right": "5"
          },
          {
            "left": "4 + 4",
            "right": "8"
          },
          {
            "left": "6 + 4",
            "right": "10"
          }
        ],
        "successMsg": "Hebat! Semua pasangan penjumlahan cocok dengan tepat!",
        "funFact": "Pasangan bilangan yang berjumlah 10 disebut 'Sahabat 10' dan sangat berguna saat berhitung cepat."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Jarum pendek jam menunjuk angka 3, dan jarum panjang menunjuk angka 12. Pukul berapakah itu?",
        "visual": "🕒 Jarum Pendek: 3 | Jarum Panjang: 12",
        "options": [
          {
            "label": "Pukul 03.00",
            "value": "3"
          },
          {
            "label": "Pukul 12.00",
            "value": "12"
          },
          {
            "label": "Pukul 06.00",
            "value": "6"
          }
        ],
        "answer": "3",
        "successMsg": "Tepat sekali! Jika jarum panjang di angka 12, kita membaca angka pada jarum pendek: Pukul 03.00!",
        "funFact": "Satu hari penuh terdiri dari 24 jam: 12 jam siang dan 12 jam malam."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Ada 3 keranjang buah. Setiap keranjang berisi 4 apel. Berapa jumlah seluruh apel?",
        "visual": "🧺(🍎🍎🍎🍎)  ×  3 Keranjang  =  ❓",
        "options": [
          {
            "label": "7 Apel",
            "value": "7"
          },
          {
            "label": "10 Apel",
            "value": "10"
          },
          {
            "label": "12 Apel",
            "value": "12"
          }
        ],
        "answer": "12",
        "successMsg": "Luar biasa! 3 × 4 = 12 apel semuanya!",
        "funFact": "Perkalian adalah penjumlahan berulang: 4 + 4 + 4 = 12."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Sebuah pizza dipotong menjadi 4 bagian sama besar. Jika kamu makan 1 potong, berapa pecahannya?",
        "visual": "🍕 (1 potong dari 4 bagian sama besar)",
        "options": [
          {
            "label": "1/2 (Setengah)",
            "value": "1/2"
          },
          {
            "label": "1/4 (Seperempat)",
            "value": "1/4"
          },
          {
            "label": "3/4 (Tiga perempat)",
            "value": "3/4"
          }
        ],
        "answer": "1/4",
        "successMsg": "Sempurna! 1 bagian dari 4 potongan sama besar disebut 1/4 atau seperempat!",
        "funFact": "Pecahan menunjukkan bagian dari keseluruhan yang dibagi sama rata."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Ibu memiliki 15 permen dan ingin membaginya sama rata kepada 3 anak. Berapa permen didapat tiap anak?",
        "visual": "🍬 (15 Permen)  ÷  👧👦👧 (3 Anak)  =  ❓",
        "options": [
          {
            "label": "4 Permen",
            "value": "4"
          },
          {
            "label": "5 Permen",
            "value": "5"
          },
          {
            "label": "6 Permen",
            "value": "6"
          }
        ],
        "answer": "5",
        "successMsg": "Hebat! 15 dibagi 3 sama dengan 5 permen untuk setiap anak!",
        "funFact": "Pembagian adalah kebalikan dari perkalian: karena 3 × 5 = 15, maka 15 ÷ 3 = 5."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Harga buku tulis Rp3.000 dan pensil Rp2.000. Jika membayar dengan uang Rp5.000, apakah uangnya pas?",
        "visual": "📓 Rp3.000 + ✏️ Rp2.000 = 💵 Rp5.000",
        "options": [
          {
            "label": "✅ Ya, pas Rp5.000",
            "value": "pas"
          },
          {
            "label": "❌ Kurang Rp1.000",
            "value": "kurang"
          },
          {
            "label": "💰 Sisa Rp2.000",
            "value": "sisa"
          }
        ],
        "answer": "pas",
        "successMsg": "Pintar mengelola uang! 3.000 + 2.000 = 5.000, jadi uangnya pas!",
        "funFact": "Mata uang resmi negara Indonesia adalah Rupiah (Rp)."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Sebuah taman berbentuk persegi memiliki panjang sisi 5 meter. Berapa keliling taman tersebut?",
        "visual": "🟩 Sisi = 5 m (4 sisi sama panjang)",
        "options": [
          {
            "label": "15 meter",
            "value": "15"
          },
          {
            "label": "20 meter",
            "value": "20"
          },
          {
            "label": "25 meter",
            "value": "25"
          }
        ],
        "answer": "20",
        "successMsg": "Cerdas! Keliling persegi = 4 × 5 meter = 20 meter!",
        "funFact": "Keliling adalah jumlah panjang seluruh sisi yang mengelilingi suatu bangun datar."
      },
      {
        "ageGroup": "8-9",
        "type": "match",
        "prompt": "Pasangkan perkalian di sebelah kiri dengan hasil yang tepat di sebelah kanan!",
        "pairs": [
          {
            "left": "2 × 6",
            "right": "12"
          },
          {
            "left": "3 × 5",
            "right": "15"
          },
          {
            "left": "4 × 5",
            "right": "20"
          }
        ],
        "successMsg": "Luar biasa! Kamu telah menuntaskan seluruh 20 level Dunia Matematika!",
        "funFact": "Menguasai perkalian dasar 1–10 menjadi kunci sukses belajar matematika di tingkat berikutnya."
      }
    ]
  },
  "literacy": {
    "title": "Bahasa & Literasi",
    "badge": "🔤 Bahasa",
    "emoji": "🔤",
    "colorClass": "pink",
    "desc": "20 Level: Fonik huruf awal, rangkai suku kata, antonim, sinonim, tanda baca, & kalimat santun.",
    "stickerId": "bintang_bahasa",
    "levels": [
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Perhatikan gambar hewan ini! Apa huruf pertama dari kata A-Y-A-M?",
        "visual": "🐔  _ - Y - A - M",
        "options": [
          {
            "label": "Huruf A",
            "value": "A"
          },
          {
            "label": "Huruf B",
            "value": "B"
          },
          {
            "label": "Huruf O",
            "value": "O"
          }
        ],
        "answer": "A",
        "successMsg": "Betul! A-Y-A-M diawali dengan huruf vokal A!",
        "funFact": "Huruf vokal dalam bahasa Indonesia ada lima: A, I, U, E, dan O."
      },
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Hewan ini suka makan pisang dan memanjat pohon. Apa huruf pertama dari kata M-O-N-Y-E-T?",
        "visual": "🐒  _ - O - N - Y - E - T",
        "options": [
          {
            "label": "Huruf K",
            "value": "K"
          },
          {
            "label": "Huruf M",
            "value": "M"
          },
          {
            "label": "Huruf S",
            "value": "S"
          }
        ],
        "answer": "M",
        "successMsg": "Hebat! M untuk Monyet!",
        "funFact": "Monyet menggunakan ekornya yang panjang untuk menjaga keseimbangan saat melompat di dahan."
      },
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Benda bulat yang dipakai bermain sepak bola. Apa huruf pertama dari kata B-O-L-A?",
        "visual": "⚽  _ - O - L - A",
        "options": [
          {
            "label": "Huruf B",
            "value": "B"
          },
          {
            "label": "Huruf D",
            "value": "D"
          },
          {
            "label": "Huruf P",
            "value": "P"
          }
        ],
        "answer": "B",
        "successMsg": "Pintar! B untuk Bola!",
        "funFact": "Bermain lempar tangkap bola melatih koordinasi mata dan tangan anak."
      },
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Hewan berbelalai panjang dan bertelinga lebar. Apa huruf pertama dari kata G-A-J-A-H?",
        "visual": "🐘  _ - A - J - A - H",
        "options": [
          {
            "label": "Huruf G",
            "value": "G"
          },
          {
            "label": "Huruf C",
            "value": "C"
          },
          {
            "label": "Huruf J",
            "value": "J"
          }
        ],
        "answer": "G",
        "successMsg": "Tepat! G untuk Gajah!",
        "funFact": "Belalai gajah memiliki lebih dari 40.000 otot yang membuatnya sangat kuat sekaligus lentur."
      },
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Benda yang bersinar hangat di langit pada siang hari. Apa huruf pertama dari kata M-A-T-A-H-A-R-I?",
        "visual": "☀️  _ - A - T - A - H - A - R - I",
        "options": [
          {
            "label": "Huruf M",
            "value": "M"
          },
          {
            "label": "Huruf B",
            "value": "B"
          },
          {
            "label": "Huruf L",
            "value": "L"
          }
        ],
        "answer": "M",
        "successMsg": "Hebat! M untuk Matahari!",
        "funFact": "Cahaya matahari pagi membantu tubuh menghasilkan vitamin D untuk tulang yang kuat."
      },
      {
        "ageGroup": "4-5",
        "type": "match",
        "prompt": "Pasangkan setiap hewan dengan huruf awal namanya yang tepat!",
        "pairs": [
          {
            "left": "🐟 Ikan",
            "right": "Huruf I"
          },
          {
            "left": "🦆 Bebek",
            "right": "Huruf B"
          },
          {
            "left": "🐍 Ular",
            "right": "Huruf U"
          }
        ],
        "successMsg": "Pintar sekali! Semua huruf awal hewan cocok!",
        "funFact": "Mengenal bunyi huruf awal (fonik) adalah langkah pertama belajar membaca lancar."
      },
      {
        "ageGroup": "6-7",
        "type": "sequence",
        "prompt": "Rangkai 2 suku kata berikut menjadi nama hewan peliharaan yang mengeong: KU - CING",
        "targetSequence": [
          "KU",
          "CING"
        ],
        "choices": [
          "CING",
          "KU",
          "DA"
        ],
        "successMsg": "Tepat! KU + CING dibaca KUCING!",
        "funFact": "Membaca dengan memecah suku kata memudahkan anak mengeja kata baru dengan lancar."
      },
      {
        "ageGroup": "6-7",
        "type": "sequence",
        "prompt": "Susun 2 suku kata ini menjadi benda yang kita baca setiap hari: BU - KU",
        "targetSequence": [
          "BU",
          "KU"
        ],
        "choices": [
          "KU",
          "TA",
          "BU"
        ],
        "successMsg": "Hebat! BU + KU dibaca BUKU!",
        "funFact": "Membaca buku setiap hari memperkaya kosakata dan imajinasi anak."
      },
      {
        "ageGroup": "6-7",
        "type": "sequence",
        "prompt": "Susun 2 suku kata ini menjadi nama buah manis berwarna kuning: PI - SANG",
        "targetSequence": [
          "PI",
          "SANG"
        ],
        "choices": [
          "SANG",
          "PI",
          "RING"
        ],
        "successMsg": "Pintar sekali! PI + SANG dibaca PISANG!",
        "funFact": "Pisang mengandung kalium yang memberi energi cepat untuk beraktivitas."
      },
      {
        "ageGroup": "6-7",
        "type": "sequence",
        "prompt": "Susun 3 suku kata ini menjadi tempat kita belajar bersama guru: SE - KO - LAH",
        "targetSequence": [
          "SE",
          "KO",
          "LAH"
        ],
        "choices": [
          "LAH",
          "SE",
          "KO"
        ],
        "successMsg": "Luar biasa! SE + KO + LAH dibaca SEKOLAH!",
        "funFact": "Di sekolah kita tidak hanya belajar berhitung dan membaca, tetapi juga berteman dan bekerja sama."
      },
      {
        "ageGroup": "6-7",
        "type": "sequence",
        "prompt": "Susun 3 suku kata ini menjadi pelangi indah setelah hujan: PE - LA - NGI",
        "targetSequence": [
          "PE",
          "LA",
          "NGI"
        ],
        "choices": [
          "NGI",
          "PE",
          "LA"
        ],
        "successMsg": "Hebat! PE + LA + NGI dibaca PELANGI!",
        "funFact": "Pelangi memiliki 7 warna: merah, jingga, kuning, hijau, biru, nila, dan ungu."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Manakah kata yang merupakan KATA KERJA (menunjukkan tindakan yang dilakukan)?",
        "visual": "🏃‍♂️ Melakukan Kegiatan",
        "options": [
          {
            "label": "📖 Membaca",
            "value": "membaca"
          },
          {
            "label": "🪑 Kursi",
            "value": "kursi"
          },
          {
            "label": "🔵 Biru",
            "value": "biru"
          }
        ],
        "answer": "membaca",
        "successMsg": "Betul! 'Membaca' adalah kata kerja, sedangkan 'kursi' adalah kata benda!",
        "funFact": "Kata kerja dalam bahasa Indonesia sering diawali imbuhan me- atau ber-, seperti berlari dan menulis."
      },
      {
        "ageGroup": "6-7",
        "type": "match",
        "prompt": "Pasangkan kata di kiri dengan LAWAN KATANYA (antonim) di kanan!",
        "pairs": [
          {
            "left": "☀️ Siang",
            "right": "🌙 Malam"
          },
          {
            "left": "🐘 Besar",
            "right": "🐜 Kecil"
          },
          {
            "left": "🐇 Cepat",
            "right": "🐢 Lambat"
          }
        ],
        "successMsg": "Hebat! Kamu memahami pasangan lawan kata dengan sangat baik!",
        "funFact": "Antonim membantu kita menggambarkan perbedaan dua hal secara jelas."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Pilih kata yang merupakan LAWAN KATA (antonim) dari kata 'PANAS':",
        "visual": "☀️ Panas  ↔️  ❓",
        "options": [
          {
            "label": "❄️ Dingin",
            "value": "dingin"
          },
          {
            "label": "🔥 Hangat",
            "value": "hangat"
          },
          {
            "label": "💡 Terang",
            "value": "terang"
          }
        ],
        "answer": "dingin",
        "successMsg": "Benar sekali! Lawan kata panas adalah dingin!",
        "funFact": "Antonim adalah dua kata yang memiliki makna berlawanan, seperti tinggi-rendah dan buka-tutup."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Pilih kata yang memiliki arti SAMA (sinonim) dengan kata 'GEMBIRA':",
        "visual": "😄 Gembira  =  ❓",
        "options": [
          {
            "label": "🥳 Senang / Bahagia",
            "value": "senang"
          },
          {
            "label": "😢 Sedih",
            "value": "sedih"
          },
          {
            "label": "😡 Marah",
            "value": "marah"
          }
        ],
        "answer": "senang",
        "successMsg": "Tepat! Gembira bersinonim dengan senang atau bahagia!",
        "funFact": "Sinonim adalah kata-kata yang berbeda bentuknya tetapi memiliki arti yang sama atau mirip."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Tanda baca apakah yang harus diletakkan di akhir kalimat tanya: 'Siapa namamu...'",
        "visual": "❓ Kalimat Pertanyaan",
        "options": [
          {
            "label": "Tanda Tanya (?)",
            "value": "tanya"
          },
          {
            "label": "Tanda Titik (.)",
            "value": "titik"
          },
          {
            "label": "Tanda Koma (,)",
            "value": "koma"
          }
        ],
        "answer": "tanya",
        "successMsg": "Cerdas! Setiap kalimat pertanyaan diakhiri dengan tanda tanya (?)!",
        "funFact": "Kata tanya dalam bahasa Indonesia antara lain: Apa, Siapa, Di mana, Kapan, Mengapa, dan Bagaimana."
      },
      {
        "ageGroup": "8-9",
        "type": "sequence",
        "prompt": "Susun kata-kata acak ini menjadi kalimat yang benar: 'buku - membaca - Rina'",
        "targetSequence": [
          "Rina",
          "membaca",
          "buku"
        ],
        "choices": [
          "buku",
          "membaca",
          "Rina"
        ],
        "successMsg": "Sempurna! Susunan kalimatnya adalah Subjek (Rina) + Predikat (membaca) + Objek (buku)!",
        "funFact": "Pola kalimat dasar bahasa Indonesia yang baik adalah S-P-O (Subjek - Predikat - Objek)."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Lengkapi kalimat santun ini: 'Saat meminta tolong kepada teman, kita sebaiknya mengucapkan kata ...'",
        "visual": "🤝 '..., bantu aku membawakan buku ini ya.'",
        "options": [
          {
            "label": "🙏 Tolong",
            "value": "tolong"
          },
          {
            "label": "🏃 Cepat",
            "value": "cepat"
          },
          {
            "label": "😠 Diam",
            "value": "diam"
          }
        ],
        "answer": "tolong",
        "successMsg": "Sangat santun! Kata 'tolong', 'maaf', dan 'terima kasih' adalah tiga kata ajaib kebaikan!",
        "funFact": "Bahasa yang santun membuat teman dan orang di sekitar merasa dihargai."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Apa arti peribahasa 'Rajin pangkal pandai'?",
        "visual": "📚✨ Peribahasa Indonesia",
        "options": [
          {
            "label": "🌟 Orang yang rajin belajar akan menjadi pintar",
            "value": "rajin"
          },
          {
            "label": "😴 Tidur sepanjang hari membuat pintar",
            "value": "tidur"
          },
          {
            "label": "🎮 Bermain terus tanpa belajar",
            "value": "main"
          }
        ],
        "answer": "rajin",
        "successMsg": "Benar sekali! Ketekunan berlatih setiap hari membuat kita semakin pandai!",
        "funFact": "Pasangan peribahasa ini adalah 'Hemat pangkal kaya'."
      },
      {
        "ageGroup": "8-9",
        "type": "match",
        "prompt": "Pasangkan jenis kendaraan dengan tempat berhentinya yang benar!",
        "pairs": [
          {
            "left": "✈️ Pesawat Terbang",
            "right": "Bandara"
          },
          {
            "left": "🚆 Kereta Api",
            "right": "Stasiun"
          },
          {
            "left": "🚢 Kapal Laut",
            "right": "Pelabuhan"
          }
        ],
        "successMsg": "Luar biasa! Kamu menuntaskan seluruh 20 level Dunia Bahasa & Literasi!",
        "funFact": "Memperkaya kosakata transportasi membantu anak bercerita tentang pengalaman perjalanan."
      }
    ]
  },
  "nature_story": {
    "title": "Sains & Alam Semesta",
    "badge": "🦋 Sains & Alam",
    "emoji": "🦋",
    "colorClass": "blue",
    "desc": "20 Level: Tumbuhan, hewan, panca indra, siklus air, wujud benda, energi, & tata surya.",
    "stickerId": "sahabat_alam",
    "levels": [
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Biji bunga matahari tertidur di dalam tanah. Apa yang dibutuhkan biji agar tumbuh menjadi tunas?",
        "visual": "🌰 + ❓ ➔ 🌱",
        "options": [
          {
            "label": "💧 Air & Cahaya Matahari",
            "value": "air"
          },
          {
            "label": "🧱 Batu & Pasir Kering",
            "value": "batu"
          },
          {
            "label": "🍬 Permen Manis",
            "value": "permen"
          }
        ],
        "answer": "air",
        "successMsg": "Benar! Air dan cahaya matahari membuat biji tumbuh sehat!",
        "funFact": "Tumbuhan membuat makanannya sendiri di daun menggunakan cahaya matahari melalui proses fotosintesis."
      },
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Indra tubuh manakah yang kita gunakan untuk MENDENGAR suara musik dan kicau burung?",
        "visual": "🎶 🐦 ➔ ❓",
        "options": [
          {
            "label": "👂 Telinga",
            "value": "telinga"
          },
          {
            "label": "👃 Hidung",
            "value": "hidung"
          },
          {
            "label": "👅 Lidah",
            "value": "lidah"
          }
        ],
        "answer": "telinga",
        "successMsg": "Tepat! Telinga adalah indra pendengaran kita!",
        "funFact": "Manusia memiliki panca indra: mata, telinga, hidung, lidah, dan kulit."
      },
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Saat langit mendung gelap dan turun titik-titik air dari awan, benda apa yang kita pakai agar tidak basah?",
        "visual": "🌧️ ☁️ ➔ ❓",
        "options": [
          {
            "label": "☂️ Payung",
            "value": "payung"
          },
          {
            "label": "🕶️ Kacamata Hitam",
            "value": "kacamata"
          },
          {
            "label": "🪁 Layang-layang",
            "value": "layangan"
          }
        ],
        "answer": "payung",
        "successMsg": "Pintar! Payung melindungi tubuh kita dari air hujan!",
        "funFact": "Air hujan berasal dari uap air laut dan sungai yang naik ke langit menjadi awan."
      },
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Bagian tumbuhan yang berada di dalam tanah untuk menyerap air dan nutrisi adalah...",
        "visual": "🌱 Bagian Tumbuhan di Bawah Tanah",
        "options": [
          {
            "label": "🌿 Akar",
            "value": "akar"
          },
          {
            "label": "🌸 Bunga",
            "value": "bunga"
          },
          {
            "label": "🍎 Buah",
            "value": "buah"
          }
        ],
        "answer": "akar",
        "successMsg": "Hebat! Akar menyerap air dari tanah dan menopang batang agar berdiri kokoh!",
        "funFact": "Beberapa tanaman menyimpan cadangan makanan di akarnya, seperti wortel dan singkong."
      },
      {
        "ageGroup": "4-5",
        "type": "match",
        "prompt": "Pasangkan setiap hewan dengan tempat hidup (habitat) alaminya!",
        "pairs": [
          {
            "left": "🐠 Ikan",
            "right": "🌊 Air / Laut"
          },
          {
            "left": "🦅 Burung Elang",
            "right": "🌲 Pohon & Udara"
          },
          {
            "left": "🐫 Unta",
            "right": "🏜️ Gurun Pasir"
          }
        ],
        "successMsg": "Tepat sekali! Setiap hewan memiliki tubuh yang sesuai dengan tempat hidupnya!",
        "funFact": "Unta memiliki punuk untuk menyimpan cadangan lemak agar kuat berjalan jauh di gurun."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Lebah kecil terbang dari satu bunga ke bunga lain. Apa yang dikumpulkan lebah untuk membuat madu?",
        "visual": "🐝 + 🌸 ➔ 🍯",
        "options": [
          {
            "label": "🌸 Nektar Bunga",
            "value": "nektar"
          },
          {
            "label": "🍂 Daun Kering",
            "value": "daun"
          },
          {
            "label": "🧊 Es Batu",
            "value": "es"
          }
        ],
        "answer": "nektar",
        "successMsg": "Tepat sekali! Lebah mengumpulkan nektar bunga untuk membuat madu!",
        "funFact": "Saat hinggap di bunga, lebah juga membantu penyerbukan sehingga tanaman bisa berbuah."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Ulat kecil makan banyak daun hijau lalu tidur di dalam kepompong. Ia akan berubah menjadi apa?",
        "visual": "🐛 ➔ 🫛 ➔ ❓",
        "options": [
          {
            "label": "🐸 Katak Hijau",
            "value": "katak"
          },
          {
            "label": "🦋 Kupu-kupu Indah",
            "value": "kupu"
          },
          {
            "label": "🐟 Ikan Mas",
            "value": "ikan"
          }
        ],
        "answer": "kupu",
        "successMsg": "Hebat! Ulat bermetamorfosis menjadi kupu-kupu yang indah!",
        "funFact": "Perubahan bentuk dari telur, ulat, kepompong, hingga kupu-kupu disebut metamorfosis sempurna."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Hewan manakah yang termasuk kelompok HERBIVORA (pemakan tumbuhan)?",
        "visual": "🌿 🥬 ➔ ❓",
        "options": [
          {
            "label": "🐄 Sapi & Kelinci",
            "value": "sapi"
          },
          {
            "label": "🦁 Singa & Harimau",
            "value": "singa"
          },
          {
            "label": "🐊 Buaya & Hiu",
            "value": "buaya"
          }
        ],
        "answer": "sapi",
        "successMsg": "Benar! Sapi dan kelinci memakan rumput dan sayuran!",
        "funFact": "Hewan pemakan tumbuhan disebut herbivora, pemakan daging disebut karnivora, dan pemakan keduanya disebut omnivora."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Hewan manakah yang berkembang biak dengan cara BERTELUR (ovipar)?",
        "visual": "🥚 Menetas dari Telur",
        "options": [
          {
            "label": "🐔 Ayam & Penyu",
            "value": "ayam"
          },
          {
            "label": "🐈 Kucing & Kelinci",
            "value": "kucing"
          },
          {
            "label": "🐬 Lumba-lumba & Paus",
            "value": "paus"
          }
        ],
        "answer": "ayam",
        "successMsg": "Betul! Ayam, burung, bebek, dan penyu berkembang biak dengan bertelur!",
        "funFact": "Induk ayam mengerami telurnya selama sekitar 21 hari hingga menetas."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Mengapa benda yang dilempar ke atas selalu jatuh kembali ke tanah?",
        "visual": "🍎 ⬇️ 🌍",
        "options": [
          {
            "label": "🌍 Karena gaya gravitasi Bumi",
            "value": "gravitasi"
          },
          {
            "label": "💨 Karena ditiup awan",
            "value": "awan"
          },
          {
            "label": "🧲 Karena benda terbuat dari besi",
            "value": "besi"
          }
        ],
        "answer": "gravitasi",
        "successMsg": "Cerdas! Gaya gravitasi Bumi menarik semua benda menuju pusat Bumi!",
        "funFact": "Tanpa gravitasi, manusia, air laut, dan udara akan melayang ke luar angkasa."
      },
      {
        "ageGroup": "6-7",
        "type": "match",
        "prompt": "Pasangkan panca indra dengan fungsinya yang tepat!",
        "pairs": [
          {
            "left": "👀 Mata",
            "right": "Melihat warna & bentuk"
          },
          {
            "left": "👃 Hidung",
            "right": "Mencium aroma bunga"
          },
          {
            "left": "👅 Lidah",
            "right": "Mengecap rasa manis & asin"
          }
        ],
        "successMsg": "Hebat! Semua pasangan panca indra tepat sekali!",
        "funFact": "Lidah manusia memiliki ribuan kuncup pengecap untuk mengenali rasa manis, asin, asam, dan pahit."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Apa yang terjadi pada es batu jika dibiarkan di bawah sinar matahari yang hangat?",
        "visual": "🧊 + ☀️ ➔ ❓",
        "options": [
          {
            "label": "💧 Mencair menjadi air",
            "value": "mencair"
          },
          {
            "label": "🪨 Membeku jadi batu",
            "value": "membeku"
          },
          {
            "label": "🪵 Berubah jadi kayu",
            "value": "kayu"
          }
        ],
        "answer": "mencair",
        "successMsg": "Cerdas! Panas matahari membuat benda padat (es) mencair menjadi benda cair (air)!",
        "funFact": "Perubahan wujud benda dari padat menjadi cair karena panas disebut mencair."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Ketika air direbus hingga mendidih dan keluar asap putih menuju udara, proses itu disebut...",
        "visual": "♨️ Air Panas ➔ ☁️ Uap Air",
        "options": [
          {
            "label": "💨 Menguap",
            "value": "menguap"
          },
          {
            "label": "🧊 Membeku",
            "value": "membeku"
          },
          {
            "label": "🪨 Mengkristal",
            "value": "mengkristal"
          }
        ],
        "answer": "menguap",
        "successMsg": "Tepat! Perubahan wujud dari benda cair menjadi gas disebut menguap!",
        "funFact": "Baju basah yang dijemur menjadi kering karena air di baju menguap terkena panas matahari."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Di tata surya kita, planet tempat tinggal manusia yang memiliki banyak air dan udara adalah...",
        "visual": "☀️ ➔ 🪐 🌍 🌕",
        "options": [
          {
            "label": "🌍 Planet Bumi",
            "value": "bumi"
          },
          {
            "label": "🔴 Planet Mars",
            "value": "mars"
          },
          {
            "label": "🪐 Planet Saturnus",
            "value": "saturnus"
          }
        ],
        "answer": "bumi",
        "successMsg": "Hebat! Bumi adalah satu-satunya planet yang diketahui memiliki kehidupan!",
        "funFact": "Sekitar 71% permukaan Bumi ditutupi oleh perairan sehingga terlihat biru dari luar angkasa."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Planet terbesar di tata surya yang dijuluki 'Raksasa Gas' adalah...",
        "visual": "☀️ ☿ ♀ 🌍 ♂ 🟠 🪐",
        "options": [
          {
            "label": "🟠 Jupiter",
            "value": "jupiter"
          },
          {
            "label": "☿ Merkurius",
            "value": "merkurius"
          },
          {
            "label": "🌕 Bulan",
            "value": "bulan"
          }
        ],
        "answer": "jupiter",
        "successMsg": "Luar biasa! Jupiter adalah planet terbesar di tata surya kita!",
        "funFact": "Ukuran Jupiter sangat besar hingga lebih dari 1.300 planet Bumi bisa muat di dalamnya."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Benda manakah yang dapat ditarik kuat oleh MAGNET?",
        "visual": "🧲 ➔ ❓",
        "options": [
          {
            "label": "📎 Klip kertas besi & paku",
            "value": "besi"
          },
          {
            "label": "🪵 Pensil kayu & penghapus karet",
            "value": "kayu"
          },
          {
            "label": "📄 Lembar kertas & tisu",
            "value": "kertas"
          }
        ],
        "answer": "besi",
        "successMsg": "Betul! Benda logam seperti besi dan baja (benda magnetis) dapat ditarik oleh magnet!",
        "funFact": "Magnet memiliki dua kutub, yaitu kutub Utara (N) dan kutub Selatan (S)."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Sumber energi terbarukan yang memanfaatkan hembusan angin untuk memutar kincir raksasa disebut...",
        "visual": "🌬️ + 🎡 ➔ ⚡ Listrik",
        "options": [
          {
            "label": "🌬️ Energi Angin (Bayu)",
            "value": "angin"
          },
          {
            "label": "🪨 Energi Batu Bara",
            "value": "batubara"
          },
          {
            "label": "🛢️ Energi Minyak Bumi",
            "value": "minyak"
          }
        ],
        "answer": "angin",
        "successMsg": "Cerdas! Energi angin ramah lingkungan karena tidak menghasilkan asap polusi!",
        "funFact": "Di Indonesia, pembangkit listrik tenaga bayu (PLTB) besar berada di Sidrap, Sulawesi Selatan."
      },
      {
        "ageGroup": "8-9",
        "type": "sequence",
        "prompt": "Urutkan rantai makanan di sawah berikut dari produsen (tumbuhan) hingga pemangsa:",
        "targetSequence": [
          "🌾 Padi",
          "🐁 Tikus",
          "🐍 Ular",
          "🦅 Elang"
        ],
        "choices": [
          "🦅 Elang",
          "🌾 Padi",
          "🐍 Ular",
          "🐁 Tikus"
        ],
        "successMsg": "Sempurna! Padi dimakan tikus, tikus dimakan ular, dan ular dimakan elang!",
        "funFact": "Menjaga keseimbangan rantai makanan mencegah hama tikus merusak panen petani."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Mengapa terjadi pergantian siang dan malam di Bumi?",
        "visual": "☀️ ➔ 🌍 (Berputar pada porosnya)",
        "options": [
          {
            "label": "🔄 Karena Bumi berotasi (berputar pada porosnya)",
            "value": "rotasi"
          },
          {
            "label": "🌑 Karena Matahari padam di malam hari",
            "value": "padam"
          },
          {
            "label": "☁️ Karena awan menutupi Matahari",
            "value": "awan"
          }
        ],
        "answer": "rotasi",
        "successMsg": "Hebat! Rotasi Bumi selama 24 jam menyebabkan bagian yang menghadap Matahari mengalami siang!",
        "funFact": "Bumi berputar dari arah barat ke timur sehingga Matahari tampak terbit di sebelah timur."
      },
      {
        "ageGroup": "8-9",
        "type": "match",
        "prompt": "Pasangkan sumber daya alam dengan manfaatnya bagi kehidupan!",
        "pairs": [
          {
            "left": "☀️ Panel Surya",
            "right": "Mengubah cahaya jadi listrik"
          },
          {
            "left": "🌲 Hutan Lindung",
            "right": "Menghasilkan oksigen & serap air"
          },
          {
            "left": "💧 Air Bendungan",
            "right": "Pembangkit listrik tenaga air"
          }
        ],
        "successMsg": "Luar biasa! Kamu menuntaskan seluruh 20 level Dunia Sains & Alam Semesta!",
        "funFact": "Menjaga kelestarian alam memastikan generasi masa depan tetap memiliki udara dan air bersih."
      }
    ]
  },
  "logic_sequence": {
    "title": "Logika & Coding Cilik",
    "badge": "🤖 Logika",
    "emoji": "🤖",
    "colorClass": "orange",
    "desc": "20 Level: Algoritma urutan, pola, klasifikasi, logika If-Then, loop, & debugging.",
    "stickerId": "insinyur_cilik",
    "levels": [
      {
        "ageGroup": "4-5",
        "type": "sequence",
        "prompt": "Susun 3 langkah merawat tanaman dari awal hingga mekar! Klik kartu sesuai urutan:",
        "targetSequence": [
          "🌰 Tanam Biji",
          "💧 Siram Air",
          "🌻 Bunga Mekar"
        ],
        "choices": [
          "🌻 Bunga Mekar",
          "🌰 Tanam Biji",
          "💧 Siram Air"
        ],
        "successMsg": "Urutan sempurna! Tanam biji, siram air, lalu bunga pun mekar!",
        "funFact": "Menyusun langkah secara berurutan disebut 'sequencing' dalam ilmu komputer."
      },
      {
        "ageGroup": "4-5",
        "type": "sequence",
        "prompt": "Lengkapi pola warna buah berikut: Merah, Kuning, Merah, ...",
        "targetSequence": [
          "🍎 Merah",
          "🍌 Kuning",
          "🍎 Merah",
          "🍌 Kuning"
        ],
        "preset": [
          "🍎 Merah",
          "🍌 Kuning",
          "🍎 Merah"
        ],
        "choices": [
          "🍌 Kuning",
          "🍇 Ungu",
          "🍏 Hijau"
        ],
        "successMsg": "Hebat! Kamu menemukan pola warna selang-seling yang tepat!",
        "funFact": "Mengenali pola membantu otak memprediksi apa yang akan terjadi berikutnya."
      },
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Lihat 4 benda ini. Mana satu benda yang BUKAN termasuk kelompok buah-buahan?",
        "visual": "🍎 Apel  |  🍌 Pisang  |  👟 Sepatu  |  🍊 Jeruk",
        "options": [
          {
            "label": "👟 Sepatu",
            "value": "sepatu"
          },
          {
            "label": "🍌 Pisang",
            "value": "pisang"
          },
          {
            "label": "🍊 Jeruk",
            "value": "jeruk"
          }
        ],
        "answer": "sepatu",
        "successMsg": "Tepat sekali! Sepatu dipakai di kaki, bukan buah untuk dimakan!",
        "funFact": "Mengelompokkan benda berdasarkan kesamaan ciri melatih logika klasifikasi."
      },
      {
        "ageGroup": "4-5",
        "type": "sequence",
        "prompt": "Susun urutan berpakaian sebelum berangkat sekolah: Kaos Kaki dulu, lalu Sepatu!",
        "targetSequence": [
          "🧦 Pakai Kaos Kaki",
          "👟 Pakai Sepatu",
          "🎒 Berangkat"
        ],
        "choices": [
          "🎒 Berangkat",
          "👟 Pakai Sepatu",
          "🧦 Pakai Kaos Kaki"
        ],
        "successMsg": "Pintar! Kaos kaki harus dipakai sebelum sepatu agar kaki nyaman!",
        "funFact": "Dalam coding, urutan perintah yang terbalik membuat program tidak berjalan dengan benar."
      },
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Mana benda yang BUKAN termasuk alat transportasi (kendaraan)?",
        "visual": "🚗 Mobil  |  🚌 Bus  |  🍉 Semangka  |  🚲 Sepeda",
        "options": [
          {
            "label": "🍉 Semangka",
            "value": "semangka"
          },
          {
            "label": "🚌 Bus",
            "value": "bus"
          },
          {
            "label": "🚲 Sepeda",
            "value": "sepeda"
          }
        ],
        "answer": "semangka",
        "successMsg": "Betul! Semangka adalah buah segar, bukan kendaraan!",
        "funFact": "Kemampuan memilah data yang berbeda disebut deteksi anomali (outlier)."
      },
      {
        "ageGroup": "6-7",
        "type": "sequence",
        "prompt": "Bantu Robot Tumbuh berjalan mengambil penyiram air! Klik perintah arah: Kanan, Kanan, Atas.",
        "targetSequence": [
          "➡️ Kanan",
          "➡️ Kanan",
          "⬆️ Atas"
        ],
        "choices": [
          "➡️ Kanan",
          "⬆️ Atas",
          "⬅️ Kiri"
        ],
        "successMsg": "Berhasil! Robot Tumbuh sampai di tujuan dengan tepat!",
        "funFact": "Robot mengikuti daftar perintah langkah demi langkah yang disebut algoritma."
      },
      {
        "ageGroup": "6-7",
        "type": "sequence",
        "prompt": "Susun 3 langkah mencuci tangan yang bersih sebelum makan:",
        "targetSequence": [
          "💧 Basahi Tangan",
          "🧼 Gosok Sabun",
          "🚿 Bilas Bersih"
        ],
        "choices": [
          "🚿 Bilas Bersih",
          "💧 Basahi Tangan",
          "🧼 Gosok Sabun"
        ],
        "successMsg": "Hebat! Tangan bersih bebas kuman siap untuk makan!",
        "funFact": "Mencuci tangan dengan sabun selama 20 detik efektif menghilangkan kuman penyakit."
      },
      {
        "ageGroup": "6-7",
        "type": "sequence",
        "prompt": "Lengkapi pola bentuk geometri: Lingkaran, Segitiga, Kotak, Lingkaran, Segitiga, ...",
        "targetSequence": [
          "🔴 Lingkaran",
          "🔺 Segitiga",
          "🟦 Kotak",
          "🔴 Lingkaran",
          "🔺 Segitiga",
          "🟦 Kotak"
        ],
        "preset": [
          "🔴 Lingkaran",
          "🔺 Segitiga",
          "🟦 Kotak",
          "🔴 Lingkaran",
          "🔺 Segitiga"
        ],
        "choices": [
          "🟦 Kotak",
          "⭐ Bintang",
          "🔴 Lingkaran"
        ],
        "successMsg": "Cerdas! Polanya berulang setiap 3 bentuk: Lingkaran, Segitiga, Kotak!",
        "funFact": "Pola berulang di dalam pemrograman sering dijalankan menggunakan perulangan (loop)."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Teka-teki Logika: Budi lebih tinggi dari Andi. Andi lebih tinggi dari Cici. Siapakah yang PALING TINGGI?",
        "visual": "📏 Budi > Andi > Cici",
        "options": [
          {
            "label": "👦 Budi",
            "value": "budi"
          },
          {
            "label": "🧒 Andi",
            "value": "andi"
          },
          {
            "label": "👧 Cici",
            "value": "cici"
          }
        ],
        "answer": "budi",
        "successMsg": "Cerdas sekali! Karena Budi > Andi dan Andi > Cici, maka Budi yang paling tinggi!",
        "funFact": "Penalaran bertingkat seperti ini disebut logika transitif dalam matematika."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Perintah Perulangan (Loop): Jika Robot diminta 'Lompat 2 kali' sebanyak 3 putaran, berapa total lompatannya?",
        "visual": "🔁 Ulangi 3× : [ 🦘 Lompat 2 kali ]",
        "options": [
          {
            "label": "5 Lompatan",
            "value": "5"
          },
          {
            "label": "6 Lompatan",
            "value": "6"
          },
          {
            "label": "8 Lompatan",
            "value": "8"
          }
        ],
        "answer": "6",
        "successMsg": "Hebat! 3 putaran × 2 lompatan = 6 lompatan total!",
        "funFact": "Perulangan (Loop) membuat kode komputer jauh lebih singkat tanpa menulis perintah berulang-ulang."
      },
      {
        "ageGroup": "6-7",
        "type": "match",
        "prompt": "Pasangkan simbol perintah Robot dengan artinya yang benar!",
        "pairs": [
          {
            "left": "⬆️ Panah Atas",
            "right": "Maju ke Depan"
          },
          {
            "left": "🔄 Panah Putar",
            "right": "Ulangi Perintah (Loop)"
          },
          {
            "left": "🛑 Tanda Stop",
            "right": "Program Selesai"
          }
        ],
        "successMsg": "Tepat! Kamu sudah mengerti simbol dasar pemrograman visual!",
        "funFact": "Bahasa pemrograman anak seperti ScratchJr menggunakan blok gambar seperti ini."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Aturan Robot: JIKA lampu lalu lintas berwarna MERAH, maka mobil harus...",
        "visual": "🚦 Lampu Merah = ❓",
        "options": [
          {
            "label": "🛑 Berhenti",
            "value": "berhenti"
          },
          {
            "label": "🏎️ Melaju kencang",
            "value": "melaju"
          },
          {
            "label": "🔄 Berputar-putar",
            "value": "putar"
          }
        ],
        "answer": "berhenti",
        "successMsg": "Benar! Itu adalah logika kondisi JIKA-MAKA (If-Then) yang mematuhi aturan keselamatan!",
        "funFact": "Komputer membuat keputusan menggunakan aturan kondisi 'Jika (If) ... Maka (Then) ...'."
      },
      {
        "ageGroup": "8-9",
        "type": "sequence",
        "prompt": "Perbaiki kesalahan urutan (debugging) cara mengirim surat! Susun 3 langkah yang benar:",
        "targetSequence": [
          "✍️ Tulis Surat",
          "✉️ Masukkan Amplop",
          "📮 Kirim ke Pos"
        ],
        "choices": [
          "📮 Kirim ke Pos",
          "✍️ Tulis Surat",
          "✉️ Masukkan Amplop"
        ],
        "successMsg": "Sempurna! Kamu berhasil melakukan debugging urutan dengan tepat!",
        "funFact": "Menemukan dan memperbaiki kesalahan langkah dalam program disebut 'debugging'."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Kode Rahasia Huruf: Jika A = 1, B = 2, C = 3, maka kata 'B - A - C - A' ditulis dalam angka menjadi...",
        "visual": "🔐 A=1 | B=2 | C=3  ➔  B-A-C-A = ❓",
        "options": [
          {
            "label": "2 - 1 - 3 - 1",
            "value": "2131"
          },
          {
            "label": "1 - 2 - 3 - 1",
            "value": "1231"
          },
          {
            "label": "3 - 1 - 2 - 1",
            "value": "3121"
          }
        ],
        "answer": "2131",
        "successMsg": "Hebat! B=2, A=1, C=3, A=1 sehingga menjadi 2-1-3-1!",
        "funFact": "Mengubah huruf menjadi angka atau simbol adalah dasar ilmu sandi (kriptografi) dan enkripsi data."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Logika DAN (AND): Syarat masuk taman bermain adalah 'Membawa Tiket DAN Memakai Sepatu'. Jika Rani bawa tiket tapi pakai sandal, bolehkah masuk?",
        "visual": "🎟️ Tiket (✅)  DAN  👟 Sepatu (❌)",
        "options": [
          {
            "label": "❌ Belum boleh, karena syarat sepatu belum terpenuhi",
            "value": "tidak"
          },
          {
            "label": "✅ Boleh, karena sudah punya tiket",
            "value": "boleh"
          },
          {
            "label": "🎈 Boleh jika bawa balon",
            "value": "balon"
          }
        ],
        "answer": "tidak",
        "successMsg": "Cerdas! Pada logika DAN (AND), SEMUA syarat harus terpenuhi agar bernilai Benar!",
        "funFact": "Gerbang logika AND dan OR adalah komponen utama di dalam prosesor komputer."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Temukan angka berikutnya pada deret logika ini: 1, 3, 6, 10, ...",
        "visual": "📈 1 (+2)➔ 3 (+3)➔ 6 (+4)➔ 10 (+5)➔ ❓",
        "options": [
          {
            "label": "14",
            "value": "14"
          },
          {
            "label": "15",
            "value": "15"
          },
          {
            "label": "16",
            "value": "16"
          }
        ],
        "answer": "15",
        "successMsg": "Luar biasa! Penambahannya naik +2, +3, +4, lalu +5 sehingga 10 + 5 = 15!",
        "funFact": "Deret 1, 3, 6, 10, 15 disebut bilangan segitiga karena titik-titiknya dapat disusun membentuk segitiga."
      },
      {
        "ageGroup": "8-9",
        "type": "sequence",
        "prompt": "Dekomposisi Masalah: Urutkan 4 langkah membuat jus jeruk segar dari awal sampai siap diminum:",
        "targetSequence": [
          "🍊 Kupas Jeruk",
          "🌀 Peras Airnya",
          "🧊 Tambah Es",
          "🥤 Tuang ke Gelas"
        ],
        "choices": [
          "🥤 Tuang ke Gelas",
          "🍊 Kupas Jeruk",
          "🧊 Tambah Es",
          "🌀 Peras Airnya"
        ],
        "successMsg": "Mantap! Memecah tugas besar menjadi langkah kecil yang rapi disebut dekomposisi!",
        "funFact": "Dekomposisi membantu programmer menyelesaikan proyek aplikasi besar bagian demi bagian."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Kotak Variabel: Awalnya 'Skor = 10'. Lalu pemain mendapat bonus 'Skor = Skor + 5'. Berapa isi variabel Skor sekarang?",
        "visual": "📦 Skor = 10  ➔  Skor = Skor + 5",
        "options": [
          {
            "label": "10",
            "value": "10"
          },
          {
            "label": "15",
            "value": "15"
          },
          {
            "label": "5",
            "value": "5"
          }
        ],
        "answer": "15",
        "successMsg": "Tepat! Variabel 'Skor' menyimpan nilai baru hasil penjumlahan 10 + 5 = 15!",
        "funFact": "Dalam pemrograman, variabel berfungsi seperti kotak berlabel untuk menyimpan data atau angka."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Robot berada di titik START menghadap Timur (Kanan). Jika robot berbelok KIRI 1 kali, ke arah mana ia menghadap?",
        "visual": "🧭 Utara (Atas) | Timur (Kanan) | Selatan (Bawah)",
        "options": [
          {
            "label": "⬆️ Utara (Atas)",
            "value": "utara"
          },
          {
            "label": "⬇️ Selatan (Bawah)",
            "value": "selatan"
          },
          {
            "label": "⬅️ Barat (Kiri)",
            "value": "barat"
          }
        ],
        "answer": "utara",
        "successMsg": "Hebat! Menghadap Timur lalu belok kiri 90 derajat akan menghadap ke Utara!",
        "funFact": "Orientasi arah spasial sangat penting dalam navigasi peta dan pemrograman robotika."
      },
      {
        "ageGroup": "8-9",
        "type": "match",
        "prompt": "Pasangkan istilah Coding Cilik dengan maknanya yang benar!",
        "pairs": [
          {
            "left": "Algoritma",
            "right": "Urutan langkah penyelesaian"
          },
          {
            "left": "Debugging",
            "right": "Memperbaiki kesalahan kode"
          },
          {
            "left": "Loop (Perulangan)",
            "right": "Menjalankan perintah berulang"
          }
        ],
        "successMsg": "Luar biasa! Kamu telah menuntaskan seluruh 20 level Dunia Logika & Coding Cilik!",
        "funFact": "Selamat! Kamu sudah menguasai 4 pilar utama berpikir komputasional sejak dini."
      }
    ]
  },
  "nusantara": {
    "title": "Budaya & Nusantara",
    "badge": "🇮🇩 Nusantara",
    "emoji": "🇮🇩",
    "colorClass": "teal",
    "desc": "20 Level: Simbol negara, satwa endemik, alat musik, tarian, rumah adat, & kuliner daerah.",
    "stickerId": "duta_nusantara",
    "levels": [
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Apa warna bendera negara kita tercinta, Indonesia?",
        "visual": "🇮🇩 Bendera Pusaka",
        "options": [
          {
            "label": "🔴 Merah dan ⚪ Putih",
            "value": "merah_putih"
          },
          {
            "label": "🔵 Biru dan 🟡 Kuning",
            "value": "biru_kuning"
          },
          {
            "label": "🟢 Hijau dan ⚪ Putih",
            "value": "hijau_putih"
          }
        ],
        "answer": "merah_putih",
        "successMsg": "Hebat! Bendera Indonesia berwarna Merah Putih — Merah berarti berani, Putih berarti suci!",
        "funFact": "Bendera Merah Putih pertama kali dikibarkan pada tanggal 17 Agustus 1945."
      },
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Kadal purba raksasa asli Indonesia yang hanya hidup di Pulau Komodo adalah...",
        "visual": "🦎 Satwa Langka Indonesia",
        "options": [
          {
            "label": "🦎 Komodo",
            "value": "komodo"
          },
          {
            "label": "🐧 Penguin",
            "value": "penguin"
          },
          {
            "label": "🦘 Kanguru",
            "value": "kanguru"
          }
        ],
        "answer": "komodo",
        "successMsg": "Pintar! Komodo adalah kadal terbesar di dunia yang berasal dari Nusa Tenggara Timur!",
        "funFact": "Panjang tubuh komodo dewasa bisa mencapai 3 meter!"
      },
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Apa lagu kebangsaan negara Indonesia yang kita nyanyikan saat upacara bendera?",
        "visual": "🎶 Upacara Bendera",
        "options": [
          {
            "label": "🇮🇩 Indonesia Raya",
            "value": "indonesia_raya"
          },
          {
            "label": "⭐ Bintang Kecil",
            "value": "bintang"
          },
          {
            "label": "🎈 Balonku Ada Lima",
            "value": "balonku"
          }
        ],
        "answer": "indonesia_raya",
        "successMsg": "Betul! Lagu Indonesia Raya diciptakan oleh Wage Rudolf Supratman!",
        "funFact": "Saat lagu Indonesia Raya berkumandang, kita berdiri tegak dengan sikap hormat."
      },
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Orang utan yang pintar memanjat pohon berasal dari hutan hujan pulau...",
        "visual": "🦧 Satwa Asli Indonesia",
        "options": [
          {
            "label": "🌴 Kalimantan & Sumatera",
            "value": "kalimantan"
          },
          {
            "label": "❄️ Kutub Utara",
            "value": "kutub"
          },
          {
            "label": "🏜️ Gurun Sahara",
            "value": "gurun"
          }
        ],
        "answer": "kalimantan",
        "successMsg": "Pintar! Orang utan adalah satwa dilindungi yang hidup di hutan Kalimantan dan Sumatera!",
        "funFact": "Nama 'Orang Utan' berasal dari bahasa Melayu yang berarti 'manusia hutan'."
      },
      {
        "ageGroup": "4-5",
        "type": "match",
        "prompt": "Pasangkan satwa langka Indonesia dengan ciri khasnya yang unik!",
        "pairs": [
          {
            "left": "🦏 Badak Bercula Satu",
            "right": "Berasal dari Ujung Kulon"
          },
          {
            "left": "🐦 Burung Cenderawasih",
            "right": "Burung Surga dari Papua"
          },
          {
            "left": "🦎 Komodo",
            "right": "Kadal raksasa dari NTT"
          }
        ],
        "successMsg": "Hebat! Kamu mengenal kekayaan satwa endemik Indonesia!",
        "funFact": "Indonesia adalah salah satu negara dengan keanekaragaman hayati terkaya di dunia."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Alat musik tradisional dari Jawa Barat yang terbuat dari bambu dan dimainkan dengan digoyangkan adalah...",
        "visual": "🎋 Alat Musik Bambu",
        "options": [
          {
            "label": "🎶 Angklung",
            "value": "angklung"
          },
          {
            "label": "🎹 Piano",
            "value": "piano"
          },
          {
            "label": "🥁 Drum",
            "value": "drum"
          }
        ],
        "answer": "angklung",
        "successMsg": "Tepat sekali! Angklung diakui dunia (UNESCO) sebagai warisan budaya Indonesia!",
        "funFact": "Satu angklung menghasilkan satu nada, sehingga dimainkan bersama-sama dalam harmoni."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Kain tradisional Indonesia yang dilukis menggunakan malam (lilin) dan canting disebut...",
        "visual": "👘 Warisan Budaya Nusantara",
        "options": [
          {
            "label": "🎨 Kain Batik",
            "value": "batik"
          },
          {
            "label": "🧣 Syal Wol",
            "value": "wol"
          },
          {
            "label": "🧥 Jaket Kulit",
            "value": "kulit"
          }
        ],
        "answer": "batik",
        "successMsg": "Luar biasa! Hari Batik Nasional diperingati setiap tanggal 2 Oktober!",
        "funFact": "Setiap motif batik memiliki makna doa dan harapan baik bagi pemakainya."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Makanan khas Indonesia yang terbuat dari kacang kedelai yang difermentasi dan kaya protein adalah...",
        "visual": "🍽️ Kuliner Bergizi Nusantara",
        "options": [
          {
            "label": "🟫 Tempe",
            "value": "tempe"
          },
          {
            "label": "🍕 Pizza",
            "value": "pizza"
          },
          {
            "label": "🍣 Sushi",
            "value": "sushi"
          }
        ],
        "answer": "tempe",
        "successMsg": "Benar! Tempe adalah makanan asli Indonesia yang mendunia karena gizinya tinggi!",
        "funFact": "Tempe telah dikenal masyarakat Jawa sejak berabad-abad lalu."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Setiap tanggal berapakah bangsa Indonesia merayakan Hari Kemerdekaan?",
        "visual": "🇮🇩🎉 Perayaan Kemerdekaan",
        "options": [
          {
            "label": "🗓️ 17 Agustus",
            "value": "17_agustus"
          },
          {
            "label": "🗓️ 1 Januari",
            "value": "1_januari"
          },
          {
            "label": "🗓️ 21 April",
            "value": "21_april"
          }
        ],
        "answer": "17_agustus",
        "successMsg": "Tepat sekali! 17 Agustus 1945 adalah hari proklamasi kemerdekaan Indonesia!",
        "funFact": "Teks Proklamasi kemerdekaan dibacakan oleh Ir. Soekarno didampingi Drs. Mohammad Hatta."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Candi Buddha terbesar di dunia yang terletak di Magelang, Jawa Tengah adalah...",
        "visual": "🛕 Keajaiban Budaya Indonesia",
        "options": [
          {
            "label": "🛕 Candi Borobudur",
            "value": "borobudur"
          },
          {
            "label": "🗼 Menara Eiffel",
            "value": "eiffel"
          },
          {
            "label": "🏛️ Piramida Giza",
            "value": "piramida"
          }
        ],
        "answer": "borobudur",
        "successMsg": "Cerdas! Candi Borobudur memiliki ratusan stupa dan relief indah!",
        "funFact": "Candi Borobudur dibangun pada abad ke-8 oleh dinasti Syailendra."
      },
      {
        "ageGroup": "6-7",
        "type": "match",
        "prompt": "Pasangkan makanan khas Nusantara dengan daerah asalnya!",
        "pairs": [
          {
            "left": "🍲 Rendang",
            "right": "Sumatera Barat (Padang)"
          },
          {
            "left": "🍛 Gudeg",
            "right": "Yogyakarta"
          },
          {
            "left": "🐟 Pempek",
            "right": "Palembang (Sumsel)"
          }
        ],
        "successMsg": "Hebat! Kuliner Nusantara memang sangat beragam dan lezat!",
        "funFact": "Rendang pernah dinobatkan sebagai salah satu makanan terenak di dunia."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Apa semboyan bangsa Indonesia yang tertulis pada pita yang dicengkeram burung Garuda Pancasila?",
        "visual": "🦅 Garuda Pancasila",
        "options": [
          {
            "label": "🇮🇩 Bhinneka Tunggal Ika",
            "value": "bhinneka"
          },
          {
            "label": "🌊 Nenek Moyangku Pelaut",
            "value": "pelaut"
          },
          {
            "label": "🏔️ Dari Sabang Sampai Merauke",
            "value": "sabang"
          }
        ],
        "answer": "bhinneka",
        "successMsg": "Cerdas! Bhinneka Tunggal Ika artinya 'Berbeda-beda tetapi tetap satu jua'!",
        "funFact": "Indonesia memiliki lebih dari 17.000 pulau dan ratusan suku serta bahasa daerah yang rukun bersatu."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Rumah adat Gadang yang memiliki atap melengkung runcing seperti tanduk kerbau berasal dari...",
        "visual": "🏛️ Rumah Gadang",
        "options": [
          {
            "label": "Sumatera Barat (Minangkabau)",
            "value": "sumbar"
          },
          {
            "label": "Papua",
            "value": "papua"
          },
          {
            "label": "Bali",
            "value": "bali"
          }
        ],
        "answer": "sumbar",
        "successMsg": "Hebat! Rumah Gadang adalah rumah adat kebanggaan masyarakat Minangkabau, Sumatera Barat!",
        "funFact": "Bentuk atap Rumah Gadang disebut 'gonjong' yang menyerupai tanduk kerbau."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Tari Saman yang terkenal dengan gerakan tepuk tangan cepat dan kompak berasal dari provinsi...",
        "visual": "💃 Tarian Tradisional Kompak",
        "options": [
          {
            "label": "Aceh",
            "value": "aceh"
          },
          {
            "label": "Jawa Timur",
            "value": "jatim"
          },
          {
            "label": "Sulawesi Utara",
            "value": "sulut"
          }
        ],
        "answer": "aceh",
        "successMsg": "Tepat sekali! Tari Saman berasal dari dataran tinggi Gayo, Aceh!",
        "funFact": "Tari Saman dimainkan tanpa iringan alat musik, melainkan menggunakan suara dan tepukan para penari."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Apa nama dasar negara Indonesia yang terdiri dari lima sila?",
        "visual": "⭐⛓️🌳🐂🌾 Dasar Negara",
        "options": [
          {
            "label": "🦅 Pancasila",
            "value": "pancasila"
          },
          {
            "label": "📜 Sumpah Pemuda",
            "value": "sumpah"
          },
          {
            "label": "🗺️ Nusantara",
            "value": "nusantara"
          }
        ],
        "answer": "pancasila",
        "successMsg": "Benar! Pancasila berasal dari kata 'Panca' (lima) dan 'Sila' (dasar/prinsip)!",
        "funFact": "Hari Lahir Pancasila diperingati setiap tanggal 1 Juni."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Bunga raksasa langka yang menjadi kebanggaan hutan Bengkulu dan Sumatera adalah...",
        "visual": "🌺 Puspa Langka Indonesia",
        "options": [
          {
            "label": "🌺 Rafflesia arnoldii",
            "value": "rafflesia"
          },
          {
            "label": "🌷 Bunga Tulip",
            "value": "tulip"
          },
          {
            "label": "🌸 Bunga Sakura",
            "value": "sakura"
          }
        ],
        "answer": "rafflesia",
        "successMsg": "Cerdas! Rafflesia arnoldii adalah bunga tunggal terbesar di dunia yang tumbuh di hutan Sumatera!",
        "funFact": "Diameter bunga Rafflesia arnoldii yang mekar sempurna dapat mencapai 1 meter."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Alat musik petik tradisional dari Pulau Rote, Nusa Tenggara Timur yang terbuat dari daun lontar adalah...",
        "visual": "🎵 Alat Musik Daun Lontar",
        "options": [
          {
            "label": "🎸 Sasando",
            "value": "sasando"
          },
          {
            "label": "🥁 Gendang",
            "value": "gendang"
          },
          {
            "label": "🎺 Seruling",
            "value": "seruling"
          }
        ],
        "answer": "sasando",
        "successMsg": "Luar biasa! Sasando menghasilkan suara merdu yang mirip dengan kecapi atau harpa!",
        "funFact": "Wadah resonansi Sasando dibuat dari anyaman daun lontar khas Pulau Rote."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Garis lintang yang membelah Bumi menjadi belahan utara dan selatan serta melewati Kota Pontianak disebut...",
        "visual": "🌐 0° Lintang",
        "options": [
          {
            "label": "☀️ Garis Khatulistiwa (Ekuator)",
            "value": "khatulistiwa"
          },
          {
            "label": "❄️ Garis Kutub",
            "value": "kutub"
          },
          {
            "label": "🌊 Garis Pantai",
            "value": "pantai"
          }
        ],
        "answer": "khatulistiwa",
        "successMsg": "Pintar! Karena dilalui garis Khatulistiwa, Indonesia memiliki iklim tropis dengan 2 musim!",
        "funFact": "Di Kota Pontianak berdiri Tugu Khatulistiwa yang menandai titik 0 derajat lintang."
      },
      {
        "ageGroup": "8-9",
        "type": "sequence",
        "prompt": "Susun 3 ikrar Sumpah Pemuda (28 Oktober 1928) secara berurutan:",
        "targetSequence": [
          "🌏 Satu Tanah Air",
          "🇮🇩 Satu Bangsa",
          "🗣️ Satu Bahasa"
        ],
        "choices": [
          "🗣️ Satu Bahasa",
          "🌏 Satu Tanah Air",
          "🇮🇩 Satu Bangsa"
        ],
        "successMsg": "Sempurna! Satu Tanah Air, Satu Bangsa, dan Satu Bahasa: Indonesia!",
        "funFact": "Sumpah Pemuda mempersatukan pemuda dari seluruh nusantara untuk meraih kemerdekaan."
      },
      {
        "ageGroup": "8-9",
        "type": "match",
        "prompt": "Pasangkan rumah adat Nusantara dengan daerah asalnya yang tepat!",
        "pairs": [
          {
            "left": "🏛️ Rumah Honai",
            "right": "Papua"
          },
          {
            "left": "🏠 Rumah Joglo",
            "right": "Jawa Tengah & DIY"
          },
          {
            "left": "🏡 Rumah Tongkonan",
            "right": "Toraja (Sulawesi Selatan)"
          }
        ],
        "successMsg": "Luar biasa! Kamu menuntaskan seluruh 20 level Dunia Budaya & Nusantara!",
        "funFact": "Arsitektur rumah adat Nusantara dirancang cerdas menyesuaikan iklim dan alam setempat."
      }
    ]
  },
  "character_habits": {
    "title": "Karakter & Kebiasaan Baik",
    "badge": "💖 Karakter",
    "emoji": "💖",
    "colorClass": "purple",
    "desc": "20 Level: Kemandirian, kesehatan diri, empati, kesantunan, literasi digital, & cinta lingkungan.",
    "stickerId": "anak_hebat",
    "levels": [
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Setelah selesai bermain balok dan boneka di ruang tamu, apa yang sebaiknya kita lakukan?",
        "visual": "🧸 🎲 ➔ ❓",
        "options": [
          {
            "label": "🧺 Merapikan mainan ke kotak",
            "value": "rapikan"
          },
          {
            "label": "🏃 Membiarkan berantakan",
            "value": "biarkan"
          },
          {
            "label": "🙈 Menyembunyikan di bawah sofa",
            "value": "sembunyi"
          }
        ],
        "answer": "rapikan",
        "successMsg": "Anak mandiri! Merapikan mainan membuat rumah rapi dan tidak ada yang tersandung!",
        "funFact": "Melatih tanggung jawab sejak kecil membangun kebiasaan mandiri hingga dewasa."
      },
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Kapan waktu terbaik untuk menggosok gigi agar gigi tetap putih dan bebas lubang?",
        "visual": "🪥 😁 ✨",
        "options": [
          {
            "label": "☀️ Pagi setelah sarapan & 🌙 malam sebelum tidur",
            "value": "dua_kali"
          },
          {
            "label": "📅 Sebulan sekali saja",
            "value": "sebulan"
          },
          {
            "label": "🍭 Setelah makan permen saja",
            "value": "permen"
          }
        ],
        "answer": "dua_kali",
        "successMsg": "Tepat sekali! Gosok gigi 2 kali sehari menjaga gigi kuat dan sehat!",
        "funFact": "Sisa makanan manis di gigi dapat diubah kuman menjadi asam yang merusak gigi."
      },
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Sebelum menyebrang jalan raya bersama Ayah atau Ibu, apa yang harus kita lakukan?",
        "visual": "🚶‍♂️ 🚦 🚗",
        "options": [
          {
            "label": "👀 Tengok kanan-kiri & pegang tangan orang tua",
            "value": "tengok"
          },
          {
            "label": "🏃 Berlari cepat sambil menutup mata",
            "value": "lari"
          },
          {
            "label": "⚽ Bermain bola di tengah jalan",
            "value": "bola"
          }
        ],
        "answer": "tengok",
        "successMsg": "Anak waspada! Selalu tengok kanan-kiri dan gunakan zebra cross saat menyeberang!",
        "funFact": "Garis hitam putih pada tempat penyeberangan disebut 'Zebra Cross' karena mirip belang zebra."
      },
      {
        "ageGroup": "4-5",
        "type": "choice",
        "prompt": "Saat teman sedang berbicara atau bercerita di depan kelas, sikap yang sopan adalah...",
        "visual": "🗣️ 👂",
        "options": [
          {
            "label": "👂 Mendengarkan dengan tenang sampai selesai",
            "value": "dengar"
          },
          {
            "label": "📢 Berteriak memotong pembicaraannya",
            "value": "teriak"
          },
          {
            "label": "😴 Mengobrol sendiri dengan keras",
            "value": "ngobrol"
          }
        ],
        "answer": "dengar",
        "successMsg": "Sangat sopan! Mendengarkan teman menunjukkan bahwa kita menghargai orang lain!",
        "funFact": "Pendengar yang baik akan disukai banyak teman."
      },
      {
        "ageGroup": "4-5",
        "type": "match",
        "prompt": "Pasangkan situasi berikut dengan kata ajaib kesantunan yang tepat!",
        "pairs": [
          {
            "left": "🎁 Diberi hadiah teman",
            "right": "Terima Kasih"
          },
          {
            "left": "🙏 Tidak sengaja menyenggol",
            "right": "Maaf"
          },
          {
            "left": "📦 Butuh bantuan angkat tas",
            "right": "Tolong"
          }
        ],
        "successMsg": "Pintar! Kamu sudah mahir menggunakan 3 kata ajaib kesantunan!",
        "funFact": "Membiasakan kata tolong, maaf, dan terima kasih menciptakan suasana hangat di keluarga."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Kamu melihat teman terjatuh saat berlari di taman. Apa tindakan empati yang paling baik?",
        "visual": "😢 ➔ 🤝",
        "options": [
          {
            "label": "🤝 Menolongnya berdiri & menanyakan keadaannya",
            "value": "tolong"
          },
          {
            "label": "😆 Menertawakannya dari jauh",
            "value": "tertawa"
          },
          {
            "label": "🚶 Pura-pura tidak melihat",
            "value": "cuek"
          }
        ],
        "answer": "tolong",
        "successMsg": "Hati yang mulia! Menolong teman yang kesusahan adalah tanda anak berempati tinggi!",
        "funFact": "Empati adalah kemampuan merasakan dan peduli terhadap perasaan orang lain."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Kamu baru saja selesai minum dari botol plastik di taman. Di mana kamu harus membuangnya?",
        "visual": "🧴 ➔ ❓",
        "options": [
          {
            "label": "♻️ Tempat sampah daur ulang / anorganik",
            "value": "tong_sampah"
          },
          {
            "label": "🌊 Melempar ke sungai",
            "value": "sungai"
          },
          {
            "label": "🌿 Menyembunyikan di semak bunga",
            "value": "semak"
          }
        ],
        "answer": "tong_sampah",
        "successMsg": "Pahlawan Bumi! Membuang sampah pada tempatnya mencegah banjir dan menjaga alam bersih!",
        "funFact": "Botol plastik dapat didaur ulang menjadi serat kain, pot tanaman, dan barang berguna lainnya."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Menu makanan sehat 4 Sehat 5 Sempurna agar tubuh tumbuh tinggi dan cerdas sebaiknya berisi...",
        "visual": "🍚 🍗 🥬 🍌 🥛",
        "options": [
          {
            "label": "🥗 Nasi, lauk pauk, sayur, buah, dan susu",
            "value": "sehat"
          },
          {
            "label": "🍭 Permen dan keripik saja setiap hari",
            "value": "permen"
          },
          {
            "label": "🥤 Minuman bersoda manis saja",
            "value": "soda"
          }
        ],
        "answer": "sehat",
        "successMsg": "Hebat! Makanan bergizi seimbang memberi energi dan vitamin lengkap untuk otak dan tubuh!",
        "funFact": "Minum air putih yang cukup setiap hari juga menjaga tubuh tetap segar dan fokus belajar."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Saat mengantre membeli tiket atau jajan di kantin, sikap disiplin yang benar adalah...",
        "visual": "🧍‍♂️🧍‍♀️🧍‍♂️ Antrean Tertib",
        "options": [
          {
            "label": "⏳ Berdiri antre dengan tertib menunggu giliran",
            "value": "antre"
          },
          {
            "label": "🏃 Mendorong teman agar bisa di depan",
            "value": "dorong"
          },
          {
            "label": "😤 Marah-marah tidak sabar",
            "value": "marah"
          }
        ],
        "answer": "antre",
        "successMsg": "Anak hebat! Budaya antre melatih kesabaran dan keadilan untuk semua orang!",
        "funFact": "Mengantre membuat pelayanan berjalan lebih cepat dan aman tanpa saling berdesakan."
      },
      {
        "ageGroup": "6-7",
        "type": "choice",
        "prompt": "Di sekolah ada teman baru yang berasal dari daerah berbeda dan logat bicaranya unik. Sikap kita sebaiknya...",
        "visual": "🌏 Berteman Tanpa Membeda-bedakan",
        "options": [
          {
            "label": "🤗 Menyambut ramah dan mengajaknya bermain bersama",
            "value": "ramah"
          },
          {
            "label": "🙈 Menjauhinya karena berbeda",
            "value": "jauh"
          },
          {
            "label": "😝 Mengejek cara bicaranya",
            "value": "ejek"
          }
        ],
        "answer": "ramah",
        "successMsg": "Luar biasa! Menghargai perbedaan adalah wujud nyata pengamalan Bhinneka Tunggal Ika!",
        "funFact": "Berteman dengan siapa saja memperluas wawasan kita tentang budaya daerah lain."
      },
      {
        "ageGroup": "6-7",
        "type": "match",
        "prompt": "Pasangkan jenis sampah dengan tempat sampah pilah yang sesuai!",
        "pairs": [
          {
            "left": "🍌 Kulit Pisang & Daun",
            "right": "🟢 Sampah Organik"
          },
          {
            "left": "🧴 Botol Plastik & Kaleng",
            "right": "🟡 Sampah Anorganik"
          },
          {
            "left": "🔋 Baterai Bekas",
            "right": "🔴 Sampah B3 (Berbahaya)"
          }
        ],
        "successMsg": "Cerdas! Memilah sampah sejak dari rumah sangat membantu petugas kebersihan dan bumi!",
        "funFact": "Sampah organik dapat diolah menjadi pupuk kompos yang menyuburkan tanaman."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Saat keluar dari kamar tidur di siang hari yang terang, lampu dan kipas masih menyala. Apa yang sebaiknya dilakukan?",
        "visual": "💡 🌀 ➔ ❓",
        "options": [
          {
            "label": "🔌 Mematikan lampu dan kipas untuk hemat energi",
            "value": "matikan"
          },
          {
            "label": "🚪 Membiarkan menyala sepanjang hari",
            "value": "nyala"
          },
          {
            "label": "📺 Menyalakan TV juga",
            "value": "tv"
          }
        ],
        "answer": "matikan",
        "successMsg": "Hebat! Menghemat listrik membantu menjaga bumi dan meringankan tagihan keluarga!",
        "funFact": "Sebagian besar listrik masih dihasilkan dari pembangkit yang memakai sumber daya alam."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Tidak sengaja kamu menjatuhkan gelas hingga pecah. Sikap jujur dan berani yang benar adalah...",
        "visual": "🥛 💥 ➔ ❓",
        "options": [
          {
            "label": "🗣️ Mengakui dengan jujur & meminta maaf kepada orang tua",
            "value": "jujur"
          },
          {
            "label": "👉 Menyalahkan adik atau kucing",
            "value": "salahkan"
          },
          {
            "label": "🤫 Diam saja dan pergi",
            "value": "diam"
          }
        ],
        "answer": "jujur",
        "successMsg": "Luar biasa! Kejujuran membuat orang tua percaya dan bangga padamu!",
        "funFact": "Orang yang jujur akan selalu dipercaya oleh teman, guru, dan keluarga."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Keamanan Digital: Saat bermain game atau internet, ada orang asing meminta alamat rumah dan kata sandimu. Apa tindakanmu?",
        "visual": "🛡️ Keamanan Berinternet Anak",
        "options": [
          {
            "label": "🚫 Tolak, jangan berikan data pribadi, & lapor orang tua",
            "value": "tolak"
          },
          {
            "label": "📝 Langsung menulis alamat lengkap",
            "value": "beri"
          },
          {
            "label": "🔑 Memberikan kata sandi akun",
            "value": "sandi"
          }
        ],
        "answer": "tolak",
        "successMsg": "Anak cerdas digital! Data pribadi seperti alamat, sekolah, dan kata sandi harus dijaga rahasia!",
        "funFact": "Selalu diskusikan dengan orang tua jika menemui hal mencurigakan saat menggunakan gawai."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Kamu mendapat uang saku Rp10.000. Kebiasaan finansial yang bijak sejak kecil adalah...",
        "visual": "🐷 Celengan & Pengelolaan Uang",
        "options": [
          {
            "label": "💰 Menyisihkan sebagian untuk ditabung di celengan",
            "value": "nabung"
          },
          {
            "label": "💸 Menghabiskan semuanya untuk jajan sekaligus",
            "value": "habis"
          },
          {
            "label": "🗑️ Membuang uang receh",
            "value": "buang"
          }
        ],
        "answer": "nabung",
        "successMsg": "Hebat! Menabung melatih kita membedakan antara 'kebutuhan' dan 'keinginan'!",
        "funFact": "Tabungan yang dikumpulkan sedikit demi sedikit dapat dipakai membeli buku atau keperluan penting."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Ketika gagal menjawab soal sulit atau kalah dalam perlombaan, pola pikir berkembang (Growth Mindset) yang baik adalah...",
        "visual": "🌱 'Aku belum bisa, tapi aku akan berlatih lagi!'",
        "options": [
          {
            "label": "💪 Tetap semangat belajar dari kesalahan & coba lagi",
            "value": "semangat"
          },
          {
            "label": "😭 Menyerah dan tidak mau belajar lagi",
            "value": "menyerah"
          },
          {
            "label": "😡 Menyalahkan soalnya",
            "value": "salah"
          }
        ],
        "answer": "semangat",
        "successMsg": "Luar biasa! Setiap kesalahan adalah langkah menuju keberhasilan yang lebih besar!",
        "funFact": "Otak manusia seperti otot: semakin sering dilatih memecahkan tantangan, semakin kuat koneksinya."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Saat melihat keran air di kamar mandi menetes terus karena kurang rapat ditutup, apa yang harus kamu lakukan?",
        "visual": "🚰 💧 Hemat Air Bersih",
        "options": [
          {
            "label": "🔧 Memutar keran hingga tertutup rapat agar air tidak terbuang",
            "value": "tutup"
          },
          {
            "label": "🚶 Membiarkannya menetes semalaman",
            "value": "biar"
          },
          {
            "label": "💦 Membuka keran lebih besar",
            "value": "besar"
          }
        ],
        "answer": "tutup",
        "successMsg": "Pahlawan Air! Menutup keran dengan rapat menghemat puluhan liter air bersih setiap hari!",
        "funFact": "Air bersih sangat berharga dan dibutuhkan oleh seluruh makhluk hidup di Bumi."
      },
      {
        "ageGroup": "8-9",
        "type": "choice",
        "prompt": "Jika melihat teman diejek atau dirundung (bullying) di sekolah, sikap berani dan peduli yang tepat adalah...",
        "visual": "🛡️ Stop Perundungan (Anti-Bullying)",
        "options": [
          {
            "label": "🗣️ Membela teman dengan baik & segera melapor kepada guru",
            "value": "lapor"
          },
          {
            "label": "😂 Ikut menertawakan bersama",
            "value": "tertawa"
          },
          {
            "label": "📹 Merekamnya untuk bercanda",
            "value": "rekam"
          }
        ],
        "answer": "lapor",
        "successMsg": "Sangat berani dan mulia! Melindungi teman dan melapor ke guru menghentikan perundungan!",
        "funFact": "Sekolah yang aman dan ramah membuat semua anak senang belajar."
      },
      {
        "ageGroup": "8-9",
        "type": "sequence",
        "prompt": "Susun urutan jadwal sore yang seimbang dan sehat setelah pulang sekolah:",
        "targetSequence": [
          "🍱 Makan & Istirahat",
          "📚 Kerjakan PR",
          "⚽ Bermain / Olahraga"
        ],
        "choices": [
          "⚽ Bermain / Olahraga",
          "🍱 Makan & Istirahat",
          "📚 Kerjakan PR"
        ],
        "successMsg": "Hebat! Manajemen waktu yang seimbang antara istirahat, belajar, dan bermain membuat tubuh bugar!",
        "funFact": "Tidur malam yang cukup (8–10 jam untuk anak) membantu otak menyimpan pelajaran hari ini."
      },
      {
        "ageGroup": "8-9",
        "type": "match",
        "prompt": "Pasangkan kebiasaan baik dengan manfaat positifnya bagi masa depanmu!",
        "pairs": [
          {
            "left": "📚 Membaca 15 menit/hari",
            "right": "Wawasan luas & cerdas"
          },
          {
            "left": "🏃 Olahraga teratur",
            "right": "Tubuh bugar & kuat"
          },
          {
            "left": "🤝 Berbagi & menolong",
            "right": "Banyak sahabat & disayang"
          }
        ],
        "successMsg": "Selamat! Kamu menuntaskan seluruh 20 level Dunia Karakter & Kebiasaan Baik!",
        "funFact": "Kebiasaan kecil yang dilakukan setiap hari akan membentuk karakter hebat di masa depan."
      }
    ]
  }
};

const STICKER_CATALOG = [
  {
    "id": "petani_cilik",
    "name": "Juara Matematika",
    "icon": "🍎",
    "desc": "Tuntaskan Dunia Matematika"
  },
  {
    "id": "bintang_bahasa",
    "name": "Bintang Literasi",
    "icon": "🔤",
    "desc": "Tuntaskan Dunia Bahasa"
  },
  {
    "id": "sahabat_alam",
    "name": "Sahabat Sains",
    "icon": "🦋",
    "desc": "Tuntaskan Dunia Sains & Alam"
  },
  {
    "id": "insinyur_cilik",
    "name": "Insinyur Logika",
    "icon": "🤖",
    "desc": "Tuntaskan Logika & Coding"
  },
  {
    "id": "duta_nusantara",
    "name": "Duta Nusantara",
    "icon": "🇮🇩",
    "desc": "Tuntaskan Budaya Nusantara"
  },
  {
    "id": "anak_hebat",
    "name": "Karakter Terpuji",
    "icon": "💖",
    "desc": "Tuntaskan Kebiasaan Baik"
  },
  {
    "id": "bintang_20",
    "name": "Kolektor 20 Bintang",
    "icon": "⭐",
    "desc": "Kumpulkan 20 Bintang"
  },
  {
    "id": "bintang_60",
    "name": "Bintang Master 60",
    "icon": "🏅",
    "desc": "Kumpulkan 60 Bintang"
  },
  {
    "id": "bintang_120",
    "name": "Legenda 120 Bintang",
    "icon": "🏆",
    "desc": "Kumpulkan Semua 120 Bintang"
  }
];
