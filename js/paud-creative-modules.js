const PAUD_ANIMAL_SVG_TEMPLATES = [
  {
    name: 'Kucing Oranye Lucu',
    bg: '#FEF3C7',
    svg: `<svg viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="#FEF3C7"/>
      <polygon points="45,75 62,28 92,62" fill="#F97316"/>
      <polygon points="155,75 138,28 108,62" fill="#F97316"/>
      <circle cx="100" cy="112" r="62" fill="#FB923C"/>
      <circle cx="78" cy="102" r="9" fill="#1E293B"/>
      <circle cx="122" cy="102" r="9" fill="#1E293B"/>
      <polygon points="93,118 107,118 100,127" fill="#F43F5E"/>
      <path d="M84,134 Q100,148 116,134" stroke="#1E293B" stroke-width="5" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  {
    name: 'Katak Hijau Ceria',
    bg: '#DCFCE7',
    svg: `<svg viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="#DCFCE7"/>
      <circle cx="68" cy="64" r="24" fill="#22C55E"/>
      <circle cx="132" cy="64" r="24" fill="#22C55E"/>
      <circle cx="68" cy="64" r="10" fill="#FFFFFF"/>
      <circle cx="132" cy="64" r="10" fill="#FFFFFF"/>
      <circle cx="68" cy="64" r="5" fill="#0F172A"/>
      <circle cx="132" cy="64" r="5" fill="#0F172A"/>
      <ellipse cx="100" cy="118" rx="68" ry="52" fill="#4ADE80"/>
      <path d="M68,125 Q100,154 132,125" stroke="#14532D" stroke-width="6" fill="none" stroke-linecap="round"/>
    </svg>`
  },
  {
    name: 'Beruang Cokelat Hangat',
    bg: '#FFEDD5',
    svg: `<svg viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="#FFEDD5"/>
      <circle cx="54" cy="62" r="24" fill="#92400E"/>
      <circle cx="146" cy="62" r="24" fill="#92400E"/>
      <circle cx="100" cy="112" r="62" fill="#B45309"/>
      <ellipse cx="100" cy="128" rx="28" ry="22" fill="#FDE68A"/>
      <circle cx="78" cy="100" r="8" fill="#1E293B"/>
      <circle cx="122" cy="100" r="8" fill="#1E293B"/>
      <circle cx="100" cy="120" r="8" fill="#451A03"/>
    </svg>`
  },
  {
    name: 'Anak Ayam Kuning',
    bg: '#E0F2FE',
    svg: `<svg viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="#E0F2FE"/>
      <circle cx="100" cy="112" r="60" fill="#FACC15"/>
      <circle cx="80" cy="100" r="8" fill="#1E293B"/>
      <circle cx="120" cy="100" r="8" fill="#1E293B"/>
      <polygon points="90,116 110,116 100,132" fill="#F97316"/>
    </svg>`
  }
];

function renderWoodAnimalPuzzle(arena, app, levelNumber) {
  const tpl = PAUD_ANIMAL_SVG_TEMPLATES[(levelNumber - 1) % PAUD_ANIMAL_SVG_TEMPLATES.length];
  const grid = levelNumber <= 3 ? 2 : 3;
  const totalPieces = grid * grid;

  const hintBox = document.getElementById('hintImgBox');
  if (hintBox) hintBox.innerHTML = tpl.svg;

  const wrap = document.createElement('div');
  wrap.className = 'wood-board-wrap';

  const topTools = document.createElement('div');
  topTools.style.cssText = 'display:flex; gap:10px; align-items:center; flex-wrap:wrap; justify-content:center;';
  const titleBadge = document.createElement('span');
  titleBadge.className = 'star-counter';
  titleBadge.textContent = `🦁 ${tpl.name} (${grid}x${grid} Potongan)`;
  const hintBtn = document.createElement('button');
  hintBtn.className = 'chunky-btn gold small';
  hintBtn.textContent = '💡 Lihat Contoh Utuh';
  hintBtn.onclick = () => document.getElementById('hintModal').classList.add('open');
  topTools.appendChild(titleBadge);
  topTools.appendChild(hintBtn);
  wrap.appendChild(topTools);

  const frame = document.createElement('div');
  frame.className = 'wood-frame';
  const slotGrid = document.createElement('div');
  slotGrid.className = 'wood-slot-grid';
  slotGrid.style.gridTemplateColumns = `repeat(${grid}, 1fr)`;

  let selectedPieceIdx = null;
  const placed = new Array(totalPieces).fill(false);

  const makePieceHTML = (idx) => {
    const r = Math.floor(idx / grid);
    const c = idx % grid;
    const pct = grid * 100;
    const tx = -(c * (100 / grid));
    const ty = -(r * (100 / grid));
    return `<div style="width:100%; height:100%; overflow:hidden; position:relative;">
      <div style="width:${pct}%; height:${pct}%; transform:translate(${tx}%, ${ty}%);">${tpl.svg}</div>
    </div>`;
  };

  for (let i = 0; i < totalPieces; i++) {
    const slot = document.createElement('div');
    slot.className = 'wood-slot';
    slot.innerHTML = `<span style="font-weight:900; color:#6e4224; opacity:0.65;">${i + 1}</span>`;
    slot.onclick = () => {
      if (placed[i]) return;
      if (selectedPieceIdx === null) {
        paudAudio.speak('Pilih potongan gambar kayu di bawah dulu ya!');
        return;
      }
      if (selectedPieceIdx === i) {
        placed[i] = true;
        slot.classList.add('filled');
        slot.innerHTML = makePieceHTML(i);
        const btnEl = tray.querySelector(`[data-piece="${i}"]`);
        if (btnEl) btnEl.style.visibility = 'hidden';
        selectedPieceIdx = null;
        paudAudio.playPop();

        if (placed.every(Boolean)) {
          app.handleWin(`Hebat! Puzzle ${tpl.name} tersusun sempurna!`);
        }
      } else {
        paudAudio.playGentleTryAgain();
        paudAudio.speak('Belum pas posisinya, coba kotak lain ya!');
      }
    };
    slotGrid.appendChild(slot);
  }

  frame.appendChild(slotGrid);
  wrap.appendChild(frame);

  const tray = document.createElement('div');
  tray.className = 'wood-tray';
  const order = Array.from({ length: totalPieces }, (_, i) => i).sort(() => Math.random() - 0.5);

  order.forEach(idx => {
    const piece = document.createElement('button');
    piece.type = 'button';
    piece.className = 'wood-piece';
    piece.dataset.piece = String(idx);
    piece.innerHTML = makePieceHTML(idx);
    piece.onclick = () => {
      tray.querySelectorAll('.wood-piece').forEach(p => p.classList.remove('selected'));
      piece.classList.add('selected');
      selectedPieceIdx = idx;
      paudAudio.playPop();
    };
    tray.appendChild(piece);
  });

  wrap.appendChild(tray);
  arena.appendChild(wrap);
}
