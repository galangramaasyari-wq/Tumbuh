import { AVATARS } from "./player.js";
import { getWorldCompletion } from "./world.js";
import { MissionManager } from "./missions.js";
import { renderMiniGame } from "./learning.js";
import { applyAccessibilityClasses } from "./settings.js";

export class TumbuhUI {
  constructor(game) {
    this.game = game;
    this.missionMgr = new MissionManager(game.missions);
    this.activeScreen = "screen-home";
    this.selectedWorldId = "all";
    this.activeMission = null;
    this.parentUnlocked = false;
    this.parentGateAnswer = 0;
  }

  init() {
    this.bindNavigation();
    this.startPlayTimer();
    this.renderAll();
    this.showScreen("screen-home");
  }

  bindNavigation() {
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-nav");
        this.showScreen(target);
      });
    });
  }

  showScreen(screenId) {
    this.activeScreen = screenId;
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    const targetEl = document.getElementById(screenId);
    if (targetEl) targetEl.classList.add("active");

    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-nav") === screenId);
    });

    this.renderAll();
  }

  startPlayTimer() {
    setInterval(() => {
      this.game.playSeconds += 1;
      if (this.game.playSeconds % 60 === 0) {
        this.game.state.totalMinutesPlayed += 1;
        this.game.persist();
        const limit = this.game.state.settings.dailyLimitMinutes || 30;
        const banner = document.getElementById("rest-banner");
        if (this.game.state.totalMinutesPlayed >= limit && banner) {
          banner.classList.remove("hidden");
        }
      }
    }, 1000);
  }

  renderAll() {
    this.renderTopHud();
    this.renderHome();
    this.renderCharacterCreation();
    this.renderWorldMap();
    this.renderVillage();
    this.renderQuestBoard();
    this.renderProfile();
    this.renderInventory();
    this.renderKnowledgeBook();
    this.renderAchievements();
    this.renderParentDashboard();
    this.renderSettings();
  }

  renderTopHud() {
    const p = this.game.state.player;
    const av = AVATARS.find((a) => a.id === p.avatarId) || AVATARS[0];
    document.getElementById("hud-avatar").src = av.img;
    document.getElementById("hud-name").textContent = `${p.name} (Lv.${p.level})`;
    document.getElementById("hud-age").textContent = `Kelompok Usia ${p.ageGroup} th`;
    document.getElementById("hud-stars").textContent = p.stars;
    document.getElementById("hud-xp").textContent = `${p.xp}/${p.xpNext}`;
    document.getElementById("hud-gp").textContent = p.growthPoints;
  }

  renderHome() {
    const el = document.getElementById("screen-home");
    const p = this.game.state.player;
    const doneCount = Object.keys(this.game.state.completedMissions).length;
    el.innerHTML = `
      <div class="home-hero">
        <img src="./assets/images/logo-tumbuh.svg" alt="Logo TUMBUH" style="max-width:300px;width:100%;" />
        <h2 style="font-size:1.5rem;color:#065F46;">Selamat Datang di Petualangan Belajar, ${p.name}!</h2>
        <p style="max-width:620px;color:#334155;">
          Jelajahi 6 wilayah ajaib, selesaikan 72 misi interaktif sesuai usiamu, kumpulkan kartu pengetahuan, dan bangun Desa Kehidupan yang indah!
        </p>
        <div class="home-actions">
          <button class="btn btn-primary" id="home-start">🌱 Mulai Petualangan</button>
          <button class="btn btn-secondary" id="home-continue">🗺️ Lanjutkan (${doneCount}/${this.game.missions.length} Misi)</button>
          <button class="btn btn-amber" id="home-char">🧒 Buat / Ubah Karakter</button>
          <button class="btn btn-outline" id="home-guide">📘 Panduan Bermain</button>
        </div>
        <div id="home-guide-box" class="card hidden" style="max-width:660px;text-align:left;margin-top:10px;">
          <strong>Cara Bermain TUMBUH:</strong>
          <ul style="padding-left:20px;display:grid;gap:6px;margin-top:6px;">
            <li>Pilih karakter dan kelompok usiamu (6–8, 9–10, atau 11–12 tahun).</li>
            <li>Buka <strong>Peta Dunia</strong> untuk memilih wilayah belajar seperti Desa Kehidupan atau Hutan Penemuan.</li>
            <li>Selesaikan berbagai mini-game edukasi untuk mendapatkan Bintang, XP, dan Bahan Bangunan.</li>
            <li>Gunakan bahan bangunan di menu <strong>Desa</strong> untuk membangun Perpustakaan, Kebun, dan Laboratorium!</li>
          </ul>
        </div>
      </div>
    `;
    el.querySelector("#home-start").addEventListener("click", () => this.showScreen("screen-world"));
    el.querySelector("#home-continue").addEventListener("click", () => this.showScreen("screen-quests"));
    el.querySelector("#home-char").addEventListener("click", () => this.showScreen("screen-character"));
    el.querySelector("#home-guide").addEventListener("click", () => {
      el.querySelector("#home-guide-box").classList.toggle("hidden");
    });
  }

  renderCharacterCreation() {
    const el = document.getElementById("screen-character");
    const p = this.game.state.player;
    el.innerHTML = `
      <h2 class="section-title">Buat Karakter Petualangmu</h2>
      <p class="section-sub">Pilih nama panggilan, sahabat avatar, dan kelompok usiamu agar materi belajar pas untukmu.</p>
      <div class="grid-cards" style="margin-bottom:14px;">
        <div class="card">
          <label for="inp-player-name"><strong>Nama Panggilan (Tanpa Nama Lengkap):</strong></label>
          <input id="inp-player-name" class="input-field" maxlength="18" value="${p.name}" placeholder="Contoh: Raka" />
        </div>
        <div class="card">
          <label for="sel-age-group"><strong>Kelompok Usia:</strong></label>
          <select id="sel-age-group" class="select-field">
            <option value="6-8" ${p.ageGroup === "6-8" ? "selected" : ""}>6–8 Tahun (Pemula Ceria)</option>
            <option value="9-10" ${p.ageGroup === "9-10" ? "selected" : ""}>9–10 Tahun (Penjelajah Aktif)</option>
            <option value="11-12" ${p.ageGroup === "11-12" ? "selected" : ""}>11–12 Tahun (Pemandu Cerdas)</option>
          </select>
        </div>
        <div class="card">
          <label for="sel-accessory"><strong>Aksesori Petualang:</strong></label>
          <select id="sel-accessory" class="select-field">
            <option value="Topi Daun Hijau" ${p.accessory === "Topi Daun Hijau" ? "selected" : ""}>Topi Daun Hijau</option>
            <option value="Syal Bintang Biru" ${p.accessory === "Syal Bintang Biru" ? "selected" : ""}>Syal Bintang Biru</option>
            <option value="Tas Kompas Emas" ${p.accessory === "Tas Kompas Emas" ? "selected" : ""}>Tas Kompas Emas</option>
          </select>
        </div>
      </div>

      <strong>Pilih Avatar Sahabat:</strong>
      <div class="avatar-grid">
        ${AVATARS.map((av) => `
          <div class="avatar-card ${p.avatarId === av.id ? "selected" : ""}" data-avatar="${av.id}">
            <img src="${av.img}" alt="${av.name}" />
            <div><strong>${av.name}</strong></div>
            <small style="color:#475569;">${av.role}</small>
          </div>
        `).join("")}
      </div>

      <button class="btn btn-primary" id="btn-save-char">💾 Simpan Karakter & Masuk ke Peta Dunia</button>
    `;

    el.querySelectorAll(".avatar-card").forEach((card) => {
      card.addEventListener("click", () => {
        p.avatarId = card.getAttribute("data-avatar");
        this.renderCharacterCreation();
      });
    });

    el.querySelector("#btn-save-char").addEventListener("click", async () => {
      const cleanName = el.querySelector("#inp-player-name").value.trim();
      p.name = cleanName || "Petualang Cilik";
      p.ageGroup = el.querySelector("#sel-age-group").value;
      p.accessory = el.querySelector("#sel-accessory").value;
      await this.game.persist();
      this.showScreen("screen-world");
    });
  }

  renderWorldMap() {
    const el = document.getElementById("screen-world");
    el.innerHTML = `
      <h2 class="section-title">Peta Dunia TUMBUH</h2>
      <p class="section-sub">Pilih salah satu dari enam wilayah petualangan untuk memulai misi belajar.</p>
      <div class="grid-cards">
        ${this.game.worlds.map((w) => {
          const prog = getWorldCompletion(w.id, this.game.missions, this.game.state.completedMissions);
          return `
            <div class="world-card">
              <img class="world-bg" src="${w.background}" alt="${w.name}" />
              <div class="world-body">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong style="font-size:1.1rem;color:${w.color};">${w.name}</strong>
                  <span class="badge">${prog.done}/${prog.total} Selesai</span>
                </div>
                <p style="font-size:0.88rem;color:#334155;">${w.subtitle}</p>
                <small style="color:#475569;">🗣️ <strong>${w.npc}:</strong> "${w.npcQuote}"</small>
                <div class="progress-wrap"><div class="progress-fill" style="width:${prog.pct}%;"></div></div>
                <button class="btn btn-primary" style="margin-top:6px;" data-open-world="${w.id}">Jelajahi Wilayah</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
    el.querySelectorAll("[data-open-world]").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.selectedWorldId = btn.getAttribute("data-open-world");
        this.showScreen("screen-quests");
      });
    });
  }

  renderVillage() {
    const el = document.getElementById("screen-village");
    const inv = this.game.state.inventory;
    const buildings = Object.values(this.game.state.buildings);
    el.innerHTML = `
      <div class="village-banner">
        <h2 class="section-title">Desa Kehidupan — Membangun Bersama</h2>
        <p>Gunakan bahan yang kamu kumpulkan dari misi untuk membuka dan meningkatkan fasilitas desa.</p>
        <div class="hud-badges" style="margin-top:10px;">
          <span class="hud-pill"><img src="./assets/icons/icon-wood.svg" width="18" height="18" alt="Kayu"/> Kayu: ${inv.wood || 0}</span>
          <span class="hud-pill"><img src="./assets/icons/icon-stone.svg" width="18" height="18" alt="Batu"/> Batu: ${inv.stone || 0}</span>
          <span class="hud-pill"><img src="./assets/icons/icon-seed.svg" width="18" height="18" alt="Benih"/> Benih: ${inv.seed || 0}</span>
          <span class="hud-pill"><img src="./assets/icons/icon-crystal.svg" width="18" height="18" alt="Kristal"/> Kristal: ${inv.crystal || 0}</span>
        </div>
      </div>
      <div id="village-msg" class="hidden" style="margin-bottom:12px;"></div>
      <div class="grid-cards">
        ${buildings.map((b) => {
          const nextMult = b.level + 1;
          const costStr = Object.entries(b.cost).map(([k, v]) => `${v * nextMult} ${k}`).join(", ");
          const statusLabel = b.level === 0 ? "Belum Dibangun" : `Level ${b.level} / ${b.maxLevel}`;
          return `
            <div class="card" style="align-items:center;text-align:center;">
              <img src="${b.icon}" alt="${b.name}" width="72" height="72" />
              <strong>${b.name}</strong>
              <span class="badge">${statusLabel}</span>
              <p style="font-size:0.88rem;color:#475569;">${b.desc}</p>
              ${b.level < b.maxLevel
                ? `<small>Biaya tingkatkan: <strong>${costStr}</strong></small>
                   <button class="btn btn-primary" data-upgrade="${b.id}">${b.level === 0 ? "🔨 Bangun Fasilitas" : "⬆️ Tingkatkan"}</button>`
                : `<span class="badge badge-easy">✨ Fasilitas Maksimal!</span>`
              }
            </div>
          `;
        }).join("")}
      </div>
    `;
    el.querySelectorAll("[data-upgrade]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const res = await this.game.upgradeBuilding(btn.getAttribute("data-upgrade"));
        const msgBox = el.querySelector("#village-msg");
        msgBox.className = `feedback-box ${res.ok ? "feedback-ok" : "feedback-retry"}`;
        msgBox.textContent = res.msg;
        this.renderTopHud();
        this.renderVillage();
      });
    });
  }

  renderQuestBoard() {
    const el = document.getElementById("screen-quests");
    const p = this.game.state.player;
    const allowedAges = this.game.state.settings.allowedAgeGroups || ["6-8", "9-10", "11-12"];

    const filtered = this.missionMgr.getFilteredMissions({
      worldId: this.selectedWorldId,
      ageGroup: p.ageGroup
    }).filter((m) => allowedAges.includes(m.ageGroup));

    el.innerHTML = `
      <h2 class="section-title">Papan Misi Belajar (Kelompok Usia ${p.ageGroup} Tahun)</h2>
      <p class="section-sub">Pilih misi sesuai minatmu. Misi yang sudah selesai tetap bisa diulang untuk latihan.</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
        <button class="btn ${this.selectedWorldId === "all" ? "btn-primary" : "btn-outline"}" data-filter-world="all">Semua Wilayah</button>
        ${this.game.worlds.map((w) => `
          <button class="btn ${this.selectedWorldId === w.id ? "btn-primary" : "btn-outline"}" data-filter-world="${w.id}">${w.name}</button>
        `).join("")}
      </div>
      <div class="grid-cards">
        ${filtered.map((m) => {
          const done = !!this.game.state.completedMissions[m.id];
          return `
            <div class="card">
              <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                <span class="badge">${m.questKind}</span>
                <span class="badge badge-${m.difficulty.toLowerCase()}">${m.difficulty}</span>
              </div>
              <strong>${done ? "✅ " : ""}${m.title}</strong>
              <p style="font-size:0.88rem;color:#334155;">${m.learningGoal}</p>
              <small style="color:#047857;">Hadiah: ⭐ ${m.rewards.stars} · ✨ ${m.rewards.xp} XP · 🌱 +${m.rewards.gp} GP</small>
              <button class="btn ${done ? "btn-outline" : "btn-secondary"}" data-play-mission="${m.id}">
                ${done ? "🔄 Latihan Ulang" : "▶️ Mulai Misi"}
              </button>
            </div>
          `;
        }).join("")}
      </div>
    `;

    el.querySelectorAll("[data-filter-world]").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.selectedWorldId = btn.getAttribute("data-filter-world");
        this.renderQuestBoard();
      });
    });

    el.querySelectorAll("[data-play-mission]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mId = btn.getAttribute("data-play-mission");
        const found = this.game.missions.find((x) => x.id === mId);
        if (found) this.launchMiniGame(found);
      });
    });
  }

  launchMiniGame(mission) {
    this.activeMission = mission;
    this.showScreen("screen-play");
    const host = document.getElementById("minigame-host");
    renderMiniGame(
      host,
      mission,
      async (completedMission) => {
        const res = await this.game.completeMission(completedMission);
        this.renderTopHud();
        host.innerHTML = `
          <div class="feedback-box feedback-ok" style="text-align:center;">
            <h3 style="font-size:1.35rem;">🎉 Misi Selesai: ${completedMission.title}</h3>
            <p style="margin-top:8px;">Kamu memperoleh <strong>+${res.scaledRewards.stars} Bintang</strong>, <strong>+${res.scaledRewards.xp} XP</strong>, dan <strong>+${res.scaledRewards.gp} Growth Points</strong>!</p>
            ${res.unlocked.length ? `<p style="margin-top:8px;color:#B45309;">🏆 Pencapaian Baru Terbuka: <strong>${res.unlocked.map((a) => a.title).join(", ")}</strong></p>` : ""}
            <div style="display:flex;justify-content:center;gap:10px;margin-top:14px;flex-wrap:wrap;">
              <button class="btn btn-primary" id="btn-back-quests">Kembali ke Papan Misi</button>
              <button class="btn btn-amber" id="btn-go-village">Lihat Desa Kehidupan</button>
            </div>
          </div>
        `;
        host.querySelector("#btn-back-quests").addEventListener("click", () => this.showScreen("screen-quests"));
        host.querySelector("#btn-go-village").addEventListener("click", () => this.showScreen("screen-village"));
      },
      (m, isCorrect) => this.game.recordAttempt(m, isCorrect)
    );
  }

  renderProfile() {
    const el = document.getElementById("screen-profile");
    const p = this.game.state.player;
    const av = AVATARS.find((a) => a.id === p.avatarId) || AVATARS[0];
    const statLabels = [
      ["knowledge", "📚 Pengetahuan (Knowledge)"],
      ["logic", "🧩 Logika & Pemecahan Masalah"],
      ["creativity", "🎨 Kreativitas & Imajinasi"],
      ["independence", "🌱 Kemandirian & Life Skills"],
      ["social", "🤝 Empati & Keterampilan Sosial"],
      ["health", "💪 Kesehatan & Kebiasaan Baik"]
    ];

    el.innerHTML = `
      <h2 class="section-title">Profil Perkembangan Petualang</h2>
      <p class="section-sub">Grafik di bawah menunjukkan aktivitas latihanmu di setiap bidang (bukan penilaian ujian).</p>
      <div class="grid-cards">
        <div class="card" style="align-items:center;text-align:center;">
          <img src="${av.img}" alt="${p.name}" width="110" height="110" />
          <h3>${p.name}</h3>
          <span class="badge">Level ${p.level} · Usia ${p.ageGroup} Tahun</span>
          <p>Aksesori: <strong>${p.accessory}</strong></p>
          <p>Total Bintang: <strong>⭐ ${p.stars}</strong> | Growth Points: <strong>🌱 ${p.growthPoints}</strong></p>
        </div>
        <div class="card">
          <strong>Indikator Aktivitas Belajar:</strong>
          ${statLabels.map(([key, label]) => {
            const val = p.stats[key] || 0;
            const pct = Math.min(100, val * 4);
            return `
              <div class="stat-row">
                <div style="display:flex;justify-content:space-between;font-size:0.9rem;font-weight:700;">
                  <span>${label}</span>
                  <span>${val} Poin Latihan</span>
                </div>
                <div class="progress-wrap"><div class="progress-fill" style="width:${pct}%;"></div></div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  renderInventory() {
    const el = document.getElementById("screen-inventory");
    const inv = this.game.state.inventory;
    el.innerHTML = `
      <h2 class="section-title">Tas Petualang & Kartu Koleksi</h2>
      <p class="section-sub">Bahan bangunan dan kartu pengetahuan yang telah kamu kumpulkan selama berpetualang.</p>
      <div class="grid-cards">
        ${this.game.items.map((item) => {
          const qty = inv[item.id] || 0;
          return `
            <div class="card" style="flex-direction:row;align-items:center;gap:14px;">
              <img src="${item.icon}" alt="${item.name}" width="44" height="44" />
              <div>
                <strong>${item.name} <span class="badge">x${qty}</span></strong>
                <p style="font-size:0.85rem;color:#475569;margin-top:4px;">${item.desc}</p>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  renderKnowledgeBook() {
    const el = document.getElementById("screen-book");
    const completedIds = Object.keys(this.game.state.completedMissions);
    const unlockedEntries = this.game.questions.filter((q) => completedIds.includes(q.missionId));

    el.innerHTML = `
      <h2 class="section-title">Buku Pengetahuan (Ensiklopedia Mini)</h2>
      <p class="section-sub">Setiap misi yang kamu selesaikan akan menambahkan catatan ilmu baru di buku ini (${unlockedEntries.length}/${this.game.questions.length} catatan terbuka).</p>
      ${unlockedEntries.length === 0
        ? `<div class="card"><p>Belum ada catatan ilmu yang terbuka. Yuk selesaikan misi pertamamu di Peta Dunia!</p></div>`
        : `<div class="grid-cards">
            ${unlockedEntries.map((entry) => `
              <div class="card">
                <span class="badge">${entry.category.toUpperCase()} · Usia ${entry.ageGroup} th</span>
                <strong>📖 ${entry.title}</strong>
                <p style="font-size:0.9rem;color:#1E293B;">${entry.explanation}</p>
              </div>
            `).join("")}
          </div>`
      }
    `;
  }

  renderAchievements() {
    const el = document.getElementById("screen-achievements");
    el.innerHTML = `
      <h2 class="section-title">Pencapaian & Lencana Petualang</h2>
      <p class="section-sub">Lencana penghargaan atas ketekunan belajar dan kebaikanmu.</p>
      <div class="grid-cards">
        ${this.game.achievements.map((ach) => {
          const unlocked = !!this.game.state.unlockedAchievements[ach.id];
          return `
            <div class="card" style="opacity:${unlocked ? "1" : "0.65"};border-color:${unlocked ? "#10B981" : "#CBD5E1"};">
              <div style="display:flex;align-items:center;gap:10px;">
                <img src="${ach.icon}" alt="${ach.title}" width="36" height="36" />
                <div>
                  <strong>${unlocked ? "🏅 " : "🔒 "}${ach.title}</strong>
                  <div style="font-size:0.82rem;color:#047857;">${unlocked ? "Terbuka!" : "Belum Terbuka"}</div>
                </div>
              </div>
              <p style="font-size:0.88rem;color:#475569;">${ach.desc}</p>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  renderParentDashboard() {
    const el = document.getElementById("screen-parent");
    if (!this.parentUnlocked) {
      const a = 7;
      const b = 6;
      this.parentGateAnswer = a * b;
      el.innerHTML = `
        <h2 class="section-title">Area Orang Tua & Pendamping</h2>
        <p class="section-sub">Untuk melindungi pengaturan orang tua dari akses tidak sengaja oleh anak, silakan selesaikan verifikasi berikut.</p>
        <div class="card" style="max-width:420px;">
          <label for="parent-gate-input"><strong>Berapa hasil dari ${a} × ${b} ?</strong></label>
          <input type="number" id="parent-gate-input" class="input-field" placeholder="Masukkan jawaban..." />
          <button class="btn btn-secondary" id="btn-parent-unlock">🔓 Buka Dashboard Orang Tua</button>
          <small id="parent-gate-msg" style="color:#B91C1C;"></small>
        </div>
      `;
      el.querySelector("#btn-parent-unlock").addEventListener("click", () => {
        const val = Number(el.querySelector("#parent-gate-input").value);
        if (val === this.parentGateAnswer) {
          this.parentUnlocked = true;
          this.renderParentDashboard();
        } else {
          el.querySelector("#parent-gate-msg").textContent = "Jawaban belum tepat. Silakan coba lagi.";
        }
      });
      return;
    }

    const st = this.game.state;
    const perfEntries = Object.entries(st.categoryPerformance || {});
    el.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
        <div>
          <h2 class="section-title">Dashboard Orang Tua</h2>
          <p class="section-sub" style="margin-bottom:0;">Pantau aktivitas belajar, durasi bermain, serta backup progres lokal.</p>
        </div>
        <button class="btn btn-outline" id="btn-lock-parent">🔒 Kunci Kembali</button>
      </div>

      <div class="grid-cards" style="margin-bottom:16px;">
        <div class="card">
          <strong>⏱️ Ringkasan Aktivitas</strong>
          <p>Total Waktu Bermain: <strong>${st.totalMinutesPlayed} menit</strong></p>
          <p>Misi Selesai: <strong>${Object.keys(st.completedMissions).length} misi</strong></p>
          <p>Offline Challenge Selesai: <strong>${st.offlineCompletedCount || 0} aktivitas</strong></p>
        </div>
        <div class="card">
          <strong>📊 Kategori Pembelajaran</strong>
          ${perfEntries.length === 0
            ? `<p style="color:#475569;">Belum ada riwayat latihan tercatat.</p>`
            : perfEntries.map(([cat, info]) => {
                const pct = Math.round((info.correct / Math.max(1, info.attempts)) * 100);
                return `<p>${cat}: <strong>${info.correct}/${info.attempts} tepat (${pct}%)</strong> ${pct < 60 ? "— Perlu latihan tambahan" : ""}</p>`;
              }).join("")
          }
        </div>
        <div class="card">
          <strong>💾 Backup & Pemulihan Lokal</strong>
          <p style="font-size:0.85rem;color:#475569;">Data tersimpan di perangkat ini (IndexedDB). Ekspor JSON untuk cadangan.</p>
          <button class="btn btn-primary" id="btn-export-json">⬇️ Export Backup JSON</button>
          <label class="btn btn-outline" style="cursor:pointer;">
            ⬆️ Import Backup JSON
            <input type="file" id="inp-import-json" accept=".json" class="hidden" />
          </label>
        </div>
      </div>

      <div class="card">
        <strong>📜 Riwayat Belajar Terbaru</strong>
        ${st.learningHistory.length === 0
          ? `<p style="color:#475569;">Belum ada riwayat misi yang diselesaikan.</p>`
          : `<ul style="padding-left:18px;margin-top:6px;">
              ${st.learningHistory.slice(0, 10).map((h) => `<li>[${h.time}] <strong>${h.title}</strong> (${h.category}, usia ${h.ageGroup} th)</li>`).join("")}
            </ul>`
        }
      </div>
    `;

    el.querySelector("#btn-lock-parent").addEventListener("click", () => {
      this.parentUnlocked = false;
      this.renderParentDashboard();
    });
    el.querySelector("#btn-export-json").addEventListener("click", () => {
      this.game.db.exportBackupJSON(this.game.state);
    });
    el.querySelector("#inp-import-json").addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const imported = await this.game.db.parseBackupFile(file);
        this.game.state = { ...this.game.createFreshState(), ...imported };
        await this.game.persist();
        alert("Backup berhasil dipulihkan!");
        this.renderAll();
      } catch (err) {
        alert(err.message);
      }
    });
  }

  renderSettings() {
    const el = document.getElementById("screen-settings");
    const s = this.game.state.settings;
    el.innerHTML = `
      <h2 class="section-title">Pengaturan & Aksesibilitas</h2>
      <p class="section-sub">Sesuaikan suara, tampilan, batas waktu bermain, dan pengelolaan data lokal.</p>
      <div class="grid-cards">
        <div class="card">
          <strong>🔊 Audio & Efek Suara</strong>
          <label>Volume Efek (${s.volume}%):
            <input type="range" id="set-volume" min="0" max="100" value="${s.volume}" style="width:100%;" />
          </label>
          <label style="display:flex;gap:8px;align-items:center;">
            <input type="checkbox" id="set-sfx" ${s.sfxEnabled ? "checked" : ""} /> Aktifkan Efek Suara (SFX)
          </label>
          <label>Batas Waktu Bermain Harian (Menit):
            <input type="number" id="set-limit" class="input-field" min="10" max="120" value="${s.dailyLimitMinutes}" />
          </label>
        </div>

        <div class="card">
          <strong>♿ Aksesibilitas & Kenyamanan Mata</strong>
          <label style="display:flex;gap:8px;align-items:center;">
            <input type="checkbox" id="set-motion" ${s.reducedMotion ? "checked" : ""} /> Kurangi Animasi (Reduced Motion)
          </label>
          <label style="display:flex;gap:8px;align-items:center;">
            <input type="checkbox" id="set-large-text" ${s.largeText ? "checked" : ""} /> Perbesar Ukuran Teks
          </label>
          <label style="display:flex;gap:8px;align-items:center;">
            <input type="checkbox" id="set-contrast" ${s.highContrast ? "checked" : ""} /> Kontras Tinggi
          </label>
          <button class="btn btn-primary" id="btn-save-settings">💾 Simpan Pengaturan</button>
        </div>

        <div class="card">
          <strong>⚠️ Reset Data Lokal</strong>
          <p style="font-size:0.88rem;color:#475569;">Menghapus seluruh progres yang tersimpan di perangkat ini. Sebaiknya lakukan Export Backup terlebih dahulu.</p>
          <button class="btn btn-danger" id="btn-reset-all">🗑️ Reset Semua Progres</button>
        </div>
      </div>
    `;

    el.querySelector("#btn-save-settings").addEventListener("click", async () => {
      s.volume = Number(el.querySelector("#set-volume").value);
      s.sfxEnabled = el.querySelector("#set-sfx").checked;
      s.dailyLimitMinutes = Math.max(10, Number(el.querySelector("#set-limit").value) || 30);
      s.reducedMotion = el.querySelector("#set-motion").checked;
      s.largeText = el.querySelector("#set-large-text").checked;
      s.highContrast = el.querySelector("#set-contrast").checked;
      applyAccessibilityClasses(s);
      await this.game.persist();
      alert("Pengaturan berhasil disimpan!");
    });

    el.querySelector("#btn-reset-all").addEventListener("click", async () => {
      const ok = confirm("Apakah Anda yakin ingin menghapus seluruh progres permainan? Tindakan ini tidak dapat dibatalkan.");
      if (!ok) return;
      await this.game.resetAllProgress();
      this.renderAll();
      this.showScreen("screen-home");
    });
  }
}
