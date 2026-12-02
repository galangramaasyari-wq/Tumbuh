const STORY_SCENES = {
  halaman_depan: {
    chapter: "Bab 1: Halaman Belakang yang Sunyi",
    bgGradient: "linear-gradient(180deg, #d8e6df 0%, #efe6d5 100%)",
    narration:
      "Di sudut halaman rumah tua, terdapat sepetak tanah kering yang lama ditinggalkan. Angin sore berembus pelan. Coba klik benda-benda di sekitar halaman untuk memeriksanya.",
    hotspots: [
      {
        id: "gundukan_tanah",
        label: "Gundukan Tanah Kering",
        icon: "🌱",
        x: 50,
        y: 65,
        onClickText:
          "Tanah ini sangat kering, namun ada sebutir benih kecil yang tertidur di dalamnya. Ia butuh air dan cahaya.",
        requiresItem: "gembor_air",
        onUseItemText:
          "Kamu menyiramkan air jernih dari gembor tua. Tanah perlahan menyerap air dan tunas hijau kecil mulai menyembul!",
        nextSceneOnUse: "tunas_tumbuh"
      },
      {
        id: "kotak_kayu",
        label: "Kotak Kayu Tua",
        icon: "📦",
        x: 22,
        y: 70,
        giveItem: { id: "kunci_berkarat", name: "Kunci Kuningan", icon: "🗝️" },
        onClickText:
          "Di balik tumpukan daun kering di dekat kotak kayu, kamu menemukan sebuah Kunci Kuningan kecil!",
        collectedText: "Kotak kayu ini sudah kosong."
      },
      {
        id: "gudang_kecil",
        label: "Pintu Gudang Kebun",
        icon: "🚪",
        x: 80,
        y: 52,
        onClickText: "Pintu gudang ini terkunci rapat dengan gembok kuningan kecil.",
        requiresItem: "kunci_berkarat",
        onUseItemText: "Kunci Kuningan pas sekali! Pintu gudang terbuka dengan derit pelan.",
        nextSceneOnUse: "dalam_gudang"
      }
    ],
    choices: []
  },

  dalam_gudang: {
    chapter: "Bab 1: Gudang Perkakas Tua",
    bgGradient: "linear-gradient(180deg, #cfc5b4 0%, #e5dccb 100%)",
    narration:
      "Cahaya matahari masuk melalui celah papan kayu gudang. Aroma tanah basah dan kayu lapuk terasa menenangkan.",
    hotspots: [
      {
        id: "rak_gembor",
        label: "Gembor Penyiram",
        icon: "🚿",
        x: 38,
        y: 62,
        giveItem: { id: "gembor_air", name: "Gembor Berisi Air", icon: "💧" },
        onClickText:
          "Kamu mengambil Gembor Penyiram yang masih terisi penuh air hujan semalam!",
        collectedText: "Rak kayu tempat gembor tadi kini kosong."
      },
      {
        id: "catatan_kakek",
        label: "Buku Catatan Lusuh",
        icon: "📖",
        x: 68,
        y: 68,
        onClickText:
          "Tertulis di halaman pertama: 'Segala yang dirawat dengan sabar akan menemukan waktunya untuk tumbuh.'"
      }
    ],
    choices: [
      {
        text: "← Kembali ke Halaman Belakang",
        targetScene: "halaman_depan"
      }
    ]
  },

  tunas_tumbuh: {
    chapter: "Bab 2: Cahaya Pertama",
    bgGradient: "linear-gradient(180deg, #cbe4d8 0%, #f5ebd6 100%)",
    narration:
      "Tunas kecil itu kini berdiri tegak menyambut cahaya senja. Daun pertamanya berkilau lembut. Perjalanan merawat kehidupan baru saja dimulai.",
    hotspots: [
      {
        id: "tunas_harapan",
        label: "Tunas Harapan",
        icon: "🌿",
        x: 50,
        y: 62,
        onClickText:
          "Daunnya terasa hangat. Terima kasih telah sabar mencari cara untuk membuatnya tumbuh."
      }
    ],
    choices: [
      {
        text: "Baca Ulang dari Awal",
        action: "reset"
      }
    ]
  }
};
