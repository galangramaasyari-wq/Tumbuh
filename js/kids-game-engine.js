class KidsEduEngine {
  constructor() {
    this.state = this.loadState() || {
      stars: 0,
      streak: 0,
      unlockedStickers: [],
      playedModes: [],
      completedLevels: {}
    };

    if (!this.state.completedLevels) this.state.completedLevels = {};
    if (typeof this.state.streak !== 'number') this.state.streak = 0;

    this.selectedAge = 'all';
    this.currentMode = null;
    this.activeLevels = [];
    this.levelIndex = 0;
    this.userSequence = [];
    this.tappedCount = 0;
    this.levelAnswered = false;
    this.dailyTarget = null;

    this.els = {
      starCount: document.getElementById('star-count'),
      streakCount: document.getElementById('streak-count'),
      btnAudio: document.getElementById('btn-audio'),
      btnStickers: document.getElementById('btn-stickers'),
      btnParent: document.getElementById('btn-parent'),
      btnHome: document.getElementById('btn-home'),
      homeScreen: document.getElementById('home-screen'),
      gameScreen: document.getElementById('game-screen'),
      modeGrid: document.getElementById('mode-grid'),
      ageFilterBar: document.getElementById('age-filter-bar'),
      dailyMissionText: document.getElementById('daily-mission-text'),
      btnStartDaily: document.getElementById('btn-start-daily'),
      stageBadge: document.getElementById('stage-badge'),
      stageAgeTag: document.getElementById('stage-age-tag'),
      levelProgress: document.getElementById('level-progress'),
      levelMapStrip: document.getElementById('level-map-strip'),
      promptText: document.getElementById('prompt-text'),
      btnSpeak: document.getElementById('btn-speak'),
      btnSlowSpeak: document.getElementById('btn-slow-speak'),
      arena: document.getElementById('interactive-arena'),
      funFactBox: document.getElementById('fun-fact-box'),
      feedback: document.getElementById('celebration-toast'),
      stickerModal: document.getElementById('sticker-modal'),
      stickerGrid: document.getElementById('sticker-grid'),
      btnCloseStickers: document.getElementById('btn-close-stickers'),
      parentModal: document.getElementById('parent-modal'),
      parentStatsGrid: document.getElementById('parent-stats-grid'),
      btnCloseParent: document.getElementById('btn-close-parent'),
      btnResetProgress: document.getElementById('btn-reset-progress')
    };

    this.pickDailyMission();
    this.renderHomeCards();
    this.bindEvents();
    this.updateHUD();
  }

  saveState() {
    localStorage.setItem('tumbuh_kids_edu_save_v3', JSON.stringify(this.state));
  }

  loadState() {
    try {
      return JSON.parse(localStorage.getItem('tumbuh_kids_edu_save_v3'));
    } catch {
      return null;
    }
  }

  pickDailyMission() {
    const modeKeys = Object.keys(EDU_CURRICULUM);
    const uncompleted = [];
    modeKeys.forEach(mKey => {
      EDU_CURRICULUM[mKey].levels.forEach((lvl, idx) => {
        if (!this.state.completedLevels[`${mKey}_${idx}`]) {
          uncompleted.push({ modeKey: mKey, levelIdx: idx, title: EDU_CURRICULUM[mKey].title });
        }
      });
    });

    if (uncompleted.length > 0) {
      this.dailyTarget = uncompleted[Math.floor(Math.random() * uncompleted.length)];
      this.els.dailyMissionText.textContent = `${this.dailyTarget.title} — Level ${this.dailyTarget.levelIdx + 1}`;
    } else {
      this.dailyTarget = { modeKey: 'counting', levelIdx: 0, title: 'Matematika & Berhitung' };
      this.els.dailyMissionText.textContent = `Semua 120 level tuntas! Ulangi tantangan favoritmu!`;
    }
  }

  getFilteredLevels(modeKey) {
    const allLevels = EDU_CURRICULUM[modeKey].levels.map((lvl, idx) => ({
      ...lvl,
      originalIndex: idx
    }));
    if (this.selectedAge === 'all') return allLevels;
    return allLevels.filter(lvl => lvl.ageGroup === this.selectedAge);
  }

  renderHomeCards() {
    this.els.modeGrid.innerHTML = '';
    Object.keys(EDU_CURRICULUM).forEach(modeKey => {
      const mod = EDU_CURRICULUM[modeKey];
      const filteredLevels = this.getFilteredLevels(modeKey);
      const completedCount = filteredLevels.filter(
        lvl => this.state.completedLevels[`${modeKey}_${lvl.originalIndex}`]
      ).length;

      const card = document.createElement('div');
      card.className = 'mode-card';
      card.innerHTML = `
        <span class="mode-progress-pill">${completedCount}/${filteredLevels.length} Selesai</span>
        <div>
          <span class="mode-emoji">${mod.emoji}</span>
          <div class="mode-title">${mod.title}</div>
          <div class="mode-desc">${mod.desc}</div>
        </div>
        <button class="chunky-btn ${mod.colorClass}">Mainkan (${filteredLevels.length} Level) ▶</button>
      `;
      card.addEventListener('click', () => this.startMode(modeKey, 0));
      this.els.modeGrid.appendChild(card);
    });
  }

  bindEvents() {
    this.els.ageFilterBar.querySelectorAll('.age-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        kidsAudio.playPop();
        this.els.ageFilterBar.querySelectorAll('.age-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        this.selectedAge = pill.dataset.age;
        this.renderHomeCards();
      });
    });

    this.els.btnStartDaily.addEventListener('click', () => {
      if (!this.dailyTarget) return;
      this.selectedAge = 'all';
      this.els.ageFilterBar.querySelectorAll('.age-pill').forEach(p => {
        p.classList.toggle('active', p.dataset.age === 'all');
      });
      this.startMode(this.dailyTarget.modeKey, this.dailyTarget.levelIdx);
    });

    this.els.btnHome.addEventListener('click', () => {
      kidsAudio.playPop();
      this.showHome();
    });

    this.els.btnSpeak.addEventListener('click', () => {
      kidsAudio.speak(this.els.promptText.textContent, 0.95);
    });

    this.els.btnSlowSpeak.addEventListener('click', () => {
      kidsAudio.speak(this.els.promptText.textContent, 0.72);
    });

    this.els.btnAudio.addEventListener('click', () => {
      kidsAudio.soundEnabled = !kidsAudio.soundEnabled;
      this.els.btnAudio.textContent = kidsAudio.soundEnabled ? '🔊 Suara' : '🔇 Bisu';
    });

    this.els.btnStickers.addEventListener('click', () => this.openStickerBook());
    this.els.btnCloseStickers.addEventListener('click', () => {
      this.els.stickerModal.classList.remove('open');
    });

    this.els.btnParent.addEventListener('click', () => this.openParentDashboard());
    this.els.btnCloseParent.addEventListener('click', () => {
      this.els.parentModal.classList.remove('open');
    });

    this.els.btnResetProgress.addEventListener('click', () => {
      if (confirm('Apakah Ayah/Bunda yakin ingin mengulang bintang dan progres belajar dari awal?')) {
        this.state = {
          stars: 0,
          streak: 0,
          unlockedStickers: [],
          playedModes: [],
          completedLevels: {}
        };
        this.saveState();
        this.updateHUD();
        this.pickDailyMission();
        this.renderHomeCards();
        this.openParentDashboard();
      }
    });
  }

  updateHUD() {
    this.els.starCount.textContent = this.state.stars;
    this.els.streakCount.textContent = this.state.streak;
    if (this.state.stars >= 20) this.unlockSticker('bintang_20');
    if (this.state.stars >= 60) this.unlockSticker('bintang_60');
    if (this.state.stars >= 120) this.unlockSticker('bintang_120');

    // Check per-world completion sticker
    Object.keys(EDU_CURRICULUM).forEach(mKey => {
      const mod = EDU_CURRICULUM[mKey];
      const allDone = mod.levels.every((_, idx) => this.state.completedLevels[`${mKey}_${idx}`]);
      if (allDone) this.unlockSticker(mod.stickerId);
    });
  }

  unlockSticker(stickerId) {
    if (stickerId && !this.state.unlockedStickers.includes(stickerId)) {
      this.state.unlockedStickers.push(stickerId);
      this.saveState();
    }
  }

  openStickerBook() {
    kidsAudio.playPop();
    this.els.stickerGrid.innerHTML = '';
    STICKER_CATALOG.forEach(st => {
      const isUnlocked = this.state.unlockedStickers.includes(st.id);
      const div = document.createElement('div');
      div.className = 'sticker-slot' + (isUnlocked ? ' unlocked' : '');
      div.innerHTML = `
        <span>${isUnlocked ? st.icon : '❓'}</span>
        <strong>${st.name}</strong>
        <div style="font-size:0.75rem; color:#64748b; margin-top:2px;">${st.desc}</div>
      `;
      this.els.stickerGrid.appendChild(div);
    });
    this.els.stickerModal.classList.add('open');
  }

  openParentDashboard() {
    kidsAudio.playPop();
    this.els.parentStatsGrid.innerHTML = '';
    Object.keys(EDU_CURRICULUM).forEach(modeKey => {
      const mod = EDU_CURRICULUM[modeKey];
      const total = mod.levels.length;
      const done = mod.levels.filter((_, idx) => this.state.completedLevels[`${modeKey}_${idx}`]).length;
      const pct = Math.round((done / total) * 100);

      const card = document.createElement('div');
      card.className = 'parent-stat-item';
      card.innerHTML = `
        <div style="font-weight:900; font-size:0.95rem;">${mod.emoji} ${mod.title}</div>
        <div style="font-size:0.82rem; color:#475569; margin-top:2px;">Tuntas: <strong>${done} / ${total}</strong> (${pct}%)</div>
        <div class="progress-bar-track">
          <div class="progress-bar-fill" style="width:${pct}%"></div>
        </div>
      `;
      this.els.parentStatsGrid.appendChild(card);
    });
    this.els.parentModal.classList.add('open');
  }

  showHome() {
    this.els.gameScreen.classList.remove('active');
    this.els.homeScreen.classList.add('active');
    this.els.btnHome.style.display = 'none';
    this.pickDailyMission();
    this.renderHomeCards();
  }

  startMode(modeKey, startIdx = 0) {
    kidsAudio.playPop();
    this.currentMode = modeKey;
    this.activeLevels = this.getFilteredLevels(modeKey);
    this.levelIndex = Math.min(startIdx, this.activeLevels.length - 1);

    if (!this.state.playedModes.includes(modeKey)) {
      this.state.playedModes.push(modeKey);
      this.saveState();
      this.updateHUD();
    }

    this.els.homeScreen.classList.remove('active');
    this.els.gameScreen.classList.add('active');
    this.els.btnHome.style.display = 'inline-flex';
    this.renderLevel();
  }

  renderLevelMapStrip() {
    this.els.levelMapStrip.innerHTML = '';
    this.activeLevels.forEach((lvl, idx) => {
      const dot = document.createElement('button');
      dot.className = 'lvl-dot';
      const isDone = this.state.completedLevels[`${this.currentMode}_${lvl.originalIndex}`];
      if (isDone) dot.classList.add('done');
      if (idx === this.levelIndex) dot.classList.add('current');
      dot.textContent = idx + 1;
      dot.title = `Level ${idx + 1} (Usia ${lvl.ageGroup} Thn)`;
      dot.addEventListener('click', () => {
        kidsAudio.playPop();
        this.levelIndex = idx;
        this.renderLevel();
      });
      this.els.levelMapStrip.appendChild(dot);
    });
  }

  renderLevel() {
    this.levelAnswered = false;
    const moduleData = EDU_CURRICULUM[this.currentMode];
    const level = this.activeLevels[this.levelIndex];

    this.els.stageBadge.textContent = moduleData.badge;
    this.els.stageAgeTag.textContent = `Usia ${level.ageGroup} Thn`;
    this.els.levelProgress.textContent = `Level ${this.levelIndex + 1} / ${this.activeLevels.length}`;
    this.els.promptText.textContent = level.prompt;
    this.els.feedback.textContent = '';
    this.els.funFactBox.classList.remove('visible');
    this.els.funFactBox.textContent = '';
    this.els.arena.innerHTML = '';

    this.renderLevelMapStrip();
    kidsAudio.speak(level.prompt, 0.95);

    if (level.type === 'count') {
      this.renderCountingLevel(level);
    } else if (level.type === 'sequence') {
      this.renderSequenceLevel(level);
    } else if (level.type === 'match') {
      this.renderMatchLevel(level);
    } else {
      this.renderChoiceLevel(level);
    }
  }

  renderCountingLevel(level) {
    this.tappedCount = 0;
    const hintBar = document.createElement('div');
    hintBar.className = 'tap-hint-bar';
    hintBar.textContent = `👆 Sentuh gambar untuk menghitung: 0 / ${level.count}`;

    const objRow = document.createElement('div');
    objRow.className = 'objects-display';

    for (let i = 1; i <= level.count; i++) {
      const span = document.createElement('span');
      span.className = 'count-item';
      span.textContent = level.itemEmoji;
      span.addEventListener('click', () => {
        if (!span.classList.contains('tapped')) {
          span.classList.add('tapped');
          this.tappedCount++;
          const badge = document.createElement('span');
          badge.className = 'tap-number-badge';
          badge.textContent = this.tappedCount;
          span.appendChild(badge);
          hintBar.textContent = `👆 Terhitung: ${this.tappedCount} benda! Pilih angkanya di bawah:`;
          kidsAudio.playPop();
          kidsAudio.speak(String(this.tappedCount), 1.0);
        }
      });
      objRow.appendChild(span);
    }

    const optRow = document.createElement('div');
    optRow.className = 'options-row';
    level.options.forEach(num => {
      const btn = document.createElement('button');
      btn.className = 'answer-tile';
      btn.textContent = num;
      btn.addEventListener('click', () => {
        if (this.levelAnswered) return;
        if (num === level.answer) {
          btn.classList.add('correct');
          this.handleLevelWin(level);
        } else {
          btn.classList.add('wrong');
          this.state.streak = 0;
          this.updateHUD();
          kidsAudio.playGentleTryAgain();
          this.els.feedback.textContent = 'Coba sentuh dan hitung lagi satu per satu ya! 😊';
          kidsAudio.speak('Coba hitung lagi pelan-pelan ya', 0.95);
        }
      });
      optRow.appendChild(btn);
    });

    this.els.arena.appendChild(hintBar);
    this.els.arena.appendChild(objRow);
    this.els.arena.appendChild(optRow);
  }

  renderChoiceLevel(level) {
    if (level.visual) {
      const visualBanner = document.createElement('div');
      visualBanner.style.fontSize = '1.95rem';
      visualBanner.style.fontWeight = '900';
      visualBanner.style.textAlign = 'center';
      visualBanner.style.background = '#ffffff';
      visualBanner.style.padding = '10px 20px';
      visualBanner.style.borderRadius = '18px';
      visualBanner.style.border = '3px solid #dbeafe';
      visualBanner.textContent = level.visual;
      this.els.arena.appendChild(visualBanner);
    }

    const optRow = document.createElement('div');
    optRow.className = 'options-row';

    level.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'answer-tile';
      btn.style.fontSize = '1.05rem';
      btn.textContent = opt.label;
      btn.addEventListener('click', () => {
        if (this.levelAnswered) return;
        if (opt.value === level.answer) {
          btn.classList.add('correct');
          this.handleLevelWin(level);
        } else {
          btn.classList.add('wrong');
          this.state.streak = 0;
          this.updateHUD();
          kidsAudio.playGentleTryAgain();
          this.els.feedback.textContent = 'Hmm, belum tepat. Dengarkan petunjuknya dan coba pilih jawaban lain! 🌟';
          kidsAudio.speak('Belum tepat, coba pilih jawaban lainnya', 0.95);
        }
      });
      optRow.appendChild(btn);
    });

    this.els.arena.appendChild(optRow);
  }

  renderSequenceLevel(level) {
    this.userSequence = level.preset ? [...level.preset] : [];

    const seqBox = document.createElement('div');
    seqBox.className = 'sequence-slots';

    const updateSeqView = () => {
      seqBox.innerHTML = '';
      if (this.userSequence.length === 0) {
        seqBox.innerHTML = '<span style="color:#64748b; font-weight:700;">Klik kartu di bawah sesuai urutan...</span>';
      } else {
        this.userSequence.forEach((step, i) => {
          const badge = document.createElement('div');
          badge.className = 'seq-step';
          badge.textContent = `${i + 1}. ${step}`;
          seqBox.appendChild(badge);
        });
      }
    };

    updateSeqView();

    const optRow = document.createElement('div');
    optRow.className = 'options-row';

    level.choices.forEach(choiceText => {
      const btn = document.createElement('button');
      btn.className = 'answer-tile';
      btn.style.fontSize = '1.05rem';
      btn.textContent = choiceText;
      btn.addEventListener('click', () => {
        if (this.levelAnswered) return;
        kidsAudio.playPop();
        const nextExpected = level.targetSequence[this.userSequence.length];
        if (choiceText === nextExpected) {
          this.userSequence.push(choiceText);
          updateSeqView();
          kidsAudio.speak(choiceText, 1.0);
          if (this.userSequence.length === level.targetSequence.length) {
            this.handleLevelWin(level);
          }
        } else {
          this.state.streak = 0;
          this.updateHUD();
          kidsAudio.playGentleTryAgain();
          this.els.feedback.textContent = 'Urutan langkahnya belum pas, coba pilih kartu yang lain ya! 💡';
          kidsAudio.speak('Urutan langkahnya belum pas, coba langkah yang lain ya', 0.95);
        }
      });
      optRow.appendChild(btn);
    });

    this.els.arena.appendChild(seqBox);
    this.els.arena.appendChild(optRow);
  }

  renderMatchLevel(level) {
    let selectedLeftIdx = null;
    let selectedRightIdx = null;
    let matchedCount = 0;

    const leftItems = level.pairs.map((p, idx) => ({ text: p.left, pairId: idx }));
    const rightItems = level.pairs
      .map((p, idx) => ({ text: p.right, pairId: idx }))
      .sort(() => Math.random() - 0.5);

    const matchArena = document.createElement('div');
    matchArena.className = 'match-arena';

    const leftCol = document.createElement('div');
    leftCol.className = 'match-col';
    const rightCol = document.createElement('div');
    rightCol.className = 'match-col';

    const leftBtns = [];
    const rightBtns = [];

    const checkPair = () => {
      if (selectedLeftIdx === null || selectedRightIdx === null) return;
      const lBtn = leftBtns[selectedLeftIdx];
      const rBtn = rightBtns[selectedRightIdx];
      const lPair = Number(lBtn.dataset.pairId);
      const rPair = Number(rBtn.dataset.pairId);

      if (lPair === rPair) {
        lBtn.classList.remove('selected');
        rBtn.classList.remove('selected');
        lBtn.classList.add('matched');
        rBtn.classList.add('matched');
        kidsAudio.playPop();
        matchedCount++;
        selectedLeftIdx = null;
        selectedRightIdx = null;
        if (matchedCount === level.pairs.length) {
          this.handleLevelWin(level);
        }
      } else {
        this.state.streak = 0;
        this.updateHUD();
        kidsAudio.playGentleTryAgain();
        this.els.feedback.textContent = 'Pasangannya belum cocok, coba pasangkan lagi ya! 🔄';
        setTimeout(() => {
          lBtn.classList.remove('selected');
          rBtn.classList.remove('selected');
        }, 350);
        selectedLeftIdx = null;
        selectedRightIdx = null;
      }
    };

    leftItems.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.className = 'match-card';
      btn.textContent = item.text;
      btn.dataset.pairId = item.pairId;
      btn.addEventListener('click', () => {
        if (this.levelAnswered || btn.classList.contains('matched')) return;
        kidsAudio.playPop();
        leftBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedLeftIdx = idx;
        checkPair();
      });
      leftBtns.push(btn);
      leftCol.appendChild(btn);
    });

    rightItems.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.className = 'match-card';
      btn.textContent = item.text;
      btn.dataset.pairId = item.pairId;
      btn.addEventListener('click', () => {
        if (this.levelAnswered || btn.classList.contains('matched')) return;
        kidsAudio.playPop();
        rightBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedRightIdx = idx;
        checkPair();
      });
      rightBtns.push(btn);
      rightCol.appendChild(btn);
    });

    matchArena.appendChild(leftCol);
    matchArena.appendChild(rightCol);
    this.els.arena.appendChild(matchArena);
  }

  handleLevelWin(level) {
    this.levelAnswered = true;
    kidsAudio.playSuccess();
    const spokenText = level.funFact ? `${level.successMsg} Tahukah kamu? ${level.funFact}` : level.successMsg;
    kidsAudio.speak(spokenText, 0.95);

    const key = `${this.currentMode}_${level.originalIndex}`;
    const isFirstTime = !this.state.completedLevels[key];

    if (isFirstTime) {
      this.state.stars += 1;
      this.state.completedLevels[key] = true;
      this.els.feedback.textContent = `🎉 ${level.successMsg} (+1 ⭐)`;
    } else {
      this.els.feedback.textContent = `🎉 ${level.successMsg} (Latihan Ulang ✓)`;
    }

    this.state.streak += 1;
    this.saveState();
    this.updateHUD();
    this.renderLevelMapStrip();

    if (level.funFact) {
      this.els.funFactBox.innerHTML = `💡 <strong>Tahukah Kamu?</strong> ${level.funFact}`;
      this.els.funFactBox.classList.add('visible');
    }

    const nextBtn = document.createElement('button');
    nextBtn.className = 'chunky-btn green';
    nextBtn.style.marginTop = '6px';
    const hasNext = this.levelIndex + 1 < this.activeLevels.length;
    nextBtn.textContent = hasNext ? 'Level Berikutnya ➔' : 'Selesaikan Dunia Ini 🏆';

    nextBtn.addEventListener('click', () => {
      if (hasNext) {
        this.levelIndex++;
        this.renderLevel();
      } else {
        const moduleData = EDU_CURRICULUM[this.currentMode];
        this.els.funFactBox.classList.remove('visible');
        this.els.feedback.textContent = '';
        this.els.arena.innerHTML = `
          <div style="text-align:center;">
            <div style="font-size:3.5rem;">🏆🌟🎉</div>
            <h2 style="color:#218c74; margin:8px 0;">Selamat! Kamu Menuntaskan ${moduleData.title}!</h2>
            <p style="color:#5f7387; margin-bottom:16px;">Cek Buku Stikermu untuk melihat penghargaan yang terbuka!</p>
            <button class="chunky-btn green" id="btn-finish-home">Pilih Dunia Belajar Lain ➔</button>
          </div>
        `;
        document.getElementById('btn-finish-home').addEventListener('click', () => this.showHome());
      }
    });

    this.els.arena.appendChild(nextBtn);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new KidsEduEngine();
});
