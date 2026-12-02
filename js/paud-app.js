const PaudApp = {
  storageKey: 'tumbuh_paud_edu_v9_1_progress',
  currentWorldKey: null,
  currentLevel: 1,
  warnaSubMode: 'cards',
  warnaCardIdx: 0,
  warnaQuizIdx: 0,
  lastSpokenText: '',
  state: {
    stars: 0,
    levels: {}
  },

  init() {
    PaudAudio.init();
    this.loadProgress();
    this.bindEvents();
    this.renderHome();
  },

  loadProgress() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (raw) {
        this.state = JSON.parse(raw);
      } else {
        // Migrasi bintang dari versi sebelumnya jika ada
        const oldKeys = ['tumbuh_paud_edu_v9_progress', 'tumbuh_paud_edu_v8_progress', 'tumbuh_paud_edu_v7_progress'];
        for (const k of oldKeys) {
          const oldRaw = localStorage.getItem(k);
          if (oldRaw) {
            const parsed = JSON.parse(oldRaw);
            if (parsed && typeof parsed.stars === 'number') {
              this.state.stars = parsed.stars;
              break;
            }
          }
        }
        this.saveProgress();
      }
    } catch (e) {
      console.warn('Storage load error:', e);
    }
    this.updateStarHUD();
  },

  saveProgress() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    } catch (e) {
      console.warn('Storage save error:', e);
    }
    this.updateStarHUD();
  },

  updateStarHUD() {
    const el = document.getElementById('starCount');
    if (el) el.textContent = this.state.stars || 0;
  },

  bindEvents() {
    document.getElementById('btnHome').onclick = () => this.goHome();
    document.getElementById('btnBackWorlds').onclick = () => this.goHome();
    document.getElementById('btnRepeatAudio').onclick = () => {
      if (this.lastSpokenText) PaudAudio.speak(this.lastSpokenText);
    };
    document.getElementById('btnBottomPrev').onclick = () => this.prevLevel();
    document.getElementById('btnBottomNext').onclick = () => this.handleBottomNext();

    document.getElementById('btnParentMode').onclick = () => this.openParentModal();
    document.getElementById('btnCloseParent').onclick = () => {
      document.getElementById('parentModal').classList.add('hidden');
    };
    document.getElementById('btnResetProgress').onclick = () => {
      if (confirm('Yakin ingin menghapus semua bintang dan progres belajar?')) {
        this.state = { stars: 0, levels: {} };
        this.saveProgress();
        this.openParentModal();
        this.renderHome();
      }
    };
  },

  handleBottomNext() {
    if (this.currentWorldKey === 'warna') {
      if (this.warnaSubMode === 'cards') {
        this.warnaCardIdx = (this.warnaCardIdx + 1) % PAUD_CURRICULUM.warna.items.length;
        this.renderWorldStage();
        return;
      }
      if (this.warnaSubMode === 'quiz') {
        this.warnaQuizIdx = (this.warnaQuizIdx + 1) % PAUD_CURRICULUM.warna.items.length;
        this.renderWorldStage();
        return;
      }
    }
    this.nextLevel();
  },

  goHome() {
    PaudAudio.stopUrl();
    this.currentWorldKey = null;
    document.getElementById('hudWorldTitle').textContent = 'Tumbuh PAUD Ceria';
    document.getElementById('playView').classList.remove('active');
    document.getElementById('homeView').classList.add('active');
    this.renderHome();
  },

  renderHome() {
    const grid = document.getElementById('worldGrid');
    grid.innerHTML = '';
    PAUD_CURRICULUM.worlds.forEach(w => {
      const savedLvl = this.state.levels[w.key] || 1;
      const card = document.createElement('div');
      card.className = 'world-card';
      card.innerHTML = `
        <div class="world-icon">${w.icon}</div>
        <div class="world-title">${w.title}</div>
        <div class="world-meta">Level ${savedLvl}</div>
      `;
      card.onclick = () => this.enterWorld(w.key);
      grid.appendChild(card);
    });
  },

  enterWorld(worldKey) {
    this.currentWorldKey = worldKey;
    this.currentLevel = this.state.levels[worldKey] || 1;
    const worldMeta = PAUD_CURRICULUM.worlds.find(w => w.key === worldKey);
    document.getElementById('hudWorldTitle').textContent = worldMeta ? worldMeta.title : 'Bermain';
    document.getElementById('homeView').classList.remove('active');
    document.getElementById('playView').classList.add('active');
    this.renderWorldStage();
  },

  prevLevel() {
    if (this.currentLevel > 1) {
      this.currentLevel--;
      this.renderWorldStage();
    }
  },

  nextLevel() {
    this.currentLevel++;
    this.state.levels[this.currentWorldKey] = Math.max(
      this.state.levels[this.currentWorldKey] || 1,
      this.currentLevel
    );
    this.saveProgress();
    this.renderWorldStage();
  },

  rewardAndAdvance(message, autoNext = true) {
    this.state.stars = (this.state.stars || 0) + 1;
    this.saveProgress();
    PaudAudio.playSuccess();
    this.showToast(message || '⭐ Hebat! +1 Bintang!');
    this.speakFeedback(message || 'Hebat sekali!');
    if (autoNext) {
      setTimeout(() => this.nextLevel(), 1100);
    }
  },

  speakFeedback(text) {
    PaudAudio.speak(text);
  },

  showToast(msg) {
    const toast = document.getElementById('feedbackToast');
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  },

  getDynamicLevelData(worldKey, level) {
    if (worldKey === 'angka') {
      const n = ((level - 1) % 10) + 1;
      const icons = ['🍎', '⭐', '🎈', '🚗', '🌻', '🍓', '🐟', '🦋', '🍪', '⚽'];
      const icon = icons[(level - 1) % icons.length];
      const opts = Array.from(new Set([String(n), String(n + 1), String(Math.max(1, n - 1))])).slice(0, 3);
      while (opts.length < 3) opts.push(String(n + opts.length + 1));
      return {
        level,
        title: `Level ${level} • Hitung Benda`,
        prompt: `Ada berapa jumlah gambar di bawah?`,
        emoji: icon.repeat(n),
        options: opts.sort(() => Math.random() - 0.5),
        answer: String(n)
      };
    }

    if (worldKey === 'hijaiyah') {
      const words = [
        { ar: 'كَتَبَ', tr: 'Ka - ta - ba', opts: ['Ka - ta - ba', 'Ka - ta - ma', 'Sa - ba - ha'] },
        { ar: 'فَتَحَ', tr: 'Fa - ta - ha', opts: ['Fa - ta - ha', 'Fa - ra - ha', 'Na - sha - ra'] },
        { ar: 'جَلَسَ', tr: 'Ja - la - sa', opts: ['Ja - la - sa', 'Ja - ma - la', 'Ha - sa - na'] },
        { ar: 'ذَهَبَ', tr: 'Dza - ha - ba', opts: ['Dza - ha - ba', 'Dza - ka - ra', 'Wa - ha - ba'] },
        { ar: 'سَمِعَ', tr: "Sa - mi - 'a", opts: ["Sa - mi - 'a", 'Sa - la - ma', 'A - li - ma'] },
        { ar: 'عَلِمَ', tr: "'A - li - ma", opts: ["'A - li - ma", 'A - mi - la', 'Sa - li - ma'] },
        { ar: 'نَصَرَ', tr: 'Na - sha - ra', opts: ['Na - sha - ra', 'Na - zha - ra', 'Ba - sha - ra'] },
        { ar: 'يَعْلَمُ', tr: "Ya' - la - mu", opts: ["Ya' - la - mu", "Ya' - ma - lu", 'Yaq - ra - u'] },
        { ar: 'نَعْبُدُ', tr: "Na' - bu - du", opts: ["Na' - bu - du", "Nas - ta - 'i - nu", 'Nah - ma - du'] },
        { ar: 'رَبِّ الْعَالَمِينَ', tr: "Rabbil 'Aalamiin", opts: ["Rabbil 'Aalamiin", 'Malikin Naas', 'Rabbil Falaq'] }
      ];
      const item = words[(level - 1) % words.length];
      return {
        level,
        title: `Level ${level} • Bacaan Hijaiyah`,
        arabic: item.ar,
        prompt: item.tr,
        options: [...item.opts].sort(() => Math.random() - 0.5),
        answer: item.tr
      };
    }

    const baseList = PAUD_CURRICULUM[worldKey] || [];
    if (baseList.length === 0) return null;
    const item = baseList[(level - 1) % baseList.length];
    return { ...item, level };
  },

  renderWorldStage() {
    PaudAudio.stopUrl();
    const stage = document.getElementById('stageCard');
    const pill = document.getElementById('levelProgressPill');
    pill.textContent = `Level ${this.currentLevel}`;

    if (this.currentWorldKey === 'menggambar') {
      PaudCreativeModules.renderDrawingStudio(stage, msg => this.rewardAndAdvance(msg, false));
      return;
    }

    if (this.currentWorldKey === 'puzzle') {
      PaudCreativeModules.renderPuzzleGame(stage, this.currentLevel, msg => this.rewardAndAdvance(msg, true));
      return;
    }

    if (this.currentWorldKey === 'musik') {
      PaudCreativeModules.renderMusicStage(stage, msg => this.rewardAndAdvance(msg, false));
      return;
    }

    if (this.currentWorldKey === 'warna') {
      this.renderIntegratedWarnaWorld(stage);
      return;
    }

    if (this.currentWorldKey === 'hewan') {
      this.renderHewanStage(stage);
      return;
    }

    if (this.currentWorldKey === 'quran') {
      this.renderQuranStage(stage);
      return;
    }

    // Standard Quiz Worlds: huruf, angka, bentuk, hijaiyah
    const data = this.getDynamicLevelData(this.currentWorldKey, this.currentLevel);
    if (!data) return;

    this.lastSpokenText = data.prompt;
    PaudAudio.speak(data.prompt);

    stage.innerHTML = `
      <div class="prompt-title">${data.title || ''}</div>
      ${data.arabic ? `<div class="arabic-text">${data.arabic}</div>` : ''}
      ${data.emoji ? `<div class="prompt-visual">${data.emoji}</div>` : ''}
      <div class="prompt-word">${data.prompt}</div>
      <div class="options-grid" id="optionsGrid"></div>
    `;

    const grid = stage.querySelector('#optionsGrid');
    data.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = opt;
      btn.onclick = () => {
        if (opt === data.answer) {
          btn.classList.add('correct');
          this.rewardAndAdvance(`Benar! Jawabannya ${data.answer}!`, true);
        } else {
          btn.classList.add('wrong');
          PaudAudio.playWrong();
          this.showToast('Coba lagi ya!');
        }
      };
      grid.appendChild(btn);
    });
  },

  renderIntegratedWarnaWorld(stage) {
    const items = PAUD_CURRICULUM.warna.items;
    const levels = PAUD_CURRICULUM.warna.levels;

    stage.innerHTML = `
      <div class="submode-tabs">
        <button class="tab-btn ${this.warnaSubMode === 'cards' ? 'active' : ''}" data-mode="cards">🎴 Kartu Warna</button>
        <button class="tab-btn ${this.warnaSubMode === 'quiz' ? 'active' : ''}" data-mode="quiz">❓ Tebak Cepat</button>
        <button class="tab-btn ${this.warnaSubMode === 'curriculum' ? 'active' : ''}" data-mode="curriculum">🏆 Level Warna</button>
      </div>
      <div id="warnaInner" style="width:100%;"></div>
    `;

    stage.querySelectorAll('.tab-btn').forEach(btn => {
      btn.onclick = () => {
        this.warnaSubMode = btn.dataset.mode;
        this.renderWorldStage();
      };
    });

    const inner = stage.querySelector('#warnaInner');

    if (this.warnaSubMode === 'cards') {
      const item = items[this.warnaCardIdx % items.length];
      this.lastSpokenText = `${item.name}. ${item.desc}`;
      PaudAudio.speak(this.lastSpokenText);
      inner.innerHTML = `
        <div class="color-swatch-box" style="background:${item.hex};"></div>
        <div class="prompt-word">${item.emoji} ${item.name}</div>
        <p style="color:var(--text-soft); font-weight:700;">${item.desc}</p>
      `;
      return;
    }

    if (this.warnaSubMode === 'quiz') {
      const target = items[this.warnaQuizIdx % items.length];
      const distractors = items.filter(i => i.name !== target.name).sort(() => Math.random() - 0.5).slice(0, 2);
      const opts = [target, ...distractors].sort(() => Math.random() - 0.5);
      this.lastSpokenText = `Mana warna ${target.name}?`;
      PaudAudio.speak(this.lastSpokenText);

      inner.innerHTML = `
        <div class="prompt-title">Mana warna <b>${target.name}</b>?</div>
        <div class="options-grid" id="warnaQuizGrid"></div>
      `;
      const qGrid = inner.querySelector('#warnaQuizGrid');
      opts.forEach(o => {
        const b = document.createElement('button');
        b.className = 'option-btn';
        b.style.background = o.hex;
        b.style.color = '#ffffff';
        b.style.textShadow = '0 1px 3px rgba(0,0,0,0.45)';
        b.textContent = o.emoji;
        b.onclick = () => {
          if (o.name === target.name) {
            this.rewardAndAdvance(`Pintar! Ini warna ${target.name}!`, false);
            this.warnaQuizIdx = (this.warnaQuizIdx + 1) % items.length;
            setTimeout(() => this.renderWorldStage(), 900);
          } else {
            PaudAudio.playWrong();
            this.showToast('Bukan yang itu, coba lagi!');
          }
        };
        qGrid.appendChild(b);
      });
      return;
    }

    // Curriculum mode
    const lvlData = levels[(this.currentLevel - 1) % levels.length];
    this.lastSpokenText = `Warna apakah ini?`;
    PaudAudio.speak(this.lastSpokenText);

    inner.innerHTML = `
      <div class="prompt-title">${lvlData.title}</div>
      <div class="color-swatch-box" style="background:${lvlData.color};"></div>
      <div class="options-grid" id="warnaCurrGrid"></div>
    `;
    const cGrid = inner.querySelector('#warnaCurrGrid');
    lvlData.options.forEach(opt => {
      const b = document.createElement('button');
      b.className = 'option-btn';
      b.textContent = opt;
      b.onclick = () => {
        if (opt === lvlData.answer) {
          b.classList.add('correct');
          this.rewardAndAdvance(`Hebat! Warnanya ${lvlData.answer}!`, true);
        } else {
          b.classList.add('wrong');
          PaudAudio.playWrong();
          this.showToast('Coba pilih warna yang tepat!');
        }
      };
      cGrid.appendChild(b);
    });
  },

  renderHewanStage(stage) {
    const list = PAUD_CURRICULUM.hewan;
    const item = list[(this.currentLevel - 1) % list.length];
    this.lastSpokenText = `${item.prompt}. ${item.soundText}`;
    PaudAudio.speak(item.prompt);

    stage.innerHTML = `
      <div class="prompt-title">${item.title}</div>
      <div class="prompt-visual">${item.emoji}</div>
      <button id="btnAnimalSound" class="pill-btn accent" style="margin-bottom:14px;">🔊 Dengarkan Suara Hewan</button>
      <div class="options-grid" id="hewanGrid"></div>
    `;

    stage.querySelector('#btnAnimalSound').onclick = () => {
      PaudAudio.speak(item.soundText);
    };

    const grid = stage.querySelector('#hewanGrid');
    item.options.forEach(opt => {
      const b = document.createElement('button');
      b.className = 'option-btn';
      b.textContent = opt;
      b.onclick = () => {
        if (opt === item.answer) {
          b.classList.add('correct');
          this.rewardAndAdvance(`Benar! Ini adalah ${item.answer}!`, true);
        } else {
          b.classList.add('wrong');
          PaudAudio.playWrong();
          this.showToast('Coba tebak lagi!');
        }
      };
      grid.appendChild(b);
    });
  },

  renderQuranStage(stage) {
    const surahs = PAUD_CURRICULUM.quran;
    const idx = (this.currentLevel - 1) % surahs.length;
    const item = surahs[idx];
    this.lastSpokenText = item.surah;

    stage.innerHTML = `
      <div class="prompt-title">📖 ${item.surah}</div>
      <select id="surahSelect" class="pill-btn" style="margin-bottom:12px;">
        ${surahs.map((s, i) => `<option value="${i}" ${i === idx ? 'selected' : ''}>${s.surah}</option>`).join('')}
      </select>
      <div class="arabic-text" style="margin:8px 0;">${item.arabic}</div>
      <div style="font-weight:800; color:#0b6fa4; margin-bottom:4px;">${item.latin}</div>
      <p style="font-size:0.9rem; color:var(--text-soft); max-width:420px;">"${item.arti}"</p>
      <div style="display:flex; gap:8px; margin-top:10px;">
        <button id="btnPlayMurattal" class="pill-btn accent">▶️ Putar Murattal</button>
        <button id="btnHafalDone" class="pill-btn">⭐ Sudah Ikut Membaca</button>
      </div>
    `;

    stage.querySelector('#surahSelect').onchange = (e) => {
      this.currentLevel = Number(e.target.value) + 1;
      this.renderWorldStage();
    };

    stage.querySelector('#btnPlayMurattal').onclick = () => {
      PaudAudio.playUrl(item.audioUrl, item.arabic);
    };

    stage.querySelector('#btnHafalDone').onclick = () => {
      this.rewardAndAdvance('MasyaAllah! Pintar mengaji!', true);
    };
  },

  openParentModal() {
    const body = document.getElementById('parentReportBody');
    let html = `<p><b>Total Bintang Terkumpul:</b> ⭐ ${this.state.stars || 0}</p><hr style="border:none;border-top:1px solid #eef3f8;">`;
    PAUD_CURRICULUM.worlds.forEach(w => {
      const lvl = this.state.levels[w.key] || 1;
      html += `<div class="report-row"><span>${w.icon} ${w.title}</span><span>Level ${lvl}</span></div>`;
    });
    body.innerHTML = html;
    document.getElementById('parentModal').classList.remove('hidden');
  }
};

document.addEventListener('DOMContentLoaded', () => PaudApp.init());
