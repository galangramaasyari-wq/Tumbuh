class KidsAudioEngine {
  constructor() {
    this.soundEnabled = true;
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  speak(text, rate = 0.95) {
    if (!this.soundEnabled) return;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const cleanText = text.replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '').trim();
      const utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = 'id-ID';
      utter.rate = rate;
      utter.pitch = 1.12;
      window.speechSynthesis.speak(utter);
    }
  }

  playNote(freq, duration = 0.16, type = 'sine') {
    if (!this.soundEnabled) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    gain.gain.setValueAtTime(0.09, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  playPop() { this.playNote(523.25, 0.1, 'triangle'); }

  playSuccess() {
    this.playNote(523.25, 0.12);
    setTimeout(() => this.playNote(659.25, 0.12), 110);
    setTimeout(() => this.playNote(783.99, 0.14), 220);
    setTimeout(() => this.playNote(1046.5, 0.26), 330);
  }

  playGentleTryAgain() {
    this.playNote(330, 0.15, 'sine');
    setTimeout(() => this.playNote(293.66, 0.2, 'sine'), 140);
  }
}

const kidsAudio = new KidsAudioEngine();
