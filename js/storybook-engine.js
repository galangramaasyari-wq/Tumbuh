class StorybookEngine {
  constructor() {
    this.state = this.loadState() || {
      currentScene: 'halaman_depan',
      inventory: [],
      collectedHotspots: [],
      selectedItem: null
    };

    this.els = {
      chapter: document.getElementById('chapter-title'),
      viewport: document.getElementById('scene-viewport'),
      artwork: document.getElementById('scene-artwork'),
      feedback: document.getElementById('floating-feedback'),
      narration: document.getElementById('narration-text'),
      choices: document.getElementById('choices-container'),
      inventory: document.getElementById('inventory-slots'),
      btnAudio: document.getElementById('btn-audio'),
      btnReset: document.getElementById('btn-reset')
    };

    this.bindEvents();
    this.render();
  }

  saveState() {
    localStorage.setItem('tumbuh_storybook_save', JSON.stringify(this.state));
  }

  loadState() {
    try {
      return JSON.parse(localStorage.getItem('tumbuh_storybook_save'));
    } catch {
      return null;
    }
  }

  resetGame() {
    sfx.playPageTurn();
    this.state = {
      currentScene: 'halaman_depan',
      inventory: [],
      collectedHotspots: [],
      selectedItem: null
    };
    this.saveState();
    this.render();
    this.showFeedback('Buku cerita dimulai kembali dari halaman pertama.');
  }

  bindEvents() {
    this.els.btnAudio.addEventListener('click', () => {
      sfx.enabled = !sfx.enabled;
      this.els.btnAudio.textContent = sfx.enabled ? '🔊' : '🔇';
    });

    this.els.btnReset.addEventListener('click', () => this.resetGame());
  }

  showFeedback(msg) {
    this.els.feedback.textContent = msg;
    this.els.feedback.classList.add('show');
    clearTimeout(this.feedbackTimer);
    this.feedbackTimer = setTimeout(() => {
      this.els.feedback.classList.remove('show');
    }, 2800);
  }

  handleHotspotClick(hs) {
    // 1. Jika pemain sedang memilih item dari tas dan hotspot membutuhkan item tersebut
    if (hs.requiresItem && this.state.selectedItem === hs.requiresItem) {
      sfx.playCollect();
      this.els.narration.textContent = hs.onUseItemText;
      this.state.inventory = this.state.inventory.filter(i => i.id !== hs.requiresItem);
      this.state.selectedItem = null;

      if (hs.nextSceneOnUse) {
        this.saveState();
        this.renderInventory();
        setTimeout(() => {
          this.goToScene(hs.nextSceneOnUse);
        }, 1400);
      }
      return;
    }

    // 2. Jika pemain memilih item yang salah
    if (this.state.selectedItem && hs.requiresItem !== this.state.selectedItem) {
      sfx.playClick();
      this.showFeedback('Benda itu sepertinya tidak cocok digunakan di sini.');
      return;
    }

    // 3. Jika hotspot memberikan item baru
    if (hs.giveItem) {
      if (!this.state.collectedHotspots.includes(hs.id)) {
        sfx.playCollect();
        this.state.collectedHotspots.push(hs.id);
        this.state.inventory.push(hs.giveItem);
        this.els.narration.textContent = hs.onClickText;
        this.showFeedback(`Mendapatkan: ${hs.giveItem.icon} ${hs.giveItem.name}`);
        this.saveState();
        this.renderInventory();
      } else {
        sfx.playClick();
        this.els.narration.textContent = hs.collectedText || hs.onClickText;
      }
      return;
    }

    // 4. Interaksi observasi biasa
    sfx.playClick();
    this.els.narration.textContent = hs.onClickText;
  }

  goToScene(sceneId) {
    sfx.playPageTurn();
    this.state.currentScene = sceneId;
    this.state.selectedItem = null;
    this.saveState();
    this.render();
  }

  renderInventory() {
    this.els.inventory.innerHTML = '';
    if (this.state.inventory.length === 0) {
      this.els.inventory.innerHTML = '<div class="empty-slot">Belum ada benda yang ditemukan</div>';
      return;
    }

    this.state.inventory.forEach(item => {
      const btn = document.createElement('button');
      btn.className = 'inv-item' + (this.state.selectedItem === item.id ? ' selected' : '');
      btn.innerHTML = `<span>${item.icon}</span><span>${item.name}</span>`;
      btn.addEventListener('click', () => {
        sfx.playClick();
        this.state.selectedItem = this.state.selectedItem === item.id ? null : item.id;
        this.renderInventory();
        if (this.state.selectedItem) {
          this.showFeedback(`Memilih ${item.name}. Klik objek di layar untuk menggunakannya.`);
        }
      });
      this.els.inventory.appendChild(btn);
    });
  }

  render() {
    const scene = STORY_SCENES[this.state.currentScene];
    if (!scene) return;

    this.els.chapter.textContent = scene.chapter;
    this.els.viewport.style.background = scene.bgGradient;
    this.els.narration.textContent = scene.narration;

    // Render Hotspots
    this.els.artwork.innerHTML = '';
    (scene.hotspots || []).forEach(hs => {
      const el = document.createElement('div');
      el.className = 'hotspot';
      el.style.left = hs.x + '%';
      el.style.top = hs.y + '%';
      el.innerHTML = `
        <div class="hotspot-icon">${hs.icon}</div>
        <div class="hotspot-label">${hs.label}</div>
      `;
      el.addEventListener('click', () => this.handleHotspotClick(hs));
      this.els.artwork.appendChild(el);
    });

    // Render Choices
    this.els.choices.innerHTML = '';
    (scene.choices || []).forEach(choice => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = choice.text;
      btn.addEventListener('click', () => {
        if (choice.action === 'reset') {
          this.resetGame();
        } else if (choice.targetScene) {
          this.goToScene(choice.targetScene);
        }
      });
      this.els.choices.appendChild(btn);
    });

    this.renderInventory();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new StorybookEngine();
});
