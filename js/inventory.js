export function createDefaultInventory() {
  return {
    wood: 3,
    stone: 2,
    seed: 3,
    crystal: 1,
    card_math: 0,
    card_science: 0,
    card_finance: 0,
    card_empathy: 0
  };
}

export function grantItem(inventory, itemId, qty = 1) {
  if (!itemId) return;
  inventory[itemId] = (inventory[itemId] || 0) + qty;
}

export function canAfford(inventory, costObj) {
  return Object.entries(costObj).every(([id, need]) => (inventory[id] || 0) >= need);
}

export function consumeCost(inventory, costObj) {
  if (!canAfford(inventory, costObj)) return false;
  for (const [id, need] of Object.entries(costObj)) {
    inventory[id] -= need;
  }
  return true;
}
