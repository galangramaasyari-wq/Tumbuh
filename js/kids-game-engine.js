class KidsEduEngine {
  constructor() {
    this.state = this.loadState() || {
      stars: 0,
      unlockedStickers: [],
      playedModes: []
    };

    this.currentMode = null;
    this.levelIndex = 0;
    this.userSequence = [];
    this.tappedCount = 0;

    this.els = {
      starCount: document.getElementById('star-count'),
      btnAudio: document.getElementById('btn-audio'),
      btnStickers: document.getElementById('btn-stickers'),
      btnHome: document.getElementById('btn-home'),
      homeScreen: document.getElementById('home-screen'),
      gameScreen: document.getElementById('game-screen'),
      stageBadge: document.getElementById('stage-badge'),
      levelProgress: document.getElementById('level-progress'),
      promptText: document.getElementById('prompt-text'),
      btnSpeak: document.getElementById('btn-speak'),
      arena: document.getElementById('interactive-arena'),
      feedback: document.getElementById('celebration-toast'),
      stickerModal: document.getElementById('sticker-modal'),
      stickerGrid: document.getElementById('sticker-grid'),
      btnCloseStickers: document.getElementById('btn-close-stickers')
    };

    this.bindEvents();
    this.updateHUD();
  }

  saveState() {
    localStorage.setItem('tumbuh_kids_edu_save', JSON.stringify(this.state));
  }

  loadState() {
    try {
      return JSON.parse(localStorage.getItem('tumbuh_kids_edu_save'));
    } catch {
      return null;
    }
  }

  bindEvents() {
    document.querySelectorAll('.mode-card').forEach(card => {
      card.addEventListener('click', () => {
        const mode = card.dataset.mode;
        this.startMode(mode);
      });
    });

    this.els.btnHome.addEventListener('click', () => {
      kidsAudio.playPop();
      this.showHome();
    });

    this.els.btnSpeak.addEventListener('click', () => {
      kidsAudio.speak(this.els.promptText.textContent);
    });

    this.els.btnAudio.addEventListener('click', () => {
      kidsAudio.soundEnabled = !kidsAudio.soundEnabled;
      this.els.btnAudio.textContent = kidsAudio.soundEnabled ? '🔊 Suara' : '🔇 Bisu';
    });

    this.els.btnStickers.addEventListener('click', () => this.openStickerBook());
    this.els.btnCloseStickers.addEventListener('click', () => {
      this.els.stickerModal.classList.remove('open');
    });
  }

  updateHUD() {
    this.els.starCount.textContent = this.state.stars;
    if (this.state.stars >= 5) this.unlockSticker('bintang_5');
    if (this.state.stars >= 10) this.unlockSticker('bintang_10');
    if (this.state.playedModes.length >= 3) this.unlockSticker('penjelajah');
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

  showHome() {
    this.els.gameScreen.classList.remove('active');
    this.els.homeScreen.classList.add('active');
    this.els.btnHome.style.display = 'none';
  }

  startMode(modeKey) {
    kidsAudio.playPop();
    this.currentMode = modeKey;
    this.levelIndex = 0;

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

  renderLevel() {
    const moduleData = EDU_CURRICULUM[this.currentMode];
    const level = moduleData.levels[this.levelIndex];

    this.els.stageBadge.textContent = moduleData.badge;
    this.els.levelProgress.textContent = `Tantangan ${this.levelIndex + 1} dari ${moduleData.levels.length}`;
    this.els.promptText.textContent = level.prompt;
    this.els.feedback.textContent = '';
    this.els.arena.innerHTML = '';

    kidsAudio.speak(level.prompt);

    if (this.currentMode === 'counting') {
      this.renderCountingLevel(level);
    } else if (this.currentMode === 'nature_story') {
      this.renderScienceLevel(level);
    } else if (this.currentMode === 'logic_sequence') {
      this.renderSequenceLevel(level);
    }
  }

  renderCountingLevel(level) {
    this.tappedCount = 0;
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
          kidsAudio.playPop();
          kidsAudio.speak(String(this.tappedCount));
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
        if (num === level.answer) {
          btn.classList.add('correct');
          this.handleLevelWin(level.successMsg);
        } else {
          btn.classList.add('wrong');
          kidsAudio.playGentleTryAgain();
          this.els.feedback.textContent = 'Coba hitung lagi pelan-pelan ya! 😊';
          kidsAudio.speak('Coba hitung lagi pelan-pelan ya');
        }
      });
      optRow.appendChild(btn);
    });

    this.els.arena.appendChild(objRow);
    this.els.arena.appendChild(optRow);
  }

  renderScienceLevel(level) {
    const visualBanner = document.createElement('div');
    visualBanner.style.fontSize = '2.4rem';
    visualBanner.style.fontWeight = '900';
    visualBanner.textContent = level.visual;

    const optRow = document.createElement('div');
    optRow.className = 'options-row';

    level.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'answer-tile';
      btn.style.fontSize = '1.05rem';
      btn.textContent = opt.label;
      btn.addEventListener('click', () => {
        if (opt.value === level.answer) {
          btn.classList.add('correct');
          this.handleLevelWin(level.successMsg);
        } else {
          btn.classList.add('wrong');
          kidsAudio.playGentleTryAgain();
          this.els.feedback.textContent = 'Hmm, belum tepat. Coba pilih jawaban lainnya! 🌟';
          kidsAudio.speak('Belum tepat, coba pilih jawaban lainnya');
        }
      });
      optRow.appendChild(btn);
    });

    this.els.arena.appendChild(visualBanner);
    this.els.arena.appendChild(optRow);
  }

  renderSequenceLevel(level) {
    this.userSequence = level.preset ? [...level.preset] : [];

    const seqBox = document.createElement('div');
    seqBox.className = 'sequence-slots';

    const updateSeqView = () => {
      seqBox.innerHTML = '';
      if (this.userSequence.length === 0) {
        seqBox.innerHTML = '<span style="color:#64748b; font-weight:700;">Klik kartu langkah di bawah untuk menyusun urutan...</span>';
      } else {
        this.userSequence.forEach(step => {
          const badge = document.createElement('div');
          badge.className = 'seq-step';
          badge.textContent = step;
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
        kidsAudio.playPop();
        const nextExpected = level.targetSequence[this.userSequence.length];
        if (choiceText === nextExpected) {
          this.userSequence.push(choiceText);
          updateSeqView();
          if (this.userSequence.length === level.targetSequence.length) {
            this.handleLevelWin(level.successMsg);
          }
        } else {
          kidsAudio.playGentleTryAgain();
          this.els.feedback.textContent = 'Urutan langkahnya belum pas, coba langkah yang lain ya! 💡';
          kidsAudio.speak('Urutan langkahnya belum pas, coba langkah yang lain ya');
        }
      });
      optRow.appendChild(btn);
    });

    this.els.arena.appendChild(seqBox);
    this.els.arena.appendChild(optRow);
  }

  handleLevelWin(msg) {
    kidsAudio.playSuccess();
    kidsAudio.speak(msg);
    this.els.feedback.textContent = `🎉 ${msg} (+1 ⭐)`;
    this.state.stars += 1;
    this.saveState();
    this.updateHUD();

    const moduleData = EDU_CURRICULUM[this.currentMode];
    setTimeout(() => {
      if (this.levelIndex + 1 < moduleData.levels.length) {
        this.levelIndex++;
        this.renderLevel();
      } else {
        this.unlockSticker(moduleData.stickerId);
        this.els.arena.innerHTML = `
          <div style="text-align:center;">
            <div style="font-size:3.5rem;">🏆🌟🎉</div>
            <h2 style="color:#218c74; margin:8px 0;">Selamat! Kamu Menyelesaikan ${moduleData.title}!</h2>
            <p style="color:#5f7387; margin-bottom:16px;">Stiker baru telah terbuka di Buku Stikermu!</p>
            <button class="chunky-btn green" id="btn-finish-home">Pilih Petualangan Lain ➔</button>
          </div>
        `;
        document.getElementById('btn-finish-home').addEventListener('click', () => this.showHome());
      }
    }, 1800);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new KidsEduEngine();
});
