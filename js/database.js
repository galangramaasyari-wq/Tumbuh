const DB_NAME = "TumbuhEduRPG_DB";
const DB_VERSION = 1;
const STORE_NAME = "gameState";
const STATE_KEY = "primary_save_v1";
const LS_FALLBACK_KEY = "tumbuh_fallback_save_v1";

export class GameDatabase {
  constructor() {
    this.db = null;
    this.useFallback = false;
  }

  async init() {
    if (!("indexedDB" in window)) {
      this.useFallback = true;
      return false;
    }
    return new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME);
          }
        };
        req.onsuccess = (e) => {
          this.db = e.target.result;
          resolve(true);
        };
        req.onerror = () => {
          this.useFallback = true;
          resolve(false);
        };
      } catch (_) {
        this.useFallback = true;
        resolve(false);
      }
    });
  }

  async saveState(stateObj) {
    const cleanCopy = JSON.parse(JSON.stringify(stateObj));
    try {
      localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(cleanCopy));
    } catch (_) {}

    if (this.useFallback || !this.db) return true;

    return new Promise((resolve) => {
      try {
        const tx = this.db.transaction(STORE_NAME, "readwrite");
        const store = tx.objectStore(STORE_NAME);
        store.put(cleanCopy, STATE_KEY);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    });
  }

  async loadState() {
    if (!this.useFallback && this.db) {
      const idbData = await new Promise((resolve) => {
        try {
          const tx = this.db.transaction(STORE_NAME, "readonly");
          const store = tx.objectStore(STORE_NAME);
          const req = store.get(STATE_KEY);
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => resolve(null);
        } catch (_) {
          resolve(null);
        }
      });
      if (idbData) return idbData;
    }

    try {
      const raw = localStorage.getItem(LS_FALLBACK_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  async clearAll() {
    try {
      localStorage.removeItem(LS_FALLBACK_KEY);
    } catch (_) {}
    if (!this.useFallback && this.db) {
      await new Promise((resolve) => {
        try {
          const tx = this.db.transaction(STORE_NAME, "readwrite");
          tx.objectStore(STORE_NAME).delete(STATE_KEY);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch (_) {
          resolve(false);
        }
      });
    }
  }

  exportBackupJSON(stateObj) {
    const payload = {
      app: "TUMBUH - The Little World Adventure",
      exportedAt: new Date().toISOString(),
      data: stateObj
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `TUMBUH_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  parseBackupFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (parsed && parsed.data && parsed.data.player) {
            resolve(parsed.data);
          } else {
            reject(new Error("Format file backup TUMBUH tidak valid."));
          }
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = () => reject(new Error("Gagal membaca file backup."));
      reader.readAsText(file);
    });
  }
}
