### 4. `js/paud-app.js` (Lengkap dari Awal hingga Akhir)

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

    this.token = 0;          // membatalkan proses lama saat pindah halaman
    this.tourOn = false;
    this.mix = [];
    this.angkaTap = 0;
    this.autoSurah = false;

    this.pz = { level: 1, placed: {}, rot: {}, selected: null };
  }

  /* ---------------------------------------------------------
     DATA TERSIMPAN
     --------------------------------------------------------- */
  defaultState() {
    return { stars: 0, seen: {}, ayatMemorized: {}, svgPuzzlesCompleted: [], svgHighestLevel: 1, angka: 1 };
  }

  loadState() {
    const base = this.defaultState();
    try {
      const saved = JSON.parse(localStorage.getItem(this.storageKey));
      if (saved && typeof saved === 'object') return Object.assign(base, saved);
    } catch (e) {}
    // Pindahan dari versi lama (v8/v9): bintang, hafalan ayat, dan progres puzzle ikut terbawa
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

  /* ---------------------------------------------------------
     BINTANG KENALAN: 1 bintang setiap hal baru yang dikenali
     --------------------------------------------------------- */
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

  /* ---------------------------------------------------------
     MULAI & PERISTIWA
     --------------------------------------------------------- */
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

  /* ---------------------------------------------------------
     HALAMAN UTAMA
     --------------------------------------------------------- */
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

  /* ---------------------------------------------------------
     PANGGUNG (HALAMAN DUNIA)
     --------------------------------------------------------- */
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

  /* ---------------------------------------------------------
     KARTU KENALAN (warna, bentuk, huruf, hewan, dst.)
     --------------------------------------------------------- */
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

  /* "Putar Semua": pindah kartu otomatis sambil membacakan/memutar audio */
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

  /* ---------------------------------------------------------
     LAWAN KATA (besar–kecil, dst.)
     --------------------------------------------------------- */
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

  /* ---------------------------------------------------------
     CERITA KEBIASAAN BAIK
     --------------------------------------------------------- */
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

  /* ---------------------------------------------------------
     CAMPUR WARNA
     --------------------------------------------------------- */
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

  /* ---------------------------------------------------------
     ANGKA TANPA BATAS
     --------------------------------------------------------- */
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

  /* ---------------------------------------------------------
     PUZZLE POTONG HEWAN (level tanpa batas)
     Ketuk potongan = langsung terpasang. Boleh juga digeser.
     --------------------------------------------------------- */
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

  /* ---------------------------------------------------------
     HAFALAN JUZ 30 (dengarkan & ikuti)
     --------------------------------------------------------- */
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

  /* ---------------------------------------------------------
     PANEL ORANG TUA
     --------------------------------------------------------- */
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

### Catatan Singkat Sebelum Menjalankan
* Pastikan seluruh 30 file `.mp3` sudah diekstrak ke folder **`sounds/`** di direktori yang sama dengan `index.html` dengan nama persis seperti daftar yang Anda berikan (misalnya `sounds/1_alif.mp3` hingga `sounds/30_yaa.mp3`)[cite: 1, 3, 4, 10].
* Jika Anda menjalankan di browser dengan Service Worker aktif, lakukan *hard reload* atau *clear site data* sekali agar cache `tumbuh-paud-v11` terpasang bersih[cite: 3].

Jika ada file lain yang menyusul atau ingin disesuaikan lagi, silakan kirimkan saja!
