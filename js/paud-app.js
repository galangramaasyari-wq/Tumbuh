class TumbuhPaudApp {
  constructor() {
    this.storageKey = 'tumbuh_paud_edu_v7_progress';
    this.state = this.loadState();
    this.currentWorldKey = null;
    this.currentLevelIdx = 0;
    this.tapCount = 0;
    this.seqProgress = [];
    this.puzzleState = [];
    this.selectedPieceIdx = null;
    this.isAutoPlaySurah = false;
  }

  loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(this.storageKey));
      if (saved && typeof saved === 'object') {
        return {
          stars: saved.stars || 0,
          completed: saved.completed || {},
          ayatMemorized: saved.ayatMemorized || {}
        };
      }
    } catch (e) {}
    return { stars: 0, completed: {}, ayatMemorized: {} };
  }

  saveState() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.state));
    this.updateHud();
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

    document.getElementById('btnParentGuide').onclick = () => {
      this.renderParentSummary();
      document.getElementById('parentModal').classList.add('open');
    };

    document.getElementById('btnCloseParent').onclick = () => {
      document.getElementById('parentModal').classList.remove('open');
    };

    document.getElementById('btnResetProgress').onclick = () => {
      if (confirm('Atur ulang semua bintang dan capaian belajar dari awal?')) {
        this.state = { stars: 0, completed: {}, ayatMemorized: {} };
        this.saveState();
        this.renderParentSummary();
        this.renderHub();
      }
    };

    document.getElementById('btnSpeakPrompt').onclick = () => {
      const world = PAUD_CURRICULUM[this.currentWorldKey];
      if (!world || world.isQuran) return;
      const lvl = world.levels[this.currentLevelIdx];
      paudAudio.speak(lvl.prompt);
    };

    document.getElementById('btnNextLevel').onclick = () => {
      paudAudio.stopAll();
      this.isAutoPlaySurah = false;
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
  }

  updateHud() {
    document.getElementById('starCount').textContent = this.state.stars;
  }

  showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    document.getElementById('btnBackHub').style.display = id === 'stageScreen' ? 'inline-flex' : 'none';
  }

  getWorldCompletedCount(worldKey) {
    const prefix = `${worldKey}_`;
    return Object.keys(this.state.completed).filter(k => k.startsWith(prefix)).length;
  }

  renderHub() {
    const grid = document.getElementById('worldGrid');
    grid.innerHTML = '';

    Object.entries(PAUD_CURRICULUM).forEach(([key, world]) => {
      const done = this.getWorldCompletedCount(key);
      const total = world.isQuran ? world.surahs.length : world.levels.length;
      const labelUnit = world.isQuran ? 'Surat' : 'Level';
      const card = document.createElement('div');
      card.className = 'world-card';
      card.innerHTML = `
        <span class="progress-pill">${done}/${total} ${labelUnit}</span>
        <span class="world-emoji">${world.emoji}</span>
        <div class="world-title">${world.title}</div>
        <div class="world-desc">${world.desc}</div>
        <button class="chunky-btn ${world.btnColor}">${world.isQuran ? 'Buka Murattal' : 'Mulai Bermain'}</button>
      `;
      card.onclick = () => this.openWorld(key);
      grid.appendChild(card);
    });
  }

  openWorld(worldKey) {
    this.currentWorldKey = worldKey;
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
    const world = PAUD_CURRICULUM[this.currentWorldKey];
    const strip = document.getElementById('levelStrip');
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

    if (this.currentWorldKey === 'warna') {
      this.renderWarnaStage(arena, lvl);
    } else if (this.currentWorldKey === 'bentuk') {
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

  renderWarnaStage(arena, lvl) {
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
          const world = PAUD_CURRICULUM[this.currentWorldKey];
          if (this.currentLevelIdx < world.levels.length - 1) {
            this.currentLevelIdx++;
            this.loadStage();
          }
        }, 1200);
      };
      actionRow.appendChild(nextIntroBtn);

      arena.appendChild(actionRow);
      return;
    }

    this.renderOptionsRow(arena, lvl.options, lvl.answer);
  }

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

    const row = document.createElement('div');
    row.className = 'options-row';

    lvl.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'answer-tile';
      btn.textContent = opt;
      btn.onclick = () => {
        if (opt === lvl.answer) {
          btn.classList.add('correct');
          this.handleWin(`Hebat! Jawabannya tepat: ${opt}!`);
        } else {
          btn.classList.add('wrong');
          paudAudio.playGentleTryAgain();
          paudAudio.speak('Coba perhatikan bentuk dan tanda bacanya lagi ya!');
        }
      };
      row.appendChild(btn);
    });

    arena.appendChild(row);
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
    this.activeAyatIdx = aIdx;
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
    document.getElementById('celebrationToast').textContent = `🎉 ${message} (+1 ⭐)`;
    setTimeout(() => paudAudio.speak(message, 1.0), 320);
  }

  renderParentSummary() {
    const container = document.getElementById('parentSummaryGrid');
    container.innerHTML = '';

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
