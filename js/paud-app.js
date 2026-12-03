class TumbuhPaudApp {
  constructor() {
    this.storageKey = 'tumbuh_paud_edu_v10_progress';
    this.state = this.loadState();
    this.activeCategory = 'all';
    this.currentWorldKey = null;
    this.currentItemIdx = 0;

    // Angka interactive tap-to-count state
    this.tapCount = 0;
    this.isAutoPlaySurah = false;

    // Puzzle Hewan SVG state
    this.svgPuzzleLevel = 1;
    this.svgPlacedMap = {};
    this.svgPieceRotations = {};
    this.svgSelectedPieceId = null;
  }

  loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(this.storageKey));
      if (saved && typeof saved === 'object') {
        return {
          stars: saved.stars || 0,
          explored: saved.explored || {},
          ayatMemorized: saved.ayatMemorized || {},
          svgPuzzlesCompleted: saved.svgPuzzlesCompleted || [],
          svgHighestLevel: saved.svgHighestLevel || 1,
          lastDailyClaim: saved.lastDailyClaim || '',
          streak: saved.streak || 0,
          bestStreak: saved.bestStreak || 0
        };
      }
    } catch (e) {}

    let migratedStars = 0;
    try {
      const v8 = JSON.parse(localStorage.getItem('tumbuh_paud_edu_v8_progress'));
      if (v8 && v8.stars) migratedStars += v8.stars;
    } catch (e) {}

    return {
      stars: migratedStars,
      explored: {},
      ayatMemorized: {},
      svgPuzzlesCompleted: [],
      svgHighestLevel: 1,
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
    for (let i = 0; i < 32; i++) {
      const c = document.createElement('i');
      c.style.left = Math.random() * 100 + '%';
      c.style.background = colors[i % colors.length];
      c.style.animationDelay = (Math.random() * 0.35) + 's';
      c.style.animationDuration = (1.4 + Math.random() * 1.0) + 's';
      c.style.transform = `rotate(${Math.random() * 360}deg)`;
      layer.appendChild(c);
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 2600);
  }

  markExplored(worldKey, itemId) {
    const key = `${worldKey}_${itemId}`;
    if (!this.state.explored[key]) {
      this.state.explored[key] = true;
      this.state.stars += 1;
      this.saveState();
      this.renderNavigationStrip();
    }
  }

  exportProgress() {
    const data = JSON.stringify({ app: 'tumbuh-paud', version: 10, exportedAt: new Date().toISOString(), state: this.state }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tumbuh-paud-v10-cadangan-${this.localDateStr()}.json`;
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
        if (!confirm('Pulihkan data eksplorasi dari file cadangan ini?')) return;
        this.state = Object.assign({}, this.state, {
          stars: st.stars || 0,
          explored: st.explored || st.completed || {},
          ayatMemorized: st.ayatMemorized || {},
          svgPuzzlesCompleted: Array.isArray(st.svgPuzzlesCompleted) ? st.svgPuzzlesCompleted : [],
          svgHighestLevel: st.svgHighestLevel || 1,
          lastDailyClaim: st.lastDailyClaim || '',
          streak: st.streak || 0,
          bestStreak: st.bestStreak || 0
        });
        this.saveState();
        this.renderParentSummary();
        this.renderHub();
        alert('✅ Data eksplorasi berhasil dipulihkan!');
      } catch (e) {
        alert('⚠️ File tidak valid. Pilih file cadangan Tumbuh PAUD (.json).');
      }
    };
    reader.readAsText(file);
  }

  getRankTitle(stars) {
    if (stars >= 180) return 'Penjelajah Utama PAUD 👑';
    if (stars >= 90) return 'Bintang Pintar 🌟';
    if (stars >= 35) return 'Anak Ceria 🚀';
    if (stars >= 10) return 'Penjelajah Kecil 🎈';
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
        alert('🎁 Hadiah harian hari ini sudah diambil! Ayo jelajahi gambar-gambar seru lainnya!');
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
      paudAudio.speak(`Yeay! Kamu mendapatkan hadiah harian ${bonus} bintang!`);
      alert(`🎉 Selamat! +${bonus} ⭐ Hadiah Harian!\n🔥 Bermain ${this.state.streak} hari berturut-turut!`);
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
      if (confirm('Atur ulang semua bintang dan catatan eksplorasi dari awal?')) {
        this.state = {
          stars: 0,
          explored: {},
          ayatMemorized: {},
          svgPuzzlesCompleted: [],
          svgHighestLevel: 1,
          lastDailyClaim: '',
          streak: 0,
          bestStreak: 0
        };
        this.svgPuzzleLevel = 1;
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
      const txt = document.getElementById('promptText').textContent;
      if (txt) paudAudio.speak(txt);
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
      if (this.currentItemIdx > 0) {
        this.currentItemIdx--;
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
      const total = this.getWorldItemsList(this.currentWorldKey).length;
      if (this.currentItemIdx < total - 1) {
        this.currentItemIdx++;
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
      hubProgress.textContent = `Bintang Eksplorasi: ${this.state.stars} ⭐ • ${this.getRankTitle(this.state.stars)}`;
    }
  }

  showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.getElementById('btnBackHub').style.display = id === 'stageScreen' ? 'inline-flex' : 'none';
  }

  getWorldItemsList(worldKey) {
    const world = PAUD_CURRICULUM[worldKey];
    if (!world) return [];
    if (world.isQuran) return world.surahs;
    if (world.habitats) return world.habitats;
    if (world.pairs) return world.pairs;
    return world.items || [];
  }

  getWorldExploredCount(worldKey) {
    if (worldKey === 'puzzle_hewan_svg') {
      return this.state.svgPuzzlesCompleted.length;
    }
    const prefix = `${worldKey}_`;
    return Object.keys(this.state.explored).filter(k => k.startsWith(prefix)).length;
  }

  getAllWorldDefinitions() {
    const catMap = {
      warna: 'dasar',
      huruf: 'dasar',
      angka: 'dasar',
      bentuk: 'dasar',
      ukuran: 'dasar',
      kebiasaan: 'dasar',
      hewan: 'kreatif',
      hijaiyah: 'islami',
      juz30: 'islami'
    };

    const unitMap = {
      warna: 'Warna',
      huruf: 'Huruf',
      angka: 'Angka',
      bentuk: 'Bentuk',
      ukuran: 'Pasangan',
      kebiasaan: 'Kebiasaan',
      hewan: 'Habitat',
      hijaiyah: 'Huruf',
      juz30: 'Surat'
    };

    const list = [];

    Object.entries(PAUD_CURRICULUM).forEach(([key, world]) => {
      const items = this.getWorldItemsList(key);
      const done = this.getWorldExploredCount(key);
      const unit = unitMap[key] || 'Kartu';
      list.push({
        key,
        title: world.title,
        emoji: world.emoji,
        btnColor: world.btnColor,
        category: catMap[key] || 'dasar',
        isNew: true,
        isQuran: !!world.isQuran,
        desc: world.desc,
        totalLabel: `${done}/${items.length} ${unit}`
      });
    });

    list.push({
      key: 'puzzle_hewan_svg',
      title: '🧩 Puzzle Potong Hewan',
      emoji: '🧩',
      btnColor: 'orange',
      category: 'kreatif',
      isNew: false,
      isQuran: false,
      desc: 'Susun potongan gambar 12 hewan lucu sambil mengenal bentuk dan nama hewan!',
      totalLabel: `${this.state.svgPuzzlesCompleted.length} Gambar Disusun`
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
        ${w.isNew ? '<span class="new-ribbon">🎈 Eksplorasi Bebas</span>' : ''}
        <span class="progress-pill">${w.totalLabel}</span>
        <span class="world-emoji">${w.emoji}</span>
        <div class="world-title">${w.title}</div>
        <div class="world-desc">${w.desc}</div>
        <button class="chunky-btn ${w.btnColor}">${w.isQuran ? 'Buka Murattal' : 'Ayo Jelajahi'}</button>
      `;
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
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

    this.currentItemIdx = 0;
    this.showScreen('stageScreen');
    this.loadStage();
  }

  renderNavigationStrip() {
    const strip = document.getElementById('levelStrip');

    if (this.currentWorldKey === 'puzzle_hewan_svg') {
      strip.style.display = 'none';
      return;
    }

    strip.style.display = 'flex';
    const world = PAUD_CURRICULUM[this.currentWorldKey];
    const items = this.getWorldItemsList(this.currentWorldKey);

    strip.className = 'level-strip v10-pill-strip' + (world.isQuran ? ' quran-grid' : '');
    strip.innerHTML = '';

    items.forEach((item, idx) => {
      const itemId = world.isQuran ? item.surahNumber : (item.id || item.letter || item.num || idx);
      const isDone = !!this.state.explored[`${this.currentWorldKey}_${itemId}`];
      const btn = document.createElement('button');
      btn.className = 'lvl-btn v10-nav-pill' + (isDone ? ' done' : '') + (idx === this.currentItemIdx ? ' active' : '');

      if (this.currentWorldKey === 'warna') {
        btn.innerHTML = `<span class="nav-dot" style="background:${item.hex};"></span> ${item.name}`;
      } else if (this.currentWorldKey === 'huruf') {
        btn.textContent = `${item.letter}${item.lower}`;
      } else if (this.currentWorldKey === 'angka') {
        btn.textContent = `${item.num}`;
      } else if (this.currentWorldKey === 'bentuk') {
        btn.textContent = item.name;
      } else if (this.currentWorldKey === 'hewan') {
        btn.textContent = item.name;
      } else if (this.currentWorldKey === 'ukuran') {
        btn.textContent = item.title;
      } else if (this.currentWorldKey === 'kebiasaan') {
        btn.textContent = `${item.emoji} ${item.title}`;
      } else if (this.currentWorldKey === 'hijaiyah') {
        btn.innerHTML = `<span style="font-family:'Amiri',serif; font-size:1.15rem;">${item.arabic}</span> ${item.name}`;
      } else if (world.isQuran) {
        btn.textContent = item.name.replace('QS. ', '');
      }

      btn.onclick = () => {
        paudAudio.stopAll();
        this.isAutoPlaySurah = false;
        this.currentItemIdx = idx;
        this.loadStage();
      };
      strip.appendChild(btn);
    });
  }

  loadStage() {
    this.tapCount = 0;
    document.getElementById('celebrationToast').textContent = '';
    document.getElementById('bottomQuickBar').style.display = 'none';

    if (this.currentWorldKey === 'puzzle_hewan_svg') {
      this.renderNavigationStrip();
      this.renderSvgAnimalPuzzleStage();
      return;
    }

    const world = PAUD_CURRICULUM[this.currentWorldKey];
    this.renderNavigationStrip();

    if (world.isQuran) {
      document.getElementById('btnNextLevel').textContent = 'Surat Berikutnya ➡️';
      this.renderQuranStage(world, this.currentItemIdx);
      return;
    }

    document.getElementById('btnNextLevel').textContent = 'Berikutnya ➡️';
    const diffBadge = document.getElementById('diffBadge');
    diffBadge.style.display = 'inline-flex';
    diffBadge.textContent = '🎈 Sentuh Gambar untuk Suara';
    diffBadge.className = 'diff-pill diff-intro';
    document.getElementById('promptBox').style.display = 'flex';

    const arena = document.getElementById('stageArena');
    arena.innerHTML = '';

    if (this.currentWorldKey === 'warna') {
      this.renderWarnaExplore(arena, world);
    } else if (this.currentWorldKey === 'huruf') {
      this.renderHurufExplore(arena, world);
    } else if (this.currentWorldKey === 'angka') {
      this.renderAngkaExplore(arena, world);
    } else if (this.currentWorldKey === 'bentuk') {
      this.renderBentukExplore(arena, world);
    } else if (this.currentWorldKey === 'hewan') {
      this.renderHewanExplore(arena, world);
    } else if (this.currentWorldKey === 'ukuran') {
      this.renderUkuranExplore(arena, world);
    } else if (this.currentWorldKey === 'kebiasaan') {
      this.renderKebiasaanExplore(arena, world);
    } else if (this.currentWorldKey === 'hijaiyah') {
      this.renderHijaiyahExplore(arena, world);
    }
  }

  // =========================================================
  // 1. DUNIA WARNA (10 WARNA + 10-14 CONTOH BENDA BERSUARA)
  // =========================================================
  renderWarnaExplore(arena, world) {
    const colorItem = world.items[this.currentItemIdx];
    this.markExplored('warna', colorItem.id);

    document.getElementById('stageBadge').textContent = `${world.title} • ${colorItem.name} (${this.currentItemIdx + 1}/${world.items.length})`;
    document.getElementById('promptText').textContent = colorItem.speech;
    paudAudio.speak(colorItem.speech);

    // Hero Color Card
    const hero = document.createElement('button');
    hero.type = 'button';
    hero.className = 'v10-hero-card' + (colorItem.isLight ? ' light-surface' : '');
    hero.style.backgroundColor = colorItem.hex;
    hero.style.color = colorItem.textColor;
    hero.innerHTML = `
      <span class="v10-hero-emoji">${colorItem.emoji}</span>
      <div>
        <div class="v10-hero-title">Warna ${colorItem.name}</div>
        <div class="v10-hero-sub">🔊 Sentuh kartu warna atau benda-benda di bawah!</div>
      </div>
    `;
    hero.onclick = () => {
      paudAudio.playPop();
      document.getElementById('promptText').textContent = colorItem.speech;
      paudAudio.speak(colorItem.speech);
    };
    arena.appendChild(hero);

    // Rich Gallery of 10-14 Real Objects
    const gallery = document.createElement('div');
    gallery.className = 'v10-example-grid';

    colorItem.examples.forEach(ex => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'v10-example-card';
      card.style.borderColor = colorItem.isLight ? '#cbd5e1' : colorItem.hex;
      card.innerHTML = `
        <span class="v10-ex-emoji">${ex.emoji}</span>
        <span class="v10-ex-label">${ex.label}</span>
        <span class="v10-ex-sound">🔊</span>
      `;
      card.onclick = () => {
        document.querySelectorAll('.v10-example-card').forEach(c => c.classList.remove('active-pop'));
        card.classList.add('active-pop');
        paudAudio.playPop();
        document.getElementById('promptText').textContent = `🔊 ${ex.speech}`;
        paudAudio.speak(ex.speech);
      };
      gallery.appendChild(card);
    });

    arena.appendChild(gallery);
  }

  // =========================================================
  // 2. DUNIA HURUF A-Z (HURUF BESAR & KECIL + 4-6 CONTOH)
  // =========================================================
  renderHurufExplore(arena, world) {
    const item = world.items[this.currentItemIdx];
    this.markExplored('huruf', item.letter);

    document.getElementById('stageBadge').textContent = `${world.title} • Huruf ${item.letter}${item.lower} (${this.currentItemIdx + 1}/26)`;
    document.getElementById('promptText').textContent = item.speech;
    paudAudio.speak(item.speech);

    const hero = document.createElement('button');
    hero.type = 'button';
    hero.className = 'v10-letter-hero';
    hero.innerHTML = `
      <div class="v10-big-letters">${item.letter}<span>${item.lower}</span></div>
      <div class="v10-hero-sub" style="color:#3730a3;">🔊 Huruf ${item.letter} besar dan ${item.lower} kecil — Sentuh gambar di bawah!</div>
    `;
    hero.onclick = () => {
      paudAudio.playPop();
      paudAudio.speak(item.speech);
    };
    arena.appendChild(hero);

    const gallery = document.createElement('div');
    gallery.className = 'v10-example-grid';

    item.examples.forEach(ex => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'v10-example-card';
      card.style.borderColor = '#818cf8';
      card.innerHTML = `
        <span class="v10-ex-emoji">${ex.emoji}</span>
        <span class="v10-ex-label">${ex.label}</span>
        <span class="v10-ex-sound">🔊</span>
      `;
      card.onclick = () => {
        document.querySelectorAll('.v10-example-card').forEach(c => c.classList.remove('active-pop'));
        card.classList.add('active-pop');
        paudAudio.playPop();
        document.getElementById('promptText').textContent = `🔊 ${ex.speech}`;
        paudAudio.speak(ex.speech);
      };
      gallery.appendChild(card);
    });

    arena.appendChild(gallery);
  }

  // =========================================================
  // 3. DUNIA ANGKA 1-10 (SENTUH BENDA UNTUK BERHITUNG BERSAMA)
  // =========================================================
  renderAngkaExplore(arena, world) {
    const item = world.items[this.currentItemIdx];
    this.markExplored('angka', item.num);

    document.getElementById('stageBadge').textContent = `${world.title} • Angka ${item.num} (${item.word})`;
    document.getElementById('promptText').textContent = `${item.speech} Ayo sentuh semua ${item.itemName} satu per satu!`;
    paudAudio.speak(item.speech);

    const hero = document.createElement('button');
    hero.type = 'button';
    hero.className = 'v10-number-hero';
    hero.innerHTML = `
      <span class="v10-big-num">${item.num}</span>
      <div>
        <div class="v10-hero-title" style="color:#0369a1;">Angka ${item.num} (${item.word})</div>
        <div class="v10-hero-sub" style="color:#0284c7;">Sentuh gambar ${item.itemName} di bawah untuk berhitung bersama!</div>
      </div>
    `;
    hero.onclick = () => {
      paudAudio.playPop();
      paudAudio.speak(`Angka ${item.num}, ${item.word}`);
    };
    arena.appendChild(hero);

    const objRow = document.createElement('div');
    objRow.className = 'objects-display';

    for (let i = 0; i < item.num; i++) {
      const box = document.createElement('button');
      box.type = 'button';
      box.className = 'count-item v10-count-card';
      box.innerHTML = `<span>${item.emoji}</span>`;
      box.onclick = () => {
        if (!box.classList.contains('tapped')) {
          this.tapCount++;
          box.classList.add('tapped');
          const badge = document.createElement('span');
          badge.className = 'tap-badge';
          badge.textContent = this.tapCount;
          box.appendChild(badge);
          paudAudio.playPop();

          if (this.tapCount === item.num) {
            paudAudio.playSuccess();
            this.launchConfetti();
            const doneMsg = `${this.tapCount}! Hebat, semuanya ada ${item.num} ${item.itemName}!`;
            document.getElementById('celebrationToast').textContent = `🎉 ${doneMsg}`;
            paudAudio.speak(doneMsg);
          } else {
            paudAudio.speak(String(this.tapCount), 1.0);
          }
        } else {
          const numLabel = box.querySelector('.tap-badge')?.textContent || '';
          paudAudio.playPop();
          paudAudio.speak(numLabel, 1.0);
        }
      };
      objRow.appendChild(box);
    }

    arena.appendChild(objRow);

    const resetCountBtn = document.createElement('button');
    resetCountBtn.type = 'button';
    resetCountBtn.className = 'chunky-btn teal small';
    resetCountBtn.textContent = '🔄 Hitung Ulang dari 1';
    resetCountBtn.onclick = () => {
      paudAudio.playPop();
      this.loadStage();
    };
    arena.appendChild(resetCountBtn);
  }

  // =========================================================
  // 4. DUNIA BENTUK (6 BENTUK DASAR SVG + CONTOH BENDA)
  // =========================================================
  renderBentukExplore(arena, world) {
    const shape = world.items[this.currentItemIdx];
    this.markExplored('bentuk', shape.id);

    document.getElementById('stageBadge').textContent = `${world.title} • ${shape.name} (${this.currentItemIdx + 1}/${world.items.length})`;
    document.getElementById('promptText').textContent = shape.speech;
    paudAudio.speak(shape.speech);

    const hero = document.createElement('button');
    hero.type = 'button';
    hero.className = 'v10-shape-hero';
    hero.style.borderColor = shape.color;
    hero.innerHTML = `
      <svg viewBox="0 0 200 200" width="120" height="120">${shape.svg}</svg>
      <div>
        <div class="v10-hero-title" style="color:${shape.color};">Bentuk ${shape.name}</div>
        <div class="v10-hero-sub" style="color:#475569;">🔊 Sentuh bentuk atau benda-benda di bawah!</div>
      </div>
    `;
    hero.onclick = () => {
      paudAudio.playPop();
      paudAudio.speak(shape.speech);
    };
    arena.appendChild(hero);

    const gallery = document.createElement('div');
    gallery.className = 'v10-example-grid';

    shape.examples.forEach(ex => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'v10-example-card';
      card.style.borderColor = shape.color;
      card.innerHTML = `
        <span class="v10-ex-emoji">${ex.emoji}</span>
        <span class="v10-ex-label">${ex.label}</span>
        <span class="v10-ex-sound">🔊</span>
      `;
      card.onclick = () => {
        document.querySelectorAll('.v10-example-card').forEach(c => c.classList.remove('active-pop'));
        card.classList.add('active-pop');
        paudAudio.playPop();
        document.getElementById('promptText').textContent = `🔊 ${ex.speech}`;
        paudAudio.speak(ex.speech);
      };
      gallery.appendChild(card);
    });

    arena.appendChild(gallery);
  }

  // =========================================================
  // 5. DUNIA HEWAN & SUARANYA (4 HABITAT)
  // =========================================================
  renderHewanExplore(arena, world) {
    const hab = world.habitats[this.currentItemIdx];
    this.markExplored('hewan', hab.id);

    document.getElementById('stageBadge').textContent = `${world.title} • ${hab.name}`;
    document.getElementById('promptText').textContent = hab.speech;
    paudAudio.speak(hab.speech);

    const gallery = document.createElement('div');
    gallery.className = 'v10-animal-grid';

    hab.animals.forEach(an => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'v10-animal-card';
      card.innerHTML = `
        <span class="v10-animal-emoji">${an.emoji}</span>
        <div class="v10-animal-name">${an.name}</div>
        <div class="v10-animal-sound">🔊 "${an.sound}"</div>
      `;
      card.onclick = () => {
        document.querySelectorAll('.v10-animal-card').forEach(c => c.classList.remove('active-pop'));
        card.classList.add('active-pop');
        paudAudio.playPop();
        document.getElementById('promptText').textContent = `🔊 ${an.speech}`;
        paudAudio.speak(an.speech);
      };
      gallery.appendChild(card);
    });

    arena.appendChild(gallery);
  }

  // =========================================================
  // 6. DUNIA BESAR & KECIL (KARTU PERBANDINGAN SENTUH)
  // =========================================================
  renderUkuranExplore(arena, world) {
    const pair = world.pairs[this.currentItemIdx];
    this.markExplored('ukuran', this.currentItemIdx);

    document.getElementById('stageBadge').textContent = `${world.title} • ${pair.title}`;
    document.getElementById('promptText').textContent = pair.speech;
    paudAudio.speak(pair.speech);

    const row = document.createElement('div');
    row.className = 'size-compare-row';

    const bigBtn = document.createElement('button');
    bigBtn.type = 'button';
    bigBtn.className = 'size-item-btn v10-size-card';
    bigBtn.innerHTML = `
      <span style="font-size:6.2rem; line-height:1.1;">${pair.big.emoji}</span>
      <span class="v10-size-tag big">BESAR</span>
      <span style="font-weight:900; font-size:1.2rem; color:#1e293b;">${pair.big.label}</span>
      <span style="font-size:0.85rem; color:#0284c7; font-weight:800;">🔊 Sentuh Suara</span>
    `;
    bigBtn.onclick = () => {
      paudAudio.playPop();
      document.getElementById('promptText').textContent = `🔊 ${pair.big.speech}`;
      paudAudio.speak(pair.big.speech);
    };

    const smallBtn = document.createElement('button');
    smallBtn.type = 'button';
    smallBtn.className = 'size-item-btn v10-size-card';
    smallBtn.innerHTML = `
      <span style="font-size:2.6rem; line-height:1.1; margin:1.8rem 0;">${pair.small.emoji}</span>
      <span class="v10-size-tag small">KECIL</span>
      <span style="font-weight:900; font-size:1.2rem; color:#1e293b;">${pair.small.label}</span>
      <span style="font-size:0.85rem; color:#0284c7; font-weight:800;">🔊 Sentuh Suara</span>
    `;
    smallBtn.onclick = () => {
      paudAudio.playPop();
      document.getElementById('promptText').textContent = `🔊 ${pair.small.speech}`;
      paudAudio.speak(pair.small.speech);
    };

    row.appendChild(bigBtn);
    row.appendChild(smallBtn);
    arena.appendChild(row);
  }

  // =========================================================
  // 7. DUNIA KEBIASAAN BAIK (KARTU CERITA SENTUH)
  // =========================================================
  renderKebiasaanExplore(arena, world) {
    const habit = world.items[this.currentItemIdx];
    this.markExplored('kebiasaan', this.currentItemIdx);

    document.getElementById('stageBadge').textContent = `${world.title} • ${this.currentItemIdx + 1}/${world.items.length}`;
    document.getElementById('promptText').textContent = habit.speech;
    paudAudio.speak(habit.speech);

    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'v10-habit-hero';
    card.innerHTML = `
      <span style="font-size:5.2rem;">${habit.emoji}</span>
      <div class="v10-hero-title" style="color:#15803d;">${habit.title}</div>
      <div class="v10-hero-sub" style="color:#166534;">${habit.subtitle}</div>
      <span class="chunky-btn green small" style="margin-top:8px;">🔊 Dengarkan Cerita Kebiasaan Baik</span>
    `;
    card.onclick = () => {
      paudAudio.playPop();
      paudAudio.speak(habit.speech);
    };
    arena.appendChild(card);
  }

  // =========================================================
  // 8. DUNIA HURUF HIJAIYAH (28 HURUF BESAR BERSUARA)
  // =========================================================
  renderHijaiyahExplore(arena, world) {
    const item = world.items[this.currentItemIdx];
    this.markExplored('hijaiyah', item.num);

    document.getElementById('stageBadge').textContent = `${world.title} • ${item.name} (${item.num}/28)`;
    document.getElementById('promptText').textContent = `${item.speech} — Sentuh huruf di bawah untuk mendengarnya!`;
    paudAudio.speak(item.speech);

    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'hijaiyah-stage-card v10-hijaiyah-btn';
    card.innerHTML = `
      <div class="hijaiyah-arabic-glyph">${item.arabic}</div>
      <div class="color-intro-title" style="color:#3730a3;">${item.name}</div>
      <div class="color-intro-sub">🔊 Sentuh Kartu Huruf</div>
    `;
    card.onclick = () => {
      paudAudio.playPop();
      paudAudio.speak(item.speech);
    };
    arena.appendChild(card);

    // Quick touch grid for all 28 Hijaiyah letters
    const miniGrid = document.createElement('div');
    miniGrid.className = 'v10-hijaiyah-grid';
    world.items.forEach((h, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'v10-hijaiyah-tile' + (idx === this.currentItemIdx ? ' active' : '');
      b.innerHTML = `<span class="ar">${h.arabic}</span><span class="nm">${h.name}</span>`;
      b.onclick = () => {
        this.currentItemIdx = idx;
        this.loadStage();
      };
      miniGrid.appendChild(b);
    });
    arena.appendChild(miniGrid);
  }

  // =========================================================
  // 9. PUZZLE POTONG HEWAN SVG (TANPA INDIKATOR SALAH)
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

    document.getElementById('stageBadge').textContent = `🧩 Puzzle Hewan • Gambar ${lvlNum} (${animal.name})`;
    const diffBadge = document.getElementById('diffBadge');
    diffBadge.style.display = 'inline-flex';
    diffBadge.textContent = `${cutDef.label}`;
    diffBadge.className = 'diff-pill diff-intro';

    const promptStr = `Ayo susun potongan gambar ${animal.name} yang lucu!`;
    document.getElementById('promptBox').style.display = 'flex';
    document.getElementById('promptText').textContent = promptStr;
    document.getElementById('btnNextLevel').textContent = `Gambar ${lvlNum + 1} ➡️`;
    paudAudio.speak(promptStr);

    const arena = document.getElementById('stageArena');
    arena.innerHTML = '';

    const workspace = document.createElement('div');
    workspace.className = 'svg-puzzle-workspace';

    const boardCard = document.createElement('div');
    boardCard.className = 'svg-board-card';
    boardCard.innerHTML = `
      <div style="font-weight:900; color:#6E4224; font-size:1rem;">🖼️ Papan Gambar — ${animal.name}</div>
      <div id="svg-puzzle-board" class="svg-puzzle-board wood-frame"></div>
    `;

    const trayCard = document.createElement('div');
    trayCard.className = 'svg-tray-card';
    trayCard.innerHTML = `
      <div style="width:100%; display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <span style="font-weight:800; font-size:0.9rem; color:#475569;">Sentuh atau geser potongan:</span>
        <button id="btnShowSvgHint" class="chunky-btn orange small">💡 Lihat Gambar Utuh</button>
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
      .map(p => `<clipPath id="v10-clip-${p.id}"><polygon points="${p.points}" /></clipPath>`)
      .join('');

    const slotsHtml = cutDef.pieces
      .map(p => `
        <g id="v10-slot-${p.id}" class="drop-half" data-piece="${p.id}">
          <polygon points="${p.points}" fill="transparent" />
          <g id="v10-placed-${p.id}" clip-path="url(#v10-clip-${p.id})" opacity="0">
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
        <g opacity="${levelData.guideOpacity}">${animal.svg}</g>
        ${slotsHtml}
        ${linesHtml}
      </svg>
    `;

    cutDef.pieces.forEach(p => {
      const slotEl = document.getElementById(`v10-slot-${p.id}`);
      slotEl.onclick = () => {
        if (this.svgPlacedMap[p.id]) return;
        const targetPid = this.svgSelectedPieceId || p.id;
        if (targetPid === p.id) {
          this.attemptPlaceSvgPiece(p.id, levelData);
        } else {
          paudAudio.playPop();
        }
      };
    });

    const trayEl = document.getElementById('svg-puzzle-tray');
    const shuffledPieces = this.shuffleArray(cutDef.pieces);

    shuffledPieces.forEach((pDef, orderIdx) => {
      const pieceDiv = document.createElement('div');
      pieceDiv.className = `svg-piece-slot ${cutDef.sizeClass}`;
      pieceDiv.id = `v10-tray-${pDef.id}`;

      const uid = `v10-tray-clip-${lvlNum}-${pDef.id}-${orderIdx}`;
      const rotDeg = this.svgPieceRotations[pDef.id];

      pieceDiv.innerHTML = `
        <svg viewBox="0 0 300 300" style="transform: rotate(${rotDeg}deg);">
          <defs><clipPath id="${uid}"><polygon points="${pDef.points}" /></clipPath></defs>
          <g clip-path="url(#${uid})">${animal.svg}</g>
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
          pieceDiv.querySelector('svg').style.transform = `rotate(${this.svgPieceRotations[pDef.id]}deg)`;
        });
      }

      this.setupSvgPieceDrag(pieceDiv, pDef.id, levelData, boardEl);
      trayEl.appendChild(pieceDiv);
    });

    this.renderSvgPuzzleBottomBar(lvlNum);
  }

  renderSvgPuzzleBottomBar(lvlNum) {
    const bar = document.getElementById('bottomQuickBar');
    const btnNext = document.getElementById('btnBottomNext');
    const dotsBox = document.getElementById('bottomDotsContainer');

    bar.style.display = 'flex';
    btnNext.textContent = `Lanjut ke Gambar ${lvlNum + 1} ➡️`;
    dotsBox.innerHTML = '';

    const maxVisible = Math.max(15, this.state.svgHighestLevel + 4, lvlNum + 4);
    const startLvl = Math.max(1, lvlNum - 6);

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
      const margin = 40;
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
      paudAudio.playPop();
      paudAudio.speak('Ayo putar dulu potongannya supaya tegak ya!');
      return;
    }

    this.svgPlacedMap[pid] = true;
    this.svgSelectedPieceId = null;
    paudAudio.playSnap();

    const placedArt = document.getElementById(`v10-placed-${pid}`);
    if (placedArt) placedArt.setAttribute('opacity', '1');

    const trayPiece = document.getElementById(`v10-tray-${pid}`);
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
      const winMsg = `Hebat sekali! Gambar ${animal.name} sudah tersusun rapi!`;
      document.getElementById('celebrationToast').textContent = `🎉 ${winMsg} (+1 ⭐)`;
      setTimeout(() => paudAudio.speak(winMsg, 0.95), 300);
    }
  }

  // =========================================================
  // 10. MURATTAL JUZ 30 & AL-FATIHAH
  // =========================================================
  async getSurahAyatData(surah) {
    if (surah.ayat && surah.ayat.length === surah.ayatCount) return surah.ayat;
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
        arti: `Ayat ke-${i} (${surah.name}) — Sentuh tombol dengar untuk memutar murattal.`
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
        <button id="btnMarkHafal" class="chunky-btn purple">⭐ Tandai Sudah Didengar (+1 Bintang)</button>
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
    if (this.currentWorldKey !== 'juz30' || this.currentItemIdx !== idx) return;
    loadingBox.remove();

    const list = document.createElement('div');
    list.className = 'ayat-list';

    ayatData.forEach((ay, aIdx) => {
      const card = document.createElement('div');
      card.className = 'ayat-card';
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
          <button class="chunky-btn teal" id="btn-ayat-${aIdx}">🔊 Dengar Ayat ${ay.num}</button>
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
    document.getElementById('btnMarkHafal').onclick = () => {
      this.markExplored('juz30', surah.surahNumber);
      paudAudio.playSuccess();
      this.launchConfetti();
      const msg = `MasyaAllah! Ananda sudah menyimak ${surah.name}!`;
      document.getElementById('celebrationToast').textContent = `🎉 ${msg} (+1 ⭐)`;
      setTimeout(() => paudAudio.speak(msg, 0.95), 300);
    };
  }

  highlightAyat(aIdx) {
    document.querySelectorAll('.ayat-card').forEach((el, i) => {
      const active = i === aIdx;
      el.classList.toggle('playing', active);
      if (active) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
          'ℹ️ Mode offline aktif: memutar pelafalan perangkat.';
      }
    );
  }

  renderParentSummary() {
    const container = document.getElementById('parentSummaryGrid');
    container.innerHTML = '';

    this.getAllWorldDefinitions().forEach(w => {
      const box = document.createElement('div');
      box.className = 'parent-item';
      box.innerHTML = `
        <strong>${w.title}</strong>
        <div style="font-size:0.88rem; color:#475569; margin:4px 0;">Telah dijelajahi: ${w.totalLabel}</div>
      `;
      container.appendChild(box);
    });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const app = new TumbuhPaudApp();
  app.init();
});
