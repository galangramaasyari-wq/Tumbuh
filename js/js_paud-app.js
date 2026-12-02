class TumbuhPaudApp {
  constructor() {
    this.storageKey = 'tumbuh_paud_edu_v9_progress';
    this.state = this.loadState();
    this.activeCategory = 'all';
    this.currentWorldKey = null;
    this.currentLevelNum = 1; // 1-based, unlimited across all worlds!

    // Classic stages state
    this.tapCount = 0;
    this.seqProgress = [];
    this.puzzleState = [];
    this.selectedPieceIdx = null;
    this.isAutoPlaySurah = false;

    // SVG Animal Puzzle state
    this.svgPlacedMap = {};
    this.svgPieceRotations = {};
    this.svgSelectedPieceId = null;

    // Mejikuhibiniu Color Mode state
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
          lastDailyClaim: saved.lastDailyClaim || ''
        };
      }
    } catch (e) {}

    // Migrate stars from v8, v7, or v3 if present
    let migratedStars = 0;
    try {
      const v8 = JSON.parse(localStorage.getItem('tumbuh_paud_edu_v8_progress'));
      if (v8 && v8.stars) migratedStars += v8.stars;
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
      lastDailyClaim: ''
    };
  }

  saveState() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    this.updateHud();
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
      e.target.textContent = paudAudio.soundEnabled ? '🔊 Suara: Nyala' : '🔇 Suara: Mati';
    };

    document.getElementById('btnDailyBonus').onclick = () => {
      const today = new Date().toISOString().slice(0, 10);
      if (this.state.lastDailyClaim === today) {
        paudAudio.playPop();
        paudAudio.speak('Hadiah harian hari ini sudah diambil. Besok main lagi ya!');
        alert('🎁 Hadiah harian hari ini sudah kamu klaim! Ayo kumpulkan lebih banyak bintang dengan bermain!');
        return;
      }
      this.state.lastDailyClaim = today;
      this.state.stars += 3;
      this.saveState();
      paudAudio.playSuccess();
      paudAudio.speak('Yeay! Kamu mendapatkan hadiah harian tiga bintang!');
      alert('🎉 Selamat! Kamu mendapat +3 ⭐ Bintang Hadiah Harian!');
      if (document.getElementById('hubScreen').classList.contains('active')) {
        this.renderHub();
      }
    };

    document.getElementById('btnParentGuide').onclick = () => {
      this.renderParentSummary();
      document.getElementById('parentModal').classList.add('open');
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
          lastDailyClaim: ''
        };
        this.currentLevelNum = 1;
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
        const cfg = getPuzzleLevelConfig(this.currentLevelNum);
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
      const lvl = this.getDynamicLevelData(this.currentWorldKey, this.currentLevelNum);
      if (this.currentWorldKey === 'hijaiyah' && lvl.introOnly) {
        paudAudio.speakArabic(lvl.arabic, 0.75, () => {
          paudAudio.speak(`${lvl.name}. ${lvl.exampleText || ''}`);
        });
      } else {
        paudAudio.speak(lvl.prompt);
      }
    };

    document.getElementById('btnPrevLevel').onclick = () => {
      paudAudio.stopAll();
      this.isAutoPlaySurah = false;
      if (this.currentWorldKey === 'warna' && this.warnaSubMode === 'quiz') {
        if (this.colorQuizLevel > 1) {
          this.colorQuizLevel--;
          this.loadStage();
        }
        return;
      }
      if (this.currentLevelNum > 1) {
        this.currentLevelNum--;
        this.loadStage();
      }
    };

    // Unified Bottom Next Button (works for ALL 10 worlds, unlimited levels!)
    document.getElementById('btnBottomNext').onclick = () => {
      paudAudio.stopAll();
      this.isAutoPlaySurah = false;

      if (this.currentWorldKey === 'warna' && this.warnaSubMode === 'quiz') {
        this.colorQuizLevel++;
        this.state.colorQuizLevel = this.colorQuizLevel;
        this.saveState();
        this.loadStage();
        return;
      }

      const world = PAUD_CURRICULUM[this.currentWorldKey];
      if (world && world.isQuran) {
        if (this.currentLevelNum < world.surahs.length) {
          this.currentLevelNum++;
          this.loadStage();
        } else {
          this.currentLevelNum = 1;
          this.loadStage();
        }
        return;
      }

      // Unlimited progression for all learning worlds!
      this.currentLevelNum++;
      this.loadStage();
    };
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

  // Consolidated 10 Worlds (Dunia Puzzle Logika merged into Puzzle Potong Hewan!)
  getAllWorldDefinitions() {
    const list = [
      {
        key: 'puzzle_hewan_svg',
        title: '🦁 Puzzle Potong Hewan',
        emoji: '🧩',
        btnColor: 'orange',
        category: 'kreatif',
        isNew: true,
        desc: 'Susun 12 gambar hewan vektor lucu (2–6 potongan + fitur putar) tanpa batas level!',
        totalLabel: `${this.state.svgPuzzlesCompleted.length} Selesai • Level ∞`
      }
    ];

    const catMap = {
      warna: 'dasar',
      bentuk: 'dasar',
      ukuran: 'dasar',
      angka: 'dasar',
      huruf: 'dasar',
      hewan: 'kreatif',
      kebiasaan: 'dasar',
      hijaiyah: 'islami',
      juz30: 'islami'
    };

    Object.entries(PAUD_CURRICULUM).forEach(([key, world]) => {
      if (key === 'puzzle') return; // Merged into Puzzle Potong Hewan
      const done = this.getWorldCompletedCount(key);
      const totalLabel = world.isQuran
        ? `${done}/${world.surahs.length} Surat`
        : `${done} Selesai • Level ∞`;

      let desc = world.desc;
      if (key === 'warna') {
        desc = 'Kartu Suara Mejikuhibiniu + Hitam Putih, Kuis Tebak Warna, & Level Tanpa Batas!';
      } else if (key === 'hewan') {
        desc = 'Kenali gambar hewan lucu & dengarkan suara hewan aslinya hingga level tanpa batas!';
      } else if (!world.isQuran) {
        desc = `${world.desc} (Level Tanpa Batas!)`;
      }

      list.push({
        key,
        title: world.title,
        emoji: world.emoji,
        btnColor: world.btnColor,
        category: catMap[key] || 'dasar',
        isNew: key === 'hewan' || key === 'hijaiyah',
        isQuran: !!world.isQuran,
        desc,
        totalLabel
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
        ${w.isNew ? '<span class="new-ribbon">✨ v9 Baru</span>' : ''}
        <span class="progress-pill">${w.totalLabel}</span>
        <span class="world-emoji">${w.emoji}</span>
        <div class="world-title">${w.title}</div>
        <div class="world-desc">${w.desc}</div>
        <button class="chunky-btn ${w.btnColor}">${w.isQuran ? 'Buka Murattal' : 'Mulai Bermain'}</button>
      `;
      card.onclick = () => {
        paudAudio.playPop();
        this.openWorld(w.key);
      };
      grid.appendChild(card);
    });
  }

  openWorld(worldKey) {
    this.currentWorldKey = worldKey;

    if (worldKey === 'puzzle_hewan_svg') {
      this.currentLevelNum = this.state.svgHighestLevel || 1;
      this.showScreen('stageScreen');
      this.loadStage();
      return;
    }

    if (worldKey === 'warna') {
      this.warnaSubMode = 'cards';
    }

    const world = PAUD_CURRICULUM[worldKey];
    if (world.isQuran) {
      let firstUnfinished = 1;
      for (let i = 0; i < world.surahs.length; i++) {
        if (!this.state.completed[`${worldKey}_${world.surahs[i].surahNumber}`]) {
          firstUnfinished = i + 1;
          break;
        }
      }
      this.currentLevelNum = firstUnfinished;
    } else {
      let firstUnfinished = 1;
      for (let i = 1; i <= 500; i++) {
        if (!this.state.completed[`${worldKey}_${i}`]) {
          firstUnfinished = i;
          break;
        }
      }
      this.currentLevelNum = firstUnfinished;
    }

    this.showScreen('stageScreen');
    this.loadStage();
  }

  // Dynamic unlimited level generator for all curriculum worlds (51, 52, 53, ... Infinity!)
  getDynamicLevelData(worldKey, levelNum) {
    const world = PAUD_CURRICULUM[worldKey];
    const baseLevels = world.levels;
    if (levelNum <= baseLevels.length) {
      return { ...baseLevels[levelNum - 1], id: levelNum };
    }

    // Generate endless progressive challenges beyond level 50!
    if (worldKey === 'angka') {
      const a = ((levelNum * 3) % 8) + 1;
      const b = ((levelNum * 5) % 7) + 1;
      const sum = a + b;
      const emojis = ['🍎', '🦆', '⭐', '🚗', '🦋', '🍊', '🐠', '🍓', '🎈', '🌻'];
      const em = emojis[levelNum % emojis.length];
      return {
        id: levelNum,
        diff: 'Tanpa Batas ∞',
        prompt: `Level ${levelNum}: ${a} + ${b} sama dengan berapa ya? Sentuh & hitung semua ${em}!`,
        emoji: em,
        count: sum,
        options: [sum - 1, sum, sum + 1].sort(() => Math.random() - 0.5),
        answer: sum
      };
    }

    if (worldKey === 'hijaiyah') {
      const words = [
        { arabic: 'كَتَبَ', ans: 'Ka - ta - ba', opts: ['Ka - ta - ba', 'Sa - mi - 'a', 'Na - sha - ra'] },
        { arabic: 'سَمِعَ', ans: 'Sa - mi - 'a', opts: ['Sa - mi - 'a', 'Fa - ta - ha', 'Da - kha - la'] },
        { arabic: 'نَصَرَ', ans: 'Na - sha - ra', opts: ['Na - sha - ra', 'Ra - za - qa', 'Sa - ja - da'] },
        { arabic: 'بِسْمِ', ans: 'Bis - mi', opts: ['Bis - mi', 'Rab - ba - na', 'Lil - la - hi'] },
        { arabic: 'قُلْ هُوَ', ans: 'Qul hu - wa', opts: ['Qul hu - wa', 'Ya' - la - mu', 'Na' - bu - du'] },
        { arabic: 'الْحَمْدُ', ans: 'Al - ham - du', opts: ['Al - ham - du', 'Ma - li - ki', 'Iy - ya - ka'] }
      ];
      const pick = words[levelNum % words.length];
      return {
        id: levelNum,
        diff: 'Tanpa Batas ∞',
        arabic: pick.arabic,
        prompt: `Level ${levelNum}: Ayo baca kata Arab berharakat ini: ${pick.arabic}`,
        options: [...pick.opts].sort(() => Math.random() - 0.5),
        answer: pick.ans
      };
    }

    // For warna, bentuk, ukuran, huruf, hewan, kebiasaan: cycle & remix beyond level 50
    const idx = (levelNum - 1) % baseLevels.length;
    const template = JSON.parse(JSON.stringify(baseLevels[idx]));
    template.id = levelNum;
    template.diff = 'Tanpa Batas ∞';
    template.introOnly = false; // Beyond level 50, turn intro items into active quizzes!
    if (template.prompt) {
      template.prompt = template.prompt.replace(/^Level \d+:\s*/i, '');
      template.prompt = `Level ${levelNum}: ${template.prompt}`;
    }
    if (Array.isArray(template.options)) {
      template.options = [...template.options].sort(() => Math.random() - 0.5);
    }
    return template;
  }

  renderTopLevelStrip() {
    const strip = document.getElementById('levelStrip');
    // Only show top strip for Juz 30 (to pick specific Surah easily)
    if (this.currentWorldKey === 'juz30') {
      strip.style.display = 'flex';
      strip.className = 'level-strip quran-grid';
      strip.innerHTML = '';
      const surahs = PAUD_CURRICULUM.juz30.surahs;
      surahs.forEach((item, idx) => {
        const isDone = !!this.state.completed[`juz30_${item.surahNumber}`];
        const btn = document.createElement('button');
        btn.className = 'lvl-btn' + (isDone ? ' done' : '') + ((idx + 1) === this.currentLevelNum ? ' active' : '');
        btn.textContent = item.name.replace('QS. ', '');
        btn.onclick = () => {
          paudAudio.stopAll();
          this.isAutoPlaySurah = false;
          this.currentLevelNum = idx + 1;
          this.loadStage();
        };
        strip.appendChild(btn);
      });
    } else {
      // Hide top number clutter for all learning worlds; level jump dots live cleanly at bottom!
      strip.style.display = 'none';
    }
  }

  renderBottomBar(activeLvl, isDoneFn, onJumpFn, nextLabelText) {
    const bar = document.getElementById('bottomQuickBar');
    const btnNext = document.getElementById('btnBottomNext');
    const dotsBox = document.getElementById('bottomDotsContainer');

    bar.style.display = 'flex';
    btnNext.textContent = nextLabelText || `Level Berikutnya (Level ${activeLvl + 1}) ➡️`;
    dotsBox.innerHTML = '';

    const startLvl = Math.max(1, activeLvl - 7);
    const endLvl = Math.max(20, activeLvl + 8);

    for (let l = startLvl; l <= endLvl; l++) {
      const b = document.createElement('button');
      b.className = 'level-dot-btn' +
        (l === activeLvl ? ' active' : '') +
        (isDoneFn(l) ? ' done' : '');
      b.textContent = l;
      b.onclick = () => {
        paudAudio.stopAll();
        this.isAutoPlaySurah = false;
        onJumpFn(l);
      };
      dotsBox.appendChild(b);
    }
  }

  loadStage() {
    this.tapCount = 0;
    this.seqProgress = [];
    this.puzzleState = [];
    this.selectedPieceIdx = null;
    document.getElementById('celebrationToast').textContent = '';

    this.renderTopLevelStrip();

    // 1. PUZZLE POTONG HEWAN SVG (UNLIMITED LEVELS)
    if (this.currentWorldKey === 'puzzle_hewan_svg') {
      this.renderSvgAnimalPuzzleStage();
      return;
    }

    // 2. DUNIA WARNA TERINTEGRASI (CARDS + QUIZ + UNLIMITED LEVELS)
    if (this.currentWorldKey === 'warna') {
      this.renderIntegratedWarnaWorld();
      return;
    }

    const world = PAUD_CURRICULUM[this.currentWorldKey];

    // 3. HAFALAN JUZ 30
    if (world.isQuran) {
      this.renderQuranStage(world, this.currentLevelNum - 1);
      return;
    }

    // 4. ALL OTHER 7 LEARNING WORLDS (UNLIMITED LEVELS!)
    const lvl = this.getDynamicLevelData(this.currentWorldKey, this.currentLevelNum);
    document.getElementById('stageBadge').textContent = `${world.title} • Level ${lvl.id}`;
    const diffBadge = document.getElementById('diffBadge');
    diffBadge.style.display = 'inline-flex';
    diffBadge.textContent = `Tahap: ${lvl.diff}`;
    diffBadge.className = 'diff-pill ' + (
      lvl.diff === 'Huruf Dasar' || lvl.diff === 'Perkenalan' ? 'diff-intro' :
      lvl.diff === 'Tanda Baca' || lvl.diff === 'Mudah' ? 'diff-easy' :
      lvl.diff === 'Sedang' || lvl.diff === 'Latihan Huruf' ? 'diff-medium' :
      lvl.diff === 'Tantangan' || lvl.diff === 'Latihan Harakat' ? 'diff-hard' : 'diff-expert'
    );

    document.getElementById('promptBox').style.display = 'flex';
    document.getElementById('promptText').textContent = lvl.prompt;

    const arena = document.getElementById('stageArena');
    arena.innerHTML = '';

    if (this.currentWorldKey === 'bentuk') {
      paudAudio.speak(lvl.prompt);
      this.renderBentukStage(arena, lvl);
    } else if (this.currentWorldKey === 'ukuran') {
      paudAudio.speak(lvl.prompt);
      this.renderUkuranStage(arena, lvl);
    } else if (this.currentWorldKey === 'angka') {
      paudAudio.speak(lvl.prompt);
      this.renderAngkaStage(arena, lvl);
    } else if (this.currentWorldKey === 'huruf') {
      paudAudio.speak(lvl.prompt);
      this.renderHurufStage(arena, lvl);
    } else if (this.currentWorldKey === 'hewan') {
      paudAudio.speak(lvl.prompt);
      this.renderHewanStage(arena, lvl);
    } else if (this.currentWorldKey === 'kebiasaan') {
      paudAudio.speak(lvl.prompt);
      this.renderKebiasaanStage(arena, lvl);
    } else if (this.currentWorldKey === 'hijaiyah') {
      this.renderHijaiyahStage(arena, lvl);
    }

    // Bottom Next Level Bar always placed below questions & answers!
    this.renderBottomBar(
      this.currentLevelNum,
      (l) => !!this.state.completed[`${this.currentWorldKey}_${l}`],
      (l) => {
        this.currentLevelNum = l;
        this.loadStage();
      },
      `Level Berikutnya (Level ${this.currentLevelNum + 1}) ➡️`
    );
  }

  // =========================================================
  // MODULE A: PUZZLE POTONG HEWAN SVG (UNLIMITED LEVELS)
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
    const lvlNum = this.currentLevelNum;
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
    paudAudio.speak(promptStr);

    const arena = document.getElementById('stageArena');
    arena.innerHTML = '';

    const workspace = document.createElement('div');
    workspace.className = 'svg-puzzle-workspace';

    const boardCard = document.createElement('div');
    boardCard.className = 'svg-board-card';
    boardCard.innerHTML = `
      <div style="font-weight:900; color:#6E4224; font-size:1rem;">🖼️ Papan Puzzle — ${animal.name}</div>
      <div id="svg-puzzle-board" class="svg-puzzle-board wood-frame"></div>
    `;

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
      .map(p => `<clipPath id="v9-clip-${p.id}"><polygon points="${p.points}" /></clipPath>`)
      .join('');

    const slotsHtml = cutDef.pieces
      .map(p => `
        <g id="v9-slot-${p.id}" class="drop-half" data-piece="${p.id}">
          <polygon points="${p.points}" fill="transparent" />
          <g id="v9-placed-${p.id}" clip-path="url(#v9-clip-${p.id})" opacity="0">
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
      const slotEl = document.getElementById(`v9-slot-${p.id}`);
      slotEl.onclick = () => {
        if (this.svgPlacedMap[p.id]) return;
        const targetPid = this.svgSelectedPieceId || p.id;
        if (targetPid === p.id) {
          this.attemptPlaceSvgPiece(p.id, levelData);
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
      pieceDiv.id = `v9-tray-${pDef.id}`;

      const uid = `v9-tray-clip-${lvlNum}-${pDef.id}-${orderIdx}`;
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

    this.renderBottomBar(
      lvlNum,
      (l) => this.state.svgPuzzlesCompleted.includes(l),
      (l) => {
        this.currentLevelNum = l;
        this.loadStage();
      },
      `Level Berikutnya (Level ${lvlNum + 1}) ➡️`
    );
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
        this.attemptPlaceSvgPiece(pid, levelData);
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

    const placedArt = document.getElementById(`v9-placed-${pid}`);
    if (placedArt) placedArt.setAttribute('opacity', '1');

    const trayPiece = document.getElementById(`v9-tray-${pid}`);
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
      this.renderBottomBar(
        levelData.level,
        (l) => this.state.svgPuzzlesCompleted.includes(l),
        (l) => {
          this.currentLevelNum = l;
          this.loadStage();
        },
        `Level Berikutnya (Level ${levelData.level + 1}) ➡️`
      );

      paudAudio.playSuccess();
      const winMsg = `Hebat sekali! Kamu berhasil menyusun puzzle ${animal.name}!`;
      document.getElementById('celebrationToast').textContent = `🎉 ${winMsg} (+1 ⭐)`;
      setTimeout(() => paudAudio.speak(winMsg, 1.0), 300);
    }
  }

  // =========================================================
  // MODULE B: DUNIA WARNA TERINTEGRASI (CARDS + QUIZ + UNLIMITED LEVELS)
  // =========================================================
  renderIntegratedWarnaWorld() {
    const arena = document.getElementById('stageArena');
    arena.innerHTML = '';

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
        📚 3. Petualangan Warna (Level ∞)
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

      const bar = document.getElementById('bottomQuickBar');
      bar.style.display = 'flex';
      document.getElementById('btnBottomNext').textContent = '🎯 Lanjut ke Kuis Tebak Warna ➡️';
      document.getElementById('btnBottomNext').onclick = () => {
        paudAudio.playPop();
        this.warnaSubMode = 'quiz';
        this.loadStage();
      };
      document.getElementById('bottomDotsContainer').innerHTML = '';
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

      this.renderBottomBar(
        cfg.level,
        (l) => l < cfg.level,
        (l) => {
          this.colorQuizLevel = l;
          this.loadStage();
        },
        `Level Berikutnya (Level ${cfg.level + 1}) ➡️`
      );
      document.getElementById('btnBottomNext').onclick = () => {
        paudAudio.stopAll();
        this.colorQuizLevel++;
        this.state.colorQuizLevel = this.colorQuizLevel;
        this.saveState();
        this.loadStage();
      };
      return;
    }

    // Mode 3: Petualangan Warna Tanpa Batas Level
    const lvl = this.getDynamicLevelData('warna', this.currentLevelNum);
    document.getElementById('stageBadge').textContent = `🎨 Dunia Warna • Level ${lvl.id}`;
    const diffBadge = document.getElementById('diffBadge');
    diffBadge.style.display = 'inline-flex';
    diffBadge.textContent = `Tahap: ${lvl.diff}`;
    diffBadge.className = 'diff-pill ' + (lvl.diff === 'Perkenalan' ? 'diff-intro' : lvl.diff === 'Mudah' ? 'diff-easy' : 'diff-medium');
    document.getElementById('promptBox').style.display = 'flex';
    document.getElementById('promptText').textContent = lvl.prompt;
    paudAudio.speak(lvl.prompt);
    this.renderWarnaCurriculumStage(arena, lvl);

    this.renderBottomBar(
      this.currentLevelNum,
      (l) => !!this.state.completed[`warna_${l}`],
      (l) => {
        this.currentLevelNum = l;
        this.loadStage();
      },
      `Level Berikutnya (Level ${this.currentLevelNum + 1}) ➡️`
    );
    document.getElementById('btnBottomNext').onclick = () => {
      paudAudio.stopAll();
      this.currentLevelNum++;
      this.loadStage();
    };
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

      const speakBtn = document.createElement('button');
      speakBtn.className = 'chunky-btn teal';
      speakBtn.textContent = `🔊 Sebutkan "${lvl.colorName}"`;
      speakBtn.onclick = () => {
        this.handleWin(`Pintar! Ini adalah warna ${lvl.colorName}!`);
      };
      arena.appendChild(speakBtn);
      return;
    }

    this.renderOptionsRow(arena, lvl.options, lvl.answer);
  }

  // =========================================================
  // OTHER LEARNING WORLDS RENDERERS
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
    card.textContent = lvl.emoji === 'xylophone' ? '🎹' : lvl.emoji;
    arena.appendChild(card);
    this.renderOptionsRow(arena, lvl.options, lvl.answer);
  }

  // ENHANCED DUNIA HEWAN: Gambar Ilustrasi Vektor Hewan + Tombol Suara Hewan Asli!
  renderHewanStage(arena, lvl) {
    const ansVisual = getAnimalCardVisual(lvl.answer);

    // Top Audio Cue Banner: Play the target animal's real sound!
    const soundCueCard = document.createElement('div');
    soundCueCard.style.cssText = 'background:#ffffff; border:3px solid #c4b5fd; border-radius:20px; padding:12px 18px; display:flex; align-items:center; justify-content:center; gap:12px; flex-wrap:wrap;';
    soundCueCard.innerHTML = `
      <span style="font-weight:800; color:#5b21b6; font-size:0.95rem;">🎧 Dengarkan Suara Hewan Petunjuk:</span>
      <button type="button" id="btnPlayTargetAnimalSound" class="chunky-btn purple small">🔊 Putar Suara Hewan</button>
    `;
    arena.appendChild(soundCueCard);

    setTimeout(() => {
      const playCueBtn = document.getElementById('btnPlayTargetAnimalSound');
      if (playCueBtn) {
        playCueBtn.onclick = () => {
          paudAudio.playAnimalRealSound(ansVisual.species);
        };
      }
    }, 0);

    const grid = document.createElement('div');
    grid.className = 'animal-options-grid';

    lvl.options.forEach(opt => {
      const vis = getAnimalCardVisual(opt);
      const card = document.createElement('div');
      card.className = 'animal-visual-card';
      card.innerHTML = `
        <div class="animal-svg-thumb">
          <svg viewBox="0 0 300 300">${vis.svg}</svg>
        </div>
        <div style="font-weight:900; font-size:1.1rem; color:#1e293b;">${opt}</div>
        <button type="button" class="animal-sound-pill" title="Dengar Suara ${opt}">
          🔊 Dengar Suara
        </button>
      `;

      const soundBtn = card.querySelector('.animal-sound-pill');
      soundBtn.onclick = (e) => {
        e.stopPropagation();
        paudAudio.playAnimalRealSound(vis.species);
      };

      card.onclick = () => {
        if (opt === lvl.answer) {
          card.classList.add('correct');
          paudAudio.playAnimalRealSound(vis.species, () => {
            this.handleWin(`Hebat! Jawabannya benar: ${opt}!`);
          });
        } else {
          card.classList.add('wrong');
          paudAudio.playGentleTryAgain();
          paudAudio.speak('Hampir tepat, coba dengarkan suaranya dan pilih yang lain ya!');
        }
      };

      grid.appendChild(card);
    });

    arena.appendChild(grid);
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

  // ENHANCED HIJAIYAH & TANDA BACA: Pelafalan Arab + Penjelasan + Tanpa Tombol Lanjut Ganda
  renderHijaiyahStage(arena, lvl) {
    if (lvl.introOnly) {
      paudAudio.speakArabic(lvl.arabic, 0.75, () => {
        paudAudio.speak(`${lvl.name}. ${lvl.exampleText || ''}`);
      });
    } else {
      paudAudio.speak(lvl.prompt);
    }

    const card = document.createElement('div');
    card.className = 'hijaiyah-stage-card';
    card.style.cursor = 'pointer';
    card.title = 'Klik untuk mendengar pelafalan Arab';
    card.innerHTML = `<div class="hijaiyah-arabic-glyph">${lvl.arabic}</div>`;
    card.onclick = () => {
      paudAudio.speakArabic(lvl.arabic, 0.75);
    };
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
      actionRow.className = 'hijaiyah-sound-row';

      const speakArabicBtn = document.createElement('button');
      speakArabicBtn.className = 'chunky-btn indigo';
      speakArabicBtn.textContent = `🕌 Bunyi Huruf "${lvl.arabic}"`;
      speakArabicBtn.onclick = () => {
        paudAudio.speakArabic(lvl.arabic, 0.75);
      };
      actionRow.appendChild(speakArabicBtn);

      const speakDescBtn = document.createElement('button');
      speakDescBtn.className = 'chunky-btn teal';
      speakDescBtn.textContent = `🔊 Penjelasan "${lvl.name}"`;
      speakDescBtn.onclick = () => {
        this.handleWin(`MasyaAllah! ${lvl.name} (${lvl.arabic}) sudah dipelajari!`);
      };
      actionRow.appendChild(speakDescBtn);

      arena.appendChild(actionRow);
      return;
    }

    this.renderOptionsRow(arena, lvl.options, lvl.answer);
  }

  // =========================================================
  // MODULE C: HAFALAN JUZ 30 (37 SURAT)
  // =========================================================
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

    // Bottom bar for next Surah
    const bar = document.getElementById('bottomQuickBar');
    bar.style.display = 'flex';
    document.getElementById('btnBottomNext').textContent = idx < total - 1
      ? `Surat Berikutnya: ${world.surahs[idx + 1].name} ➡️`
      : 'Kembali ke Surat Pertama (QS. Al-Fatihah) ➡️';
    document.getElementById('bottomDotsContainer').innerHTML = '';

    const ayatData = await this.getSurahAyatData(surah);
    if (this.currentWorldKey !== 'juz30' || (this.currentLevelNum - 1) !== idx) return;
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
    const itemId = world && world.isQuran
      ? world.surahs[this.currentLevelNum - 1].surahNumber
      : this.currentLevelNum;
    const key = `${this.currentWorldKey}_${itemId}`;

    if (!this.state.completed[key]) {
      this.state.completed[key] = true;
      this.state.stars += 1;
      this.saveState();
      this.renderTopLevelStrip();
    }

    paudAudio.playSuccess();
    document.getElementById('celebrationToast').textContent = `🎉 ${message} (+1 ⭐)`;
    setTimeout(() => paudAudio.speak(message, 1.0), 320);
  }

  renderParentSummary() {
    const container = document.getElementById('parentSummaryGrid');
    container.innerHTML = '';

    const svgDone = this.state.svgPuzzlesCompleted.length;
    const svgBox = document.createElement('div');
    svgBox.className = 'parent-item';
    svgBox.innerHTML = `
      <strong>🧩 Puzzle Potong Hewan SVG</strong>
      <div style="font-size:0.88rem; color:#475569; margin:4px 0;">Selesai: ${svgDone} level (Level Tanpa Batas ∞)</div>
      <div style="background:#e2e8f0; height:10px; border-radius:99px; overflow:hidden;">
        <div style="background:#f59e0b; width:${Math.min(100, svgDone * 4)}%; height:100%;"></div>
      </div>
    `;
    container.appendChild(svgBox);

    Object.entries(PAUD_CURRICULUM).forEach(([key, world]) => {
      if (key === 'puzzle') return;
      const done = this.getWorldCompletedCount(key);
      const isQ = !!world.isQuran;
      const total = isQ ? world.surahs.length : 50;
      const pct = Math.min(100, Math.round((done / total) * 100));
      const label = isQ ? `Selesai: ${done} dari ${world.surahs.length} Surat (${pct}%)` : `Selesai: ${done} level (Level Tanpa Batas ∞)`;
      const box = document.createElement('div');
      box.className = 'parent-item';
      box.innerHTML = `
        <strong>${world.title}</strong>
        <div style="font-size:0.88rem; color:#475569; margin:4px 0;">${label}</div>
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
