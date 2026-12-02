export function createDefaultSettings() {
  return {
    volume: 70,
    musicEnabled: false,
    sfxEnabled: true,
    language: "id",
    reducedMotion: false,
    largeText: false,
    highContrast: false,
    dailyLimitMinutes: 30,
    allowedAgeGroups: ["6-8", "9-10", "11-12"]
  };
}

export class CozyAudioManager {
  constructor() {
    this.ctx = null;
  }

  playChime(settings, freq = 523.25) {
    if (!settings.sfxEnabled || settings.volume <= 0) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.ctx) this.ctx = new AudioCtx();
      if (this.ctx.state === "suspended") this.ctx.resume();

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.16);

      const vol = (settings.volume / 100) * 0.12;
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.22);
    } catch (_) {}
  }
}

export function applyAccessibilityClasses(settings) {
  document.body.classList.toggle("reduce-motion", !!settings.reducedMotion);
  document.body.classList.toggle("large-text", !!settings.largeText);
  document.body.classList.toggle("high-contrast", !!settings.highContrast);
}
