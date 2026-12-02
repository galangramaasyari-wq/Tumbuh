import { addPlayerProgress } from "./player.js";
import { grantItem } from "./inventory.js";

export function applyMissionRewards(state, mission) {
  const alreadyDone = !!state.completedMissions[mission.id];
  const factor = alreadyDone ? 0.3 : 1; // Diminishing return on repeat so kids explore new lessons instead of grinding

  const scaledRewards = {
    stars: Math.max(1, Math.round((mission.rewards.stars || 2) * factor)),
    xp: Math.max(10, Math.round((mission.rewards.xp || 25) * factor)),
    gp: Math.max(5, Math.round((mission.rewards.gp || 10) * factor))
  };

  addPlayerProgress(state.player, scaledRewards, alreadyDone ? {} : mission.statBoost);

  if (!alreadyDone && mission.rewards.item) {
    grantItem(state.inventory, mission.rewards.item, 1);
  }

  state.completedMissions[mission.id] = {
    completedAt: new Date().toISOString(),
    title: mission.title,
    category: mission.category,
    worldId: mission.worldId
  };

  if (mission.miniGameType === "offline_challenge" && !alreadyDone) {
    state.offlineCompletedCount = (state.offlineCompletedCount || 0) + 1;
  }

  return { scaledRewards, firstTime: !alreadyDone };
}
