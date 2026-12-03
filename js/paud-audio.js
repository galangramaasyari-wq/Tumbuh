class PaudAudioEngine {
  constructor() {
    this.soundEnabled = true;
    this.ctx = null;
    this.quranPlayer = new Audio();
    this.sfxPlayer = new Audio();
    this.isPlayingQuran = false;

    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
      };
    }
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  stopAll() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.quranPlayer.pause();
    this.quranPlayer.currentTime = 0;
    this.quranPlayer.onended = null;
    this.quranPlayer.onerror = null;
    this.isPlayingQuran = false;

    this.sfxPlayer.pause();
    this.sfxPlayer.currentTime = 0;
    this.sfxPlayer.onended = null;
    this.sfxPlayer.onerror = null;
  }

  speak(text, rate = 0.92, onStart = null, onEnd = null) {
    if (!this.soundEnabled) {
      if (onEnd) onEnd();
      return;
    }
    this.stopAll();
    if ('speechSynthesis' in window) {
      const cleanText = text.replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '').trim();
      const utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = 'id-ID';
      utter.rate = rate;
      utter.pitch = 1.14;

      const voices = window.speechSynthesis.getVoices();
      const idVoice = voices.find(v => v.lang && v.lang.toLowerCase().includes('id'));
      if (idVoice) utter.voice = idVoice;

      utter.onstart = () => { if (onStart) onStart(); };
      utter.onend = () => { if (onEnd) onEnd(); };
      utter.onerror = () => { if (onEnd) onEnd(); };
      window.speechSynthesis.speak(utter);
    } else {
      if (onStart) onStart();
      setTimeout(() => { if (onEnd) onEnd(); }, 800);
    }
  }

  playLocalAudio(src, fallbackText = '', onEnd = null, rate = 0.88) {
    if (!this.soundEnabled) {
      if (onEnd) onEnd();
      return;
    }
    this.stopAll();
    if (!src) {
      this.speak(fallbackText, rate, null, onEnd);
      return;
    }

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      if (onEnd) onEnd();
    };

    this.sfxPlayer.src = src;
    this.sfxPlayer.onended = finish;
    this.sfxPlayer.onerror = () => {
      if (settled) return;
      if (fallbackText) {
        this.speak(fallbackText, rate, null, finish);
      } else {
        finish();
      }
    };

    const p = this.sfxPlayer.play();
    if (p && p.catch) {
      p.catch(() => {
        if (this.sfxPlayer.onerror) this.sfxPlayer.onerror();
      });
    }
  }

  playHusaryAyat(surahNum, ayatNum, arabicFallbackText, onEndedCallback, onErrorCallback) {
    this.stopAll();
    const sPad = String(surahNum).padStart(3, '0');
    const aPad = String(ayatNum).padStart(3, '0');
    const url = `https://everyayah.com/data/Husary_128kbps/${sPad}${aPad}.mp3`;

    this.quranPlayer.src = url;
    this.isPlayingQuran = true;

    this.quranPlayer.onended = () => {
      this.isPlayingQuran = false;
      if (onEndedCallback) onEndedCallback();
    };

    let failed = false;
    this.quranPlayer.onerror = () => {
      if (failed) return;
      failed = true;
      this.isPlayingQuran = false;
      if ('speechSynthesis' in window && arabicFallbackText) {
        const utter = new SpeechSynthesisUtterance(arabicFallbackText);
        utter.lang = 'ar-SA';
        utter.rate = 0.78;
        utter.onend = () => { if (onEndedCallback) onEndedCallback(); };
        window.speechSynthesis.speak(utter);
      }
      if (onErrorCallback) onErrorCallback();
    };

    const pp = this.quranPlayer.play();
    if (pp && pp.catch) pp.catch(() => { if (this.quranPlayer.onerror) this.quranPlayer.onerror(); });
  }

  playNote(freq, duration = 0.15, type = 'sine', delay = 0) {
    if (!this.soundEnabled) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
    gain.gain.setValueAtTime(0.001, this.ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.14, this.ctx.currentTime + delay + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(this.ctx.currentTime + delay);
    osc.stop(this.ctx.currentTime + delay + duration + 0.02);
  }

  playPop() {
    this.playNote(520, 0.11, 'sine', 0);
    this.playNote(680, 0.11, 'sine', 0.05);
  }

  playSnap() {
    this.playNote(440, 0.13, 'triangle', 0);
    this.playNote(659.25, 0.17, 'triangle', 0.07);
  }

  playSuccess() {
    this.playNote(523.25, 0.15, 'triangle', 0);
    this.playNote(659.25, 0.15, 'triangle', 0.1);
    this.playNote(783.99, 0.18, 'triangle', 0.2);
    this.playNote(1046.5, 0.26, 'triangle', 0.3);
  }

  playGentleTryAgain() {
    this.playNote(280, 0.16, 'sine', 0);
    this.playNote(230, 0.20, 'sine', 0.12);
  }
}

const paudAudio = new PaudAudioEngine();
```[cite: 9]

---

### 2. `js/paud-konten.js`

```javascript
/* =========================================================
   TUMBUH PAUD v11 — ISI MATERI "KENALAN & BERMAIN"
   Tanpa soal. Setiap kartu: nama + contoh + fakta singkat + suara.
   Skema kartu: { id, name, chip, visual (html), line, say, ex:[[emoji,teks]], facts:[[ikon,judul,teks]], audio? }
   ========================================================= */

const listKata = (arr) => {
  if (arr.length <= 1) return arr.join('');
  return arr.slice(0, -1).join(', ') + ' dan ' + arr[arr.length - 1];
};
const emojiVisual = (e) => `<div class="vis-emoji">${e}</div>`;

