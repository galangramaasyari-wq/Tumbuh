import { createDefaultPlayer } from "./player.js";
import { DEFAULT_BUILDINGS } from "./world.js";
import { createDefaultInventory, consumeCost } from "./inventory.js";
import { createDefaultSettings, CozyAudioManager, applyAccessibilityClasses } from "./settings.js";
import { applyMissionRewards } from "./rewards.js";
import { evaluateAchievements } from "./achievements.js";

export class TumbuhGame {
  constructor(db, catalogs) {
    this.db = db;
    this.worlds = catalogs.worlds;
    this.missions = catalogs.missions;
    this.questions = catalogs.questions;
    this.items = catalogs.items;
    this.achievements = catalogs.achievements;
    this.audio = new CozyAudioManager();

    this.state = this.createFreshState();
    this.hasSavedData = false;
    this.playSeconds = 0;
  }

  createFreshState() {
    return {
      player: createDefaultPlayer(),
      buildings: JSON.parse(JSON.stringify(DEFAULT_BUILDINGS)),
      inventory: createDefaultInventory(),
      completedMissions: {},
      unlockedAchievements: {},
      categoryPerformance: {},
      learningHistory: [],
      offlineCompletedCount: 0,
      totalMinutesPlayed: 0,
      settings: createDefaultSettings()
    };
  }

  async init() {
    await this.db.init();
    const saved = await this.db.loadState();
    if (saved && saved.player) {
      this.state = {
        ...this.createFreshState(),
        ...saved,
        player: { ...createDefaultPlayer(), ...saved.player },
        settings: { ...createDefaultSettings(), ...(saved.settings || {}) }
      };
      this.hasSavedData = true;
    }
    applyAccessibilityClasses(this.state.settings);
  }

  async persist() {
    await this.db.saveState(this.state);
    this.hasSavedData = true;
  }

  recordAttempt(mission, isCorrect) {
    const cat = mission.category;
    if (!this.state.categoryPerformance[cat]) {
      this.state.categoryPerformance[cat] = { attempts: 0, correct: 0 };
    }
    this.state.categoryPerformance[cat].attempts += 1;
    if (isCorrect) {
      this.state.categoryPerformance[cat].correct += 1;
      this.audio.playChime(this.state.settings, 587.33);
    } else {
      this.audio.playChime(this.state.settings, 329.63);
    }
  }

  async completeMission(mission) {
    const outcome = applyMissionRewards(this.state, mission);
    this.state.learningHistory.unshift({
      time: new Date().toLocaleString("id-ID"),
      title: mission.title,
      category: mission.category,
      ageGroup: mission.ageGroup
    });
    if (this.state.learningHistory.length > 40) {
      this.state.learningHistory.length = 40;
    }

    const unlocked = evaluateAchievements(this.state, this.achievements);
    this.audio.playChime(this.state.settings, 659.25);
    await this.persist();
    return { ...outcome, unlocked };
  }

  async upgradeBuilding(buildingId) {
    const b = this.state.buildings[buildingId];
    if (!b || b.level >= b.maxLevel) return { ok: false, msg: "Bangunan sudah mencapai tingkat maksimal." };
    const scaledCost = {};
    for (const [k, v] of Object.entries(b.cost)) {
      scaledCost[k] = v * (b.level + 1);
    }
    if (!consumeCost(this.state.inventory, scaledCost)) {
      return { ok: false, msg: "Bahan bangunan belum cukup. Selesaikan misi untuk mengumpulkan bahan!" };
    }
    b.level += 1;
    this.state.player.growthPoints += 15;
    evaluateAchievements(this.state, this.achievements);
    this.audio.playChime(this.state.settings, 523.25);
    await this.persist();
    return { ok: true, msg: `${b.name} berhasil ditingkatkan ke Level ${b.level}!` };
  }

  async resetAllProgress() {
    await this.db.clearAll();
    this.state = this.createFreshState();
    this.hasSavedData = false;
    applyAccessibilityClasses(this.state.settings);
    await this.persist();
  }
}
