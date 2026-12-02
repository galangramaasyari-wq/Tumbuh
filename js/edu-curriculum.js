const EDU_CURRICULUM = {
  counting: {
    title: "Berhitung & Panen Kebun",
    badge: "🍎 Berhitung",
    stickerId: "petani_cilik",
    levels: [
      {
        prompt: "Ayo sentuh setiap apel untuk menghitungnya! Ada berapa apel merah di kebun?",
        itemEmoji: "🍎",
        count: 3,
        options: [2, 3, 4],
        answer: 3,
        successMsg: "Hebat! Ada 3 apel merah yang segar!"
      },
      {
        prompt: "Hitung jumlah wortel oranye yang dipanen kelinci! Ada berapa semuanya?",
        itemEmoji: "🥕",
        count: 5,
        options: [4, 5, 6],
        answer: 5,
        successMsg: "Pintar sekali! Semuanya ada 5 wortel!"
      },
      {
        prompt: "Kupu-kupu hinggap di bunga! Ayo hitung ada berapa kupu-kupu cantik?",
        itemEmoji: "🦋",
        count: 4,
        options: [3, 4, 5],
        answer: 4,
        successMsg: "Luar biasa! Ada 4 kupu-kupu terbang ceria!"
      },
      {
        prompt: "Bintang malam bersinar terang! Hitung ada berapa bintang di langit?",
        itemEmoji: "⭐",
        count: 6,
        options: [5, 6, 7],
        answer: 6,
        successMsg: "Cerdas! Kamu berhasil menghitung 6 bintang!"
      }
    ]
  },

  nature_story: {
    title: "Cerita Sains & Alam",
    badge: "🌱 Sains & Alam",
    stickerId: "sahabat_alam",
    levels: [
      {
        prompt: "Biji bunga matahari tertidur di dalam tanah. Apa yang dibutuhkan biji agar bisa tumbuh menjadi tunas?",
        visual: "🌰 + ❓ ➔ 🌱",
        options: [
          { label: "💧 Air & Cahaya Matahari", value: "air" },
          { label: "🧱 Batu & Pasir Kering", value: "batu" },
          { label: "🍬 Permen Manis", value: "permen" }
        ],
        answer: "air",
        successMsg: "Benar! Air dan cahaya matahari membuat biji tumbuh sehat!"
      },
      {
        prompt: "Lebah kecil terbang dari satu bunga ke bunga lain. Apa yang dikumpulkan lebah untuk membuat madu?",
        visual: "🐝 + 🌸 ➔ 🍯",
        options: [
          { label: "🌸 Nektar Bunga", value: "nektar" },
          { label: "🍂 Daun Kering", value: "daun" },
          { label: "🧊 Es Batu", value: "es" }
        ],
        answer: "nektar",
        successMsg: "Tepat sekali! Lebah mengumpulkan nektar bunga untuk membuat madu!"
      },
      {
        prompt: "Ulat kecil makan banyak daun hijau lalu tidur di dalam kepompong. Ia akan berubah menjadi apa?",
        visual: "🐛 ➔ 🫛 ➔ ❓",
        options: [
          { label: "🐸 Katak Hijau", value: "katak" },
          { label: "🦋 Kupu-kupu Indah", value: "kupu" },
          { label: "🐟 Ikan Mas", value: "ikan" }
        ],
        answer: "kupu",
        successMsg: "Hebat! Ulat bermetamorfosis menjadi kupu-kupu yang indah!"
      }
    ]
  },

  logic_sequence: {
    title: "Logika Urutan & Coding Cilik",
    badge: "🤖 Logika",
    stickerId: "insinyur_cilik",
    levels: [
      {
        prompt: "Susun 3 langkah merawat tanaman dari awal hingga tumbuh mekar! Klik kartu sesuai urutan:",
        targetSequence: ["🌰 Tanam Biji", "💧 Siram Air", "🌻 Bunga Mekar"],
        choices: ["🌻 Bunga Mekar", "🌰 Tanam Biji", "💧 Siram Air"],
        successMsg: "Urutan sempurna! Tanam biji, siram air, lalu bunga pun mekar!"
      },
      {
        prompt: "Bantu Robot Tumbuh berjalan mengambil penyiram air! Klik perintah arah: Kanan, Kanan, Atas.",
        targetSequence: ["➡️ Kanan", "➡️ Kanan", "⬆️ Atas"],
        choices: ["➡️ Kanan", "⬆️ Atas", "⬅️ Kiri"],
        successMsg: "Berhasil! Robot Tumbuh sampai di tujuan dengan tepat!"
      },
      {
        prompt: "Lengkapi pola warna buah berikut: Merah, Kuning, Merah, ...",
        targetSequence: ["🍎 Merah", "🍌 Kuning", "🍎 Merah", "🍌 Kuning"],
        preset: ["🍎 Merah", "🍌 Kuning", "🍎 Merah"],
        choices: ["🍌 Kuning", "🍇 Ungu", "🍏 Hijau"],
        successMsg: "Hebat! Kamu menemukan pola warna yang tepat!"
      }
    ]
  }
};

const STICKER_CATALOG = [
  { id: "petani_cilik", name: "Juara Berhitung", icon: "🍎", desc: "Selesaikan Kebun Berhitung" },
  { id: "sahabat_alam", name: "Sahabat Alam", icon: "🌻", desc: "Selesaikan Cerita Sains" },
  { id: "insinyur_cilik", name: "Ahli Logika", icon: "🤖", desc: "Selesaikan Logika Cilik" },
  { id: "bintang_5", name: "Kolektor 5 Bintang", icon: "⭐", desc: "Kumpulkan 5 Bintang" },
  { id: "bintang_10", name: "Bintang Super", icon: "🏆", desc: "Kumpulkan 10 Bintang" },
  { id: "penjelajah", name: "Penjelajah Cilik", icon: "🚀", desc: "Mainkan Semua Kategori" }
];
