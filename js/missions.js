export class MissionManager {
  constructor(missions) {
    this.missions = missions || [];
  }

  getFilteredMissions({ worldId = "all", ageGroup = "all", category = "all", difficulty = "all" } = {}) {
    return this.missions.filter((m) => {
      if (worldId !== "all" && m.worldId !== worldId) return false;
      if (ageGroup !== "all" && m.ageGroup !== ageGroup) return false;
      if (category !== "all" && m.category !== category) return false;
      if (difficulty !== "all" && m.difficulty !== difficulty) return false;
      return true;
    });
  }

  getRecommendedDifficulty(categoryPerformance, category) {
    const perf = categoryPerformance?.[category];
    if (!perf || perf.attempts < 2) return "Easy";
    const rate = perf.correct / perf.attempts;
    if (rate >= 0.8) return "Hard";
    if (rate >= 0.5) return "Medium";
    return "Easy";
  }

  getDailyMissions(ageGroup) {
    const pool = this.missions.filter((m) => m.ageGroup === ageGroup || ageGroup === "all");
    return pool.slice(0, 4);
  }
}
