export const DEFAULT_BUILDINGS = {
  rumah: {
    id: "rumah",
    name: "Rumah Petualang",
    level: 1,
    maxLevel: 4,
    icon: "./assets/items/item-rumah.svg",
    desc: "Tempat istirahat nyaman yang memperindah Desa Kehidupan.",
    cost: { wood: 2, stone: 1 }
  },
  kebun: {
    id: "kebun",
    name: "Kebun Sayur & Bunga",
    level: 1,
    maxLevel: 4,
    icon: "./assets/items/item-kebun.svg",
    desc: "Menghasilkan panen segar dan melatih tanggung jawab merawat alam.",
    cost: { seed: 2, wood: 1 }
  },
  perpustakaan: {
    id: "perpustakaan",
    name: "Perpustakaan Desa",
    level: 0,
    maxLevel: 4,
    icon: "./assets/items/item-perpustakaan.svg",
    desc: "Menyimpan buku cerita, ensiklopedia, dan kartu pengetahuan.",
    cost: { wood: 3, crystal: 1 }
  },
  laboratorium: {
    id: "laboratorium",
    name: "Laboratorium Alam",
    level: 0,
    maxLevel: 4,
    icon: "./assets/items/item-laboratorium.svg",
    desc: "Tempat eksperimen sains sederhana dan penemuan ramah lingkungan.",
    cost: { stone: 2, crystal: 2 }
  },
  taman: {
    id: "taman",
    name: "Taman Persahabatan",
    level: 0,
    maxLevel: 4,
    icon: "./assets/items/item-taman.svg",
    desc: "Tempat warga desa berkumpul, bermain bersama, dan berdiskusi.",
    cost: { seed: 2, stone: 2 }
  }
};

export function getWorldCompletion(worldId, missions, completedMap) {
  const list = missions.filter((m) => m.worldId === worldId);
  if (!list.length) return { done: 0, total: 0, pct: 0 };
  const done = list.filter((m) => !!completedMap[m.id]).length;
  return { done, total: list.length, pct: Math.round((done / list.length) * 100) };
}
