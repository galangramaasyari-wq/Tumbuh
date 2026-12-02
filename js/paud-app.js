const STORAGE_KEY = 'tumbuh_paud_progress_v8';

class TumbuhPaudApp {
  constructor() {
    this.state = this.loadState();
    this.currentWorldKey = null;
    this.currentLevelIdx = 0;
    this.isAutoPlaySurah = false;
    this.activeCategory = 'all';

    this.warnaSubMode = 'learn';
    this.colorQuizLevel = this.state.colorQuizLevel || 1;
    this.svgPuzzleLevel = this.state.svgPuzzleLevel || 1;

    this.bindGlobalControls();
    this.renderHub();
    this.updateStarHud();
  }

  loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      stars: 0,
      completed: {},
      lastBonusDate: '',
      colorQuizLevel: 1,
      svgPuzzleLevel: 1
    };
  }

  saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {}
  }

  getRankTitle(stars) {
    if (stars >= 100) return 'Juara Bintang Emas';
    if (stars >= 60) return 'Penjelajah Cerdas';
    if (stars >= 30) return 'Sahabat Pintar';
    if (stars >= 10) return 'Anak Hebat';
    return 'Bintang Kecil';
  }

  updateStarHud() {
    const starEl = document.getElementById('starCount');
    const rankEl = document.getElementById('rankTitle');
    const hubProgEl = document.getElementById('hubTotalProgress');
    if (starEl) starEl.textContent = String(this.state.stars);
    if (rankEl) rankEl.textContent = this.getRankTitle(this.state.stars);
    if (hubProgEl) hubProgEl.textContent = `Total Bintang: ${this.state.stars} ⭐`;
  }

  addStars(amount = 2, key = null) {
    if (key && !this.state.completed[key]) {
      this.state.completed[key] = true;
      this.state.stars += amount;
    } else if (!key) {
      this.state.stars += amount;
    }
    this.saveState();
    this.updateStarHud();
  }

  showToast(message) {
    const toast = document.getElementById('celebrationToast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  handleWin(message) {
    paudAudio.playSuccessFanfare();
    const key = this.currentWorldKey === 'puzzle_hewan_svg'
      ? `puzzle_hewan_svg_${this.svgPuzzleLevel}`
      : (this.currentWorldKey === 'warna' && this.warnaSubMode === 'quiz'
        ? `warna_quiz_${this.colorQuizLevel}`
        : `${this.currentWorldKey}_${this.currentLevelIdx}`);

    this.addStars(2, key);
    this.showToast(`⭐ ${message}`);
    paudAudio.speak(message);
    this.renderLevelStrip();
  }

  bindGlobalControls() {
    document.getElementById('btnBackHub').onclick = () => {
      paudAudio.stopAll();
      this.isAutoPlaySurah = false;
      this.currentWorldKey = null;
      document.getElementById('stageScreen').classList.remove('active');
      document.getElementById('hubScreen').classList.add('active');
      document.getElementById('btnBackHub').style.display = 'none';
      this.renderHub();
    };

    document.getElementById('btnToggleSound').onclick = (e) => {
      const on = paudAudio.toggleSound();
      e.target.textContent = on ? '🔊 Suara: Nyala' : '🔇 Suara: Mati';
    };

    document.getElementById('btnDailyBonus').onclick = () => {
      const today = new Date().toISOString().slice(0, 10);
      if (this.state.lastBonusDate === today) {
        this.showToast('🎁 Hadiah harian hari ini sudah diambil! Besok ambil lagi ya!');
        paudAudio.speak('Hadiah harian hari ini sudah diambil. Besok ambil lagi ya!');
        return;
      }
      this.state.lastBonusDate = today;
      this.addStars(5);
      paudAudio.playSuccessFanfare();
      this.showToast('🎉 Hore! Dapat +5 Bintang Hadiah Harian!');
      paudAudio.speak('Hore! Kamu mendapat lima bintang hadiah harian!');
    };

    document.getElementById('btnParentGuide').onclick = () => {
      this.renderParentSummary();
      document.getElementById('parentModal').classList.add('open');
    };

    document.getElementById('btnCloseParent').onclick = () => {
      document.getElementById('parentModal').classList.remove('open');
    };

    document.getElementById('btnResetProgress').onclick = () => {
      if (confirm('Yakin ingin mengulang semua bintang dan progres dari nol?')) {
        this.state = { stars: 0, completed: {}, lastBonusDate: '', colorQuizLevel: 1, svgPuzzleLevel: 1 };
        this.colorQuizLevel = 1;
        this.svgPuzzleLevel = 1;
        this.saveState();
        this.updateStarHud();
        this.renderParentSummary();
        this.renderHub();
        this.showToast('🔄 Progres telah diulang dari awal.');
      }
    };

    document.getElementById('btnCloseHint').onclick = () => {
      document.getElementById('hintModal').classList.remove('open');
    };

    document.querySelectorAll('#hubCategoryPills .cat-pill').forEach(btn => {
      btn.onclick = () => {
        document.querySelectorAll('#hubCategoryPills .cat-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeCategory = btn.dataset.cat;
        this.renderHub();
      };
    });

    document.getElementById('btnSpeakPrompt').onclick = () => {
      const txt = document.getElementById('promptText').textContent;
      paudAudio.speak(txt);
    };

    document.getElementById('btnPrevLevel').onclick = () => {
      paudAudio.stopAll();
      this.isAutoPlaySurah = false;
      if (this.currentWorldKey === 'puzzle_hewan_svg') {
        if (this.svgPuzzleLevel > 1) this.svgPuzzleLevel--;
        this.loadStage();
        return;
      }
      if (this.currentWorldKey === 'warna' && this.warnaSubMode === 'quiz') {
        if (this.colorQuizLevel > 1) {
          this.colorQuizLevel--;
          this.state.colorQuizLevel = this.colorQuizLevel;
          this.saveState();
        }
        this.loadStage();
        return;
      }
      if (this.currentLevelIdx > 0) {
        this.currentLevelIdx--;
        this.loadStage();
      }
    };

    document.getElementById('btnBottomNext').onclick = () => {
      paudAudio.stopAll();
      this.isAutoPlaySurah = false;
      if (this.currentWorldKey === 'puzzle_hewan_svg') {
        this.svgPuzzleLevel++;
        this.state.svgPuzzleLevel = this.svgPuzzleLevel;
        this.saveState();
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
      } else {
        this.currentLevelIdx = 0;
      }
      this.loadStage();
    };
  }

  getAllWorldDefinitions() {
    const list = [
      {
        key: 'puzzle_hewan_svg',
        title: 'Puzzle Potong Hewan',
        icon: '🦁',
        category: 'kreatif',
        catLabel: 'Kreatif & Hewan',
        catBg: '#fef3c7',
        catColor: '#92400e',
        description: 'Susun potongan puzzle kayu bergambar hewan lucu tanpa batas level!',
        progressText: `Level Aktif: Level ${this.svgPuzzleLevel}`
      }
    ];

    const catMap = {
      warna: { cat: 'dasar', label: 'Dasar PAUD', bg: '#fee2e2', color: '#991b1b' },
      bentuk: { cat: 'dasar', label: 'Dasar PAUD', bg: '#e0f2fe', color: '#075985' },
      ukuran: { cat: 'dasar', label: 'Dasar PAUD', bg: '#e0f2fe', color: '#0369a1' },
      angka: { cat: 'dasar', label: 'Dasar PAUD', bg: '#dcfce7', color: '#166534' },
      huruf: { cat: 'dasar', label: 'Dasar PAUD', bg: '#fef9c3', color: '#854d0e' },
      hewan: { cat: 'kreatif', label: 'Kreatif & Hewan', bg: '#f3e8ff', color: '#6b21a8' },
      kebiasaan: { cat: 'dasar', label: 'Karakter Baik', bg: '#ccfbf1', color: '#115e59' },
      hijaiyah: { cat: 'islami', label: 'Islami & Al-Qur'an', bg: '#e0e7ff', color: '#3730a3' },
      juz30: { cat: 'islami', label: 'Islami & Al-Qur'an', bg: '#d1fae5', color: '#065f46' }
    };

    Object.entries(catMap).forEach(([key, meta]) => {
      const w = PAUD_CURRICULUM[key];
      if (!w) return;
      const total = w.isQuran ? w.surahs.length : w.levels.length;
      let done = 0;
      for (let i = 0; i < total; i++) {
        if (this.state.completed[`${key}_${i}`]) done++;
      }
      list.push({
        key,
        title: w.title,
        icon: w.icon,
        category: meta.cat,
        catLabel: meta.label,
        catBg: meta.bg,
        catColor: meta.color,
        description: w.description,
        progressText: w.isQuran ? `Hafalan: ${done}/${total} Surat` : `Selesai: ${done}/${total} Level`
      });
    });

    return list;
  }

  renderHub() {
    const grid = document.getElementById('worldGrid');
    grid.innerHTML = '';
    const worlds = this.getAllWorldDefinitions().filter(w =>
      this.activeCategory === 'all' || w.category === this.activeCategory
    );

    worlds.forEach(w => {
      const card = document.createElement('div');
      card.className = 'world-card';
      card.innerHTML = `
        <span class="world-badge-cat" style="background:${w.catBg}; color:${w.catColor};">${w.catLabel}</span>
        <div class="world-icon">${w.icon}</div>
        <div class="world-title">${w.title}</div>
        <div class="world-desc">${w.description}</div>
        <div class="world-progress">${w.progressText}</div>
      `;
      card.onclick = () => this.openWorld(w.key);
      grid.appendChild(card);
    });
  }

  openWorld(key) {
    paudAudio.init();
    this.currentWorldKey = key;
    this.currentLevelIdx = 0;
    this.isAutoPlaySurah = false;
    if (key === 'warna') this.warnaSubMode = 'learn';

    document.getElementById('hubScreen').classList.remove('active');
    document.getElementById('stageScreen').classList.add('active');
    document.getElementById('btnBackHub').style.display = 'inline-flex';
    this.loadStage();
  }

  renderLevelStrip() {
    const strip = document.getElementById('levelStrip');
    const dots = document.getElementById('bottomDotsContainer');
    strip.innerHTML = '';
    dots.innerHTML = '';

    if (this.currentWorldKey === 'puzzle_hewan_svg') {
      const start = Math.max(1, this.svgPuzzleLevel - 2);
      for (let lv = start; lv < start + 8; lv++) {
        const chip = document.createElement('button');
        chip.className = `level-chip ${lv === this.svgPuzzleLevel ? 'active' : ''}`;
        chip.textContent = `Level ${lv}`;
        chip.onclick = () => {
          this.svgPuzzleLevel = lv;
          this.loadStage();
        };
        strip.appendChild(chip);
      }
      return;
    }

    const world = PAUD_CURRICULUM[this.currentWorldKey];
    if (!world) return;

    if (this.currentWorldKey === 'warna' && this.warnaSubMode === 'quiz') {
      const start = Math.max(1, this.colorQuizLevel - 2);
      for (let lv = start; lv < start + 8; lv++) {
        const chip = document.createElement('button');
        chip.className = `level-chip ${lv === this.colorQuizLevel ? 'active' : ''}`;
        chip.textContent = `Tebak #${lv}`;
        chip.onclick = () => {
          this.colorQuizLevel = lv;
          this.loadStage();
        };
        strip.appendChild(chip);
      }
      return;
    }

    const items = world.isQuran ? world.surahs : world.levels;
    items.forEach((item, idx) => {
      const isDone = !!this.state.completed[`${this.currentWorldKey}_${idx}`];
      const chip = document.createElement('button');
      chip.className = `level-chip ${idx === this.currentLevelIdx ? 'active' : ''} ${isDone ? 'done' : ''}`;
      chip.textContent = world.isQuran ? item.name : (item.name || `Level ${idx + 1}`);
      chip.onclick = () => {
        this.currentLevelIdx = idx;
        this.loadStage();
      };
      strip.appendChild(chip);

      const dot = document.createElement('button');
      dot.className = `level-dot-btn ${idx === this.currentLevelIdx ? 'active' : ''} ${isDone ? 'completed' : ''}`;
      dot.textContent = String(idx + 1);
      dot.onclick = () => {
        this.currentLevelIdx = idx;
        this.loadStage();
      };
      dots.appendChild(dot);
    });
  }

  loadStage() {
    const arena = document.getElementById('stageArena');
    const stageBadge = document.getElementById('stageBadge');
    const diffBadge = document.getElementById('diffBadge');
    const promptText = document.getElementById('promptText');
    const btnBottomNext = document.getElementById('btnBottomNext');

    arena.innerHTML = '';
    document.getElementById('bottomQuickBar').style.display = 'flex';
    this.renderLevelStrip();

    if (this.currentWorldKey === 'puzzle_hewan_svg') {
      stageBadge.textContent = `🦁 Puzzle Potong Hewan • Level ${this.svgPuzzleLevel}`;
      diffBadge.textContent = this.svgPuzzleLevel <= 3 ? 'Tahap: 2x2' : 'Tahap: 3x3';
      diffBadge.className = 'diff-pill diff-easy';
      const prompt = 'Pilih potongan kayu di bawah, lalu sentuh kotak nomor yang sesuai!';
      promptText.textContent = prompt;
      btnBottomNext.textContent = `Level Berikutnya (Level ${this.svgPuzzleLevel + 1}) ➡️`;
      renderWoodAnimalPuzzle(arena, this, this.svgPuzzleLevel);
      paudAudio.speak(prompt);
      return;
    }

    const world = PAUD_CURRICULUM[this.currentWorldKey];
    if (!world) return;

    if (world.isQuran) {
      const surah = world.surahs[this.currentLevelIdx];
      stageBadge.textContent = `${world.icon} ${world.title} • ${surah.name}`;
      diffBadge.textContent = surah.meaning;
      diffBadge.className = 'diff-pill diff-easy';
      const prompt = `Ayo dengarkan dan ikuti bacaan ${surah.name}!`;
      promptText.textContent = prompt;
      btnBottomNext.textContent = 'Surat Berikutnya ➡️';
      this.renderQuranStage(arena, surah);
      paudAudio.speak(prompt);
      return;
    }

    if (this.currentWorldKey === 'warna' && this.warnaSubMode === 'quiz') {
      stageBadge.textContent = `🎨 Dunia Warna • Tebak Warna Level ${this.colorQuizLevel}`;
      diffBadge.textContent = 'Mode: Tebak Warna';
      diffBadge.className = 'diff-pill diff-med';
      btnBottomNext.textContent = `Level Berikutnya (Tebak #${this.colorQuizLevel + 1}) ➡️`;
      this.renderColorQuizStage(arena, promptText);
      return;
    }

    const lvl = world.levels[this.currentLevelIdx];
    stageBadge.textContent = `${world.icon} ${world.title} • Level ${this.currentLevelIdx + 1}`;
    const d = lvl.difficulty || 'easy';
    diffBadge.textContent = d === 'easy' ? 'Tahap: Mudah' : (d === 'med' ? 'Tahap: Sedang' : 'Tahap: Mahir');
    diffBadge.className = `diff-pill ${d === 'easy' ? 'diff-easy' : (d === 'med' ? 'diff-med' : 'diff-hard')}`;

    const prompt = lvl.prompt || `Mari belajar ${lvl.name || world.title}!`;
    promptText.textContent = prompt;
    btnBottomNext.textContent = 'Level Berikutnya ➡️';

    switch (this.currentWorldKey) {
      case 'warna':
        this.renderWarnaIntroStage(arena, lvl);
        break;
      case 'bentuk':
        this.renderBentukStage(arena, lvl);
        break;
      case 'ukuran':
        this.renderUkuranStage(arena, lvl);
        break;
      case 'angka':
        this.renderAngkaStage(arena, lvl);
        break;
      case 'huruf':
        this.renderHurufStage(arena, lvl);
        break;
      case 'hewan':
        this.renderHewanStage(arena, lvl);
        break;
      case 'kebiasaan':
        this.renderOptionsRow(arena, lvl.options, lvl.answer);
        break;
      case 'hijaiyah':
        this.renderHijaiyahStage(arena, lvl);
        break;
    }

    paudAudio.speak(prompt);
  }

  renderWarnaIntroStage(arena, lvl) {
    const modeSwitch = document.createElement('div');
    modeSwitch.style.cssText = 'display:flex; gap:10px; flex-wrap:wrap; justify-content:center;';
    const btnQuiz = document.createElement('button');
    btnQuiz.className = 'chunky-btn purple small';
    btnQuiz.textContent = '🎯 Main Tebak Warna Tanpa Batas';
    btnQuiz.onclick = () => {
      this.warnaSubMode = 'quiz';
      this.loadStage();
    };
    modeSwitch.appendChild(btnQuiz);
    arena.appendChild(modeSwitch);

    const swatch = document.createElement('div');
    swatch.className = 'color-swatch-giant';
    swatch.style.background = lvl.swatchHex;
    swatch.onclick = () => paudAudio.speak(`Ini warna ${lvl.colorName}`);
    arena.appendChild(swatch);

    const card = document.createElement('div');
    card.className = 'color-intro-card';
    card.innerHTML = `
      <div class="color-intro-title" style="color:${lvl.swatchHex};">Warna ${lvl.colorName}</div>
      <div class="color-intro-sub">${lvl.exampleText}</div>
    `;
    arena.appendChild(card);

    const doneBtn = document.createElement('button');
    doneBtn.className = 'chunky-btn green';
    doneBtn.textContent = `✅ Aku Sudah Kenal Warna ${lvl.colorName}!`;
    doneBtn.onclick = () => this.handleWin(`Pintar! Kamu sudah mengenal warna ${lvl.colorName}!`);
    arena.appendChild(doneBtn);
  }

  renderColorQuizStage(arena, promptTextEl) {
    const palette = PAUD_CURRICULUM.warna.levels;
    const target = palette[(this.colorQuizLevel - 1) % palette.length];
    const prompt = `Sentuh warna ${target.colorName}!`;
    promptTextEl.textContent = prompt;
    paudAudio.speak(prompt);

    const backLearn = document.createElement('button');
    backLearn.className = 'chunky-btn blue small';
    backLearn.textContent = '📚 Kembali ke Pengenalan Warna';
    backLearn.onclick = () => {
      this.warnaSubMode = 'learn';
      this.loadStage();
    };
    arena.appendChild(backLearn);

    const row = document.createElement('div');
    row.className = 'options-row';
    const choices = [...palette].sort(() => Math.random() - 0.5).slice(0, 4);
    if (!choices.some(c => c.colorName === target.colorName)) choices[0] = target;
    choices.sort(() => Math.random() - 0.5);

    choices.forEach(c => {
      const btn = document.createElement('button');
      btn.className = 'color-blob-btn';
      btn.style.background = c.swatchHex;
      btn.textContent = c.colorName;
      btn.onclick = () => {
        if (c.colorName === target.colorName) {
          this.handleWin(`Hebat! Itu benar warna ${target.colorName}!`);
        } else {
          paudAudio.playGentleTryAgain();
          paudAudio.speak(`Itu warna ${c.colorName}. Ayo cari warna ${target.colorName}!`);
        }
      };
      row.appendChild(btn);
    });
    arena.appendChild(row);
  }

  renderBentukStage(arena, lvl) {
    const row = document.createElement('div');
    row.className = 'options-row';

    lvl.shapes.forEach(s => {
      const btn = document.createElement('button');
      btn.className = 'shape-btn';
      let svg = '';
      if (s.name === 'Lingkaran') {
        svg = `<svg width="90" height="90" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="${s.color}"/></svg>`;
      } else if (s.name === 'Persegi') {
        svg = `<svg width="90" height="90" viewBox="0 0 100 100"><rect x="14" y="14" width="72" height="72" rx="10" fill="${s.color}"/></svg>`;
      } else if (s.name === 'Segitiga') {
        svg = `<svg width="90" height="90" viewBox="0 0 100 100"><polygon points="50,12 88,84 12,84" fill="${s.color}"/></svg>`;
      } else {
        svg = `<svg width="90" height="90" viewBox="0 0 100 100"><polygon points="50,8 62,36 92,39 69,59 76,89 50,73 24,89 31,59 8,39 38,36" fill="${s.color}"/></svg>`;
      }
      btn.innerHTML = `${svg}<span style="font-weight:900; font-size:1rem;">${s.name}</span>`;
      btn.onclick = () => {
        if (s.name === lvl.answer) {
          this.handleWin(`Benar sekali! Itu adalah bentuk ${s.name}!`);
        } else {
          paudAudio.playGentleTryAgain();
          paudAudio.speak(`Itu bentuk ${s.name}. Ayo cari bentuk ${lvl.answer}!`);
        }
      };
      row.appendChild(btn);
    });

    arena.appendChild(row);
  }

  renderUkuranStage(arena, lvl) {
    const row = document.createElement('div');
    row.className = 'size-compare-row';

    lvl.items.forEach(item => {
      const sc = Number(item.scale || 1);
      let tierClass = 'size-tier-med';
      let normalizedScale = 1.0;

      if (sc >= 1.2) {
        tierClass = 'size-tier-big';
        normalizedScale = 1.55;
      } else if (sc <= 0.82) {
        tierClass = 'size-tier-small';
        normalizedScale = 0.62;
      }

      const btn = document.createElement('button');
      btn.className = `size-item-btn ${tierClass}`;
      btn.innerHTML = `
        <span style="font-size:${(2.55 * normalizedScale).toFixed(2)}rem; line-height:1.1;">${item.emoji}</span>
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
          paudAudio.speak('Ayo perhatikan lagi mana yang besar, sedang, dan kecil!');
        }
      };
      row.appendChild(btn);
    });

    arena.appendChild(row);
  }

  renderAngkaStage(arena, lvl) {
    const basket = document.createElement('div');
    basket.className = 'count-basket';
    let tappedCount = 0;

    for (let i = 1; i <= lvl.targetCount; i++) {
      const itemBtn = document.createElement('button');
      itemBtn.className = 'count-item-btn';
      itemBtn.textContent = lvl.emoji;
      itemBtn.onclick = () => {
        if (!itemBtn.classList.contains('counted')) {
          itemBtn.classList.add('counted');
          tappedCount++;
          paudAudio.playPop();
          paudAudio.speak(String(tappedCount));
        }
      };
      basket.appendChild(itemBtn);
    }
    arena.appendChild(basket);
    this.renderOptionsRow(arena, lvl.options, lvl.answer);
  }

  renderHurufStage(arena, lvl) {
    const badge = document.createElement('div');
    badge.className = 'letter-stage-card';
    badge.textContent = lvl.letter;
    badge.onclick = () => paudAudio.speak(`Huruf ${lvl.letter}`);
    arena.appendChild(badge);
    this.renderOptionsRow(arena, lvl.options, lvl.answer);
  }

  renderHewanStage(arena, lvl) {
    const targetEmoji = lvl.animalEmoji || (lvl.answer ? lvl.answer.split(' ')[0] : '🐾');
    const targetLabel = lvl.animalName || (lvl.answer ? lvl.answer.replace(/^[^\s]+\s/, '') : 'Hewan');

    const showcase = document.createElement('button');
    showcase.type = 'button';
    showcase.className = 'animal-showcase-card';
    showcase.innerHTML = `
      <span class="animal-showcase-emoji">${targetEmoji}</span>
      <span class="animal-sound-badge">🔊 Sentuh Gambar untuk Dengar Suara</span>
    `;
    showcase.onclick = () => {
      paudAudio.playAnimalSound(targetLabel);
      setTimeout(() => paudAudio.speak(`Ini suara ${targetLabel}`), 340);
    };
    arena.appendChild(showcase);

    this.renderOptionsRow(arena, lvl.options, lvl.answer);
  }

  renderHijaiyahStage(arena, lvl) {
    const card = document.createElement('div');
    card.className = 'hijaiyah-stage-card';
    card.innerHTML = `<div class="hijaiyah-arabic-glyph">${lvl.arabic}</div>`;
    card.onclick = () => paudAudio.speak(`${lvl.name}. ${lvl.exampleText}`);
    arena.appendChild(card);

    const infoCard = document.createElement('div');
    infoCard.className = 'color-intro-card';
    infoCard.innerHTML = `
      <div class="color-intro-title" style="color:#3730a3;">${lvl.name || 'Praktik Baca'}</div>
      <div class="color-intro-sub">${lvl.exampleText || ''}</div>
    `;
    arena.appendChild(infoCard);

    const actionRow = document.createElement('div');
    actionRow.style.cssText = 'display:flex; gap:12px; flex-wrap:wrap; justify-content:center;';

    const speakBtn = document.createElement('button');
    speakBtn.className = 'chunky-btn teal';
    speakBtn.textContent = '🔊 Dengarkan & Tirukan';
    speakBtn.onclick = () => paudAudio.speak(`${lvl.name}. ${lvl.exampleText}`);
    actionRow.appendChild(speakBtn);

    const practiceDoneBtn = document.createElement('button');
    practiceDoneBtn.className = 'chunky-btn green';
    practiceDoneBtn.textContent = '✅ Selesai Praktik • Lanjut ➡️';
    practiceDoneBtn.onclick = () => {
      this.handleWin(`MasyaAllah! Latihan ${lvl.name} selesai!`);
      setTimeout(() => {
        const world = PAUD_CURRICULUM[this.currentWorldKey];
        this.currentLevelIdx = (this.currentLevelIdx + 1) % world.levels.length;
        this.loadStage();
      }, 950);
    };
    actionRow.appendChild(practiceDoneBtn);

    arena.appendChild(actionRow);
  }

  renderOptionsRow(arena, options, answer) {
    const row = document.createElement('div');
    row.className = 'options-row';

    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'option-card';
      btn.textContent = String(opt);
      btn.onclick = () => {
        if (opt === answer) {
          btn.classList.add('correct');
          this.handleWin(`Hebat! Jawabannya benar: ${answer}!`);
        } else {
          btn.classList.add('wrong');
          paudAudio.playGentleTryAgain();
          paudAudio.speak('Belum tepat, coba pilih yang lain ya!');
        }
      };
      row.appendChild(btn);
    });

    arena.appendChild(row);
  }

  renderQuranStage(arena, surah) {
    const header = document.createElement('div');
    header.className = 'quran-surah-header';
    header.innerHTML = `
      <div>
        <strong style="font-size:1.15rem; color:#065f46;">${surah.name}</strong>
        <div style="font-size:0.85rem; color:#047857; font-weight:700;">${surah.meaning}</div>
      </div>
    `;

    const playAllBtn = document.createElement('button');
    playAllBtn.className = 'chunky-btn green small';
    playAllBtn.textContent = '▶️ Putar Semua Ayat';
    playAllBtn.onclick = () => {
      this.isAutoPlaySurah = true;
      let idx = 0;
      const playNext = () => {
        if (!this.isAutoPlaySurah || idx >= surah.verses.length) {
          this.isAutoPlaySurah = false;
          this.handleWin(`Alhamdulillah! Selesai mendengarkan ${surah.name}!`);
          return;
        }
        const cards = list.querySelectorAll('.verse-card');
        cards.forEach(c => c.classList.remove('playing'));
        if (cards[idx]) cards[idx].classList.add('playing');
        const v = surah.verses[idx++];
        paudAudio.speakArabic(v.arabic, v.translit, playNext);
      };
      playNext();
    };
    header.appendChild(playAllBtn);
    arena.appendChild(header);

    const list = document.createElement('div');
    list.className = 'verse-list';
    surah.verses.forEach((v, i) => {
      const card = document.createElement('div');
      card.className = 'verse-card';
      card.innerHTML = `
        <div class="verse-arabic">${v.arabic}</div>
        <div class="verse-translit">${i + 1}. ${v.translit}</div>
        <div class="verse-meaning">${v.meaning}</div>
      `;
      card.onclick = () => {
        list.querySelectorAll('.verse-card').forEach(c => c.classList.remove('playing'));
        card.classList.add('playing');
        paudAudio.speakArabic(v.arabic, v.translit);
      };
      list.appendChild(card);
    });
    arena.appendChild(list);
  }

  renderParentSummary() {
    const grid = document.getElementById('parentSummaryGrid');
    grid.innerHTML = '';
    const worlds = this.getAllWorldDefinitions();
    worlds.forEach(w => {
      const box = document.createElement('div');
      box.className = 'parent-stat-box';
      box.innerHTML = `
        <div style="font-weight:900; font-size:0.95rem;">${w.icon} ${w.title}</div>
        <div style="font-size:0.84rem; color:#0f766e; font-weight:800; margin-top:4px;">${w.progressText}</div>
      `;
      grid.appendChild(box);
    });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.paudApp = new TumbuhPaudApp();
});
