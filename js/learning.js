export function renderMiniGame(container, mission, onComplete, onAttempt) {
  container.innerHTML = "";
  const type = mission.miniGameType;
  const ch = mission.challenge;

  const header = document.createElement("div");
  header.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center;">
      <span class="badge">${mission.questKind} · Usia ${mission.ageGroup} th</span>
      <span class="badge badge-${mission.difficulty.toLowerCase()}">${mission.difficulty}</span>
    </div>
    <h3 style="margin-top:8px;font-size:1.25rem;">${mission.title}</h3>
    <p style="color:#334155;margin-top:4px;">📖 <em>${mission.story}</em></p>
    <p style="margin-top:6px;font-size:0.9rem;"><strong>Tujuan Belajar:</strong> ${mission.learningGoal}</p>
    <p style="margin-top:4px;font-size:0.9rem;color:#047857;"><strong>Petunjuk:</strong> ${mission.instruction}</p>
  `;
  container.appendChild(header);

  const stage = document.createElement("div");
  stage.className = "minigame-box";
  container.appendChild(stage);

  const feedback = document.createElement("div");
  container.appendChild(feedback);

  function showResult(isCorrect, customMsg = "") {
    if (onAttempt) onAttempt(mission, isCorrect);
    if (isCorrect) {
      feedback.className = "feedback-box feedback-ok";
      feedback.innerHTML = `
        <div>🌟 Hebat! Jawabanmu tepat!</div>
        <p style="margin-top:6px;font-weight:600;">${mission.explanation}</p>
        <button class="btn btn-primary" style="margin-top:12px;" id="btn-claim-mission">Klaim Bintang & Lanjutkan</button>
      `;
      feedback.querySelector("#btn-claim-mission").addEventListener("click", () => onComplete(mission));
    } else {
      feedback.className = "feedback-box feedback-retry";
      feedback.innerHTML = `
        <div>💡 Hampir tepat! Yuk coba lagi, belajar butuh latihan.</div>
        <p style="margin-top:6px;font-weight:600;">${customMsg || mission.explanation}</p>
      `;
    }
  }

  // 1. Multiple Choice / Reading Comprehension / Science Exploration / Logic Challenge / Decision Making
  if (["multiple_choice", "reading_comprehension", "science_exploration", "logic_challenge", "decision_making"].includes(type)) {
    if (ch.passage) {
      const pBox = document.createElement("div");
      pBox.style.cssText = "background:#FFFFFF;padding:12px;border-radius:12px;border:2px solid #A7F3D0;margin-bottom:12px;";
      pBox.innerHTML = `<strong>Bacaan:</strong><p style="margin-top:4px;">${ch.passage}</p>`;
      stage.appendChild(pBox);
    }
    const qEl = document.createElement("p");
    qEl.style.fontWeight = "800";
    qEl.textContent = ch.prompt;
    stage.appendChild(qEl);

    const optWrap = document.createElement("div");
    optWrap.className = "option-list";
    ch.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = `${String.fromCharCode(65 + idx)}. ${opt}`;
      btn.addEventListener("click", () => {
        optWrap.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        showResult(idx === ch.answerIndex);
      });
      optWrap.appendChild(btn);
    });
    stage.appendChild(optWrap);
    return;
  }

  // 2. Math Challenge (Numeric Input + Keypad-friendly)
  if (type === "math_challenge") {
    stage.innerHTML = `
      <p style="font-weight:800;margin-bottom:12px;">${ch.prompt}</p>
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
        <input type="number" id="math-input" class="input-field" style="max-width:200px;" placeholder="Ketik angka..." aria-label="Jawaban angka" />
        <button class="btn btn-secondary" id="math-check">Periksa Jawaban</button>
      </div>
    `;
    const input = stage.querySelector("#math-input");
    stage.querySelector("#math-check").addEventListener("click", () => {
      const val = Number(input.value);
      if (input.value === "") return;
      showResult(val === Number(ch.answer));
    });
    return;
  }

  // 3. Matching Pairs
  if (type === "matching_pairs") {
    const pairs = ch.pairs;
    const leftItems = pairs.map((p, idx) => ({ idx, text: p.left }));
    const rightItems = [...pairs.map((p, idx) => ({ idx, text: p.right }))].sort(() => Math.random() - 0.5);

    let selectedLeft = null;
    let matchedCount = 0;

    stage.innerHTML = `<p style="font-weight:800;">Klik kartu di kolom kiri, lalu klik pasangannya di kolom kanan:</p>`;
    const cols = document.createElement("div");
    cols.className = "match-columns";
    const colL = document.createElement("div");
    colL.style.display = "grid";
    colL.style.gap = "8px";
    const colR = document.createElement("div");
    colR.style.display = "grid";
    colR.style.gap = "8px";

    leftItems.forEach((item) => {
      const b = document.createElement("button");
      b.className = "match-btn";
      b.textContent = item.text;
      b.addEventListener("click", () => {
        if (b.classList.contains("matched")) return;
        colL.querySelectorAll(".match-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        selectedLeft = { idx: item.idx, el: b };
      });
      colL.appendChild(b);
    });

    rightItems.forEach((item) => {
      const b = document.createElement("button");
      b.className = "match-btn";
      b.textContent = item.text;
      b.addEventListener("click", () => {
        if (b.classList.contains("matched") || !selectedLeft) return;
        if (selectedLeft.idx === item.idx) {
          selectedLeft.el.classList.remove("active");
          selectedLeft.el.classList.add("matched");
          b.classList.add("matched");
          selectedLeft = null;
          matchedCount += 1;
          if (matchedCount === pairs.length) {
            showResult(true);
          }
        } else {
          showResult(false, "Pasangan tersebut belum cocok. Coba perhatikan artinya lagi ya!");
        }
      });
      colR.appendChild(b);
    });

    cols.appendChild(colL);
    cols.appendChild(colR);
    stage.appendChild(cols);
    return;
  }

  // 4. Word Arrangement
  if (type === "word_arrangement") {
    const bank = [...ch.words];
    const chosen = [];

    const ansBox = document.createElement("div");
    ansBox.className = "word-answer";
    const bankBox = document.createElement("div");
    bankBox.className = "word-bank";

    function redraw() {
      ansBox.innerHTML = chosen.length ? "" : `<span style="color:#64748B;">Klik kata di bawah untuk menyusun kalimat di sini...</span>`;
      chosen.forEach((w, i) => {
        const chip = document.createElement("button");
        chip.className = "word-chip";
        chip.textContent = w;
        chip.addEventListener("click", () => {
          chosen.splice(i, 1);
          bank.push(w);
          redraw();
        });
        ansBox.appendChild(chip);
      });

      bankBox.innerHTML = "";
      bank.forEach((w, i) => {
        const chip = document.createElement("button");
        chip.className = "word-chip";
        chip.textContent = w;
        chip.addEventListener("click", () => {
          bank.splice(i, 1);
          chosen.push(w);
          redraw();
        });
        bankBox.appendChild(chip);
      });
    }

    const checkBtn = document.createElement("button");
    checkBtn.className = "btn btn-secondary";
    checkBtn.style.marginTop = "12px";
    checkBtn.textContent = "Periksa Susunan Kalimat";
    checkBtn.addEventListener("click", () => {
      const sentence = chosen.join(" ");
      showResult(sentence === ch.correctSentence);
    });

    stage.appendChild(ansBox);
    stage.appendChild(bankBox);
    stage.appendChild(checkBtn);
    redraw();
    return;
  }

  // 5. Drag & Drop / Puzzle Ordering (Supports both HTML5 Drag-Drop & Accessible Tap Move Up/Down)
  if (type === "drag_drop" || type === "puzzle") {
    const currentOrder = [...ch.items];
    const listEl = document.createElement("div");
    listEl.className = "order-list";

    function renderOrder() {
      listEl.innerHTML = "";
      currentOrder.forEach((txt, idx) => {
        const row = document.createElement("div");
        row.className = "order-item";
        row.draggable = true;
        row.innerHTML = `
          <span>${idx + 1}. ${txt}</span>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-outline" style="min-height:36px;padding:4px 10px;" ${idx === 0 ? "disabled" : ""}>⬆️</button>
            <button type="button" class="btn btn-outline" style="min-height:36px;padding:4px 10px;" ${idx === currentOrder.length - 1 ? "disabled" : ""}>⬇️</button>
          </div>
        `;
        const [upBtn, downBtn] = row.querySelectorAll("button");
        upBtn.addEventListener("click", () => {
          [currentOrder[idx - 1], currentOrder[idx]] = [currentOrder[idx], currentOrder[idx - 1]];
          renderOrder();
        });
        downBtn.addEventListener("click", () => {
          [currentOrder[idx + 1], currentOrder[idx]] = [currentOrder[idx], currentOrder[idx + 1]];
          renderOrder();
        });
        row.addEventListener("dragstart", (e) => e.dataTransfer.setData("text/plain", String(idx)));
        row.addEventListener("dragover", (e) => e.preventDefault());
        row.addEventListener("drop", (e) => {
          e.preventDefault();
          const from = Number(e.dataTransfer.getData("text/plain"));
          const moved = currentOrder.splice(from, 1)[0];
          currentOrder.splice(idx, 0, moved);
          renderOrder();
        });
        listEl.appendChild(row);
      });
    }

    const checkBtn = document.createElement("button");
    checkBtn.className = "btn btn-secondary";
    checkBtn.style.marginTop = "12px";
    checkBtn.textContent = "Periksa Urutan";
    checkBtn.addEventListener("click", () => {
      const ok = JSON.stringify(currentOrder) === JSON.stringify(ch.correctOrder);
      showResult(ok);
    });

    stage.appendChild(listEl);
    stage.appendChild(checkBtn);
    renderOrder();
    return;
  }

  // 6. Memory Game
  if (type === "memory_game") {
    const deck = [...ch.symbols, ...ch.symbols]
      .map((sym, i) => ({ id: i, sym, flipped: false, solved: false }))
      .sort(() => Math.random() - 0.5);

    let openCards = [];
    let lock = false;

    const grid = document.createElement("div");
    grid.className = "memory-grid";

    function renderDeck() {
      grid.innerHTML = "";
      deck.forEach((card) => {
        const btn = document.createElement("button");
        btn.className = `memory-card ${card.flipped ? "flipped" : ""} ${card.solved ? "solved" : ""}`;
        btn.textContent = card.flipped || card.solved ? card.sym : "?";
        btn.addEventListener("click", () => {
          if (lock || card.flipped || card.solved) return;
          card.flipped = true;
          openCards.push(card);
          renderDeck();

          if (openCards.length === 2) {
            lock = true;
            const [a, b] = openCards;
            if (a.sym === b.sym) {
              a.solved = true;
              b.solved = true;
              openCards = [];
              lock = false;
              renderDeck();
              if (deck.every((c) => c.solved)) {
                showResult(true);
              }
            } else {
              setTimeout(() => {
                a.flipped = false;
                b.flipped = false;
                openCards = [];
                lock = false;
                renderDeck();
              }, 650);
            }
          }
        });
        grid.appendChild(btn);
      });
    }

    stage.appendChild(grid);
    renderDeck();
    return;
  }

  // 7. Budget Simulation
  if (type === "budget_simulation") {
    stage.innerHTML = `<p style="font-weight:800;">${ch.prompt}</p>`;
    const list = document.createElement("div");
    list.className = "option-list";
    ch.choices.forEach((choice) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = choice.label;
      btn.addEventListener("click", () => {
        showResult(choice.valid, choice.feedback);
      });
      list.appendChild(btn);
    });
    stage.appendChild(list);
    return;
  }

  // 8. Offline Challenge (Real-World Activity with Parent Confirmation)
  if (type === "offline_challenge") {
    stage.innerHTML = `
      <div style="background:#FFFFFF;padding:14px;border-radius:14px;border:2px solid #F59E0B;">
        <strong>Aktivitas Dunia Nyata:</strong>
        <p style="margin-top:6px;font-size:1.05rem;">${ch.task}</p>
      </div>
      <label style="display:flex;align-items:center;gap:10px;margin-top:14px;font-weight:700;cursor:pointer;">
        <input type="checkbox" id="chk-child-done" style="width:20px;height:20px;" />
        Saya sudah melakukan aktivitas ini dengan sungguh-sungguh.
      </label>
      <label style="display:flex;align-items:center;gap:10px;margin-top:10px;font-weight:700;cursor:pointer;color:#047857;">
        <input type="checkbox" id="chk-parent-confirm" style="width:20px;height:20px;" />
        Konfirmasi Orang Tua / Pendamping: Aktivitas anak telah selesai dilakukan.
      </label>
      <button class="btn btn-amber" style="margin-top:14px;" id="btn-offline-submit">Selesaikan Tantangan Nyata</button>
    `;

    stage.querySelector("#btn-offline-submit").addEventListener("click", () => {
      const c1 = stage.querySelector("#chk-child-done").checked;
      const c2 = stage.querySelector("#chk-parent-confirm").checked;
      if (!c1 || !c2) {
        showResult(false, "Centang kedua kotak (anak dan konfirmasi orang tua) setelah aktivitas benar-benar dilakukan ya!");
      } else {
        showResult(true);
      }
    });
  }
}
