class TumbuhPaudApp {
  constructor() {
    this.storageKey = 'tumbuh_paud_edu_v8_progress';
    this.state = this.loadState();
    this.activeCategory = 'all';
    this.currentWorldKey = null;
    this.currentLevelIdx = 0;

    // Classic stages state
    this.tapCount = 0;
    this.seqProgress = [];
    this.puzzleState = [];
    this.selectedPieceIdx = null;
    this.isAutoPlaySurah = false;

    // V8 Integrated SVG Animal Puzzle state
    this.svgPuzzleLevel = 1;
    this.svgPlacedMap = {};
    this.svgPieceRotations = {};
    this.svgSelectedPieceId = null;

    // V8 Integrated Mejikuhibiniu Color Mode state
    this.warnaSubMode = 'cards'; // 'cards' | 'quiz' | 'curriculum'
    this.colorQuizLevel = this.state.colorQuizLevel || 1;
    this.colorQuizTarget = null;
    this.colorLastTargetId = null;
  }

  loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(this.storageKey));
      if (saved && typeof saved === 'object') {
        return {
          stars: saved.stars || 0,
          completed: saved.completed || {},
          ayatMemorized: saved.ayatMemorized || {},
          svgPuzzlesCompleted: saved.svgPuzzlesCompleted || [],
          svgHighestLevel: saved.svgHighestLevel || 1,
          colorQuizLevel: saved.colorQuizLevel || 1,
          lastDailyClaim: saved.lastDailyClaim || '',
          streak: saved.streak || 0,
          bestStreak: saved.bestStreak || 0
        };
      }
    } catch (e) {}

    // Migrate stars from v7 or v3 if present
    let migratedStars = 0;
    try {
      const v7 = JSON.parse(localStorage.getItem('tumbuh_paud_edu_v7_progress'));
      if (v7 && v7.stars) migratedStars += v7.stars;
      const v3Stars = parseInt(localStorage.getItem('dc_stars') || '0', 10);
      if (v3Stars) migratedStars += v3Stars;
    } catch (e) {}

    return {
      stars: migratedStars,
      completed: {},
      ayatMemorized: {},
      svgPuzzlesCompleted: [],
      svgHighestLevel: 1,
      colorQuizLevel: 1,
      lastDailyClaim: '',
      streak: 0,
      bestStreak: 0
    };
  }

  saveState() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    this.updateHud();
  }

  localDateStr(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  launchConfetti() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const layer = document.createElement('div');
    layer.className = 'confetti-layer';
    layer.setAttribute('aria-hidden', 'true');
    const colors = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#a855f7', '#ec4899'];
    for (let i = 0; i < 36; i++) {
      const c = document.createElement('i');
      c.style.left = Math.random() * 100 + '%';
      c.style.background = colors[i % colors.length];
      c.style.animationDelay = (Math.random() * 0.4) + 's';
      c.style.animationDuration = (1.4 + Math.random() * 1.1) + 's';
      c.style.transform = `rotate(${Math.random() * 360}deg)`;
      layer.appendChild(c);
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 2800);
  }

  exportProgress() {
    const data = JSON.stringify({ app: 'tumbuh-paud', version: 9, exportedAt: new Date().toISOString(), state: this.state }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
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
        const parsed = JSON.parse(reader.result);
        const st = parsed && parsed.state;
        if (!st || typeof st !== 'object' || typeof st.stars !== 'number') throw new Error('format');
        if (!confirm('Timpa progres di perangkat ini dengan data dari file cadangan?')) return;
        this.state = Object.assign({}, this.state, {
          stars: st.stars || 0,
          completed: st.completed || {},
          ayatMemorized: st.ayatMemorized || {},
          svgPuzzlesCompleted: Array.isArray(st.svgPuzzlesCompleted) ? st.svgPuzzlesCompleted : [],
          svgHighestLevel: st.svgHighestLevel || 1,
          colorQuizLevel: st.colorQuizLevel || 1,
          lastDailyClaim: st.lastDailyClaim || '',
          streak: st.streak || 0,
          bestStreak: st.bestStreak || 0
        });
        this.colorQuizLevel = this.state.colorQuizLevel;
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

  getRankTitle(stars) {
    if (stars >= 200) return 'Juara Utama PAUD 👑';
    if (stars >= 100) return 'Bintang Pintar 🌟';
    if (stars >= 40) return 'Anak Rajin 🚀';
    if (stars >= 10) return 'Penjelajah Ceria 🎈';
    return 'Bintang Kecil 🌱';
  }

  init() {
    this.updateHud();
    this.renderHub();
    this.bindEvents();
  }

  bindEvents() {
    document.getElementById('btnBackHub').onclick = () => {
      paudAudio.stopAll();
      this.isAutoPlaySurah = false;
      this.showScreen('hubScreen');
      this.renderHub();
    };

    document.getElementById('btnToggleSound').onclick = (e) => {
      paudAudio.soundEnabled = !paudAudio.soundEnabled;
      if (!paudAudio.soundEnabled) paudAudio.stopAll();
      e.currentTarget.textContent = paudAudio.soundEnabled ? '🔊 Suara: Nyala' : '🔇 Suara: Mati';
    };

    document.getElementById('btnDailyBonus').onclick = () => {
      const today = this.localDateStr();
      if (this.state.lastDailyClaim === today) {
        paudAudio.playPop();
        paudAudio.speak('Hadiah harian hari ini sudah diambil. Besok main lagi ya!');
        alert('🎁 Hadiah harian hari ini sudah kamu klaim! Ayo kumpulkan lebih banyak bintang dengan bermain!');
        return;
      }
      const yesterday = this.localDateStr(new Date(Date.now() - 86400000));
      this.state.streak = this.state.lastDailyClaim === yesterday ? (this.state.streak || 0) + 1 : 1;
      this.state.bestStreak = Math.max(this.state.bestStreak || 0, this.state.streak);
      const bonus = 3 + Math.min(this.state.streak - 1, 4);
      this.state.lastDailyClaim = today;
      this.state.stars += bonus;
      this.saveState();
      paudAudio.playSuccess();
      this.launchConfetti();
      paudAudio.speak(`Yeay! Kamu mendapatkan hadiah harian ${bonus} bintang! Sudah ${this.state.streak} hari berturut-turut!`);
      alert(`🎉 Selamat! +${bonus} ⭐ Hadiah Harian!\n🔥 Beruntun ${this.state.streak} hari (rekor ${this.state.bestStreak}).`);
      if (document.getElementById('hubScreen').classList.contains('active')) {
        this.renderHub();
      }
    };

    document.getElementById('btnParentGuide').onclick = () => {
      this.renderParentSummary();
      document.getElementById('parentModal').classList.add('open');
    };

    document.getElementById('btnExportProgress').onclick = () => this.exportProgress();
    document.getElementById('btnImportProgress').onclick = () => document.getElementById('fileImportProgress').click();
    document.getElementById('fileImportProgress').onchange = (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) this.importProgress(f);
      e.target.value = '';
    };

    document.getElementById('btnCloseParent').onclick = () => {
      document.getElementById('parentModal').classList.remove('open');
    };

    document.getElementById('btnCloseHint').onclick = () => {
      paudAudio.playPop();
      document.getElementById('hintModal').classList.remove('open');
    };

    document.getElementById('btnResetProgress').onclick = () => {
      if (confirm('Atur ulang semua bintang dan capaian belajar dari awal?')) {
        this.state = {
          stars: 0,
          completed: {},
          ayatMemorized: {},
          svgPuzzlesCompleted: [],
          svgHighestLevel: 1,
          colorQuizLevel: 1,
          lastDailyClaim: '',
          streak: 0,
          bestStreak: 0
        };
        this.svgPuzzleLevel = 1;
        this.colorQuizLevel = 1;
        this.saveState();
        this.renderParentSummary();
        this.renderHub();
      }
    };

    document.querySelectorAll('#hubCategoryPills .cat-pill').forEach(pill => {
      pill.onclick = () => {
        paudAudio.playPop();
        document.querySelectorAll('#hubCategoryPills .cat-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        this.activeCategory = pill.dataset.cat;
        this.renderHub();
      };
    });

    document.getElementById('btnSpeakPrompt').onclick = () => {
      if (this.currentWorldKey === 'puzzle_hewan_svg') {
        const cfg = getPuzzleLevelConfig(this.svgPuzzleLevel);
        const animal = ANIMAL_ART[cfg.animal];
        paudAudio.speak(`Susun potongan puzzle gambar ${animal.name}!`);
        return;
      }
      if (this.currentWorldKey === 'warna' && this.warnaSubMode !== 'curriculum') {
        if (this.warnaSubMode === 'quiz' && this.colorQuizTarget) {
          paudAudio.speak(`Mana warna ${this.colorQuizTarget.name}?`);
        } else {
          paudAudio.speak('Klik salah satu kotak warna besar di bawah untuk mendengar suaranya!');
        }
        return;
      }
      const world = PAUD_CURRICULUM[this.currentWorldKey];
      if (!world || world.isQuran) return;
      const lvl = world.levels[this.currentLevelIdx];
      paudAudio.speak(lvl.prompt);
    };

    document.getElementById('btnPrevLevel').onclick = () => {
      paudAudio.stopAll();
      this.isAutoPlaySurah = false;
      if (this.currentWorldKey === 'puzzle_hewan_svg') {
        if (this.svgPuzzleLevel > 1) {
          this.svgPuzzleLevel--;
          this.loadStage();
        }
        return;
      }
      if (this.currentWorldKey === 'warna' && this.warnaSubMode === 'quiz') {
        if (this.colorQuizLevel > 1) {
          this.colorQuizLevel--;
          this.loadStage();
        }
        return;
      }
      if (this.currentLevelIdx > 0) {
        this.currentLevelIdx--;
        this.loadStage();
      }
    };

    const advanceNext = () => {
      paudAudio.stopAll();
      this.isAutoPlaySurah = false;
      if (this.currentWorldKey === 'puzzle_hewan_svg') {
        this.svgPuzzleLevel++;
        this.loadStage();
        return;
      }
      if (this.currentWorldKey === 'warna' && this.warnaSubMode === 'cards') {
        this.warnaSubMode = 'quiz';
        this.loadStage();
        return;
      }
      if (this.currentWorldKey === 'warna' && this.warnaSubMode === 'quiz') {
        this.colorQuizLevel++;
        this.state.colorQuizLevel = this.colorQuizLevel;
        this.saveState();
        this.loadStage();
        return;
      }
      const world = PAUD_CURRICULUM[this.currentWorldKey];
      const total = world.isQuran ? world.surahs.length : world.levels.length;
      if (this.currentLevelIdx < total - 1) {
        this.currentLevelIdx++;
        this.loadStage();
      } else {
        this.showScreen('hubScreen');
        this.renderHub();
      }
    };

    document.getElementById('btnNextLevel').onclick = advanceNext;
    document.getElementById('btnBottomNext').onclick = advanceNext;
  }

  updateHud() {
    document.getElementById('starCount').textContent = this.state.stars;
    document.getElementById('rankTitle').textContent = this.getRankTitle(this.state.stars);
    const hubProgress = document.getElementById('hubTotalProgress');
    if (hubProgress) {
      hubProgress.textContent = `Total Bintang: ${this.state.stars} ⭐ • ${this.getRankTitle(this.state.stars)}`;
    }
  }

  showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.getElementById('btnBackHub').style.display = id === 'stageScreen' ? 'inline-flex' : 'none';
  }

  getWorldCompletedCount(worldKey) {
    if (worldKey === 'puzzle_hewan_svg') {
      return this.state.svgPuzzlesCompleted.length;
    }
    const prefix = `${worldKey}_`;
    return Object.keys(this.state.completed).filter(k => k.startsWith(prefix)).length;
  }

  getAllWorldDefinitions() {
    const list = [
      {
        key: 'puzzle_hewan_svg',
        title: '🦁 Puzzle Potong Hewan',
        emoji: '🧩',
        btnColor: 'orange',
        category: 'kreatif',
        isNew: true,
        desc: 'Susun 12 gambar hewan lucu dari 2 hingga 6 potongan + fitur putar tanpa batas level!',
        totalLabel: `${this.state.svgPuzzlesCompleted.length} Selesai • Level ∞`
      }
    ];

    const catMap = {
      warna: 'dasar',
      bentuk: 'dasar',
      ukuran: 'dasar',
      angka: 'dasar',
      huruf: 'dasar',
      puzzle: 'kreatif',
      hewan: 'kreatif',
      kebiasaan: 'dasar',
      hijaiyah: 'islami',
      juz30: 'islami'
    };

    Object.entries(PAUD_CURRICULUM).forEach(([key, world]) => {
      const done = this.getWorldCompletedCount(key);
      const total = world.isQuran ? world.surahs.length : world.levels.length;
      const unit = world.isQuran ? 'Surat' : 'Level';
      let desc = world.desc;
      if (key === 'warna') {
        desc = 'Kartu Suara Mejikuhibiniu + Hitam Putih, Kuis Warna Bertahap, & 50 Level Dunia Warna!';
      }
      list.push({
        key,
        title: world.title,
        emoji: world.emoji,
        btnColor: world.btnColor,
        category: catMap[key] || 'dasar',
        isNew: key === 'warna',
        isQuran: !!world.isQuran,
        desc,
        totalLabel: `${done}/${total} ${unit}`
      });
    });

    return list;
  }

  renderHub() {
    const grid = document.getElementById('worldGrid');
    grid.innerHTML = '';

    const worlds = this.getAllWorldDefinitions().filter(
      w => this.activeCategory === 'all' || w.category === this.activeCategory
    );

    worlds.forEach(w => {
      const card = document.createElement('div');
      card.className = 'world-card' + (w.isNew ? ' featured-new' : '');
      card.innerHTML = `
        ${w.isNew ? '<span class="new-ribbon">✨ v8 Baru</span>' : ''}
        <span class="progress-pill">${w.totalLabel}</span>
        <span class="world-emoji">${w.emoji}</span>
        <div class="world-title">${w.title}</div>
        <div class="world-desc">${w.desc}</div>
        <button class="chunky-btn ${w.btnColor}">${w.isQuran ? 'Buka Murattal' : 'Mulai Bermain'}</button>
      `;
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `${w.title} — ${w.totalLabel}`);
      const openIt = () => {
        paudAudio.playPop();
        this.openWorld(w.key);
      };
      card.onclick = openIt;
      card.onkeydown = (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openIt(); }
      };
      grid.appendChild(card);
    });
  }

  openWorld(worldKey) {
    this.currentWorldKey = worldKey;

    if (worldKey === 'puzzle_hewan_svg') {
      this.svgPuzzleLevel = this.state.svgHighestLevel || 1;
      this.showScreen('stageScreen');
      this.loadStage();
      return;
    }

    if (worldKey === 'warna') {
      this.warnaSubMode = 'cards';
    }

    const world = PAUD_CURRICULUM[worldKey];
    const total = world.isQuran ? world.surahs.length : world.levels.length;

    let firstUnfinished = 0;
    for (let i = 0; i < total; i++) {
      const id = world.isQuran ? world.surahs[i].surahNumber : world.levels[i].id;
      if (!this.state.completed[`${worldKey}_${id}`]) {
        firstUnfinished = i;
        break;
      }
    }
    this.currentLevelIdx = firstUnfinished;
    this.showScreen('stageScreen');
    this.loadStage();
  }

  renderLevelStrip() {
    const strip = document.getElementById('levelStrip');

    if (this.currentWorldKey === 'puzzle_hewan_svg') {
      strip.style.display = 'none';
      return;
    }

    if (this.currentWorldKey === 'warna' && this.warnaSubMode !== 'curriculum') {
      strip.style.display = 'none';
      return;
    }

    strip.style.display = 'flex';
    const world = PAUD_CURRICULUM[this.currentWorldKey];
    strip.className = 'level-strip' + (world.isQuran ? ' quran-grid' : '');
    strip.innerHTML = '';

    const items = world.isQuran ? world.surahs : world.levels;
    items.forEach((item, idx) => {
      const itemId = world.isQuran ? item.surahNumber : item.id;
      const isDone = !!this.state.completed[`${this.currentWorldKey}_${itemId}`];
      const btn = document.createElement('button');
      btn.className = 'lvl-btn' + (isDone ? ' done' : '') + (idx === this.currentLevelIdx ? ' active' : '');
      btn.textContent = world.isQuran ? item.name.replace('QS. ', '') : item.id;
      btn.onclick = () => {
        paudAudio.stopAll();
        this.isAutoPlaySurah = false;
        this.currentLevelIdx = idx;
        this.loadStage();
      };
      strip.appendChild(btn);
    });
  }

  loadStage() {
    this.tapCount = 0;
    this.seqProgress = [];
    this.puzzleState = [];
    this.selectedPieceIdx = null;
    document.getElementById('celebrationToast').textContent = '';

    const bottomQuickBar = document.getElementById('bottomQuickBar');
    bottomQuickBar.style.display = 'none';

    // SPECIAL INTEGRATED WORLD 1: PUZZLE POTONG HEWAN SVG (UNLIMITED LEVELS)
    if (this.currentWorldKey === 'puzzle_hewan_svg') {
      this.renderLevelStrip();
      this.renderSvgAnimalPuzzleStage();
      return;
    }

    // SPECIAL INTEGRATED WORLD 2: DUNIA WARNA (MEJIKUHIBINIU + QUIZ + 50 LEVELS)
    if (this.currentWorldKey === 'warna') {
      this.renderLevelStrip();
      this.renderIntegratedWarnaWorld();
      return;
    }

    const world = PAUD_CURRICULUM[this.currentWorldKey];
    this.renderLevelStrip();

    if (world.isQuran) {
      document.getElementById('btnNextLevel').textContent = 'Surat Berikutnya ➡️';
      this.renderQuranStage(world, this.currentLevelIdx);
      return;
    }

    document.getElementById('btnNextLevel').textContent = 'Level Berikutnya ➡️';
    const lvl = world.levels[this.currentLevelIdx];
    const total = world.levels.length;

    document.getElementById('stageBadge').textContent = `${world.title} • Level ${lvl.id}/${total}`;
    const diffBadge = document.getElementById('diffBadge');
    diffBadge.style.display = 'inline-flex';
    diffBadge.textContent = `Tahap: ${lvl.diff}`;
    diffBadge.className = 'diff-pill ' + (
      lvl.diff === 'Perkenalan' ? 'diff-intro' :
      lvl.diff === 'Mudah' ? 'diff-easy' :
      lvl.diff === 'Sedang' ? 'diff-medium' :
      lvl.diff === 'Tantangan' ? 'diff-hard' : 'diff-expert'
    );

    document.getElementById('promptBox').style.display = 'flex';
    document.getElementById('promptText').textContent = lvl.prompt;
    paudAudio.speak(lvl.prompt);

    const arena = document.getElementById('stageArena');
    arena.innerHTML = '';

    if (this.currentWorldKey === 'bentuk') {
      this.renderBentukStage(arena, lvl);
    } else if (this.currentWorldKey === 'ukuran') {
      this.renderUkuranStage(arena, lvl);
    } else if (this.currentWorldKey === 'angka') {
      this.renderAngkaStage(arena, lvl);
    } else if (this.currentWorldKey === 'huruf') {
      this.renderHurufStage(arena, lvl);
    } else if (this.currentWorldKey === 'puzzle') {
      this.renderPuzzleStage(arena, lvl);
    } else if (this.currentWorldKey === 'hewan') {
      this.renderHewanStage(arena, lvl);
    } else if (this.currentWorldKey === 'kebiasaan') {
      this.renderKebiasaanStage(arena, lvl);
    } else if (this.currentWorldKey === 'hijaiyah') {
      this.renderHijaiyahStage(arena, lvl);
    }
  }

  // =========================================================
  // V8 MODULE A: PUZZLE POTONG HEWAN SVG (UNLIMITED LEVELS)
  // =========================================================
  shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  renderSvgAnimalPuzzleStage() {
    const lvlNum = this.svgPuzzleLevel;
    const levelData = getPuzzleLevelConfig(lvlNum);
    const animal = ANIMAL_ART[levelData.animal];
    const cutDef = CUT_TYPES[levelData.cut];

    this.svgPlacedMap = {};
    this.svgPieceRotations = {};
    this.svgSelectedPieceId = null;

    cutDef.pieces.forEach(p => {
      this.svgPlacedMap[p.id] = false;
      if (levelData.allowRotation) {
        const angles = [0, 90, 180, 270];
        this.svgPieceRotations[p.id] = angles[Math.floor(Math.random() * angles.length)];
      } else {
        this.svgPieceRotations[p.id] = 0;
      }
    });

    if (levelData.allowRotation && Object.values(this.svgPieceRotations).every(d => d === 0)) {
      this.svgPieceRotations['p0'] = 90;
    }

    document.getElementById('stageBadge').textContent = `🧩 Puzzle Hewan • Level ${lvlNum} (${animal.name})`;
    const diffBadge = document.getElementById('diffBadge');
    diffBadge.style.display = 'inline-flex';
    diffBadge.textContent = `${levelData.tierName} • ${cutDef.label}`;
    diffBadge.className = 'diff-pill ' + (lvlNum <= 12 ? 'diff-easy' : lvlNum <= 30 ? 'diff-medium' : 'diff-hard');

    const promptStr = levelData.allowRotation
      ? `Putar (↻) potongan gambar ${animal.name} sampai tegak, lalu pasang ke papan!`
      : `Susun potongan puzzle menjadi gambar ${animal.name} yang utuh!`;

    document.getElementById('promptBox').style.display = 'flex';
    document.getElementById('promptText').textContent = promptStr;
    document.getElementById('btnNextLevel').textContent = `Level ${lvlNum + 1} ➡️`;
    paudAudio.speak(promptStr);

    const arena = document.getElementById('stageArena');
    arena.innerHTML = '';

    const workspace = document.createElement('div');
    workspace.className = 'svg-puzzle-workspace';

    // Left: Wood-Framed Board
    const boardCard = document.createElement('div');
    boardCard.className = 'svg-board-card';
    boardCard.innerHTML = `
      <div style="font-weight:900; color:#6E4224; font-size:1rem;">🖼️ Papan Puzzle — ${animal.name}</div>
      <div id="svg-puzzle-board" class="svg-puzzle-board wood-frame"></div>
    `;

    // Right: Tray
    const trayCard = document.createElement('div');
    trayCard.className = 'svg-tray-card';
    trayCard.innerHTML = `
      <div style="width:100%; display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <span style="font-weight:800; font-size:0.9rem; color:#475569;">
          ${levelData.allowRotation ? 'Putar (↻) lalu ketuk/geser:' : 'Ketuk atau geser potongan:'}
        </span>
        <button id="btnShowSvgHint" class="chunky-btn orange small">💡 Contoh Utuh</button>
      </div>
      <div id="svg-puzzle-tray" class="svg-puzzle-tray"></div>
    `;

    workspace.appendChild(boardCard);
    workspace.appendChild(trayCard);
    arena.appendChild(workspace);

    document.getElementById('btnShowSvgHint').onclick = () => {
      paudAudio.playPop();
      document.getElementById('hintImgBox').innerHTML = `<svg viewBox="0 0 300 300" width="100%" height="100%">${animal.svg}</svg>`;
      document.getElementById('hintModal').classList.add('open');
    };

    const boardEl = document.getElementById('svg-puzzle-board');
    const clipDefsHtml = cutDef.pieces
      .map(p => `<clipPath id="v8-clip-${p.id}"><polygon points="${p.points}" /></clipPath>`)
      .join('');

    const slotsHtml = cutDef.pieces
      .map(p => `
        <g id="v8-slot-${p.id}" class="drop-half" data-piece="${p.id}">
          <polygon points="${p.points}" fill="transparent" />
          <g id="v8-placed-${p.id}" clip-path="url(#v8-clip-${p.id})" opacity="0">
            ${animal.svg}
          </g>
        </g>
      `)
      .join('');

    const linesHtml = cutDef.lines
      .map(ln => `<line x1="${ln.x1}" y1="${ln.y1}" x2="${ln.x2}" y2="${ln.y2}" stroke="#6E4224" stroke-width="5" stroke-linecap="round" />`)
      .join('');

    boardEl.innerHTML = `
      <svg viewBox="0 0 300 300">
        <defs>${clipDefsHtml}</defs>
        <g opacity="${levelData.guideOpacity}">
          ${animal.svg}
        </g>
        ${slotsHtml}
        ${linesHtml}
      </svg>
    `;

    cutDef.pieces.forEach(p => {
      const slotEl = document.getElementById(`v8-slot-${p.id}`);
      slotEl.onclick = () => {
        if (this.svgPlacedMap[p.id]) return;
        const targetPid = this.svgSelectedPieceId || p.id;
        if (targetPid === p.id) {
          this.attemptPlaceSvgPiece(p.id, levelData, boardEl);
        } else {
          paudAudio.playGentleTryAgain();
        }
      };
    });

    const trayEl = document.getElementById('svg-puzzle-tray');
    const shuffledPieces = this.shuffleArray(cutDef.pieces);

    shuffledPieces.forEach((pDef, orderIdx) => {
      const pieceDiv = document.createElement('div');
      pieceDiv.className = `svg-piece-slot ${cutDef.sizeClass}`;
      pieceDiv.id = `v8-tray-${pDef.id}`;

      const uid = `v8-tray-clip-${lvlNum}-${pDef.id}-${orderIdx}`;
      const rotDeg = this.svgPieceRotations[pDef.id];

      pieceDiv.innerHTML = `
        <svg viewBox="0 0 300 300" style="transform: rotate(${rotDeg}deg);">
          <defs>
            <clipPath id="${uid}">
              <polygon points="${pDef.points}" />
            </clipPath>
          </defs>
          <g clip-path="url(#${uid})">
            ${animal.svg}
          </g>
          <polygon points="${pDef.points}" fill="none" stroke="#6E4224" stroke-width="6" />
        </svg>
        ${levelData.allowRotation ? `<button type="button" class="btn-rotate-piece" title="Putar Potongan">↻</button>` : ''}
      `;

      if (levelData.allowRotation) {
        const rotBtn = pieceDiv.querySelector('.btn-rotate-piece');
        rotBtn.addEventListener('pointerdown', (e) => {
          e.stopPropagation();
          if (this.svgPlacedMap[pDef.id]) return;
          paudAudio.playPop();
          this.svgPieceRotations[pDef.id] = (this.svgPieceRotations[pDef.id] + 90) % 360;
          const svgEl = pieceDiv.querySelector('svg');
          svgEl.style.transform = `rotate(${this.svgPieceRotations[pDef.id]}deg)`;
        });
      }

      this.setupSvgPieceDrag(pieceDiv, pDef.id, levelData, boardEl);
      trayEl.appendChild(pieceDiv);
    });

    // Render Bottom Quick Bar with Level Jump Dots
    this.renderSvgPuzzleBottomBar(lvlNum);
  }

  renderSvgPuzzleBottomBar(lvlNum) {
    const bar = document.getElementById('bottomQuickBar');
    const btnNext = document.getElementById('btnBottomNext');
    const dotsBox = document.getElementById('bottomDotsContainer');

    bar.style.display = 'flex';
    btnNext.textContent = `Lanjut ke Level ${lvlNum + 1} ➡️`;
    dotsBox.innerHTML = '';

    const maxVisible = Math.max(20, this.state.svgHighestLevel + 5, lvlNum + 5);
    const startLvl = Math.max(1, lvlNum - 8);

    for (let l = startLvl; l <= maxVisible; l++) {
      const b = document.createElement('button');
      b.className = 'level-dot-btn' +
        (l === lvlNum ? ' active' : '') +
        (this.state.svgPuzzlesCompleted.includes(l) ? ' done' : '');
      b.textContent = l;
      b.onclick = () => {
        paudAudio.playPop();
        this.svgPuzzleLevel = l;
        this.loadStage();
      };
      dotsBox.appendChild(b);
    }
  }

  setupSvgPieceDrag(el, pid, levelData, boardEl) {
    let isDragging = false;
    let startX = 0;
    let startY = 0;

    el.addEventListener('pointerdown', (e) => {
      if (this.svgPlacedMap[pid]) return;
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      el.setPointerCapture(e.pointerId);
      el.style.zIndex = '50';
      paudAudio.playPop();

      document.querySelectorAll('.svg-piece-slot').forEach(p => p.classList.remove('selected'));
      el.classList.add('selected');
      this.svgSelectedPieceId = pid;
    });

    el.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      el.style.transform = `translate(${dx}px, ${dy}px) scale(1.08)`;
    });

    el.addEventListener('pointerup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      el.releasePointerCapture(e.pointerId);
      el.style.zIndex = '';

      const boardRect = boardEl.getBoundingClientRect();
      const margin = 36;
      const insideBoard =
        e.clientX >= boardRect.left - margin &&
        e.clientX <= boardRect.right + margin &&
        e.clientY >= boardRect.top - margin &&
        e.clientY <= boardRect.bottom + margin;

      el.style.transform = '';

      if (insideBoard) {
        this.attemptPlaceSvgPiece(pid, levelData, boardEl);
      }
    });
  }

  attemptPlaceSvgPiece(pid, levelData) {
    if (this.svgPlacedMap[pid]) return;

    if (levelData.allowRotation && this.svgPieceRotations[pid] % 360 !== 0) {
      paudAudio.playGentleTryAgain();
      paudAudio.speak('Putar dulu potongannya supaya tegak ya!');
      return;
    }

    this.svgPlacedMap[pid] = true;
    this.svgSelectedPieceId = null;
    paudAudio.playSnap();

    const placedArt = document.getElementById(`v8-placed-${pid}`);
    if (placedArt) placedArt.setAttribute('opacity', '1');

    const trayPiece = document.getElementById(`v8-tray-${pid}`);
    if (trayPiece) {
      trayPiece.classList.remove('selected');
      trayPiece.classList.add('placed');
    }

    if (Object.values(this.svgPlacedMap).every(Boolean)) {
      const animal = ANIMAL_ART[levelData.animal];
      if (!this.state.svgPuzzlesCompleted.includes(levelData.level)) {
        this.state.svgPuzzlesCompleted.push(levelData.level);
        this.state.stars += 1;
      }
      if (levelData.level >= this.state.svgHighestLevel) {
        this.state.svgHighestLevel = levelData.level + 1;
      }
      this.saveState();
      this.renderSvgPuzzleBottomBar(levelData.level);

      paudAudio.playSuccess();
      this.launchConfetti();
      const winMsg = `Hebat sekali! Kamu berhasil menyusun puzzle ${animal.name}!`;
      document.getElementById('celebrationToast').textContent = `🎉 ${winMsg} (+1 ⭐)`;
      setTimeout(() => paudAudio.speak(winMsg, 1.0), 300);
    }
  }

  // =========================================================
  // V8 MODULE B: DUNIA WARNA TERINTEGRASI (CARDS + QUIZ + 50 LEVEL)
  // =========================================================
  renderIntegratedWarnaWorld() {
    const arena = document.getElementById('stageArena');
    arena.innerHTML = '';

    // Sub-mode switcher tabs
    const tabs = document.createElement('div');
    tabs.className = 'v8-mode-tabs';
    tabs.innerHTML = `
      <button class="v8-mode-tab ${this.warnaSubMode === 'cards' ? 'active' : ''}" data-mode="cards">
        🔊 1. Kartu Warna Bersuara (9 Warna)
      </button>
      <button class="v8-mode-tab ${this.warnaSubMode === 'quiz' ? 'active' : ''}" data-mode="quiz">
        🎯 2. Kuis Tebak Warna Bertahap
      </button>
      <button class="v8-mode-tab ${this.warnaSubMode === 'curriculum' ? 'active' : ''}" data-mode="curriculum">
        📚 3. Petualangan 50 Level Warna
      </button>
    `;
    arena.appendChild(tabs);

    tabs.querySelectorAll('.v8-mode-tab').forEach(btn => {
      btn.onclick = () => {
        paudAudio.playPop();
        this.warnaSubMode = btn.dataset.mode;
        this.loadStage();
      };
    });

    if (this.warnaSubMode === 'cards') {
      document.getElementById('stageBadge').textContent = '🎨 Dunia Warna • Pengenalan 9 Warna';
      const diffBadge = document.getElementById('diffBadge');
      diffBadge.style.display = 'inline-flex';
      diffBadge.textContent = 'Mejikuhibiniu + Hitam & Putih';
      diffBadge.className = 'diff-pill diff-intro';

      document.getElementById('promptBox').style.display = 'flex';
      document.getElementById('promptText').textContent = 'Sentuh salah satu kotak warna besar di bawah untuk mendengar suaranya!';

      const grid = document.createElement('div');
      grid.className = 'color-learn-grid';

      COLOR_ITEMS.forEach(item => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'color-big-card' + (item.isLight ? ' light-surface' : '');
        card.style.backgroundColor = item.hex;
        card.style.color = item.textColor;
        card.innerHTML = `
          <span class="color-emoji">${item.emoji}</span>
          <span class="color-card-title">${item.name}</span>
          <span class="tap-sound-hint">🔊 Klik Suara</span>
        `;
        card.onclick = () => {
          document.querySelectorAll('.color-big-card').forEach(c => c.classList.remove('active-speak'));
          card.classList.add('active-speak');
          document.getElementById('promptText').textContent = `🔊 "${item.speech}"`;
          paudAudio.speak(item.speech, 0.92, null, () => card.classList.remove('active-speak'));
        };
        grid.appendChild(card);
      });

      arena.appendChild(grid);

      const toQuizBtn = document.createElement('button');
      toQuizBtn.className = 'chunky-btn green';
      toQuizBtn.textContent = '🎯 Lanjut ke Kuis Tebak Warna Bertahap ➡️';
      toQuizBtn.onclick = () => {
        paudAudio.playPop();
        this.warnaSubMode = 'quiz';
        this.loadStage();
      };
      arena.appendChild(toQuizBtn);
      return;
    }

    if (this.warnaSubMode === 'quiz') {
      const cfg = getColorQuizConfig(this.colorQuizLevel);
      document.getElementById('stageBadge').textContent = `🎨 Kuis Tebak Warna • Level ${cfg.level}`;
      const diffBadge = document.getElementById('diffBadge');
      diffBadge.style.display = 'inline-flex';
      diffBadge.textContent = cfg.tierLabel;
      diffBadge.className = 'diff-pill ' + (cfg.level <= 10 ? 'diff-easy' : cfg.level <= 24 ? 'diff-medium' : 'diff-hard');

      const candidates = COLOR_ITEMS.filter(c => c.id !== this.colorLastTargetId);
      this.colorQuizTarget = candidates[Math.floor(Math.random() * candidates.length)];
      this.colorLastTargetId = this.colorQuizTarget.id;

      const qText = `Mana warna ${this.colorQuizTarget.name}?`;
      document.getElementById('promptBox').style.display = 'flex';
      document.getElementById('promptText').textContent = qText;
      document.getElementById('btnNextLevel').textContent = `Level ${cfg.level + 1} ➡️`;
      paudAudio.speak(qText);

      const distractors = this.shuffleArray(COLOR_ITEMS.filter(c => c.id !== this.colorQuizTarget.id)).slice(0, cfg.optionCount - 1);
      const options = this.shuffleArray([this.colorQuizTarget, ...distractors]);

      const grid = document.createElement('div');
      grid.className = 'color-quiz-grid' + (cfg.optionCount >= 3 && cfg.optionCount !== 4 ? ' cols-3' : '');

      options.forEach(opt => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option-card';
        btn.style.backgroundColor = opt.hex;
        btn.style.color = opt.textColor;
        if (opt.isLight) btn.style.borderColor = '#cbd5e1';

        const emojiHtml = cfg.showEmoji ? `<span style="font-size:2.3rem;">${opt.emoji}</span>` : '';
        const labelHtml = cfg.showLabel ? `<span>${opt.name}</span>` : '';
        btn.innerHTML = `${emojiHtml}${labelHtml}`;

        btn.onclick = () => {
          if (opt.id === this.colorQuizTarget.id) {
            paudAudio.playSuccess();
            btn.classList.add('correct-picked');
            this.state.stars += 1;
            this.state.colorQuizLevel = cfg.level + 1;
            this.saveState();
            const msg = `Benar sekali! ${opt.speech}!`;
            document.getElementById('celebrationToast').textContent = `🎉 ${msg} (+1 ⭐)`;
            paudAudio.speak(msg);
          } else {
            paudAudio.playGentleTryAgain();
            btn.classList.remove('shake');
            void btn.offsetWidth;
            btn.classList.add('shake');
            paudAudio.speak(`Bukan, ${opt.speech}. Ayo cari warna ${this.colorQuizTarget.name}!`);
          }
        };
        grid.appendChild(btn);
      });

      arena.appendChild(grid);

      const bar = document.getElementById('bottomQuickBar');
      bar.style.display = 'flex';
      document.getElementById('btnBottomNext').textContent = `Soal Berikutnya (Level ${cfg.level + 1}) ➡️`;
      document.getElementById('bottomDotsContainer').innerHTML = '';
      return;
    }

    // Mode 3: Classic 50 Levels Warna Curriculum
    const world = PAUD_CURRICULUM.warna;
    const lvl = world.levels[this.currentLevelIdx];
    const total = world.levels.length;
    document.getElementById('stageBadge').textContent = `${world.title} • Level ${lvl.id}/${total}`;
    const diffBadge = document.getElementById('diffBadge');
    diffBadge.style.display = 'inline-flex';
    diffBadge.textContent = `Tahap: ${lvl.diff}`;
    diffBadge.className = 'diff-pill ' + (lvl.diff === 'Perkenalan' ? 'diff-intro' : lvl.diff === 'Mudah' ? 'diff-easy' : 'diff-medium');
    document.getElementById('promptBox').style.display = 'flex';
    document.getElementById('promptText').textContent = lvl.prompt;
    paudAudio.speak(lvl.prompt);
    this.renderWarnaCurriculumStage(arena, lvl);
  }

  renderWarnaCurriculumStage(arena, lvl) {
    const swatch = document.createElement('div');
    swatch.className = 'color-swatch-box';
    swatch.style.background = lvl.swatch;
    swatch.textContent = lvl.emoji;
    arena.appendChild(swatch);

    if (lvl.introOnly) {
      const labelCard = document.createElement('div');
      labelCard.className = 'color-intro-card';
      labelCard.innerHTML = `
        <div class="color-intro-title" style="color:${lvl.swatch === '#facc15' ? '#ca8a04' : lvl.swatch};">${lvl.colorName}</div>
        <div class="color-intro-sub">${lvl.exampleText || ''}</div>
      `;
      arena.appendChild(labelCard);

      const actionRow = document.createElement('div');
      actionRow.style.cssText = 'display:flex; gap:12px; flex-wrap:wrap; justify-content:center;';

      const speakBtn = document.createElement('button');
      speakBtn.className = 'chunky-btn teal';
      speakBtn.textContent = `🔊 Sebutkan "${lvl.colorName}"`;
      speakBtn.onclick = () => paudAudio.speak(lvl.prompt);
      actionRow.appendChild(speakBtn);

      const nextIntroBtn = document.createElement('button');
      nextIntroBtn.className = 'chunky-btn green';
      nextIntroBtn.textContent = this.currentLevelIdx < 5 ? '✅ Kenal! Warna Berikutnya ➡️' : '✅ Kenal! Mulai Tebak Warna ➡️';
      nextIntroBtn.onclick = () => {
        this.handleWin(`Pintar! Ini adalah warna ${lvl.colorName}!`);
        setTimeout(() => {
          const world = PAUD_CURRICULUM.warna;
          if (this.currentLevelIdx < world.levels.length - 1) {
            this.currentLevelIdx++;
            this.loadStage();
          }
        }, 1100);
      };
      actionRow.appendChild(nextIntroBtn);

      arena.appendChild(actionRow);
      return;
    }

    this.renderOptionsRow(arena, lvl.options, lvl.answer);
  }

  // =========================================================
  // CLASSIC 9 WORLDS RENDERERS (FROM v7)
  // =========================================================
  renderBentukStage(arena, lvl) {
    const card = document.createElement('div');
    card.className = 'visual-stage-card';
    card.style.fontSize = '4.4rem';
    card.textContent = lvl.visual;
    arena.appendChild(card);
    this.renderOptionsRow(arena, lvl.options, lvl.answer);
  }

  renderUkuranStage(arena, lvl) {
    const row = document.createElement('div');
    row.className = 'size-compare-row';

    lvl.items.forEach(item => {
      const btn = document.createElement('button');
      btn.className = 'size-item-btn';
      btn.innerHTML = `
        <span style="font-size:${(2.9 * item.scale).toFixed(2)}rem; line-height:1.1;">${item.emoji}</span>
        <span style="font-weight:900; font-size:1rem; color:#1e293b;">${item.label}</span>
      `;
      btn.onclick = () => {
        if (item.label === lvl.answer) {
          btn.style.borderColor = '#22c55e';
          btn.style.background = '#dcfce7';
          this.handleWin(`Pintar sekali! Jawabannya adalah ${lvl.answer}!`);
        } else {
          btn.style.borderColor = '#ef4444';
          btn.style.background = '#fee2e2';
          paudAudio.playGentleTryAgain();
          paudAudio.speak('Ayo amati ukurannya lagi ya!');
        }
      };
      row.appendChild(btn);
    });

    arena.appendChild(row);
  }

  renderAngkaStage(arena, lvl) {
    const objRow = document.createElement('div');
    objRow.className = 'objects-display';

    for (let i = 0; i < lvl.count; i++) {
      const item = document.createElement('div');
      item.className = 'count-item';
      item.textContent = lvl.emoji;
      item.onclick = () => {
        if (!item.classList.contains('tapped')) {
          this.tapCount++;
          item.classList.add('tapped');
          const badge = document.createElement('span');
          badge.className = 'tap-badge';
          badge.textContent = this.tapCount;
          item.appendChild(badge);
          paudAudio.playPop();
          paudAudio.speak(String(this.tapCount), 1.05);
        }
      };
      objRow.appendChild(item);
    }
    arena.appendChild(objRow);
    this.renderOptionsRow(arena, lvl.options, lvl.answer);
  }

  renderHurufStage(arena, lvl) {
    const card = document.createElement('div');
    card.className = 'visual-stage-card';
    card.style.fontSize = '4.4rem';
    card.textContent = lvl.emoji;
    arena.appendChild(card);
    this.renderOptionsRow(arena, lvl.options, lvl.answer);
  }

  renderHewanStage(arena, lvl) {
    this.renderOptionsRow(arena, lvl.options, lvl.answer);
  }

  renderOptionsRow(arena, options, answer) {
    const row = document.createElement('div');
    row.className = 'options-row';

    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'answer-tile';
      btn.textContent = opt;
      btn.onclick = () => {
        if (opt === answer) {
          btn.classList.add('correct');
          this.handleWin(`Hebat! Jawabannya benar: ${opt}!`);
        } else {
          btn.classList.add('wrong');
          paudAudio.playGentleTryAgain();
          paudAudio.speak('Hampir tepat, coba pilih yang lain ya!');
        }
      };
      row.appendChild(btn);
    });

    arena.appendChild(row);
  }

  renderPuzzleStage(arena, lvl) {
    const totalSlots = lvl.slots.length;
    this.puzzleState = new Array(totalSlots).fill(null);

    const pieces = lvl.slots.map((s, i) => ({
      origIdx: i,
      value: s.value,
      sub: s.sub,
      used: false
    }));
    const shuffled = [...pieces].sort(() => Math.random() - 0.5);
    if (shuffled.every((p, i) => p.origIdx === i) && shuffled.length > 1) {
      [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
    }

    const wrapper = document.createElement('div');
    wrapper.className = 'puzzle-wrapper';

    const hintNote = document.createElement('div');
    hintNote.style.cssText = 'font-size:0.9rem; font-weight:800; color:#0369a1;';
    hintNote.textContent = '💡 Sentuh keping puzzle kuning di bawah, lalu sentuh kotak kosong tujuannya!';
    wrapper.appendChild(hintNote);

    const board = document.createElement('div');
    board.className = 'puzzle-board';
    board.style.gridTemplateColumns = `repeat(${lvl.cols}, 1fr)`;

    const renderBoardAndTray = () => {
      board.innerHTML = '';
      lvl.slots.forEach((slotMeta, sIdx) => {
        const slotEl = document.createElement('div');
        const placed = this.puzzleState[sIdx];
        slotEl.className = 'puzzle-slot' + (placed ? ' filled' : '');
        if (placed) {
          slotEl.innerHTML = `<span>${placed.value}</span><span style="font-size:0.75rem; color:#15803d;">${placed.sub}</span>`;
        } else {
          slotEl.innerHTML = `<span style="font-size:0.85rem; color:#0284c7;">${slotMeta.hint}</span>`;
        }

        slotEl.onclick = () => {
          if (placed && this.selectedPieceIdx === null) {
            placed.used = false;
            this.puzzleState[sIdx] = null;
            paudAudio.playPop();
            renderBoardAndTray();
            return;
          }

          if (this.selectedPieceIdx !== null) {
            const chosenPiece = shuffled[this.selectedPieceIdx];
            if (chosenPiece.origIdx === sIdx) {
              if (this.puzzleState[sIdx]) this.puzzleState[sIdx].used = false;
              chosenPiece.used = true;
              this.puzzleState[sIdx] = chosenPiece;
              this.selectedPieceIdx = null;
              paudAudio.playPop();
              paudAudio.speak(chosenPiece.sub, 1.05);
              renderBoardAndTray();

              if (this.puzzleState.every((p, idx) => p && p.origIdx === idx)) {
                this.handleWin('Luar biasa! Semua keping puzzle tersusun rapi!');
              }
            } else {
              paudAudio.playGentleTryAgain();
              paudAudio.speak(`Kotak ini untuk ${slotMeta.hint}, coba kotak lainnya ya!`);
            }
          }
        };
        board.appendChild(slotEl);
      });

      tray.innerHTML = '';
      shuffled.forEach((piece, pIdx) => {
        const pEl = document.createElement('div');
        pEl.className = 'puzzle-piece' +
          (piece.used ? ' used' : '') +
          (this.selectedPieceIdx === pIdx ? ' selected' : '');
        pEl.innerHTML = `<span>${piece.value}</span><span style="font-size:0.75rem; color:#854d0e;">${piece.sub}</span>`;
        pEl.onclick = () => {
          if (piece.used) return;
          this.selectedPieceIdx = (this.selectedPieceIdx === pIdx) ? null : pIdx;
          paudAudio.playPop();
          renderBoardAndTray();
        };
        tray.appendChild(pEl);
      });
    };

    const tray = document.createElement('div');
    tray.className = 'puzzle-pieces-tray';

    wrapper.appendChild(board);
    wrapper.appendChild(tray);
    arena.appendChild(wrapper);
    renderBoardAndTray();
  }

  renderKebiasaanStage(arena, lvl) {
    const slotBox = document.createElement('div');
    slotBox.className = 'sequence-slots';
    slotBox.innerHTML = '<span style="color:#64748b; font-size:0.95rem;">Sentuh langkah-langkah di bawah secara berurutan (1, 2, 3...)</span>';
    arena.appendChild(slotBox);

    const shuffled = [...lvl.steps].sort(() => Math.random() - 0.5);
    if (shuffled.every((v, i) => v === lvl.steps[i]) && shuffled.length > 1) {
      [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
    }

    const row = document.createElement('div');
    row.className = 'options-row';

    shuffled.forEach(stepText => {
      const btn = document.createElement('button');
      btn.className = 'answer-tile';
      btn.textContent = stepText;
      btn.onclick = () => {
        const expected = lvl.steps[this.seqProgress.length];
        if (stepText === expected) {
          this.seqProgress.push(stepText);
          btn.disabled = true;
          btn.style.opacity = '0.45';
          paudAudio.playPop();
          paudAudio.speak(stepText, 1.05);

          slotBox.innerHTML = '';
          this.seqProgress.forEach((s, idx) => {
            const tag = document.createElement('span');
            tag.className = 'seq-step';
            tag.textContent = `${idx + 1}. ${s}`;
            slotBox.appendChild(tag);
          });

          if (this.seqProgress.length === lvl.steps.length) {
            this.handleWin('Keren! Urutan kebiasaan baiknya sudah lengkap!');
          }
        } else {
          paudAudio.playGentleTryAgain();
          paudAudio.speak('Coba ingat langkah mana yang lebih dulu ya!');
        }
      };
      row.appendChild(btn);
    });

    arena.appendChild(row);
  }

  async getSurahAyatData(surah) {
    if (surah.ayat && surah.ayat.length === surah.ayatCount) {
      return surah.ayat;
    }

    const cacheKey = `tumbuh_paud_surah_cache_${surah.surahNumber}`;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length === surah.ayatCount) {
          surah.ayat = parsed;
          return parsed;
        }
      }
    } catch (e) {}

    try {
      const res = await fetch(`https://api.alquran.cloud/v1/surah/${surah.surahNumber}/editions/quran-uthmani,id.indonesian`);
      const json = await res.json();
      if (json && json.code === 200 && Array.isArray(json.data) && json.data.length >= 2) {
        const arAyahs = json.data[0].ayahs;
        const idAyahs = json.data[1].ayahs;
        const combined = arAyahs.map((a, idx) => ({
          num: a.numberInSurah,
          arabic: a.text,
          latin: '',
          arti: idAyahs[idx] ? idAyahs[idx].text : ''
        }));
        surah.ayat = combined;
        try { localStorage.setItem(cacheKey, JSON.stringify(combined)); } catch (e) {}
        return combined;
      }
    } catch (e) {}

    const fallback = [];
    for (let i = 1; i <= surah.ayatCount; i++) {
      fallback.push({
        num: i,
        arabic: `الآية ${i}`,
        latin: '',
        arti: `Ayat ke-${i} (${surah.name}) — Klik tombol dengar untuk memutar murattal.`
      });
    }
    return fallback;
  }

  async renderQuranStage(world, idx) {
    const surah = world.surahs[idx];
    const total = world.surahs.length;

    document.getElementById('stageBadge').textContent = `${world.title} • Surat ${idx + 1}/${total}`;
    const diffBadge = document.getElementById('diffBadge');
    diffBadge.style.display = 'inline-flex';
    diffBadge.textContent = '🕌 Qori: Syekh Mahmoud Khalil Al-Husary';
    diffBadge.className = 'diff-pill diff-quran';

    document.getElementById('promptBox').style.display = 'none';

    const arena = document.getElementById('stageArena');
    arena.innerHTML = '';

    const header = document.createElement('div');
    header.className = 'quran-header-card';
    header.innerHTML = `
      <span class="quran-qori-badge">🎙️ Syekh Mahmoud Khalil Al-Husary (Murattal Tartil)</span>
      <h2 style="font-size:1.5rem; color:#064e3b; margin-bottom:4px;">${surah.name}</h2>
      <p style="font-size:0.95rem; color:#047857; font-weight:700;">${surah.meaning}</p>
      <div class="quran-controls">
        <button id="btnPlayFullSurah" class="chunky-btn emerald">▶️ Putar Satu Surat Penuh</button>
        <button id="btnStopSurah" class="chunky-btn orange">⏹️ Berhenti</button>
        <button id="btnMarkAllAyat" class="chunky-btn blue">✅ Tandai Semua Ayat Hafal</button>
        <button id="btnMarkHafal" class="chunky-btn purple">⭐ Tandai Surat Selesai (+1 Bintang)</button>
      </div>
      <div class="quran-progress-box">
        <div class="quran-progress-header">
          <span id="surahMemText">Hafalan Ayat: 0 / ${surah.ayatCount} ayat (0%)</span>
          <span id="surahMemBadge">📖 Belum dimulai</span>
        </div>
        <div class="quran-progress-track">
          <div id="surahMemBar" class="quran-progress-fill" style="width:0%;"></div>
        </div>
      </div>
    `;
    arena.appendChild(header);

    if (surah.surahNumber !== 1) {
      const bismillah = document.createElement('div');
      bismillah.className = 'bismillah-banner';
      bismillah.textContent = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';
      arena.appendChild(bismillah);
    }

    const loadingBox = document.createElement('div');
    loadingBox.className = 'quran-loading-box';
    loadingBox.textContent = `⏳ Menyiapkan ayat-ayat ${surah.name}...`;
    arena.appendChild(loadingBox);

    const ayatData = await this.getSurahAyatData(surah);
    if (this.currentWorldKey !== 'juz30' || this.currentLevelIdx !== idx) return;
    loadingBox.remove();

    const list = document.createElement('div');
    list.className = 'ayat-list';

    ayatData.forEach((ay, aIdx) => {
      const ayatKey = `${surah.surahNumber}_${ay.num}`;
      const isMem = !!(this.state.ayatMemorized && this.state.ayatMemorized[ayatKey]);
      const card = document.createElement('div');
      card.className = 'ayat-card' + (isMem ? ' memorized' : '');
      card.id = `ayat-card-${aIdx}`;
      const latinHtml = ay.latin ? `<div class="ayat-latin">${ay.latin}</div>` : '';
      card.innerHTML = `
        <div class="ayat-top">
          <span class="ayat-num">${ay.num}</span>
          <div class="ayat-arabic">${ay.arabic}</div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div style="flex:1; min-width:200px;">
            ${latinHtml}
            <div class="ayat-arti">"${ay.arti}"</div>
          </div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <label class="ayat-check-label">
              <input type="checkbox" id="chk-ayat-${aIdx}" ${isMem ? 'checked' : ''} />
              <span>Hafal</span>
            </label>
            <button class="chunky-btn teal small" id="btn-ayat-${aIdx}">🔊 Ayat ${ay.num}</button>
          </div>
        </div>
      `;
      list.appendChild(card);

      setTimeout(() => {
        const playBtn = document.getElementById(`btn-ayat-${aIdx}`);
        if (playBtn) {
          playBtn.onclick = () => {
            this.isAutoPlaySurah = false;
            this.playSingleAyat(surah, ayatData, aIdx);
          };
        }
      }, 0);
    });
    arena.appendChild(list);

    document.getElementById('btnPlayFullSurah').onclick = () => {
      this.isAutoPlaySurah = true;
      this.playSingleAyat(surah, ayatData, 0);
    };
    document.getElementById('btnStopSurah').onclick = () => {
      this.isAutoPlaySurah = false;
      paudAudio.stopAll();
      this.highlightAyat(-1);
    };

    const refreshSurahProgress = () => {
      if (!this.state.ayatMemorized) this.state.ayatMemorized = {};
      let memCount = 0;
      for (let n = 1; n <= surah.ayatCount; n++) {
        if (this.state.ayatMemorized[`${surah.surahNumber}_${n}`]) memCount++;
      }
      const pct = surah.ayatCount > 0 ? Math.round((memCount / surah.ayatCount) * 100) : 0;
      const txtEl = document.getElementById('surahMemText');
      const barEl = document.getElementById('surahMemBar');
      const badgeEl = document.getElementById('surahMemBadge');
      if (txtEl) txtEl.textContent = `Hafalan Ayat: ${memCount} / ${surah.ayatCount} ayat (${pct}%)`;
      if (barEl) barEl.style.width = `${pct}%`;
      if (badgeEl) {
        badgeEl.textContent = pct === 100 ? '🌟 Hafal Lengkap!' : pct > 0 ? '📗 Sedang Menghafal' : '📖 Belum dimulai';
      }
    };

    ayatData.forEach((ay, aIdx) => {
      setTimeout(() => {
        const chk = document.getElementById(`chk-ayat-${aIdx}`);
        const cardEl = document.getElementById(`ayat-card-${aIdx}`);
        if (chk) {
          chk.onchange = () => {
            if (!this.state.ayatMemorized) this.state.ayatMemorized = {};
            const k = `${surah.surahNumber}_${ay.num}`;
            this.state.ayatMemorized[k] = chk.checked;
            if (cardEl) cardEl.classList.toggle('memorized', chk.checked);
            this.saveState();
            refreshSurahProgress();
            if (chk.checked) paudAudio.playPop();
          };
        }
      }, 0);
    });

    document.getElementById('btnMarkAllAyat').onclick = () => {
      if (!this.state.ayatMemorized) this.state.ayatMemorized = {};
      ayatData.forEach((ay, aIdx) => {
        this.state.ayatMemorized[`${surah.surahNumber}_${ay.num}`] = true;
        const chk = document.getElementById(`chk-ayat-${aIdx}`);
        const cardEl = document.getElementById(`ayat-card-${aIdx}`);
        if (chk) chk.checked = true;
        if (cardEl) cardEl.classList.add('memorized');
      });
      this.saveState();
      refreshSurahProgress();
      this.handleWin(`MasyaAllah! Semua ayat ${surah.name} ditandai sudah hafal!`);
    };

    refreshSurahProgress();

    document.getElementById('btnMarkHafal').onclick = () => {
      this.handleWin(`MasyaAllah! Ananda sudah berlatih menghafal ${surah.name}!`);
    };
  }

  renderHijaiyahStage(arena, lvl) {
    const card = document.createElement('div');
    card.className = 'hijaiyah-stage-card';
    card.innerHTML = `<div class="hijaiyah-arabic-glyph">${lvl.arabic}</div>`;
    arena.appendChild(card);

    if (lvl.introOnly) {
      const infoCard = document.createElement('div');
      infoCard.className = 'color-intro-card';
      infoCard.innerHTML = `
        <div class="color-intro-title" style="color:#3730a3;">${lvl.name}</div>
        <div class="color-intro-sub">${lvl.exampleText || ''}</div>
      `;
      arena.appendChild(infoCard);

      const actionRow = document.createElement('div');
      actionRow.style.cssText = 'display:flex; gap:12px; flex-wrap:wrap; justify-content:center;';

      const speakBtn = document.createElement('button');
      speakBtn.className = 'chunky-btn teal';
      speakBtn.textContent = `🔊 Dengarkan "${lvl.name}"`;
      speakBtn.onclick = () => paudAudio.speak(`${lvl.name}. ${lvl.exampleText || ''}`);
      actionRow.appendChild(speakBtn);

      const nextBtn = document.createElement('button');
      nextBtn.className = 'chunky-btn green';
      nextBtn.textContent = '✅ Sudah Kenal! Lanjut ➡️';
      nextBtn.onclick = () => {
        this.handleWin(`MasyaAllah! Huruf/tanda baca ${lvl.name} sudah dikenali!`);
        setTimeout(() => {
          const world = PAUD_CURRICULUM[this.currentWorldKey];
          if (this.currentLevelIdx < world.levels.length - 1) {
            this.currentLevelIdx++;
            this.loadStage();
          }
        }, 1100);
      };
      actionRow.appendChild(nextBtn);

      arena.appendChild(actionRow);
      return;
    }

    this.renderOptionsRow(arena, lvl.options, lvl.answer);
  }

  highlightAyat(aIdx) {
    document.querySelectorAll('.ayat-card').forEach((el, i) => {
      const active = i === aIdx;
      el.classList.toggle('playing', active);
      if (active) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  playSingleAyat(surah, ayatData, aIdx) {
    if (aIdx >= ayatData.length) {
      this.isAutoPlaySurah = false;
      this.highlightAyat(-1);
      return;
    }
    this.highlightAyat(aIdx);
    const ay = ayatData[aIdx];

    paudAudio.playHusaryAyat(
      surah.surahNumber,
      ay.num,
      ay.arabic,
      () => {
        if (this.isAutoPlaySurah) {
          this.playSingleAyat(surah, ayatData, aIdx + 1);
        } else {
          this.highlightAyat(-1);
        }
      },
      () => {
        document.getElementById('celebrationToast').textContent =
          'ℹ️ Mode offline aktif: memutar pelafalan bawaan perangkat. Hubungkan internet untuk suara Syekh Al-Husary.';
      }
    );
  }

  handleWin(message) {
    const world = PAUD_CURRICULUM[this.currentWorldKey];
    const itemId = world.isQuran
      ? world.surahs[this.currentLevelIdx].surahNumber
      : world.levels[this.currentLevelIdx].id;
    const key = `${this.currentWorldKey}_${itemId}`;

    if (!this.state.completed[key]) {
      this.state.completed[key] = true;
      this.state.stars += 1;
      this.saveState();
      this.renderLevelStrip();
    }

    paudAudio.playSuccess();
    this.launchConfetti();
    document.getElementById('celebrationToast').textContent = `🎉 ${message} (+1 ⭐)`;
    setTimeout(() => paudAudio.speak(message, 1.0), 320);
  }

  renderParentSummary() {
    const container = document.getElementById('parentSummaryGrid');
    container.innerHTML = '';

    const streakBox = document.createElement('div');
    streakBox.className = 'parent-item';
    streakBox.innerHTML = `
      <strong>🔥 Rutinitas Harian</strong>
      <div style="font-size:0.88rem; color:#475569; margin:4px 0;">Beruntun: ${this.state.streak || 0} hari • Rekor: ${this.state.bestStreak || 0} hari</div>
      <div style="font-size:0.8rem; color:#64748b;">Klaim Hadiah Harian tiap hari untuk menjaga rangkaian.</div>
    `;
    container.appendChild(streakBox);

    // 1. Summary for SVG Animal Puzzle
    const svgDone = this.state.svgPuzzlesCompleted.length;
    const svgBox = document.createElement('div');
    svgBox.className = 'parent-item';
    svgBox.innerHTML = `
      <strong>🧩 Puzzle Potong Hewan SVG</strong>
      <div style="font-size:0.88rem; color:#475569; margin:4px 0;">Selesai: ${svgDone} level (Tertinggi: Level ${this.state.svgHighestLevel})</div>
      <div style="background:#e2e8f0; height:10px; border-radius:99px; overflow:hidden;">
        <div style="background:#f59e0b; width:${Math.min(100, Math.round((svgDone / Math.max(20, this.state.svgHighestLevel)) * 100))}%; height:100%;"></div>
      </div>
    `;
    container.appendChild(svgBox);

    // 2. Summary for 10 PAUD Worlds
    Object.entries(PAUD_CURRICULUM).forEach(([key, world]) => {
      const done = this.getWorldCompletedCount(key);
      const total = world.isQuran ? world.surahs.length : world.levels.length;
      const pct = Math.round((done / total) * 100);
      const box = document.createElement('div');
      box.className = 'parent-item';
      box.innerHTML = `
        <strong>${world.title}</strong>
        <div style="font-size:0.88rem; color:#475569; margin:4px 0;">Selesai: ${done} dari ${total} (${pct}%)</div>
        <div style="background:#e2e8f0; height:10px; border-radius:99px; overflow:hidden;">
          <div style="background:#22c55e; width:${pct}%; height:100%;"></div>
        </div>
      `;
      container.appendChild(box);
    });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const app = new TumbuhPaudApp();
  app.init();
});
