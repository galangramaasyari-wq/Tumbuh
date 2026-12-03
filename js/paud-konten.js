### 3. `js/paud-konten.js` (Lengkap dari Awal hingga Akhir)

```javascript
/* =========================================================
   TUMBUH PAUD v11 — ISI MATERI "KENALAN & BERMAIN"
   Tanpa soal. Setiap kartu: nama + contoh + fakta singkat + suara.
   Skema kartu: { id, name, chip, visual (html), line, say, ex:[[emoji,teks]], facts:[[ikon,judul,teks]], audio? }
   ========================================================= */

/* ---------- Pembantu kecil ---------- */
const listKata = (arr) => {
  if (arr.length <= 1) return arr.join('');
  return arr.slice(0, -1).join(', ') + ' dan ' + arr[arr.length - 1];
};
const emojiVisual = (e) => `<div class="vis-emoji">${e}</div>`;

/* ---------- Angka dalam kata (Bahasa Indonesia) ---------- */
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

/* =========================================================
   1. WARNA
   ========================================================= */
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

/* Pencampur warna: 5 warna dasar → 15 pasangan */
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

/* =========================================================
   2. BENTUK
   ========================================================= */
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

/* =========================================================
   3. BESAR & KECIL (dan lawan kata lainnya)
   ========================================================= */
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

/* =========================================================
   4. HURUF A–Z
   ========================================================= */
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

/* =========================================================
   5. HEWAN
   ========================================================= */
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

/* =========================================================
   6. BUAH & SAYUR
   ========================================================= */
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

/* =========================================================
   7. KENDARAAN
   ========================================================= */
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

/* =========================================================
   8. TUBUHKU
   ========================================================= */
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

/* =========================================================
   9. PERASAANKU
   ========================================================= */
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

/* =========================================================
   10. KEBIASAAN BAIK (cerita langkah demi langkah)
   ========================================================= */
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

/* =========================================================
   11. HURUF HIJAIYAH, HARAKAT, SUKU KATA
   ========================================================= */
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

/* =========================================================
   DAFTAR DUNIA (urutan di halaman utama)
   Tipe bagian: cards | pairs | story | mixer | angka | puzzle | quran
   ========================================================= */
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
