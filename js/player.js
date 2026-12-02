export const AVATARS = [
  { id: "raka", name: "Raka", role: "Penjelajah Ceria", img: "./assets/characters/char-raka.svg" },
  { id: "sari", name: "Sari", role: "Sahabat Alam", img: "./assets/characters/char-sari.svg" },
  { id: "bima", name: "Bima", role: "Pemikir Cerdas", img: "./assets/characters/char-bima.svg" },
  { id: "nadia", name: "Nadia", role: "Penjaga Kebun", img: "./assets/characters/char-nadia.svg" }
];

export function createDefaultPlayer() {
  return {
    name: "Petualang Cilik",
    avatarId: "raka",
    ageGroup: "6-8",
    accessory: "Topi Daun Hijau",
    level: 1,
    xp: 0,
    xpNext: 100,
    stars: 0,
    growthPoints: 20,
    stats: {
      knowledge: 5,
      logic: 5,
      creativity: 5,
      independence: 5,
      social: 5,
      health: 5
    }
  };
}

export function addPlayerProgress(player, rewards = {}, statBoost = {}) {
  player.stars += rewards.stars || 0;
  player.xp += rewards.xp || 0;
  player.growthPoints += rewards.gp || 0;

  while (player.xp >= player.xpNext) {
    player.xp -= player.xpNext;
    player.level += 1;
    player.xpNext = Math.round(player.xpNext * 1.25);
  }

  for (const [k, val] of Object.entries(statBoost || {})) {
    if (typeof player.stats[k] === "number") {
      player.stats[k] += val;
    }
  }
}
