import { GameDatabase } from "./database.js";
import { TumbuhGame } from "./game.js";
import { TumbuhUI } from "./ui.js";

async function loadJsonSafe(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`Gagal memuat ${path}`);
  return res.json();
}

async function bootstrap() {
  const statusEl = document.getElementById("boot-status");
  try {
    const [worlds, missions, questions, items, achievements] = await Promise.all([
      loadJsonSafe("./data/worlds.json"),
      loadJsonSafe("./data/missions.json"),
      loadJsonSafe("./data/questions.json"),
      loadJsonSafe("./data/items.json"),
      loadJsonSafe("./data/achievements.json")
    ]);

    const db = new GameDatabase();
    const game = new TumbuhGame(db, { worlds, missions, questions, items, achievements });
    await game.init();

    const ui = new TumbuhUI(game);
    ui.init();

    if (statusEl) statusEl.classList.add("hidden");
  } catch (err) {
    if (statusEl) {
      statusEl.innerHTML = `
        <strong>Catatan Pembukaan File Lokal:</strong> Jika membuka langsung via <code>file://</code> dan browser memblokir <code>fetch()</code> modul ES6, jalankan melalui server lokal ringan (misalnya ekstensi Live Server atau <code>python -m http.server</code>) atau unggah ke GitHub Pages.
      `;
    }
  }
}

bootstrap();
