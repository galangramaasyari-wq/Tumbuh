export function evaluateAchievements(state, achievementDefs) {
  const completedCount = Object.keys(state.completedMissions || {}).length;
  const buildingsCount = Object.values(state.buildings || {}).filter((b) => b.level > 0).length;
  const offlineCount = state.offlineCompletedCount || 0;
  const stars = state.player.stars || 0;

  const metrics = { completedCount, buildingsCount, offlineCount, stars };
  const newlyUnlocked = [];

  for (const ach of achievementDefs) {
    if (state.unlockedAchievements[ach.id]) continue;
    const current = metrics[ach.metric] || 0;
    if (current >= ach.target) {
      state.unlockedAchievements[ach.id] = {
        unlockedAt: new Date().toISOString(),
        title: ach.title
      };
      newlyUnlocked.push(ach);
    }
  }
  return newlyUnlocked;
}
