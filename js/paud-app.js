const INTRO_DATA = {
  hewan_svg: {
    title: '🦁 Mengenal Hewan',
    emoji: '🦁',
    btnColor: 'orange',
    desc: 'Lihat gambar 12 hewan lucu dan dengarkan namanya!'
  },
  warna: {
    title: '🎨 Mengenal Warna',
    emoji: '🎨',
    btnColor: 'red',
    desc: 'Sentuh 9 kotak warna cerah untuk mendengar nama warnanya!'
  },
  bentuk: {
    title: '🔺 Mengenal Bentuk',
    emoji: '🔺',
    btnColor: 'blue',
    desc: 'Kenali bentuk lingkaran, segitiga, kotak, dan lainnya!',
    items: [
      { visual: '⭕', name: 'Lingkaran', desc: 'Bulat seperti bola dan roda!' },
      { visual: '🔺', name: 'Segitiga', desc: 'Punya tiga sudut runcing seperti gunung!' },
      { visual: '⬜', name: 'Persegi', desc: 'Punya empat sisi sama panjang seperti dadu!' },
      { visual: '▬', name: 'Persegi Panjang', desc: 'Bentuk kotak memanjang seperti pintu!' },
      { visual: '🥚', name: 'Oval', desc: 'Bentuk lonjong seperti telur ayam!' },
      { visual: '⭐', name: 'Bintang', desc: 'Bersinar berkelip di langit malam!' },
      { visual: '❤️', name: 'Hati', desc: 'Tanda kasih sayang!' },
      { visual: '⬡', name: 'Segi Enam', desc: 'Punya enam sisi seperti sarang lebah!' }
    ]
  },
  ukuran: {
    title: '📏 Besar & Kecil',
    emoji: '🐘',
    btnColor: 'teal',
    desc: 'Bandingkan benda yang besar dan yang kecil!',
    items: [
      { big: { emoji: '🐘', label: 'Gajah (Besar)' }, small: { emoji: '🐭', label: 'Tikus (Kecil)' }, speech: 'Gajah berbadan besar, sedangkan tikus berbadan kecil.' },
      { big: { emoji: '🐋', label: 'Paus (Besar)' }, small: { emoji: '🐝', label: 'Lebah (Kecil)' }, speech: 'Ikan paus sangat besar, sedangkan lebah sangat kecil.' },
      { big: { emoji: '🦒', label: 'Jerapah (Tinggi)' }, small: { emoji: '🐢', label: 'Kura-kura (Pendek)' }, speech: 'Jerapah berleher tinggi, sedangkan kura-kura pendek.' },
      { big: { emoji: '🌳', label: 'Pohon (Besar)' }, small: { emoji: '🌱', label: 'Tunas (Kecil)' }, speech: 'Pohon tumbuh besar, sedangkan tunas masih kecil.' }
    ]
  },
  angka: {
    title: '🔢 Mengenal Angka',
    emoji: '🔢',
    btnColor: 'green',
    desc: 'Kenali angka 1 sampai 10 beserta jumlah bendanya!',
    items: [
      { num: 1, name: 'Satu', emoji: '🍎', speech: 'Ini angka satu. Ada satu buah apel.' },
      { num: 2, name: 'Dua', emoji: '🦆🦆', speech: 'Ini angka dua. Ada dua ekor bebek.' },
      { num: 3, name: 'Tiga', emoji: '🎈🎈🎈', speech: 'Ini angka tiga. Ada tiga balon warna-warni.' },
      { num: 4, name: 'Empat', emoji: '🚗🚗🚗🚗', speech: 'Ini angka empat. Ada empat mobil.' },
      { num: 5, name: 'Lima', emoji: '⭐⭐⭐⭐⭐', speech: 'Ini angka lima. Ada lima bintang.' },
      { num: 6, name: 'Enam', emoji: '🍊🍊🍊🍊🍊🍊', speech: 'Ini angka enam. Ada enam buah jeruk.' },
      { num: 7, name: 'Tujuh', emoji: '🐠🐠🐠🐠🐠🐠🐠', speech: 'Ini angka tujuh. Ada tujuh ekor ikan.' },
      { num: 8, name: 'Delapan', emoji: '🌸🌸🌸🌸🌸🌸🌸🌸', speech: 'Ini angka delapan. Ada delapan bunga.' },
      { num: 9, name: 'Sembilan', emoji: '🍓🍓🍓🍓🍓🍓🍓🍓🍓', speech: 'Ini angka sembilan. Ada sembilan stroberi.' },
      { num: 10, name: 'Sepuluh', emoji: '🦋🦋🦋🦋🦋🦋🦋🦋🦋🦋', speech: 'Ini angka sepuluh. Ada sepuluh kupu-kupu.' }
    ]
  },
  huruf: {
    title: '🔤 Mengenal Huruf A–Z',
    emoji: '🔤',
    btnColor: 'purple',
    desc: 'Sentuh huruf A sampai Z untuk mendengar bunyi dan contoh katanya!',
    items: [
      { letter: 'A', word: 'Apel', emoji: '🍎' }, { letter: 'B', word: 'Bola', emoji: '⚽' },
      { letter: 'C', word: 'Cicak', emoji: '🦎' }, { letter: 'D', word: 'Domba', emoji: '🐑' },
      { letter: 'E', word: 'Elang', emoji: '🦅' }, { letter: 'F', word: 'Flamingo', emoji: '🦩' },
      { letter: 'G', word: 'Gajah', emoji: '🐘' }, { letter: 'H', word: 'Harimau', emoji: '🐯' },
      { letter: 'I', word: 'Ikan', emoji: '🐟' }, { letter: 'J', word: 'Jerapah', emoji: '🦒' },
      { letter: 'K', word: 'Kucing', emoji: '🐱' }, { letter: 'L', word: 'Lebah', emoji: '🐝' },
      { letter: 'M', word: 'Matahari', emoji: '☀️' }, { letter: 'N', word: 'Nanas', emoji: '🍍' },
      { letter: 'O', word: 'Obor', emoji: '🔦' }, { letter: 'P', word: 'Pisang', emoji: '🍌' },
      { letter: 'Q', word: 'Quran', emoji: '📖' }, { letter: 'R', word: 'Rusa', emoji: '🦌' },
      { letter: 'S', word: 'Sapi', emoji: '🐮' }, { letter: 'T', word: 'Topi', emoji: '🎩' },
      { letter: 'U', word: 'Ular', emoji: '🐍' }, { letter: 'V', word: 'Vas Bunga', emoji: '🏺' },
      { letter: 'W', word: 'Wortel', emoji: '🥕' }, { letter: 'X', word: 'Xilofon', emoji: '🎶' },
      { letter: 'Y', word: 'Yoyo', emoji: '🪀' }, { letter: 'Z', word: 'Zebra', emoji: '🦓' }
    ]
  },
  kebiasaan: {
    title: '🌟 Kebiasaan Baik',
    emoji: '🧼',
    btnColor: 'teal',
    desc: 'Mengenal langkah-langkah kebiasaan baik sehari-hari!',
    items: [
      { title: 'Mencuci Tangan', steps: ['💧 Basahi Tangan', '🧼 Pakai Sabun', '🚿 Bilas Bersih'] },
      { title: 'Menggosok Gigi', steps: ['🪥 Oles Pasta Gigi', '😁 Sikat Gigi', '💧 Kumur Air Bersih'] },
      { title: 'Sebelum Tidur', steps: ['😁 Gosok Gigi', '🛌 Naik ke Kasur', '🤲 Berdoa Tidur'] },
      { title: 'Anak Santun', steps: ['🗣️ Ucap Tolong', '🙏 Ucap Maaf', '😊 Ucap Terima Kasih'] }
    ]
  },
  hijaiyah: {
    title: '🕌 Huruf Hijaiyah',
    emoji: '🕌',
    btnColor: 'indigo',
    desc: 'Mengenal huruf-huruf Hijaiyah dari Alif sampai Ya!',
    items: [
      { ar: 'ا', name: 'Alif' }, { ar: 'ب', name: 'Ba' }, { ar: 'ت', name: 'Ta' }, { ar: 'ث', name: 'Tsa' },
      { ar: 'ج', name: 'Jim' }, { ar: 'ح', name: 'Ha' }, { ar: 'خ', name: 'Kha' }, { ar: 'د', name: 'Dal' },
      { ar: 'ذ', name: 'Dzal' }, { ar: 'ر', name: 'Ra' }, { ar: 'ز', name: 'Zai' }, { ar: 'س', name: 'Sin' },
      { ar: 'ش', name: 'Syin' }, { ar: 'ص', name: 'Shad' }, { ar: 'ض', name: 'Dhad' }, { ar: 'ط', name: 'Tha' },
      { ar: 'ظ', name: 'Zha' }, { ar: 'ع', name: 'Ain' }, { ar: 'غ', name: 'Ghain' }, { ar: 'ف', name: 'Fa' },
      { ar: 'ق', name: 'Qaf' }, { ar: 'ك', name: 'Kaf' }, { ar: 'ل', name: 'Lam' }, { ar: 'م', name: 'Mim' },
      { ar: 'ن', name: 'Nun' }, { ar: 'و', name: 'Wawu' }, { ar: 'هـ', name: 'Ha Besar' }, { ar: 'ي', name: 'Ya' }
    ]
  },
  juz30: {
    title: '📖 Menyimak Juz 30',
    emoji: '📖',
    btnColor: 'emerald',
    desc: 'Dengarkan bacaan murattal Juz 30 & Al-Fatihah per ayat!'
  }
};

