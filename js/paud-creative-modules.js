const PaudCreativeModules = {
  renderDrawingStudio(container, onReward) {
    const colors = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#a855f7', '#24324a'];
    let activeColor = colors[0];
    let drawing = false;

    container.innerHTML = `
      <div class="canvas-wrap">
        <div class="prompt-title">🖍️ Studio Menggambar Bebas</div>
        <canvas id="drawCanvas" width="320" height="240"></canvas>
        <div class="palette-row" id="drawPalette"></div>
        <div style="display:flex; gap:8px; margin-top:4px;">
          <button id="btnClearCanvas" class="pill-btn">🧹 Hapus</button>
          <button id="btnFinishDrawing" class="pill-btn accent">⭐ Selesai Gambar</button>
        </div>
      </div>
    `;

    const paletteEl = container.querySelector('#drawPalette');
    colors.forEach((hex, idx) => {
      const btn = document.createElement('button');
      btn.className = 'swatch-btn' + (idx === 0 ? ' active' : '');
      btn.style.background = hex;
      btn.onclick = () => {
        activeColor = hex;
        paletteEl.querySelectorAll('.swatch-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      };
      paletteEl.appendChild(btn);
    });

    const canvas = container.querySelector('#drawCanvas');
    const ctx = canvas.getContext('2d');
    ctx.lineCap = 'round';
    ctx.lineWidth = 6;

    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: (clientX - rect.left) * (canvas.width / rect.width),
        y: (clientY - rect.top) * (canvas.height / rect.height)
      };
    };

    const startDraw = (e) => {
      drawing = true;
      const pos = getPos(e);
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
    };

    const moveDraw = (e) => {
      if (!drawing) return;
      e.preventDefault();
      const pos = getPos(e);
      ctx.strokeStyle = activeColor;
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    };

    const endDraw = () => {
      drawing = false;
    };

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', moveDraw);
    window.addEventListener('mouseup', endDraw);
    canvas.addEventListener('touchstart', startDraw, { passive: false });
    canvas.addEventListener('touchmove', moveDraw, { passive: false });
    canvas.addEventListener('touchend', endDraw);

    container.querySelector('#btnClearCanvas').onclick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    container.querySelector('#btnFinishDrawing').onclick = () => {
      if (typeof onReward === 'function') onReward('Hebat! Gambarmu sangat bagus!');
    };
  },

  renderPuzzleGame(container, level, onReward) {
    const themes = [
      { name: 'Roket Luar Angkasa', parts: ['🚀', '🌙', '⭐', '🪐'] },
      { name: 'Kebun Binatang', parts: ['🦁', '🐘', '🦒', '🐒'] },
      { name: 'Buah Segar', parts: ['🍎', '🍌', '🍇', '🍉'] },
      { name: 'Kendaraan', parts: ['🚗', '🚂', '✈️', '🚢'] }
    ];
    const current = themes[(level - 1) % themes.length];
    const rotations = [90, 180, 270, 90];

    container.innerHTML = `
      <div class="prompt-title">🧩 Puzzle Putar: ${current.name}</div>
      <p style="margin:0 0 8px; color:var(--text-soft); font-weight:700;">Ketuk setiap kotak sampai posisinya tegak (0°)!</p>
      <div class="puzzle-grid" id="puzzleGrid"></div>
    `;

    const grid = container.querySelector('#puzzleGrid');
    current.parts.forEach((emoji, idx) => {
      const tile = document.createElement('button');
      tile.className = 'puzzle-tile';
      tile.textContent = emoji;
      tile.style.transform = `rotate(${rotations[idx]}deg)`;

      tile.onclick = () => {
        rotations[idx] = (rotations[idx] + 90) % 360;
        tile.style.transform = `rotate(${rotations[idx]}deg)`;
        PaudAudio.playTone(440 + idx * 60, 0.1, 'sine');

        if (rotations.every(deg => deg === 0)) {
          setTimeout(() => {
            if (typeof onReward === 'function') {
              onReward(`Hore! Puzzle ${current.name} selesai!`);
            }
          }, 250);
        }
      };
      grid.appendChild(tile);
    });
  },

  renderMusicStage(container, onReward) {
    const notes = [
      { label: 'DO', freq: 261.63, color: '#fee2e2' },
      { label: 'RE', freq: 293.66, color: '#ffedd5' },
      { label: 'MI', freq: 329.63, color: '#fef9c3' },
      { label: 'FA', freq: 349.23, color: '#dcfce7' },
      { label: 'SOL', freq: 392.00, color: '#dbeafe' },
      { label: 'LA', freq: 440.00, color: '#e0e7ff' },
      { label: 'SI', freq: 493.88, color: '#f3e8ff' },
      { label: 'DO+', freq: 523.25, color: '#fce7f3' }
    ];

    let tapCount = 0;
    container.innerHTML = `
      <div class="prompt-title">🎹 Panggung Musik Ceria</div>
      <p style="margin:0 0 6px; color:var(--text-soft); font-weight:700;">Tekan tuts piano untuk bermain musik!</p>
      <div class="piano-row" id="pianoRow"></div>
    `;

    const row = container.querySelector('#pianoRow');
    notes.forEach(n => {
      const key = document.createElement('button');
      key.className = 'piano-key';
      key.style.background = n.color;
      key.innerHTML = `<span>🎵</span><span>${n.label}</span>`;
      key.onclick = () => {
        PaudAudio.playTone(n.freq, 0.32, 'triangle');
        tapCount++;
        if (tapCount === 8 && typeof onReward === 'function') {
          onReward('Merdu sekali! Kamu dapat bintang musik!');
        }
      };
      row.appendChild(key);
    });
  }
};