function terbilang(n) {
  n = Math.floor(Math.abs(n));
  const sat = ['nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];
  const f = (x) => {
    if (x < 12) return sat[x];
    if (x < 20) return sat[x - 10] + ' belas';
    if (x < 100) return sat[Math.floor(x / 10)] + ' puluh' + (x % 10 ? ' ' + sat[x % 10] : '');
    if (x < 200) return 'seratus' + (x % 100 ? ' ' + f(x % 100) : '');
    if (x < 1000) return sat[Math.floor(x / 100)] + ' ratus' + (x % 100 ? ' ' + f(x % 100) : '');
    if (x < 2000) return 'seribu' + (x % 1000 ? ' ' + f(x % 1000) : '');
    if (x < 1000000) return f(Math.floor(x / 1000)) + ' ribu' + (x % 1000 ? ' ' + f(x % 1000) : '');
    return String(x);
  };
  return f(n);
}

const WARNA_DATA = [
  { name: 'Merah', hex: '#ef4444', ex: [['🍎', 'Apel'], ['🍓', 'Stroberi'], ['🍅', 'Tomat']] },
  { name: 'Jingga', alias: 'Oranye', hex: '#f97316', ex: [['🍊', 'Jeruk'], ['🥕', 'Wortel'], ['🎃', 'Labu']], mix: 'Merah + Kuning' },
  { name: 'Kuning', hex: '#facc15', light: true, ex: [['🍌', 'Pisang'], ['☀️', 'Matahari'], ['🐥', 'Anak ayam']] },
  { name: 'Hijau', hex: '#22c55e', ex: [['🍃', 'Daun'], ['🐸', 'Katak'], ['🥦', 'Brokoli']], mix: 'Biru + Kuning' },
  { name: 'Biru', hex: '#3b82f6', ex: [['🌊', 'Laut'], ['🐳', 'Paus'], ['🫐', 'Buah blueberry']] },
  { name: 'Nila', hex: '#4338ca', ex: [['🫐', 'Buah beri tua'], ['🌌', 'Langit malam']] },
  { name: 'Ungu', hex: '#a855f7', ex: [['🍇', 'Anggur'], ['🍆', 'Terong'], ['🌂', 'Payung']], mix: 'Merah + Biru' },
  { name: 'Merah Muda', hex: '#f472b6', ex: [['🌸', 'Bunga sakura'], ['🐷', 'Anak babi'], ['🍬', 'Permen']], mix: 'Merah + Putih' },
  { name: 'Cokelat', hex: '#92400e', ex: [['🍫', 'Cokelat'], ['🐻', 'Beruang'], ['🪵', 'Kayu']] },
  { name: 'Putih', hex: '#ffffff', light: true, ex: [['☁️', 'Awan'], ['🥛', 'Susu'], ['🐇', 'Kelinci']] },
  { name: 'Hitam', hex: '#1f2937', ex: [['🐈‍⬛', 'Kucing hitam'], ['🛞', 'Ban mobil'], ['🌑', 'Malam yang gelap']] },
  { name: 'Abu-abu', hex: '#94a3b8', ex: [['🐘', 'Gajah'], ['🐭', 'Tikus'], ['🌫️', 'Kabut']], mix: 'Hitam + Putih' },
  { name: 'Emas', hex: '#eab308', ex: [['👑', 'Mahkota'], ['🏆', 'Piala'], ['⭐', 'Bintang']] }
];

const warnaCards = (() => {
  const pelangi = {
    id: 'pelangi',
    name: 'Pelangi',
    chip: '🌈',
    visual: `<div class="vis-swatch" style="background:linear-gradient(135deg,#ef4444,#f97316,#facc15,#22c55e,#3b82f6,#4338ca,#a855f7);"><span>🌈</span></div>`,
    line: 'Pelangi punya 7 warna. Cara mengingatnya: Me-Ji-Ku-Hi-Bi-Ni-U!',
    say: 'Ini pelangi! Pelangi punya tujuh warna. Merah, jingga, kuning, hijau, biru, nila, ungu. Cara mengingatnya: Me, Ji, Ku, Hi, Bi, Ni, U.',
    ex: [['🔴', 'Merah'], ['🟠', 'Jingga'], ['🟡', 'Kuning'], ['🟢', 'Hijau'], ['🔵', 'Biru'], ['🟣', 'Ungu']],
    facts: [['🌦️', 'Kapan muncul?', 'Pelangi muncul saat hujan reda dan matahari bersinar.']]
  };
  const lain = WARNA_DATA.map((w) => {
    const names = listKata(w.ex.map((e) => e[1]));
    const textColor = w.light ? '#1e293b' : '#ffffff';
    const first = w.ex[0][0];
    const facts = [];
    if (w.alias) facts.push(['🗣️', 'Nama lain', `${w.name} juga disebut ${w.alias}.`]);
    if (w.mix) facts.push(['🎨', 'Campuran warna', `${w.mix} jadi ${w.name}.`]);
    return {
      id: w.name.toLowerCase().replace(/\s+/g, '-'),
      name: w.name,
      chip: `<span class="chip-dot" style="background:${w.hex};"></span>`,
      visual: `<div class="vis-swatch" style="background:${w.hex}; color:${textColor};"><span>${first}</span></div>`,
      line: `Ini warna ${w.name}! Seperti ${names}.`,
      say: `Ini warna ${w.name}. Seperti ${names}.` + (w.mix ? ` ${w.mix.replace('+', 'ditambah')} jadi ${w.name}.` : ''),
      ex: w.ex,
      facts
    };
  });
  return [pelangi].concat(lain);
})();

const POT_WARNA = [
  { id: 'merah', name: 'Merah', hex: '#ef4444' },
  { id: 'kuning', name: 'Kuning', hex: '#facc15' },
  { id: 'biru', name: 'Biru', hex: '#3b82f6' },
  { id: 'putih', name: 'Putih', hex: '#ffffff' },
  { id: 'hitam', name: 'Hitam', hex: '#1f2937' }
];
const CAMPUR_WARNA = {
  'merah+kuning': ['Jingga', '#f97316', '🍊'],
  'biru+merah': ['Ungu', '#a855f7', '🍇'],
  'biru+kuning': ['Hijau', '#22c55e', '🍃'],
  'merah+putih': ['Merah Muda', '#f472b6', '🌸'],
  'kuning+putih': ['Kuning Muda', '#fde68a', '🍋'],
  'biru+putih': ['Biru Muda', '#7dd3fc', '🩵'],
  'hitam+putih': ['Abu-abu', '#94a3b8', '🐘'],
  'hitam+merah': ['Merah Tua', '#991b1b', '🍒'],
  'hitam+kuning': ['Hijau Zaitun', '#84803a', '🫒'],
  'biru+hitam': ['Biru Tua', '#1e3a8a', '🌌']
};

const BENTUK_DATA = [
  { name: 'Lingkaran', svg: '<circle cx="50" cy="50" r="40"/>', color: '#ef4444', ex: [['⚽', 'Bola'], ['🛞', 'Roda'], ['🕒', 'Jam dinding']], facts: [['📐', 'Sisi & sudut', 'Lingkaran tidak punya sudut. Bulat sempurna!'], ['🛞', 'Bisa menggelinding', 'Karena bulat, lingkaran bisa menggelinding.']] },
  { name: 'Persegi', svg: '<rect x="12" y="12" width="76" height="76" rx="5"/>', color: '#3b82f6', ex: [['🪟', 'Jendela'], ['🎁', 'Kotak kado'], ['🧇', 'Wafel']], facts: [['📐', 'Sisi & sudut', 'Persegi punya 4 sisi yang sama panjang dan 4 sudut.']] },
  { name: 'Segitiga', svg: '<polygon points="50,10 92,88 8,88"/>', color: '#22c55e', ex: [['🍕', 'Pizza'], ['⛺', 'Tenda'], ['🏔️', 'Gunung']], facts: [['📐', 'Sisi & sudut', 'Segitiga punya 3 sisi dan 3 sudut.']] },
  { name: 'Persegi Panjang', svg: '<rect x="5" y="26" width="90" height="48" rx="5"/>', color: '#f97316', ex: [['🚪', 'Pintu'], ['📕', 'Buku'], ['📺', 'Televisi']], facts: [['📐', 'Sisi & sudut', 'Persegi panjang punya 4 sisi: 2 sisi panjang dan 2 sisi pendek.']] },
  { name: 'Oval', svg: '<ellipse cx="50" cy="50" rx="45" ry="30"/>', color: '#a855f7', ex: [['🥚', 'Telur'], ['🍉', 'Semangka'], ['🏈', 'Bola rugbi']], facts: [['📐', 'Seperti apa?', 'Oval itu bulat yang lonjong, seperti telur.']] },
  { name: 'Bintang', svg: '<polygon points="50,6 62,38 96,38 68,58 79,92 50,72 21,92 32,58 4,38 38,38"/>', color: '#eab308', ex: [['⭐', 'Bintang di langit'], ['🌟', 'Bintang bersinar'], ['🎖️', 'Medali']], facts: [['📐', 'Ujungnya', 'Bintang punya 5 ujung yang runcing.']] },
  { name: 'Hati', svg: '<path d="M50 88 C8 56 4 28 28 18 C40 13 50 22 50 30 C50 22 60 13 72 18 C96 28 92 56 50 88Z"/>', color: '#ec4899', ex: [['❤️', 'Hati merah'], ['💝', 'Hadiah sayang'], ['🍫', 'Cokelat hati']], facts: [['💕', 'Artinya', 'Bentuk hati dipakai untuk menunjukkan rasa sayang.']] },
  { name: 'Belah Ketupat', svg: '<polygon points="50,6 90,50 50,94 10,50"/>', color: '#14b8a6', ex: [['🪁', 'Layang-layang'], ['🔷', 'Berlian biru'], ['💎', 'Permata']], facts: [['📐', 'Sisi & sudut', 'Belah ketupat punya 4 sisi sama panjang, tapi bentuknya miring seperti permata.']] },
  { name: 'Setengah Lingkaran', svg: '<path d="M8 72 A42 42 0 0 1 92 72 Z"/>', color: '#06b6d4', ex: [['🍉', 'Semangka potong'], ['🌈', 'Pelangi'], ['🌅', 'Matahari terbit']], facts: [['📐', 'Seperti apa?', 'Setengah lingkaran adalah lingkaran yang dipotong jadi dua.']] },
  { name: 'Bulan Sabit', svg: '<path d="M66 10 A42 42 0 1 0 90 66 A34 34 0 1 1 66 10 Z"/>', color: '#6366f1', ex: [['🌙', 'Bulan di malam hari'], ['🥐', 'Roti croissant'], ['🍌', 'Pisang']], facts: [['🌙', 'Di langit', 'Bulan sabit sering terlihat di malam hari.']] }
];
const bentukCards = BENTUK_DATA.map((b) => ({
  id: b.name.toLowerCase().replace(/\s+/g, '-'),
  name: b.name,
  chip: `<svg viewBox="0 0 100 100" class="chip-svg" fill="${b.color}">${b.svg}</svg>`,
  visual: `<svg viewBox="0 0 100 100" class="vis-shape" fill="${b.color}" stroke="rgba(0,0,0,.12)" stroke-width="2">${b.svg}</svg>`,
  line: `Ini bentuk ${b.name}! Seperti ${listKata(b.ex.map((e) => e[1]))}.`,
  say: `Ini bentuk ${b.name}. Seperti ${listKata(b.ex.map((e) => e[1]))}. ${b.facts[0][2]}`,
  ex: b.ex,
  facts: b.facts
}));

const UKURAN_DATA = [
  { id: 'besar-kecil', title: 'Besar & Kecil', chip: '🐘', line: 'Gajah itu besar. Tikus itu kecil.', a: { label: 'Besar', emoji: '🐘', note: 'Gajah', scale: 1.45 }, b: { label: 'Kecil', emoji: '🐭', note: 'Tikus', scale: 0.7 } },
  { id: 'tinggi-rendah', title: 'Tinggi & Rendah', chip: '🦒', line: 'Jerapah itu tinggi. Kura-kura itu rendah.', a: { label: 'Tinggi', emoji: '🦒', note: 'Jerapah', scale: 1.45 }, b: { label: 'Rendah', emoji: '🐢', note: 'Kura-kura', scale: 0.7 } },
  { id: 'panjang-pendek', title: 'Panjang & Pendek', chip: '🐍', line: 'Ular itu panjang. Ulat itu pendek.', a: { label: 'Panjang', emoji: '🐍', note: 'Ular', scale: 1.45 }, b: { label: 'Pendek', emoji: '🐛', note: 'Ulat', scale: 0.7 } },
  { id: 'banyak-sedikit', title: 'Banyak & Sedikit', chip: '🍎', line: 'Ada banyak apel di keranjang ini. Yang ini hanya sedikit.', a: { label: 'Banyak', emoji: '🍎🍎🍎🍎🍎🍎', note: 'Enam apel', scale: 0.8 }, b: { label: 'Sedikit', emoji: '🍎', note: 'Satu apel', scale: 1 } },
  { id: 'berat-ringan', title: 'Berat & Ringan', chip: '🪨', line: 'Batu itu berat. Bulu itu ringan.', a: { label: 'Berat', emoji: '🪨', note: 'Batu', scale: 1.2 }, b: { label: 'Ringan', emoji: '🪶', note: 'Bulu', scale: 1.2 } },
  { id: 'cepat-lambat', title: 'Cepat & Lambat', chip: '🐆', line: 'Cheetah berlari cepat. Siput berjalan lambat.', a: { label: 'Cepat', emoji: '🐆', note: 'Cheetah', scale: 1.2 }, b: { label: 'Lambat', emoji: '🐌', note: 'Siput', scale: 1.2 } },
  { id: 'panas-dingin', title: 'Panas & Dingin', chip: '🔥', line: 'Api itu panas. Es itu dingin.', a: { label: 'Panas', emoji: '🔥', note: 'Api', scale: 1.2 }, b: { label: 'Dingin', emoji: '🧊', note: 'Es batu', scale: 1.2 } },
  { id: 'terang-gelap', title: 'Terang & Gelap', chip: '☀️', line: 'Siang hari itu terang. Malam hari itu gelap.', a: { label: 'Terang', emoji: '☀️', note: 'Siang', scale: 1.2 }, b: { label: 'Gelap', emoji: '🌙', note: 'Malam', scale: 1.2 } },
  { id: 'atas-bawah', title: 'Atas & Bawah', chip: '🚁', line: 'Helikopter terbang di atas. Ikan berenang di bawah.', a: { label: 'Atas', emoji: '🚁', note: 'Helikopter', scale: 1.2 }, b: { label: 'Bawah', emoji: '🐟', note: 'Ikan', scale: 1.2 } }
];

const HURUF_DATA = [
  ['A', 'Ayam', '🐔'], ['B', 'Bola', '⚽'], ['C', 'Cacing', '🪱'], ['D', 'Domba', '🐑'], ['E', 'Es krim', '🍦'],
  ['F', 'Flamingo', '🦩'], ['G', 'Gajah', '🐘'], ['H', 'Harimau', '🐅'], ['I', 'Ikan', '🐟'], ['J', 'Jeruk', '🍊'],
  ['K', 'Kucing', '🐱'], ['L', 'Lebah', '🐝'], ['M', 'Mobil', '🚗'], ['N', 'Nanas', '🍍'], ['O', 'Obor', '🔦'],
  ['P', 'Pisang', '🍌'], ['Q', "Qur'an", '📖'], ['R', 'Rumah', '🏠'], ['S', 'Sapi', '🐄'], ['T', 'Topi', '🧢'],
  ['U', 'Ular', '🐍'], ['V', 'Vespa', '🛵'], ['W', 'Wortel', '🥕'], ['X', 'Xilofon', '🎶'], ['Y', 'Yoyo', '🪀'], ['Z', 'Zebra', '🦓']
];
const VOKAL = ['A', 'I', 'U', 'E', 'O'];
const hurufCards = HURUF_DATA.map(([h, kata, emo], i) => {
  const kecil = h.toLowerCase();
  const isVokal = VOKAL.includes(h);
  return {
    id: h,
    name: `${h} ${kecil}`,
    chip: `<b>${h}</b>`,
    visual: `<div class="vis-huruf"><div class="vis-huruf-big"><span class="up">${h}</span><span class="low">${kecil}</span></div><div class="vis-huruf-emoji">${emo}</div></div>`,
    line: `${h} untuk ${kata}!`,
    say: `Huruf ${h}. ${h} untuk ${kata}.`,
    ex: [[emo, kata]],
    facts: [
      ['🔠', 'Huruf besar dan kecil', `Huruf besar: ${h}. Huruf kecil: ${kecil}.`],
      [isVokal ? '🅰️' : '🔤', isVokal ? 'Huruf hidup (vokal)' : 'Huruf mati (konsonan)', isVokal ? `${h} adalah huruf hidup. Huruf hidup ada 5: A, I, U, E, O.` : `${h} adalah huruf mati. Huruf mati dibaca bersama huruf hidup, misalnya ${kecil}a.`],
      ['🔢', 'Urutan', `${h} adalah huruf ke-${i + 1} dari 26 huruf.`]
    ]
  };
});

const HEWAN_DATA = [
  ['Kucing', '🐱', 'Meong... meong...', 'Ikan dan makanan kucing', 'Di rumah', 'Kucing punya kumis dan suka mengeong.'],
  ['Anjing', '🐶', 'Guk... guk...', 'Daging dan makanan anjing', 'Di rumah', 'Anjing setia dan suka menjaga rumah.'],
  ['Sapi', '🐮', 'Moooo...', 'Rumput', 'Di peternakan', 'Sapi memberi kita susu yang menyehatkan.'],
  ['Kambing', '🐐', 'Mbeeek...', 'Rumput dan daun', 'Di peternakan', 'Kambing pandai memanjat batu.'],
  ['Domba', '🐑', 'Mbeee...', 'Rumput', 'Di padang rumput', 'Bulu domba tebal dan hangat, bisa dibuat jadi wol.'],
  ['Kuda', '🐴', 'Ihiii... ihiii...', 'Rumput', 'Di peternakan', 'Kuda bisa berlari cepat.'],
  ['Ayam', '🐔', 'Kukuruyuuuk!', 'Biji-bijian', 'Di kandang', 'Ayam betina bertelur. Telurnya enak dimakan.'],
  ['Bebek', '🦆', 'Kwek... kwek...', 'Biji-bijian dan tanaman air', 'Di kolam', 'Bebek pandai berenang.'],
  ['Katak', '🐸', 'Kroak... kroak...', 'Serangga kecil', 'Di kolam dan sawah', 'Katak melompat jauh dengan kaki belakangnya.'],
  ['Kelinci', '🐰', 'Hampir tidak bersuara', 'Wortel dan sayuran', 'Di kandang atau padang rumput', 'Kelinci punya telinga panjang dan melompat-lompat.'],
  ['Burung', '🐦', 'Cuit... cuit...', 'Biji dan serangga kecil', 'Di pohon dan sarang', 'Burung punya sayap, jadi bisa terbang.'],
  ['Ikan', '🐟', 'Tidak bersuara', 'Makanan ikan dan tumbuhan air', 'Di air', 'Ikan bernapas dengan insang dan berenang dengan sirip.'],
  ['Kupu-kupu', '🦋', 'Tidak bersuara', 'Madu dari bunga', 'Di taman bunga', 'Kupu-kupu dulunya ulat, lalu tumbuh jadi kupu-kupu.'],
  ['Lebah', '🐝', 'Zzzzz...', 'Madu dari bunga', 'Di sarang', 'Lebah membuat madu yang manis.'],
  ['Gajah', '🐘', 'Tuuuut!', 'Rumput, daun, dan buah', 'Di hutan', 'Gajah punya belalai panjang. Badannya besar sekali.'],
  ['Singa', '🦁', 'Graaauuum!', 'Daging', 'Di padang savana', 'Singa jantan punya bulu leher yang lebat.'],
  ['Harimau', '🐯', 'Aaauuum!', 'Daging', 'Di hutan', 'Harimau punya garis-garis di badannya.'],
  ['Monyet', '🐵', 'Uuuk... uuuk...', 'Buah-buahan', 'Di pohon', 'Monyet pandai memanjat pohon.'],
  ['Jerapah', '🦒', 'Hampir tidak bersuara', 'Daun di pohon yang tinggi', 'Di padang savana', 'Jerapah punya leher yang sangat panjang.'],
  ['Zebra', '🦓', 'Hii... hii...', 'Rumput', 'Di padang savana', 'Zebra punya garis hitam putih.'],
  ['Penguin', '🐧', 'Kwak... kwak...', 'Ikan', 'Di tempat yang dingin', 'Penguin tidak bisa terbang, tapi pandai berenang.'],
  ['Lumba-lumba', '🐬', 'Cit... cit... cit...', 'Ikan', 'Di laut', 'Lumba-lumba pintar dan suka melompat di air.'],
  ['Kura-kura', '🐢', 'Hampir tidak bersuara', 'Sayuran dan buah', 'Di darat dan di air', 'Kura-kura punya cangkang keras di punggungnya.'],
  ['Ular', '🐍', 'Sssssss...', 'Tikus dan hewan kecil', 'Di tanah dan semak', 'Ular tidak punya kaki. Ia bergerak dengan merayap.']
];
const hewanCards = HEWAN_DATA.map(([nama, emo, suara, makan, tinggal, ciri]) => ({
  id: nama.toLowerCase().replace(/\s+/g, '-'),
  name: nama,
  chip: emo,
  visual: emojiVisual(emo),
  line: ciri,
  say: `Ini ${nama}. ${ciri} Suaranya: ${suara.replace(/\.\.\./g, '')}. Makanannya: ${makan}. Tinggalnya: ${tinggal}.`,
  ex: [],
  facts: [
    ['🔊', 'Suaranya', suara],
    ['🍽️', 'Makanannya', makan],
    ['🏡', 'Tinggalnya', tinggal]
  ]
}));

const BUAH_DATA = [
  ['Apel', '🍎', 'Merah atau hijau', 'Manis dan renyah', 'Tumbuh di pohon', 'buah'],
  ['Pisang', '🍌', 'Kuning', 'Manis dan lembut', 'Tumbuh di pohon pisang', 'buah'],
  ['Jeruk', '🍊', 'Jingga', 'Manis dan segar', 'Tumbuh di pohon', 'buah'],
  ['Anggur', '🍇', 'Ungu atau hijau', 'Manis dan berair', 'Tumbuh bergerombol di tanaman rambat', 'buah'],
  ['Semangka', '🍉', 'Hijau di luar, merah di dalam', 'Manis dan banyak airnya', 'Tumbuh merambat di tanah', 'buah'],
  ['Stroberi', '🍓', 'Merah', 'Manis sedikit asam', 'Tumbuh di tanaman rendah', 'buah'],
  ['Mangga', '🥭', 'Kuning kehijauan', 'Manis dan harum', 'Tumbuh di pohon besar', 'buah'],
  ['Nanas', '🍍', 'Kuning dengan kulit berduri', 'Manis dan asam', 'Tumbuh di tanah', 'buah'],
  ['Melon', '🍈', 'Hijau muda', 'Manis dan berair', 'Tumbuh merambat di tanah', 'buah'],
  ['Wortel', '🥕', 'Jingga', 'Renyah dan sedikit manis', 'Tumbuh di dalam tanah', 'sayur'],
  ['Brokoli', '🥦', 'Hijau', 'Renyah, enak dikukus', 'Tumbuh di kebun', 'sayur'],
  ['Tomat', '🍅', 'Merah', 'Segar dan sedikit asam', 'Tumbuh di tanaman perdu', 'sayur'],
  ['Jagung', '🌽', 'Kuning', 'Manis, enak direbus', 'Tumbuh tinggi di ladang', 'sayur'],
  ['Timun', '🥒', 'Hijau', 'Segar dan berair', 'Tumbuh merambat', 'sayur'],
  ['Kentang', '🥔', 'Cokelat muda', 'Empuk setelah dimasak', 'Tumbuh di dalam tanah', 'sayur'],
  ['Bayam', '🥬', 'Hijau', 'Lembut setelah dimasak', 'Tumbuh di kebun', 'sayur']
];
const buahCards = BUAH_DATA.map(([nama, emo, warna, rasa, tumbuh, jenis, emoGanti]) => {
  const e = emoGanti || emo;
  return {
    id: nama.toLowerCase(),
    name: nama,
    chip: e,
    visual: emojiVisual(e),
    line: `${nama} adalah ${jenis}. Warnanya ${warna.toLowerCase()}.`,
    say: `Ini ${nama}. ${nama} adalah ${jenis}. Warnanya ${warna}. Rasanya ${rasa}. ${tumbuh}. Ayo makan buah dan sayur setiap hari!`,
    ex: [],
    facts: [
      ['🎨', 'Warnanya', warna],
      ['👅', 'Rasanya', rasa],
      ['🌱', 'Tumbuhnya', tumbuh],
      [jenis === 'buah' ? '🍎' : '🥗', 'Jenisnya', jenis === 'buah' ? 'Buah' : 'Sayur']
    ]
  };
});

const KENDARAAN_DATA = [
  ['Mobil', '🚗', 'Jalan raya', 'Tin tin!', 'Membawa kita bepergian bersama keluarga.'],
  ['Bus', '🚌', 'Jalan raya', 'Tiiin!', 'Membawa banyak penumpang sekaligus.'],
  ['Sepeda', '🚲', 'Jalan raya', 'Kring kring!', 'Digerakkan dengan kayuhan kaki. Jangan lupa pakai helm.'],
  ['Motor', '🏍️', 'Jalan raya', 'Brum brum!', 'Beroda dua dan harus memakai helm.'],
  ['Truk', '🚚', 'Jalan raya', 'Brummm!', 'Mengangkut barang-barang yang besar.'],
  ['Kereta Api', '🚆', 'Rel kereta', 'Tut tut tut!', 'Berjalan di atas rel dan membawa banyak penumpang.'],
  ['Ambulans', '🚑', 'Jalan raya', 'Nging nong nging nong!', 'Membawa orang sakit ke rumah sakit.'],
  ['Mobil Pemadam', '🚒', 'Jalan raya', 'Nguuung nguuung!', 'Membawa petugas dan air untuk memadamkan api.'],
  ['Pesawat', '✈️', 'Udara', 'Wuuuusss!', 'Terbang di langit membawa penumpang ke tempat jauh.'],
  ['Helikopter', '🚁', 'Udara', 'Tuk tuk tuk!', 'Terbang dengan baling-baling di atasnya.'],
  ['Kapal', '🚢', 'Laut', 'Tuuut tuuut!', 'Berlayar di laut membawa penumpang dan barang.'],
  ['Perahu', '⛵', 'Air', 'Byur... byur...', 'Meluncur di sungai atau danau.'],
  ['Roket', '🚀', 'Angkasa', 'Wuuuuush!', 'Terbang sangat tinggi sampai ke luar angkasa.']
];
const kendaraanCards = KENDARAAN_DATA.map(([nama, emo, jalan, suara, guna]) => {
  const grup = jalan === 'Udara' || jalan === 'Angkasa' ? 'Kendaraan udara' : (jalan === 'Laut' || jalan === 'Air' ? 'Kendaraan air' : 'Kendaraan darat');
  return {
    id: nama.toLowerCase().replace(/\s+/g, '-'),
    name: nama,
    chip: emo,
    visual: emojiVisual(emo),
    line: guna,
    say: `Ini ${nama}. ${guna} Bunyinya: ${suara.replace(/!/g, '')}. ${nama} termasuk ${grup.toLowerCase()}.`,
    ex: [],
    facts: [
      ['🛣️', 'Lewat di', jalan],
      ['🔊', 'Bunyinya', suara],
      ['🏷️', 'Kelompok', grup]
    ]
  };
});

const TUBUH_DATA = [
  ['Mata', '👀', 'Untuk melihat warna dan gambar.', 'Jangan menggosok mata dengan tangan kotor.'],
  ['Telinga', '👂', 'Untuk mendengar suara.', 'Jangan memasukkan benda ke dalam telinga.'],
  ['Hidung', '👃', 'Untuk mencium bau dan bernapas.', 'Bersihkan hidung dengan tisu.'],
  ['Mulut', '👄', 'Untuk makan, minum, dan berbicara.', 'Berbicara dengan sopan dan lembut.'],
  ['Gigi', '🦷', 'Untuk mengunyah makanan.', 'Sikat gigi pagi dan sebelum tidur.'],
  ['Lidah', '👅', 'Untuk merasakan manis, asam, asin, dan pahit.', 'Ikut disikat lembut saat menyikat gigi.'],
  ['Tangan', '✋', 'Untuk memegang, menggambar, dan bermain.', 'Cuci tangan dengan sabun sebelum makan.'],
  ['Lengan', '💪', 'Untuk mengangkat dan mendorong.', 'Gerakkan lengan saat berolahraga.'],
  ['Kaki', '🦶', 'Untuk berdiri, berjalan, dan berlari.', 'Pakai sandal atau sepatu saat bermain di luar.'],
  ['Otak', '🧠', 'Untuk berpikir dan mengingat.', 'Cukup tidur dan makan makanan sehat.'],
  ['Jantung', '🫀', 'Memompa darah ke seluruh badan. Berdetak dug dug dug!', 'Bermain dan bergerak membuat jantung kuat.'],
  ['Rambut', '💇', 'Melindungi kepala kita.', 'Keramas dan sisir rambut agar rapi.']
];
const tubuhCards = TUBUH_DATA.map(([nama, emo, fungsi, jaga]) => ({
  id: nama.toLowerCase(),
  name: nama,
  chip: emo,
  visual: emojiVisual(emo),
  line: fungsi,
  say: `Ini ${nama}. ${nama} ${fungsi.charAt(0).toLowerCase() + fungsi.slice(1)} Cara menjaganya: ${jaga}`,
  ex: [],
  facts: [
    ['✨', 'Gunanya', fungsi],
    ['💚', 'Cara menjaga', jaga]
  ]
}));

const PERASAAN_DATA = [
  ['Senang', '😀', 'Kita senang saat bermain bersama teman atau mendapat pelukan.', 'Tersenyum dan berbagi kebahagiaan dengan orang lain.'],
  ['Sedih', '😢', 'Kita sedih saat kehilangan mainan atau rindu seseorang.', 'Boleh menangis. Peluk orang yang kamu sayang dan ceritakan perasaanmu.'],
  ['Marah', '😠', 'Kita marah saat mainan direbut atau keinginan tidak terpenuhi.', 'Tarik napas pelan-pelan. Katakan, "Aku marah," lalu minta tolong orang dewasa.'],
  ['Takut', '😨', 'Kita takut saat gelap atau mendengar suara keras.', 'Peluk orang dewasa dan katakan, "Aku takut." Kamu aman.'],
  ['Kaget', '😲', 'Kita kaget saat ada suara tiba-tiba.', 'Tarik napas dalam-dalam. Semuanya baik-baik saja.'],
  ['Malu', '😳', 'Kita malu saat bertemu orang baru.', 'Tidak apa-apa malu. Pelan-pelan, ucapkan salam dan tersenyum.'],
  ['Lelah', '😴', 'Kita lelah setelah bermain seharian.', 'Istirahat, minum air putih, dan tidur yang cukup.'],
  ['Sayang', '🥰', 'Kita sayang pada ayah, ibu, keluarga, dan teman.', 'Peluk dan ucapkan, "Aku sayang kamu."']
];
const perasaanCards = PERASAAN_DATA.map(([nama, emo, kapan, lakukan]) => ({
  id: nama.toLowerCase(),
  name: nama,
  chip: emo,
  visual: emojiVisual(emo),
  line: `Perasaan ini namanya ${nama}.`,
  say: `Ini wajah ${nama}. ${kapan} ${lakukan}`,
  ex: [],
  facts: [
    ['🤔', 'Kapan terjadi?', kapan],
    ['💡', 'Apa yang bisa kulakukan?', lakukan]
  ]
}));

const KEBIASAAN_DATA = [
  { id: 'cuci-tangan', title: 'Cuci Tangan', emoji: '🧼', line: 'Cuci tangan membuat kuman pergi dan badan sehat.', steps: [['💧', 'Basahi tangan dengan air'], ['🧼', 'Ambil sabun dan gosok telapak tangan'], ['🙌', 'Gosok punggung tangan dan sela-sela jari'], ['🚿', 'Bilas sampai bersih'], ['🧻', 'Keringkan dengan lap bersih']] },
  { id: 'sikat-gigi', title: 'Sikat Gigi', emoji: '🪥', line: 'Gigi bersih membuat senyum cerah.', steps: [['🪥', 'Beri pasta gigi sedikit saja'], ['😁', 'Sikat gigi bagian depan'], ['🦷', 'Sikat gigi bagian belakang dan atas'], ['💧', 'Berkumur dengan air'], ['😄', 'Gigi bersih, ayo tersenyum!']] },
  { id: 'mandi', title: 'Mandi', emoji: '🛁', line: 'Mandi membuat badan segar dan wangi.', steps: [['🚿', 'Basahi badan dengan air'], ['🧼', 'Pakai sabun di seluruh badan'], ['🧴', 'Cuci rambut dengan sampo'], ['🚿', 'Bilas sampai bersih'], ['🧖', 'Keringkan badan dengan handuk']] },
  { id: 'berpakaian', title: 'Memakai Baju', emoji: '👕', line: 'Anak hebat bisa memakai baju sendiri.', steps: [['👕', 'Ambil baju yang bersih'], ['👖', 'Pakai celana atau rok'], ['👚', 'Pakai baju'], ['🧦', 'Pakai kaos kaki'], ['👟', 'Pakai sepatu']] },
  { id: 'makan', title: 'Makan', emoji: '🍽️', line: 'Makan dengan tenang membuat badan kuat.', steps: [['🧼', 'Cuci tangan dulu'], ['🙏', 'Berdoa sebelum makan'], ['🪑', 'Duduk dengan tenang'], ['🍽️', 'Makan pelan-pelan dan kunyah dengan baik'], ['✅', 'Habiskan makanan dan taruh piring di tempatnya']] },
  { id: 'rapikan-mainan', title: 'Merapikan Mainan', emoji: '🧸', line: 'Mainan yang rapi mudah dicari lagi.', steps: [['🧸', 'Kumpulkan semua mainan'], ['📦', 'Masukkan ke dalam kotak'], ['🗄️', 'Taruh kotak di tempatnya'], ['👏', 'Kamar rapi, hebat!']] },
  { id: 'siap-tidur', title: 'Siap Tidur', emoji: '🛏️', line: 'Tidur yang cukup membuat badan sehat dan senang.', steps: [['🪥', 'Sikat gigi'], ['🚽', 'Buang air kecil'], ['🙏', 'Berdoa sebelum tidur'], ['🛏️', 'Berbaring di tempat tidur'], ['😴', 'Tidur nyenyak']] },
  { id: 'berangkat-sekolah', title: 'Berangkat Sekolah', emoji: '🎒', line: 'Siap berangkat sekolah dengan gembira.', steps: [['🎒', 'Siapkan tas sekolah'], ['🍱', 'Bawa bekal dan botol minum'], ['🙏', 'Pamit dan salim kepada orang tua'], ['🚌', 'Berangkat ke sekolah']] },
  { id: 'menyeberang', title: 'Menyeberang Jalan', emoji: '🚸', line: 'Menyeberang dengan aman bersama orang dewasa.', steps: [['🛑', 'Berhenti di tepi jalan'], ['👀', 'Lihat ke kanan dan ke kiri'], ['🧑‍🧒', 'Gandeng tangan orang dewasa'], ['🚶', 'Berjalan, jangan berlari']] },
  { id: 'anak-santun', title: 'Anak Santun', emoji: '🤝', line: 'Kata-kata baik membuat semua orang senang.', steps: [['🙏', 'Ucapkan "tolong" saat meminta bantuan'], ['😊', 'Ucapkan "terima kasih" saat diberi'], ['🙇', 'Ucapkan "maaf" saat berbuat salah'], ['🤝', 'Berbagi mainan dengan teman'], ['❤️', 'Saling menyayangi']] },
  { id: 'buang-sampah', title: 'Buang Sampah', emoji: '🗑️', line: 'Bumi bersih membuat kita sehat.', steps: [['🍬', 'Kumpulkan bungkus atau sampah'], ['🗑️', 'Cari tempat sampah'], ['⬇️', 'Masukkan sampah ke dalamnya'], ['🧼', 'Cuci tangan setelahnya']] }
];

const HIJAIYAH_DATA = [
  ['ا', 'Alif', 'a', 'sounds/1_alif.mp3'],
  ['ب', 'Ba', 'ba', 'sounds/2_baa.mp3'],
  ['ت', 'Ta', 'ta', 'sounds/3_taa.mp3'],
  ['ث', 'Tsa', 'tsa', 'sounds/4_thaa.mp3'],
  ['ج', 'Jim', 'ja', 'sounds/5_jeem.mp3'],
  ['ح', 'Ha', 'ha', 'sounds/6_haa.mp3'],
  ['خ', 'Kho', 'kha', 'sounds/7_khaa.mp3'],
  ['د', 'Dal', 'da', 'sounds/8_daal.mp3'],
  ['ذ', 'Dzal', 'dza', 'sounds/9_zaal.mp3'],
  ['ر', 'Ra', 'ra', 'sounds/10_raa.mp3'],
  ['ز', 'Zai', 'za', 'sounds/11_zaa.mp3'],
  ['س', 'Sin', 'sa', 'sounds/12_seen.mp3'],
  ['ش', 'Syin', 'sya', 'sounds/13_sheen.mp3'],
  ['ص', 'Shad', 'sha', 'sounds/14_saad.mp3'],
  ['ض', 'Dhad', 'dha', 'sounds/15_daad.mp3'],
  ['ط', 'Tha', 'tha', 'sounds/16_taah.mp3'],
  ['ظ', 'Zha', 'zha', 'sounds/17_zhaa.mp3'],
  ['ع', 'Ain', "'a", 'sounds/18_ain.mp3'],
  ['غ', 'Ghain', 'gha', 'sounds/19_ghain.mp3'],
  ['ف', 'Fa', 'fa', 'sounds/20_faa.mp3'],
  ['ق', 'Qaf', 'qa', 'sounds/21_qaaf.mp3'],
  ['ك', 'Kaf', 'ka', 'sounds/22_kaaf.mp3'],
  ['ل', 'Lam', 'la', 'sounds/23_laam.mp3'],
  ['م', 'Mim', 'ma', 'sounds/24_meem.mp3'],
  ['ن', 'Nun', 'na', 'sounds/25_noon.mp3'],
  ['ه', 'Ha (kecil)', 'ha', 'sounds/26_haah.mp3'],
  ['و', 'Wawu', 'wa', 'sounds/27_waw.mp3'],
  ['ء', 'Hamzah', 'a', 'sounds/28_hamzah.mp3'],
  ['لا', 'Lam Alif', 'laa', 'sounds/29_laaa.mp3'],
  ['ي', 'Ya', 'ya', 'sounds/30_yaa.mp3']
];
const hijaiyahCards = HIJAIYAH_DATA.map(([ar, nama, _stem, audio], i) => ({
  id: nama.toLowerCase().replace(/[^a-z]+/g, '-') + '-' + (i + 1),
  name: nama,
  audio,
  chip: `<span class="chip-arab">${ar}</span>`,
  visual: `<div class="vis-arab">${ar}</div>`,
  line: `Huruf Hijaiyah ke-${i + 1}: ${nama}`,
  say: `Ini huruf Hijaiyah ke-${i + 1}. Namanya ${nama.replace(/\(.*\)/, '')}.`,
  ex: [],
  facts: [
    ['🔢', 'Urutan', `Huruf ke-${i + 1} dari ${HIJAIYAH_DATA.length} huruf Hijaiyah.`],
    ['📖', 'Cara membaca', 'Huruf Arab dibaca dari kanan ke kiri.']
  ]
}));

const HARAKAT_DATA = [
  ['Fathah', 'بَ', 'ba', 'Garis kecil di atas huruf', 'Bunyinya "a"'],
  ['Kasrah', 'بِ', 'bi', 'Garis kecil di bawah huruf', 'Bunyinya "i"'],
  ['Dhammah', 'بُ', 'bu', 'Tanda kecil melengkung di atas huruf', 'Bunyinya "u"'],
  ['Sukun', 'أَبْ', 'ab', 'Lingkaran kecil di atas huruf', 'Huruf dibaca mati, tanpa bunyi a, i, atau u'],
  ['Tasydid', 'بَّ', 'bba', 'Tanda seperti huruf w di atas huruf', 'Huruf dibaca kuat, seperti dua kali']
];
const harakatCards = HARAKAT_DATA.map(([nama, ar, lat, letak, bunyi]) => ({
  id: nama.toLowerCase(),
  name: nama,
  chip: `<span class="chip-arab">${ar}</span>`,
  visual: `<div class="vis-arab">${ar}</div>`,
  line: `${nama}: ${letak}. ${bunyi}.`,
  say: `Ini tanda baca ${nama}. ${letak}. ${bunyi}. Contohnya dibaca ${lat}.`,
  ex: [],
  facts: [['📍', 'Letaknya', letak], ['🔊', 'Bunyinya', bunyi], ['👀', 'Contoh', `${ar} dibaca ${lat}`]]
}));

const SUKUKATA_CARDS = (() => {
  const FATHAH = '\u064E', KASRAH = '\u0650', DHAMMAH = '\u064F';
  const hurufSuku = HIJAIYAH_DATA.slice(1, 27).concat(HIJAIYAH_DATA.slice(29));
  return hurufSuku.map(([ar, nama, stem], i) => {
    const base = stem.endsWith('a') ? stem.slice(0, -1) : stem;
    const a = base + 'a', ii = base + 'i', u = base + 'u';
    const glyphs = [ar + FATHAH, ar + KASRAH, ar + DHAMMAH];
    return {
      id: 'suku-' + (i + 2),
      name: `${a}, ${ii}, ${u}`,
      chip: `<span class="chip-arab">${ar + FATHAH}</span>`,
      visual: `<div class="vis-arab-row">${glyphs.map((g, k) => `<div class="vis-arab-cell"><div class="vis-arab small">${g}</div><div class="vis-arab-lat">${[a, ii, u][k]}</div></div>`).join('')}</div>`,
      line: `Huruf ${nama.replace(/\(.*\)/, '')} dibaca: ${a}, ${ii}, ${u}.`,
      say: `Huruf ${nama.replace(/\(.*\)/, '')}. Dibaca ${a}, ${ii}, ${u}.`,
      ex: [],
      facts: [['👆', 'Ingat', 'Fathah bunyi a, kasrah bunyi i, dhammah bunyi u.']]
    };
  });
})();

const PAUD_WORLDS = [
  {
    key: 'warna', title: 'Dunia Warna', emoji: '🎨', btn: 'red', cat: 'kenalan',
    desc: 'Kenalan dengan warna-warna cantik, lalu campur warna sendiri!',
    sections: [
      { key: 'kenal', label: '🎨 Kenalan Warna', type: 'cards', items: warnaCards },
      { key: 'campur', label: '🧪 Campur Warna', type: 'mixer' }
    ]
  },
  {
    key: 'bentuk', title: 'Dunia Bentuk', emoji: '🔺', btn: 'blue', cat: 'kenalan',
    desc: 'Lingkaran, persegi, segitiga, dan teman-temannya. Cari di sekitarmu!',
    sections: [{ key: 'kenal', label: '🔺 Kenalan Bentuk', type: 'cards', items: bentukCards }]
  },
  {
    key: 'ukuran', title: 'Besar & Kecil', emoji: '📏', btn: 'orange', cat: 'kenalan',
    desc: 'Besar kecil, panjang pendek, tinggi rendah, dan lawan kata lainnya.',
    sections: [{ key: 'kenal', label: '📏 Kenalan Lawan Kata', type: 'pairs', items: UKURAN_DATA }]
  },
  {
    key: 'angka', title: 'Dunia Angka', emoji: '🔢', btn: 'green', cat: 'kenalan',
    desc: 'Sentuh dan hitung bersama. Angkanya terus lanjut tanpa batas!',
    sections: [{ key: 'hitung', label: '🔢 Hitung Bersama', type: 'angka' }]
  },
  {
    key: 'huruf', title: 'Dunia Huruf', emoji: '🔤', btn: 'purple', cat: 'kenalan',
    desc: 'Huruf A sampai Z, lengkap dengan gambar dan contoh kata.',
    sections: [{ key: 'kenal', label: '🔤 Kenalan Huruf', type: 'cards', items: hurufCards }]
  },
  {
    key: 'hewan', title: 'Dunia Hewan', emoji: '🦁', btn: 'orange', cat: 'sekitar',
    desc: 'Kenalan dengan hewan: suaranya, makanannya, dan rumahnya.',
    sections: [{ key: 'kenal', label: '🦁 Kenalan Hewan', type: 'cards', items: hewanCards }]
  },
  {
    key: 'buah', title: 'Buah & Sayur', emoji: '🍎', btn: 'red', cat: 'sekitar',
    desc: 'Warna, rasa, dan tempat tumbuhnya. Ayo makan buah dan sayur!',
    sections: [{ key: 'kenal', label: '🍎 Kenalan Buah & Sayur', type: 'cards', items: buahCards }]
  },
  {
    key: 'kendaraan', title: 'Kendaraan', emoji: '🚗', btn: 'teal', cat: 'sekitar',
    desc: 'Mobil, kereta, pesawat, dan kapal. Ada yang di darat, laut, dan udara.',
    sections: [{ key: 'kenal', label: '🚗 Kenalan Kendaraan', type: 'cards', items: kendaraanCards }]
  },
  {
    key: 'tubuh', title: 'Tubuhku', emoji: '🧍', btn: 'pink', cat: 'sekitar',
    desc: 'Kenali bagian tubuhmu dan cara menjaganya agar sehat.',
    sections: [{ key: 'kenal', label: '🧍 Kenalan Tubuhku', type: 'cards', items: tubuhCards }]
  },
  {
    key: 'perasaan', title: 'Perasaanku', emoji: '😊', btn: 'pink', cat: 'sekitar',
    desc: 'Senang, sedih, marah, takut. Semua perasaan boleh dirasakan.',
    sections: [{ key: 'kenal', label: '😊 Kenalan Perasaan', type: 'cards', items: perasaanCards }]
  },
  {
    key: 'kebiasaan', title: 'Kebiasaan Baik', emoji: '🌟', btn: 'emerald', cat: 'sekitar',
    desc: 'Cerita langkah demi langkah: cuci tangan, sikat gigi, dan lainnya.',
    sections: [{ key: 'cerita', label: '🌟 Cerita Kebiasaan', type: 'story', items: KEBIASAAN_DATA }]
  },
  {
    key: 'puzzle', title: 'Puzzle Potong Hewan', emoji: '🧩', btn: 'orange', cat: 'bermain',
    desc: 'Susun potongan gambar hewan lucu. Level terus bertambah tanpa batas!',
    sections: [{ key: 'puzzle', label: '🧩 Puzzle Hewan', type: 'puzzle' }]
  },
  {
    key: 'hijaiyah', title: 'Huruf Hijaiyah', emoji: '🕌', btn: 'indigo', cat: 'islami',
    desc: 'Kenalan huruf Hijaiyah, tanda baca, dan cara membaca suku kata.',
    sections: [
      { key: 'huruf', label: '🕌 Huruf', type: 'cards', items: hijaiyahCards },
      { key: 'harakat', label: '✨ Tanda Baca', type: 'cards', items: harakatCards },
      { key: 'suku', label: '📖 Membaca', type: 'cards', items: SUKUKATA_CARDS }
    ]
  },
  {
    key: 'juz30', title: 'Hafalan Juz 30', emoji: '📗', btn: 'emerald', cat: 'islami', quran: true,
    desc: 'Dengarkan murattal Al-Fatihah dan surat-surat pendek, lalu ikuti ayat demi ayat.',
    sections: [{ key: 'quran', label: '📗 Murattal', type: 'quran' }]
  }
];
```[cite: 10]

---

### 3. `js/paud-app.js`

```javascript
/* =========================================================
   TUMBUH PAUD v11 — Kenalan & Bermain
   Tanpa soal, tanpa jawaban salah. Anak mengenal, mendengar, dan bermain.
   ========================================================= */
const $ = (id) => document.getElementById(id);

const KATEGORI = [
  { key: 'all', label: '🌟 Semua' },
  { key: 'kenalan', label: '🔤 Kenalan Dasar' },
  { key: 'sekitar', label: '🏡 Dunia Sekitarku' },
  { key: 'bermain', label: '🧩 Bermain' },
  { key: 'islami', label: '🕌 Islami' }
];

class TumbuhPaudApp {
  constructor() {
    this.storageKey = 'tumbuh_paud_v10_progress';
    this.state = this.loadState();
    this.activeCategory = 'all';

    this.world = null;
    this.secIdx = 0;
    this.itemIdx = 0;

    this.token = 0;
    this.tourOn = false;
    this.mix = [];
    this.angkaTap = 0;
    this.autoSurah = false;

    this.pz = { level: 1, placed: {}, rot: {}, selected: null };
  }

  defaultState() {
    return { stars: 0, seen: {}, ayatMemorized: {}, svgPuzzlesCompleted: [], svgHighestLevel: 1, angka: 1 };
  }

  loadState() {
    const base = this.defaultState();
    try {
      const saved = JSON.parse(localStorage.getItem(this.storageKey));
      if (saved && typeof saved === 'object') return Object.assign(base, saved);
    } catch (e) {}
    try {
      const old = JSON.parse(localStorage.getItem('tumbuh_paud_edu_v8_progress'));
      if (old && typeof old === 'object') {
        base.stars = old.stars || 0;
        base.ayatMemorized = old.ayatMemorized || {};
        base.svgPuzzlesCompleted = Array.isArray(old.svgPuzzlesCompleted) ? old.svgPuzzlesCompleted : [];
        base.svgHighestLevel = old.svgHighestLevel || 1;
      }
    } catch (e) {}
    return base;
  }

  saveState() {
    try { localStorage.setItem(this.storageKey, JSON.stringify(this.state)); } catch (e) {}
    this.updateHud();
  }

  localDateStr(d = new Date()) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  exportProgress() {
    const data = JSON.stringify({ app: 'tumbuh-paud', version: 11, exportedAt: new Date().toISOString(), state: this.state }, null, 2);
    const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `tumbuh-paud-progres-${this.localDateStr()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  importProgress(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const st = JSON.parse(reader.result).state;
        if (!st || typeof st !== 'object' || typeof st.stars !== 'number') throw new Error('format');
        if (!confirm('Timpa progres di perangkat ini dengan data dari file cadangan?')) return;
        this.state = Object.assign(this.defaultState(), st);
        this.saveState();
        this.renderParentSummary();
        this.renderHub();
        alert('✅ Progres berhasil dipulihkan!');
      } catch (e) {
        alert('⚠️ File tidak valid. Pilih file cadangan Tumbuh PAUD (.json).');
      }
    };
    reader.readAsText(file);
  }

  isSeen(key) { return !!this.state.seen[key]; }

  markSeen(key, giveStar = true) {
    if (this.state.seen[key]) return false;
    this.state.seen[key] = 1;
    if (giveStar) {
      this.state.stars += 1;
      this.toast('⭐ Bintang baru!');
      paudAudio.playPop();
      if (this.state.stars % 10 === 0) {
        this.confetti();
        paudAudio.playSuccess();
        this.toast(`🎉 Hebat! ${this.state.stars} bintang!`);
      }
    }
    this.saveState();
    return true;
  }

  rank(stars) {
    if (stars >= 200) return 'Anak Hebat 👑';
    if (stars >= 100) return 'Bintang Pintar 🌟';
    if (stars >= 40) return 'Anak Rajin 🚀';
    if (stars >= 10) return 'Teman Tumi 🐥';
    return 'Penjelajah Baru 🌱';
  }

  updateHud() {
    $('starCount').textContent = this.state.stars;
    $('rankTitle').textContent = this.rank(this.state.stars);
  }

  toast(msg) {
    const t = $('celebrationToast');
    t.textContent = msg;
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => { if (t.textContent === msg) t.textContent = ''; }, 3200);
  }

  confetti() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const layer = document.createElement('div');
    layer.className = 'confetti-layer';
    layer.setAttribute('aria-hidden', 'true');
    const colors = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#a855f7', '#ec4899'];
    for (let i = 0; i < 36; i++) {
      const c = document.createElement('i');
      c.style.left = Math.random() * 100 + '%';
      c.style.background = colors[i % colors.length];
      c.style.animationDelay = Math.random() * 0.4 + 's';
      c.style.animationDuration = 1.4 + Math.random() * 1.1 + 's';
      c.style.transform = `rotate(${Math.random() * 360}deg)`;
      layer.appendChild(c);
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 2800);
  }

  say(text, onEnd) { paudAudio.speak(text, 0.88, null, onEnd); }

  playItemAudio(item, onEnd) {
    if (item && item.audio) {
      paudAudio.playLocalAudio(item.audio, item.say, onEnd, 0.88);
    } else {
      this.say(item.say, onEnd);
    }
  }

  init() {
    this.updateHud();
    this.renderHub();
    this.bindEvents();
  }

  bindEvents() {
    $('btnBackHub').onclick = () => { this.leaveStage(); this.showScreen('hubScreen'); this.renderHub(); };

    $('btnToggleSound').onclick = () => {
      paudAudio.soundEnabled = !paudAudio.soundEnabled;
      $('btnToggleSound').textContent = paudAudio.soundEnabled ? '🔊 Suara: Nyala' : '🔇 Suara: Mati';
      if (!paudAudio.soundEnabled) paudAudio.stopAll();
    };

    $('btnParentGuide').onclick = () => { this.renderParentSummary(); $('parentModal').classList.add('open'); };
    $('btnCloseParent').onclick = () => $('parentModal').classList.remove('open');
    $('parentModal').addEventListener('click', (e) => { if (e.target.id === 'parentModal') $('parentModal').classList.remove('open'); });

    $('btnExportProgress').onclick = () => this.exportProgress();
    $('btnImportProgress').onclick = () => $('fileImportProgress').click();
    $('fileImportProgress').onchange = (e) => { if (e.target.files[0]) this.importProgress(e.target.files[0]); e.target.value = ''; };
    $('btnResetProgress').onclick = () => {
      if (!confirm('Hapus semua bintang dan progres di perangkat ini?')) return;
      this.state = this.defaultState();
      this.saveState();
      this.renderParentSummary();
      this.renderHub();
    };

    $('btnCloseHint').onclick = () => $('hintModal').classList.remove('open');
    $('hintModal').addEventListener('click', (e) => { if (e.target.id === 'hintModal') $('hintModal').classList.remove('open'); });

    $('btnSapaTumi').onclick = () => {
      paudAudio.playPop();
      this.say('Halo teman kecil! Aku Tumi. Ayo kita kenalan dan bermain bersama! Pilih dunia yang kamu suka.');
      const m = $('tumiMascot');
      m.classList.remove('wave'); void m.offsetWidth; m.classList.add('wave');
    };

    document.addEventListener('keydown', (e) => {
      if (!$('stageScreen').classList.contains('active')) return;
      if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.key === 'ArrowRight') this.step(1);
      if (e.key === 'ArrowLeft') this.step(-1);
    });
  }

  showScreen(id) {
    document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
    $(id).classList.add('active');
    $('btnBackHub').style.display = id === 'stageScreen' ? 'inline-flex' : 'none';
    window.scrollTo({ top: 0 });
  }

  leaveStage() {
    this.token++;
    this.tourOn = false;
    this.autoSurah = false;
    paudAudio.stopAll();
    $('hintModal').classList.remove('open');
  }

  worldTotals(w) {
    let known = 0, total = 0, label = '';
    const prefix = w.key + '.';
    const seenKeys = Object.keys(this.state.seen).filter((k) => k.startsWith(prefix));

    if (w.quran) {
      const n = Object.keys(this.state.ayatMemorized).filter((k) => this.state.ayatMemorized[k]).length;
      return { known: n, total: 0, label: `${PAUD_QURAN.surahs.length} surat • ${n} ayat dilatih` };
    }
    const sec0 = w.sections[0];
    if (sec0.type === 'puzzle') {
      return { known: this.state.svgPuzzlesCompleted.length, total: 0, label: `${this.state.svgPuzzlesCompleted.length} selesai • level tanpa batas` };
    }
    if (sec0.type === 'angka') {
      const n = seenKeys.length;
      return { known: n, total: 0, label: `${n} angka dikenal • tanpa batas` };
    }
    w.sections.forEach((s) => {
      if (s.items) total += s.items.length;
      if (s.type === 'mixer') total += Object.keys(CAMPUR_WARNA).length;
    });
    known = Math.min(seenKeys.length, total);
    return { known, total, label: `${known}/${total} dikenal` };
  }

  renderHub() {
    const pills = $('hubCategoryPills');
    pills.innerHTML = '';
    KATEGORI.forEach((k) => {
      const b = document.createElement('button');
      b.className = 'cat-pill' + (k.key === this.activeCategory ? ' active' : '');
      b.textContent = k.label;
      b.onclick = () => { this.activeCategory = k.key; paudAudio.playPop(); this.renderHub(); };
      pills.appendChild(b);
    });

    const grid = $('worldGrid');
    grid.innerHTML = '';
    PAUD_WORLDS.filter((w) => this.activeCategory === 'all' || w.cat === this.activeCategory).forEach((w) => {
      const t = this.worldTotals(w);
      const card = document.createElement('div');
      card.className = 'world-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `${w.title}. ${t.label}`);
      card.innerHTML = `
        <span class="progress-pill">${t.label}</span>
        <span class="world-emoji">${w.emoji}</span>
        <div class="world-title">${w.title}</div>
        <div class="world-desc">${w.desc}</div>
        <button class="chunky-btn ${w.btn}" tabindex="-1">${w.quran ? 'Dengarkan' : 'Ayo Kenalan!'}</button>
      `;
      const open = () => { paudAudio.playPop(); this.openWorld(w.key); };
      card.onclick = open;
      card.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
      grid.appendChild(card);
    });

    $('hubTotalProgress').textContent = `⭐ ${this.state.stars} bintang • ${this.rank(this.state.stars)}`;
  }

  openWorld(key, secIdx = 0) {
    this.leaveStage();
    this.world = PAUD_WORLDS.find((w) => w.key === key);
    this.secIdx = secIdx;
    this.itemIdx = 0;
    this.mix = [];
    this.pz.level = this.state.svgHighestLevel || 1;
    this.showScreen('stageScreen');
    this.renderStage(true);
  }

  get section() { return this.world.sections[this.secIdx]; }

  step(dir) {
    const sec = this.section;
    if (!sec) return;
    if (sec.type === 'angka') return this.gotoAngka(this.state.angka + dir);
    if (sec.type === 'puzzle') {
      const next = Math.max(1, this.pz.level + dir);
      if (next !== this.pz.level) { this.pz.level = next; this.renderStage(true); }
      return;
    }
    if (!sec.items && sec.type !== 'quran') return;
    const n = sec.type === 'quran' ? PAUD_QURAN.surahs.length : sec.items.length;
    this.tourOn = false;
    let next = this.itemIdx + dir;
    if (next >= n) {
      this.toast('🎉 Hebat! Kamu sudah mengenal semuanya! Ayo ulangi dari awal.');
      this.confetti();
      paudAudio.playSuccess();
      next = 0;
    }
    if (next < 0) next = n - 1;
    this.itemIdx = next;
    this.renderStage(true);
  }

  goto(i) {
    this.tourOn = false;
    this.itemIdx = i;
    paudAudio.playPop();
    this.renderStage(true);
  }

  renderTabs() {
    const box = $('sectionTabs');
    box.innerHTML = '';
    const secs = this.world.sections;
    box.style.display = secs.length > 1 ? 'flex' : 'none';
    if (secs.length <= 1) return;
    secs.forEach((s, i) => {
      const b = document.createElement('button');
      b.className = 'v8-mode-tab' + (i === this.secIdx ? ' active' : '');
      b.textContent = s.label;
      b.onclick = () => {
        if (i === this.secIdx) return;
        paudAudio.playPop();
        this.leaveStage();
        this.secIdx = i;
        this.itemIdx = 0;
        this.mix = [];
        this.renderStage(true);
      };
      box.appendChild(b);
    });
  }

  renderChips(entries, onPick) {
    const strip = $('chipStrip');
    strip.innerHTML = '';
    strip.style.display = entries ? 'flex' : 'none';
    if (!entries) return;
    entries.forEach((e, i) => {
      const b = document.createElement('button');
      b.className = 'chip' + (i === this.itemIdx ? ' active' : '') + (e.seen ? ' seen' : '');
      b.innerHTML = e.html;
      b.setAttribute('aria-label', e.label || '');
      b.onclick = () => onPick(i);
      strip.appendChild(b);
    });
    const act = strip.children[this.itemIdx];
    if (act) strip.scrollLeft = act.offsetLeft - strip.clientWidth / 2 + act.clientWidth / 2;
  }

  renderStage(speak = true) {
    const token = ++this.token;
    const w = this.world;
    const sec = this.section;

    $('stageBadge').textContent = `${w.emoji} ${w.title}`;
    $('bottomQuickBar').style.display = 'none';
    this.renderTabs();

    switch (sec.type) {
      case 'cards': return this.renderCards(sec, speak);
      case 'pairs': return this.renderPair(sec, speak);
      case 'story': return this.renderStory(sec, speak);
      case 'mixer': return this.renderMixer(sec, token);
      case 'angka': return this.renderAngka(speak);
      case 'puzzle': return this.renderPuzzle();
      case 'quran': return this.renderQuran(token);
    }
  }

  navRow(sec) {
    return `
      <div class="kenal-actions">
        <button id="kPrev" class="chunky-btn orange">⬅️ Sebelumnya</button>
        <button id="kListen" class="chunky-btn teal">🔊 Dengar Lagi</button>
        <button id="kNext" class="chunky-btn green">Berikutnya ➡️</button>
      </div>
      <div class="kenal-actions">
        <button id="kTour" class="chunky-btn purple small">${this.tourOn ? '⏹️ Berhenti' : '▶️ Putar Semua'}</button>
        <span class="kenal-count">${this.itemIdx + 1} dari ${sec.items.length}</span>
      </div>`;
  }

  bindNav(sec, listenFn, tourFn) {
    $('kPrev').onclick = () => { paudAudio.playPop(); this.step(-1); };
    $('kNext').onclick = () => { paudAudio.playPop(); this.step(1); };
    $('kListen').onclick = listenFn;
    $('kTour').onclick = tourFn;
  }

  renderCards(sec, speak) {
    const items = sec.items;
    const item = items[this.itemIdx];
    const wk = this.world.key;
    const keyOf = (it) => `${wk}.${sec.key}.${it.id}`;

    this.markSeen(keyOf(item));
    this.renderChips(items.map((it) => ({ html: it.chip, seen: this.isSeen(keyOf(it)), label: it.name })), (i) => this.goto(i));

    const arena = $('stageArena');
    arena.innerHTML = `
      <div class="kenal-card">
        <div class="kenal-visual">${item.visual}</div>
        <h2 class="kenal-name">${item.name}</h2>
        <p class="kenal-line">${item.line}</p>
        ${item.ex.length ? `<div class="example-row">${item.ex.map((e) => `<button type="button" class="example-chip"><span>${e[0]}</span><b>${e[1]}</b></button>`).join('')}</div>` : ''}
        ${item.facts.length ? `<div class="fact-grid">${item.facts.map((f) => `<button type="button" class="fact-card"><span class="fact-ico">${f[0]}</span><span class="fact-txt"><b>${f[1]}</b>${f[2]}</span></button>`).join('')}</div>` : ''}
      </div>
      ${this.navRow(sec)}`;

    arena.querySelectorAll('.example-chip').forEach((el, i) => {
      el.onclick = () => { paudAudio.playPop(); this.say(item.ex[i][1]); };
    });
    arena.querySelectorAll('.fact-card').forEach((el, i) => {
      el.onclick = () => { paudAudio.playPop(); this.say(`${item.facts[i][1]}. ${item.facts[i][2]}`); };
    });

    this.bindNav(sec, () => this.playItemAudio(item), () => this.toggleTour(sec));
    if (speak) this.playItemAudio(item);
  }

  toggleTour(sec) {
    if (this.tourOn) {
      this.tourOn = false;
      this.token++;
      paudAudio.stopAll();
      $('kTour').textContent = '▶️ Putar Semua';
      return;
    }
    this.tourOn = true;
    $('kTour').textContent = '⏹️ Berhenti';
    this.tourSay(sec);
  }

  tourSay(sec) {
    if (!this.tourOn) return;
    const token = this.token;
    const item = sec.items[this.itemIdx];
    let done = false;
    const advance = () => {
      if (done || !this.tourOn || token !== this.token) return;
      done = true;
      clearTimeout(guard);
      setTimeout(() => {
        if (!this.tourOn || token !== this.token) return;
        if (this.itemIdx >= sec.items.length - 1) {
          this.tourOn = false;
          this.toast('🎉 Selesai! Hebat sekali!');
          this.confetti();
          paudAudio.playSuccess();
          $('kTour').textContent = '▶️ Putar Semua';
          return;
        }
        this.itemIdx++;
        this.renderStage(false);
        this.tourOn = true;
        $('kTour').textContent = '⏹️ Berhenti';
        this.tourSay(sec);
      }, paudAudio.soundEnabled ? 700 : 2200);
    };
    const guard = setTimeout(advance, 4000 + item.say.length * 90);
    this.playItemAudio(item, advance);
  }

  renderPair(sec, speak) {
    const items = sec.items;
    const item = items[this.itemIdx];
    const keyOf = (it) => `${this.world.key}.${sec.key}.${it.id}`;
    this.markSeen(keyOf(item));
    this.renderChips(items.map((it) => ({ html: it.chip, seen: this.isSeen(keyOf(it)), label: it.title })), (i) => this.goto(i));

    const side = (s, cls) => `
      <button type="button" class="pair-btn ${cls}">
        <span class="pair-emoji" style="font-size:${(4.2 * s.scale).toFixed(2)}rem">${s.emoji}</span>
        <span class="pair-label">${s.label}</span>
        <span class="pair-note">${s.note}</span>
      </button>`;

    const arena = $('stageArena');
    arena.innerHTML = `
      <div class="kenal-card">
        <h2 class="kenal-name">${item.title}</h2>
        <p class="kenal-line">${item.line}</p>
        <div class="pair-row">${side(item.a, 'pair-a')}${side(item.b, 'pair-b')}</div>
        <p class="kenal-hint">👆 Sentuh gambarnya untuk mendengar!</p>
      </div>
      ${this.navRow(sec)}`;

    const btns = arena.querySelectorAll('.pair-btn');
    [item.a, item.b].forEach((s, i) => {
      btns[i].onclick = () => {
        paudAudio.playPop();
        btns.forEach((b) => b.classList.remove('pulse'));
        btns[i].classList.add('pulse');
        this.say(`${s.note} itu ${s.label.toLowerCase()}.`);
      };
    });

    this.bindNav(sec, () => this.say(item.line), () => this.toggleTourPairs(sec));
    if (speak) this.say(item.line);
  }

  toggleTourPairs(sec) {
    const shim = { items: sec.items.map((it) => Object.assign({}, it, { say: it.line })) };
    this.toggleTour(shim);
  }

  renderStory(sec, speak) {
    const items = sec.items;
    const item = items[this.itemIdx];
    const keyOf = (it) => `${this.world.key}.${sec.key}.${it.id}`;
    this.markSeen(keyOf(item));
    this.renderChips(items.map((it) => ({ html: it.emoji, seen: this.isSeen(keyOf(it)), label: it.title })), (i) => this.goto(i));

    const arena = $('stageArena');
    arena.innerHTML = `
      <div class="kenal-card">
        <div class="kenal-visual"><div class="vis-emoji">${item.emoji}</div></div>
        <h2 class="kenal-name">${item.title}</h2>
        <p class="kenal-line">${item.line}</p>
        <ol class="story-list">
          ${item.steps.map((s, i) => `<li><button type="button" class="story-step"><span class="story-num">${i + 1}</span><span class="story-emoji">${s[0]}</span><span class="story-text">${s[1]}</span></button></li>`).join('')}
        </ol>
      </div>
      <div class="kenal-actions">
        <button id="kPrev" class="chunky-btn orange">⬅️ Sebelumnya</button>
        <button id="kStory" class="chunky-btn purple">▶️ Putar Cerita</button>
        <button id="kNext" class="chunky-btn green">Berikutnya ➡️</button>
      </div>
      <div class="kenal-actions"><span class="kenal-count">${this.itemIdx + 1} dari ${items.length}</span></div>`;

    const stepEls = arena.querySelectorAll('.story-step');
    stepEls.forEach((el, i) => {
      el.onclick = () => { paudAudio.playPop(); this.highlightStep(stepEls, i); this.say(item.steps[i][1]); };
    });
    $('kPrev').onclick = () => { paudAudio.playPop(); this.step(-1); };
    $('kNext').onclick = () => { paudAudio.playPop(); this.step(1); };
    $('kStory').onclick = () => this.playStory(item, stepEls);

    if (speak) this.say(`${item.title}. ${item.line}`);
  }

  highlightStep(els, i) {
    els.forEach((e, k) => e.classList.toggle('playing', k === i));
  }

  playStory(item, els) {
    const token = ++this.token;
    const run = (i) => {
      if (token !== this.token) return;
      if (i >= item.steps.length) {
        this.highlightStep(els, -1);
        this.say('Hebat! Sekarang kamu sudah tahu caranya.');
        paudAudio.playSuccess();
        return;
      }
      this.highlightStep(els, i);
      let done = false;
      const next = () => {
        if (done || token !== this.token) return;
        done = true;
        clearTimeout(guard);
        setTimeout(() => run(i + 1), paudAudio.soundEnabled ? 500 : 1800);
      };
      const guard = setTimeout(next, 3500 + item.steps[i][1].length * 90);
      this.say(`Langkah ${i + 1}. ${item.steps[i][1]}`, next);
    };
    run(0);
  }

  renderMixer(sec, token) {
    this.renderChips(null);
    const arena = $('stageArena');
    const pot = (id) => POT_WARNA.find((p) => p.id === id);
    const [a, b] = this.mix;

    const result = (() => {
      if (!(a && b)) return null;
      if (a === b) { const p = pot(a); return { name: p.name, hex: p.hex, emoji: '🎨', same: true }; }
      const r = CAMPUR_WARNA[`${a}+${b}`] || CAMPUR_WARNA[`${b}+${a}`];
      return r ? { name: r[0], hex: r[1], emoji: r[2] } : null;
    })();

    const slot = (id, tag) => id
      ? `<div class="mix-slot filled" style="background:${pot(id).hex}; color:${id === 'kuning' || id === 'putih' ? '#1e293b' : '#fff'}">${pot(id).name}</div>`
      : `<div class="mix-slot">${tag}</div>`;

    arena.innerHTML = `
      <div class="kenal-card">
        <h2 class="kenal-name">Campur Warna</h2>
        <p class="kenal-line">Sentuh dua warna, lalu lihat warna barunya!</p>
        <div class="mix-equation">
          ${slot(a, '?')}<span class="mix-op">➕</span>${slot(b, '?')}<span class="mix-op">＝</span>
          <div class="mix-result ${result ? 'show' : ''}" style="background:${result ? result.hex : '#e2e8f0'}">${result ? `<span>${result.emoji}</span>` : '❓'}</div>
        </div>
        <div class="mix-name">${result ? (result.same ? `${result.name} tetap ${result.name}` : result.name + '!') : '&nbsp;'}</div>
        <div class="pot-row">
          ${POT_WARNA.map((p) => `<button type="button" class="pot" data-id="${p.id}" style="background:${p.hex}; color:${p.id === 'kuning' || p.id === 'putih' ? '#1e293b' : '#fff'}"><span>🪣</span><b>${p.name}</b></button>`).join('')}
        </div>
      </div>
      <div class="kenal-actions">
        <button id="mixReset" class="chunky-btn orange">🔄 Ulangi</button>
        <span class="kenal-count">${Object.keys(CAMPUR_WARNA).filter((k) => this.isSeen('warna.campur.' + k)).length} dari ${Object.keys(CAMPUR_WARNA).length} campuran dikenal</span>
      </div>`;

    arena.querySelectorAll('.pot').forEach((el) => {
      el.onclick = () => {
        const id = el.dataset.id;
        this.mix = this.mix.length >= 2 ? [id] : this.mix.concat(id);
        paudAudio.playPop();
        if (this.mix.length === 2) {
          const [x, y] = this.mix;
          const key = CAMPUR_WARNA[`${x}+${y}`] ? `${x}+${y}` : (CAMPUR_WARNA[`${y}+${x}`] ? `${y}+${x}` : null);
          const nameX = pot(x).name, nameY = pot(y).name;
          if (x === y) {
            this.renderMixer(sec, token);
            this.say(`${nameX} ditambah ${nameX}, tetap ${nameX}. Coba pilih warna yang berbeda!`);
            return;
          }
          const r = CAMPUR_WARNA[key];
          if (key) this.markSeen('warna.campur.' + key);
          this.renderMixer(sec, token);
          paudAudio.playSnap();
          this.say(`${nameX} ditambah ${nameY}, jadi ${r[0]}!`);
        } else {
          this.renderMixer(sec, token);
        }
      };
    });
    $('mixReset').onclick = () => { this.mix = []; paudAudio.playPop(); this.renderMixer(sec, token); };
  }

  gotoAngka(n) {
    n = Math.max(0, Math.min(999999, Math.floor(Number(n) || 0)));
    this.state.angka = n;
    this.saveState();
    this.token++;
    this.renderStage(true);
  }

  renderAngka(speak) {
    this.renderChips(null);
    const n = this.state.angka || 0;
    const EMO = ['🍎', '🐥', '⭐', '🎈', '🍓', '🚗', '🌻', '🐟', '🧸', '🍪'];
    const emo = EMO[n % EMO.length];
    this.angkaTap = 0;
    if (n >= 1 && n <= 100) this.markSeen(`angka.hitung.${n}`);

    let objects = '';
    if (n === 0) {
      objects = `<p class="kenal-hint big">Nol artinya tidak ada apa-apa. 🫙 Kosong!</p>`;
    } else if (n <= 20) {
      objects = `<div class="count-grid">${Array.from({ length: n }, (_, i) => `<button type="button" class="count-obj" data-i="${i}">${emo}</button>`).join('')}</div>
                 <p class="kenal-hint">👆 Sentuh satu per satu untuk menghitung!</p>`;
    } else {
      const ratus = Math.floor(n / 100) % 10, puluh = Math.floor(n / 10) % 10, satu = n % 10;
      const ribu = Math.floor(n / 1000);
      objects = `<div class="place-value">
          ${ribu ? `<div class="pv-col"><div class="pv-label">Ribuan</div><div class="pv-num">${ribu}</div></div>` : ''}
          <div class="pv-col"><div class="pv-label">Ratusan</div><div class="pv-blocks">${'<i class="pv-hundred"></i>'.repeat(ratus) || '–'}</div><div class="pv-num">${ratus}</div></div>
          <div class="pv-col"><div class="pv-label">Puluhan</div><div class="pv-blocks">${'<i class="pv-ten"></i>'.repeat(puluh) || '–'}</div><div class="pv-num">${puluh}</div></div>
          <div class="pv-col"><div class="pv-label">Satuan</div><div class="pv-blocks">${'<i class="pv-one"></i>'.repeat(satu) || '–'}</div><div class="pv-num">${satu}</div></div>
        </div>
        <p class="kenal-hint">Angka besar dibuat dari ratusan, puluhan, dan satuan.</p>`;
    }

    const quick = Array.from({ length: 10 }, (_, i) => i + 1)
      .map((v) => `<button type="button" class="num-chip ${v === n ? 'active' : ''}" data-n="${v}">${v}</button>`).join('');

    $('stageArena').innerHTML = `
      <div class="kenal-card">
        <div class="angka-big">${n}</div>
        <h2 class="kenal-name">${terbilang(n)}</h2>
        ${objects}
      </div>
      <div class="num-chips">${quick}</div>
      <div class="kenal-actions">
        <button id="aPrev" class="chunky-btn orange" ${n <= 0 ? 'disabled' : ''}>⬅️ ${n > 0 ? n - 1 : 0}</button>
        <button id="aListen" class="chunky-btn teal">${n >= 1 && n <= 20 ? '🔊 Hitung Bersama' : '🔊 Dengar Angkanya'}</button>
        <button id="aNext" class="chunky-btn green">${n + 1} ➡️</button>
      </div>
      <div class="kenal-actions">
        <button id="aMinus" class="chunky-btn blue small" ${n < 10 ? 'disabled' : ''}>−10</button>
        <button id="aPlus" class="chunky-btn blue small">+10</button>
        <label class="num-jump">Lompat ke
          <input id="aInput" type="number" inputmode="numeric" min="0" max="999999" value="${n}" />
        </label>
        <button id="aGo" class="chunky-btn indigo small">Pergi</button>
      </div>`;

    const arena = $('stageArena');
    arena.querySelectorAll('.num-chip').forEach((el) => { el.onclick = () => { paudAudio.playPop(); this.gotoAngka(el.dataset.n); }; });
    $('aPrev').onclick = () => { paudAudio.playPop(); this.gotoAngka(n - 1); };
    $('aNext').onclick = () => { paudAudio.playPop(); this.gotoAngka(n + 1); };
    $('aMinus').onclick = () => { paudAudio.playPop(); this.gotoAngka(n - 10); };
    $('aPlus').onclick = () => { paudAudio.playPop(); this.gotoAngka(n + 10); };
    $('aGo').onclick = () => this.gotoAngka($('aInput').value);
    $('aInput').onkeydown = (e) => { if (e.key === 'Enter') this.gotoAngka($('aInput').value); };

    const objs = arena.querySelectorAll('.count-obj');
    objs.forEach((el) => {
      el.onclick = () => {
        if (el.classList.contains('counted')) return;
        el.classList.add('counted');
        this.angkaTap++;
        paudAudio.playPop();
        this.say(terbilang(this.angkaTap));
        if (this.angkaTap === n) {
          setTimeout(() => { paudAudio.playSuccess(); this.say(`Semuanya ada ${terbilang(n)}!`); }, 900);
        }
      };
    });

    $('aListen').onclick = () => {
      if (n >= 1 && n <= 20) this.countTogether(objs, n);
      else this.say(`Angka ${n}. Dibaca ${terbilang(n)}.`);
    };

    if (speak) this.say(`Angka ${n}. ${terbilang(n)}.`);
  }

  countTogether(objs, n) {
    const token = ++this.token;
    objs.forEach((o) => o.classList.remove('counted'));
    const run = (i) => {
      if (token !== this.token) return;
      if (i >= n) {
        paudAudio.playSuccess();
        this.say(`Semuanya ada ${terbilang(n)}!`);
        return;
      }
      objs[i].classList.add('counted');
      let done = false;
      const next = () => {
        if (done || token !== this.token) return;
        done = true;
        clearTimeout(guard);
        setTimeout(() => run(i + 1), paudAudio.soundEnabled ? 250 : 650);
      };
      const guard = setTimeout(next, 1800);
      this.say(terbilang(i + 1), next);
    };
    run(0);
  }

  shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  renderPuzzle() {
    this.renderChips(null);
    const lvlNum = this.pz.level;
    const cfg = getPuzzleLevelConfig(lvlNum);
    const animal = ANIMAL_ART[cfg.animal];
    const cut = CUT_TYPES[cfg.cut];

    this.pz.placed = {};
    this.pz.rot = {};
    cut.pieces.forEach((p) => {
      this.pz.placed[p.id] = false;
      this.pz.rot[p.id] = cfg.allowRotation ? [0, 90, 180, 270][Math.floor(Math.random() * 4)] : 0;
    });
    if (cfg.allowRotation && Object.values(this.pz.rot).every((d) => d === 0)) this.pz.rot.p0 = 90;

    $('stageBadge').textContent = `🧩 Puzzle • Level ${lvlNum} • ${animal.name}`;

    const prompt = cfg.allowRotation
      ? `Putar potongan ${animal.name} dengan tombol ↻ sampai tegak, lalu ketuk untuk memasangnya!`
      : `Ketuk potongan gambar ${animal.name} untuk memasangnya di papan!`;

    const arena = $('stageArena');
    arena.innerHTML = `
      <p class="kenal-hint big">${prompt}</p>
      <div class="svg-puzzle-workspace">
        <div class="svg-board-card">
          <div class="pz-title">🖼️ Papan Puzzle — ${animal.name}</div>
          <div id="svg-puzzle-board" class="svg-puzzle-board wood-frame"></div>
        </div>
        <div class="svg-tray-card">
          <div class="pz-tray-head">
            <span>Potongan gambar:</span>
            <button id="btnShowSvgHint" class="chunky-btn orange small">💡 Lihat Gambar Utuh</button>
          </div>
          <div id="svg-puzzle-tray" class="svg-puzzle-tray"></div>
        </div>
      </div>`;

    $('btnShowSvgHint').onclick = () => {
      paudAudio.playPop();
      $('hintImgBox').innerHTML = `<svg viewBox="0 0 300 300" width="100%" height="100%">${animal.svg}</svg>`;
      $('hintModal').classList.add('open');
    };

    const board = $('svg-puzzle-board');
    const clipDefs = cut.pieces.map((p) => `<clipPath id="pz-clip-${p.id}"><polygon points="${p.points}"/></clipPath>`).join('');
    const slots = cut.pieces.map((p) => `
      <g class="drop-half">
        <polygon points="${p.points}" fill="transparent"/>
        <g id="pz-placed-${p.id}" clip-path="url(#pz-clip-${p.id})" opacity="0">${animal.svg}</g>
      </g>`).join('');
    const lines = cut.lines.map((l) => `<line x1="${l.x1}" y1="${l.y1}" x2="${l.x2}" y2="${l.y2}" stroke="#6E4224" stroke-width="5" stroke-linecap="round"/>`).join('');
    board.innerHTML = `<svg viewBox="0 0 300 300"><defs>${clipDefs}</defs><g opacity="${Math.max(cfg.guideOpacity, 0.18)}">${animal.svg}</g>${slots}${lines}</svg>`;

    const tray = $('svg-puzzle-tray');
    this.shuffle(cut.pieces).forEach((p, order) => {
      const div = document.createElement('div');
      div.className = `svg-piece-slot ${cut.sizeClass}`;
      div.id = `pz-tray-${p.id}`;
      const uid = `pz-tc-${lvlNum}-${p.id}-${order}`;
      div.innerHTML = `
        <svg viewBox="0 0 300 300" style="transform: rotate(${this.pz.rot[p.id]}deg);">
          <defs><clipPath id="${uid}"><polygon points="${p.points}"/></clipPath></defs>
          <g clip-path="url(#${uid})">${animal.svg}</g>
          <polygon points="${p.points}" fill="none" stroke="#6E4224" stroke-width="6"/>
        </svg>
        ${cfg.allowRotation ? '<button type="button" class="btn-rotate-piece" aria-label="Putar potongan">↻</button>' : ''}`;

      if (cfg.allowRotation) {
        div.querySelector('.btn-rotate-piece').addEventListener('pointerdown', (e) => {
          e.stopPropagation();
          if (this.pz.placed[p.id]) return;
          paudAudio.playPop();
          this.pz.rot[p.id] = (this.pz.rot[p.id] + 90) % 360;
          div.querySelector('svg').style.transform = `rotate(${this.pz.rot[p.id]}deg)`;
        });
      }
      this.bindPieceDrag(div, p.id, cfg, animal, board);
      tray.appendChild(div);
    });

    this.renderPuzzleBar();
    this.say(prompt);
  }

  bindPieceDrag(el, pid, cfg, animal, board) {
    let dragging = false, moved = false, sx = 0, sy = 0;
    el.addEventListener('pointerdown', (e) => {
      if (this.pz.placed[pid]) return;
      dragging = true; moved = false; sx = e.clientX; sy = e.clientY;
      el.setPointerCapture(e.pointerId);
      el.style.zIndex = '50';
    });
    el.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) + Math.abs(dy) > 10) moved = true;
      if (moved) el.style.transform = `translate(${dx}px, ${dy}px) scale(1.08)`;
    });
    el.addEventListener('pointerup', (e) => {
      if (!dragging) return;
      dragging = false;
      el.releasePointerCapture(e.pointerId);
      el.style.zIndex = '';
      el.style.transform = '';
      if (!moved) return this.placePiece(pid, cfg, animal);
      const r = board.getBoundingClientRect(), m = 36;
      const inside = e.clientX >= r.left - m && e.clientX <= r.right + m && e.clientY >= r.top - m && e.clientY <= r.bottom + m;
      if (inside) this.placePiece(pid, cfg, animal);
    });
    el.addEventListener('pointercancel', () => { dragging = false; el.style.zIndex = ''; el.style.transform = ''; });
  }

  placePiece(pid, cfg, animal) {
    if (this.pz.placed[pid]) return;
    if (cfg.allowRotation && this.pz.rot[pid] % 360 !== 0) {
      paudAudio.playGentleTryAgain();
      this.say('Putar dulu potongannya sampai tegak ya!');
      return;
    }
    this.pz.placed[pid] = true;
    paudAudio.playSnap();
    const art = $(`pz-placed-${pid}`);
    if (art) art.setAttribute('opacity', '1');
    const tp = $(`pz-tray-${pid}`);
    if (tp) tp.classList.add('placed');

    if (Object.values(this.pz.placed).every(Boolean)) {
      if (!this.state.svgPuzzlesCompleted.includes(cfg.level)) {
        this.state.svgPuzzlesCompleted.push(cfg.level);
        this.state.stars += 1;
      }
      if (cfg.level >= this.state.svgHighestLevel) this.state.svgHighestLevel = cfg.level + 1;
      this.saveState();
      this.renderPuzzleBar();
      paudAudio.playSuccess();
      this.confetti();
      const msg = `Hebat sekali! Puzzle ${animal.name} sudah selesai!`;
      this.toast(`🎉 ${msg} (+1 ⭐)`);
      setTimeout(() => this.say(msg), 300);
    }
  }

  renderPuzzleBar() {
    const lvl = this.pz.level;
    const bar = $('bottomQuickBar');
    bar.style.display = 'flex';
    $('btnBottomNext').textContent = `Lanjut ke Level ${lvl + 1} ➡️`;
    $('btnBottomNext').onclick = () => { paudAudio.playPop(); this.pz.level = lvl + 1; this.renderStage(true); };

    const dots = $('bottomDotsContainer');
    dots.innerHTML = '';
    const start = Math.max(1, lvl - 8);
    const end = Math.max(20, this.state.svgHighestLevel + 5, lvl + 5);
    for (let l = start; l <= end; l++) {
      const b = document.createElement('button');
      b.className = 'level-dot-btn' + (l === lvl ? ' active' : '') + (this.state.svgPuzzlesCompleted.includes(l) ? ' done' : '');
      b.textContent = l;
      b.onclick = () => { paudAudio.playPop(); this.pz.level = l; this.renderStage(true); };
      dots.appendChild(b);
    }
  }

  async getSurahAyat(surah) {
    if (surah.ayat && surah.ayat.length === surah.ayatCount) return surah.ayat;
    const cacheKey = `tumbuh_paud_surah_cache_${surah.surahNumber}`;
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey));
      if (Array.isArray(cached) && cached.length === surah.ayatCount) { surah.ayat = cached; return cached; }
    } catch (e) {}
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/surah/${surah.surahNumber}/editions/quran-uthmani,id.indonesian`);
      const json = await res.json();
      if (json && json.code === 200 && Array.isArray(json.data) && json.data.length >= 2) {
        const ar = json.data[0].ayahs, id = json.data[1].ayahs;
        const combined = ar.map((a, i) => ({ num: a.numberInSurah, arabic: a.text, latin: '', arti: id[i] ? id[i].text : '' }));
        surah.ayat = combined;
        try { localStorage.setItem(cacheKey, JSON.stringify(combined)); } catch (e) {}
        return combined;
      }
    } catch (e) {}
    return Array.from({ length: surah.ayatCount }, (_, i) => ({
      num: i + 1,
      arabic: `الآية ${i + 1}`,
      latin: '',
      arti: `Ayat ke-${i + 1} (${surah.name}). Tekan tombol dengar untuk memutar murattal.`
    }));
  }

  async renderQuran(token) {
    const surahs = PAUD_QURAN.surahs;
    const idx = this.itemIdx;
    const surah = surahs[idx];
    const shortName = (s) => s.name.replace(/^QS\.\s*/, '');

    this.renderChips(surahs.map((s) => ({ html: `<small>${s.surahNumber}</small> ${shortName(s)}`, seen: false, label: s.name })), (i) => { this.autoSurah = false; this.goto(i); });

    const arena = $('stageArena');
    arena.innerHTML = '';
    const head = document.createElement('div');
    head.className = 'quran-header-card';
    head.innerHTML = `
      <span class="quran-qori-badge">🎙️ Syekh Mahmoud Khalil Al-Husary (murattal)</span>
      <h2 style="font-size:1.5rem; color:#064e3b; margin-bottom:4px;">${surah.name}</h2>
      <p style="font-size:0.95rem; color:#047857; font-weight:700;">${surah.meaning}</p>
      <div class="quran-controls">
        <button id="qPrev" class="chunky-btn orange">⬅️ Surat Sebelumnya</button>
        <button id="qPlay" class="chunky-btn emerald">▶️ Putar Satu Surat</button>
        <button id="qStop" class="chunky-btn red">⏹️ Berhenti</button>
        <button id="qNext" class="chunky-btn green">Surat Berikutnya ➡️</button>
      </div>
      <div class="quran-progress-box">
        <div class="quran-progress-header"><span id="qMemText"></span><span id="qMemBadge"></span></div>
        <div class="quran-progress-track"><div id="qMemBar" class="quran-progress-fill" style="width:0%;"></div></div>
      </div>
      <p class="kenal-hint">Dengarkan, lalu ikuti membaca bersama. Centang "Hafal" jika ananda sudah lancar.</p>`;
    arena.appendChild(head);

    if (surah.surahNumber !== 1) {
      const b = document.createElement('div');
      b.className = 'bismillah-banner';
      b.textContent = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';
      arena.appendChild(b);
    }

    const loading = document.createElement('div');
    loading.className = 'quran-loading-box';
    loading.textContent = `⏳ Menyiapkan ayat-ayat ${surah.name}...`;
    arena.appendChild(loading);

    $('qPrev').onclick = () => { this.autoSurah = false; this.step(-1); };
    $('qNext').onclick = () => { this.autoSurah = false; this.step(1); };

    const ayat = await this.getSurahAyat(surah);
    if (token !== this.token) return;
    loading.remove();

    const refresh = () => {
      let n = 0;
      for (let i = 1; i <= surah.ayatCount; i++) if (this.state.ayatMemorized[`${surah.surahNumber}_${i}`]) n++;
      const pct = surah.ayatCount ? Math.round((n / surah.ayatCount) * 100) : 0;
      $('qMemText').textContent = `Ayat yang sudah hafal: ${n} / ${surah.ayatCount}`;
      $('qMemBar').style.width = pct + '%';
      $('qMemBadge').textContent = pct === 100 ? '🌟 Hafal Lengkap!' : pct > 0 ? '📗 Sedang Belajar' : '📖 Belum dimulai';
    };

    const list = document.createElement('div');
    list.className = 'ayat-list';
    ayat.forEach((ay, i) => {
      const key = `${surah.surahNumber}_${ay.num}`;
      const mem = !!this.state.ayatMemorized[key];
      const card = document.createElement('div');
      card.className = 'ayat-card' + (mem ? ' memorized' : '');

      const top = document.createElement('div');
      top.className = 'ayat-top';
      top.innerHTML = `<span class="ayat-num"></span><div class="ayat-arabic"></div>`;
      top.querySelector('.ayat-num').textContent = ay.num;
      top.querySelector('.ayat-arabic').textContent = ay.arabic;
      card.appendChild(top);

      const row = document.createElement('div');
      row.style.cssText = 'display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;';
      const left = document.createElement('div');
      left.style.cssText = 'flex:1; min-width:200px;';
      if (ay.latin) { const l = document.createElement('div'); l.className = 'ayat-latin'; l.textContent = ay.latin; left.appendChild(l); }
      const arti = document.createElement('div');
      arti.className = 'ayat-arti';
      arti.textContent = `"${ay.arti}"`;
      left.appendChild(arti);

      const right = document.createElement('div');
      right.style.cssText = 'display:flex; align-items:center; gap:8px; flex-wrap:wrap;';
      const label = document.createElement('label');
      label.className = 'ayat-check-label';
      label.innerHTML = '<input type="checkbox"/><span>Hafal</span>';
      const chk = label.querySelector('input');
      chk.checked = mem;
      chk.onchange = () => {
        this.state.ayatMemorized[key] = chk.checked;
        card.classList.toggle('memorized', chk.checked);
        this.saveState();
        refresh();
        if (chk.checked) paudAudio.playPop();
      };
      const play = document.createElement('button');
      play.className = 'chunky-btn teal small';
      play.textContent = `🔊 Ayat ${ay.num}`;
      play.onclick = () => { this.autoSurah = false; this.playAyat(surah, ayat, i); };
      right.appendChild(label);
      right.appendChild(play);

      row.appendChild(left);
      row.appendChild(right);
      card.appendChild(row);
      list.appendChild(card);
    });
    arena.appendChild(list);

    $('qPlay').onclick = () => { this.autoSurah = true; this.playAyat(surah, ayat, 0); };
    $('qStop').onclick = () => { this.autoSurah = false; paudAudio.stopAll(); this.highlightAyat(-1); };
    refresh();
  }

  highlightAyat(i) {
    document.querySelectorAll('.ayat-card').forEach((el, k) => {
      el.classList.toggle('playing', k === i);
      if (k === i) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  playAyat(surah, ayat, i) {
    if (i >= ayat.length) { this.autoSurah = false; this.highlightAyat(-1); return; }
    const token = this.token;
    this.highlightAyat(i);
    const ay = ayat[i];
    paudAudio.playHusaryAyat(
      surah.surahNumber, ay.num, ay.arabic,
      () => {
        if (token !== this.token) return;
        if (this.autoSurah) this.playAyat(surah, ayat, i + 1);
        else this.highlightAyat(-1);
      },
      () => this.toast('ℹ️ Mode offline: memakai pelafalan bawaan perangkat. Hubungkan internet untuk suara Syekh Al-Husary.')
    );
  }

  renderParentSummary() {
    const grid = $('parentSummaryGrid');
    grid.innerHTML = '';
    const add = (title, value) => {
      const d = document.createElement('div');
      d.className = 'parent-item';
      d.innerHTML = `<div style="font-weight:900; color:#0f766e;">${title}</div><div style="font-size:0.92rem; color:#475569; margin-top:2px;">${value}</div>`;
      grid.appendChild(d);
    };
    add('⭐ Total Bintang', `${this.state.stars} • ${this.rank(this.state.stars)}`);
    PAUD_WORLDS.forEach((w) => add(`${w.emoji} ${w.title}`, this.worldTotals(w).label));
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.paudApp = new TumbuhPaudApp();
  window.paudApp.init();
});
```[cite: 8]

---

Sekarang semua file (`sw.js`, `js/paud-audio.js`, `js/paud-konten.js`, dan `js/paud-app.js`) sudah lengkap terpisah masing-masing. Kalau ada file lain yang ingin ditambahkan atau disesuaikan lagi, beri tahu saja!