class SimpleIntroApp {
  constructor() {
    this.currentWorld = null;
    this.currentIndex = 0;
    this.isAutoPlaySurah = false;
  }

  init() {
    this.renderHub();
    document.getElementById('btnBackHub').onclick = () => {
      paudAudio.stopAll();
      this.isAutoPlaySurah = false;
      this.showScreen('hubScreen');
    };
    document.getElementById('btnToggleSound').onclick = (e) => {
      paudAudio.soundEnabled = !paudAudio.soundEnabled;
      if (!paudAudio.soundEnabled) paudAudio.stopAll();
      e.currentTarget.textContent = paudAudio.soundEnabled ? '🔊 Suara: Nyala' : '🔇 Suara: Mati';
    };
    document.getElementById('btnPrevItem').onclick = () => {
      paudAudio.stopAll();
      if (this.currentIndex > 0) {
        this.currentIndex--;
        this.renderStage();
      }
    };
    document.getElementById('btnNextItem').onclick = () => {
      paudAudio.stopAll();
      const total = this.getTotalItems(this.currentWorld);
      if (this.currentIndex < total - 1) {
        this.currentIndex++;
        this.renderStage();
      } else {
        this.showScreen('hubScreen');
      }
    };
    document.getElementById('btnSpeakPrompt').onclick = () => {
      const text = document.getElementById('promptText').textContent;
      paudAudio.speak(text);
    };
  }

  showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.getElementById('btnBackHub').style.display = id === 'stageScreen' ? 'inline-flex' : 'none';
  }

  renderHub() {
    const grid = document.getElementById('worldGrid');
    grid.innerHTML = '';
    Object.entries(INTRO_DATA).forEach(([key, w]) => {
      const card = document.createElement('div');
      card.className = 'world-card';
      card.innerHTML = `
        <span class="world-emoji">${w.emoji}</span>
        <div class="world-title">${w.title}</div>
        <div class="world-desc">${w.desc}</div>
        <button class="chunky-btn ${w.btnColor}">Mulai Mengenal</button>
      `;
      card.onclick = () => {
        paudAudio.playPop();
        this.currentWorld = key;
        this.currentIndex = 0;
        this.showScreen('stageScreen');
        this.renderStage();
      };
      grid.appendChild(card);
    });
  }

  getTotalItems(key) {
    if (key === 'hewan_svg') return Object.keys(ANIMAL_ART).length;
    if (key === 'warna') return COLOR_ITEMS.length;
    if (key === 'juz30') return PAUD_CURRICULUM.juz30.surahs.length;
    return INTRO_DATA[key].items.length;
  }

  renderStage() {
    const world = INTRO_DATA[this.currentWorld];
    const total = this.getTotalItems(this.currentWorld);
    const arena = document.getElementById('stageArena');
    const strip = document.getElementById('levelStrip');
    arena.innerHTML = '';
    strip.innerHTML = '';

    document.getElementById('stageBadge').textContent = `${world.title} • ${this.currentIndex + 1} dari ${total}`;
    document.getElementById('promptBox').style.display = this.currentWorld === 'juz30' ? 'none' : 'flex';

    // Strip navigasi cepat
    strip.style.display = 'flex';
    for (let i = 0; i < total; i++) {
      const btn = document.createElement('button');
      btn.className = 'lvl-btn' + (i === this.currentIndex ? ' active' : '');
      btn.textContent = this.currentWorld === 'juz30'
        ? PAUD_CURRICULUM.juz30.surahs[i].name.replace('QS. ', '')
        : i + 1;
      btn.onclick = () => {
        paudAudio.stopAll();
        this.currentIndex = i;
        this.renderStage();
      };
      strip.appendChild(btn);
    }

    if (this.currentWorld === 'hewan_svg') {
      const keys = Object.keys(ANIMAL_ART);
      const animal = ANIMAL_ART[keys[this.currentIndex]];
      const msg = `Ini adalah hewan ${animal.name}!`;
      document.getElementById('promptText').textContent = msg;
      paudAudio.speak(msg);

      const box = document.createElement('div');
      box.className = 'visual-stage-card';
      box.style.cssText = 'flex-direction:column; gap:12px; cursor:pointer; padding:20px;';
      box.innerHTML = `
        <div style="width:240px; height:240px; border-radius:20px; overflow:hidden;">
          <svg viewBox="0 0 300 300" width="100%" height="100%">${animal.svg}</svg>
        </div>
        <div style="font-size:1.6rem; font-weight:900; color:#1e293b;">${animal.name}</div>
      `;
      box.onclick = () => paudAudio.speak(msg);
      arena.appendChild(box);
    } else if (this.currentWorld === 'warna') {
      const c = COLOR_ITEMS[this.currentIndex];
      const msg = `${c.speech}, seperti ${c.emoji}`;
      document.getElementById('promptText').textContent = `${c.speech}!`;
      paudAudio.speak(c.speech);

      const card = document.createElement('div');
      card.className = 'color-swatch-box';
      card.style.cssText = `background:${c.hex}; color:${c.textColor}; width:260px; height:220px; flex-direction:column; gap:8px; cursor:pointer;`;
      card.innerHTML = `
        <span style="font-size:4rem;">${c.emoji}</span>
        <span style="font-size:1.8rem; font-weight:900;">${c.name}</span>
      `;
      card.onclick = () => paudAudio.speak(c.speech);
      arena.appendChild(card);
    } else if (this.currentWorld === 'bentuk') {
      const item = world.items[this.currentIndex];
      const msg = `Ini bentuk ${item.name}. ${item.desc}`;
      document.getElementById('promptText').textContent = msg;
      paudAudio.speak(msg);

      const card = document.createElement('div');
      card.className = 'visual-stage-card';
      card.style.cssText = 'flex-direction:column; gap:10px; padding:24px; cursor:pointer;';
      card.innerHTML = `
        <div style="font-size:5rem;">${item.visual}</div>
        <div style="font-size:1.7rem; font-weight:900;">${item.name}</div>
        <div style="font-size:1rem; color:#475569;">${item.desc}</div>
      `;
      card.onclick = () => paudAudio.speak(msg);
      arena.appendChild(card);
    } else if (this.currentWorld === 'ukuran') {
      const item = world.items[this.currentIndex];
      document.getElementById('promptText').textContent = item.speech;
      paudAudio.speak(item.speech);

      const row = document.createElement('div');
      row.className = 'size-compare-row';
      row.innerHTML = `
        <div class="size-item-btn">
          <span style="font-size:4.2rem;">${item.big.emoji}</span>
          <span style="font-weight:900;">${item.big.label}</span>
        </div>
        <div class="size-item-btn">
          <span style="font-size:2.1rem;">${item.small.emoji}</span>
          <span style="font-weight:900;">${item.small.label}</span>
        </div>
      `;
      arena.appendChild(row);
    } else if (this.currentWorld === 'angka') {
      const item = world.items[this.currentIndex];
      document.getElementById('promptText').textContent = item.speech;
      paudAudio.speak(item.speech);

      const card = document.createElement('div');
      card.className = 'visual-stage-card';
      card.style.cssText = 'flex-direction:column; gap:12px; padding:24px; cursor:pointer;';
      card.innerHTML = `
        <div style="font-size:4.5rem; font-weight:900; color:#15803d;">${item.num} (${item.name})</div>
        <div style="font-size:2.6rem; letter-spacing:4px;">${item.emoji}</div>
      `;
      card.onclick = () => paudAudio.speak(item.speech);
      arena.appendChild(card);
    } else if (this.currentWorld === 'huruf') {
      const item = world.items[this.currentIndex];
      const msg = `Huruf ${item.letter}, untuk ${item.word}!`;
      document.getElementById('promptText').textContent = msg;
      paudAudio.speak(msg);

      const card = document.createElement('div');
      card.className = 'visual-stage-card';
      card.style.cssText = 'flex-direction:column; gap:10px; padding:24px; cursor:pointer;';
      card.innerHTML = `
        <div style="font-size:5rem; font-weight:900; color:#6d28d9;">${item.letter}</div>
        <div style="font-size:3.5rem;">${item.emoji}</div>
        <div style="font-size:1.5rem; font-weight:800;">${item.word}</div>
      `;
      card.onclick = () => paudAudio.speak(msg);
      arena.appendChild(card);
    } else if (this.currentWorld === 'kebiasaan') {
      const item = world.items[this.currentIndex];
      const msg = `Kebiasaan baik: ${item.title}. ${item.steps.join(', ')}`;
      document.getElementById('promptText').textContent = `Kebiasaan Baik: ${item.title}`;
      paudAudio.speak(msg);

      const row = document.createElement('div');
      row.className = 'options-row';
      item.steps.forEach((st, i) => {
        const pill = document.createElement('div');
        pill.className = 'answer-tile';
        pill.style.cursor = 'pointer';
        pill.textContent = `${i + 1}. ${st}`;
        pill.onclick = () => paudAudio.speak(st);
        row.appendChild(pill);
      });
      arena.appendChild(row);
    } else if (this.currentWorld === 'hijaiyah') {
      const item = world.items[this.currentIndex];
      const msg = `Ini adalah huruf Hijaiyah ${item.name}`;
      document.getElementById('promptText').textContent = `${msg} (${item.ar})`;
      paudAudio.speak(msg);

      const card = document.createElement('div');
      card.className = 'hijaiyah-stage-card';
      card.style.cssText = 'flex-direction:column; gap:8px; cursor:pointer; padding:24px;';
      card.innerHTML = `
        <div class="hijaiyah-arabic-glyph">${item.ar}</div>
        <div style="font-size:1.8rem; font-weight:900; color:#3730a3;">${item.name}</div>
      `;
      card.onclick = () => paudAudio.speak(msg);
      arena.appendChild(card);
    } else if (this.currentWorld === 'juz30') {
      this.renderQuranIntro(arena, PAUD_CURRICULUM.juz30.surahs[this.currentIndex]);
    }
  }

  async renderQuranIntro(arena, surah) {
    const header = document.createElement('div');
    header.className = 'quran-header-card';
    header.innerHTML = `
      <h2 style="font-size:1.5rem; color:#064e3b;">${surah.name}</h2>
      <p style="font-size:0.95rem; color:#047857; font-weight:700;">${surah.meaning}</p>
      <div class="quran-controls">
        <button id="btnPlayFull" class="chunky-btn emerald">▶️ Dengarkan Surat</button>
        <button id="btnStopFull" class="chunky-btn orange">⏹️ Berhenti</button>
      </div>
    `;
    arena.appendChild(header);

    let ayatList = surah.ayat && surah.ayat.length ? surah.ayat : [];
    if (!ayatList.length) {
      try {
        const res = await fetch(`https://api.alquran.cloud/v1/surah/${surah.surahNumber}/editions/quran-uthmani,id.indonesian`);
        const json = await res.json();
        ayatList = json.data[0].ayahs.map((a, idx) => ({
          num: a.numberInSurah,
          arabic: a.text,
          arti: json.data[1].ayahs[idx]?.text || ''
        }));
      } catch (e) {}
    }

    const list = document.createElement('div');
    list.className = 'ayat-list';
    ayatList.forEach((ay, idx) => {
      const card = document.createElement('div');
      card.className = 'ayat-card';
      card.id = `ayat-card-${idx}`;
      card.innerHTML = `
        <div class="ayat-top">
          <span class="ayat-num">${ay.num}</span>
          <div class="ayat-arabic">${ay.arabic}</div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div class="ayat-arti">"${ay.arti}"</div>
          <button class="chunky-btn teal small">🔊 Dengar</button>
        </div>
      `;
      card.querySelector('button').onclick = () => {
        this.isAutoPlaySurah = false;
        this.playAyat(surah, ayatList, idx);
      };
      list.appendChild(card);
    });
    arena.appendChild(list);

    document.getElementById('btnPlayFull').onclick = () => {
      this.isAutoPlaySurah = true;
      this.playAyat(surah, ayatList, 0);
    };
    document.getElementById('btnStopFull').onclick = () => {
      this.isAutoPlaySurah = false;
      paudAudio.stopAll();
    };
  }

  playAyat(surah, list, idx) {
    if (idx >= list.length) {
      this.isAutoPlaySurah = false;
      return;
    }
    document.querySelectorAll('.ayat-card').forEach((el, i) => el.classList.toggle('playing', i === idx));
    paudAudio.playHusaryAyat(surah.surahNumber, list[idx].num, list[idx].arabic, () => {
      if (this.isAutoPlaySurah) this.playAyat(surah, list, idx + 1);
    });
  }
}

window.addEventListener('DOMContentLoaded', () => new SimpleIntroApp().init());