class PaudAudioEngine {
  constructor() {
    this.ctx = null;
    this.soundEnabled = true;
    this.idVoice = null;
    this.arVoice = null;
    this._initVoices();
  }

  _initVoices() {
    if (!('speechSynthesis' in window)) return;
    const load = () => {
      const voices = window.speechSynthesis.getVoices() || [];
      this.idVoice = voices.find(v => /id[-_]ID/i.test(v.lang)) || voices.find(v => /^id/i.test(v.lang)) || null;
      this.arVoice = voices.find(v => /ar[-_]SA/i.test(v.lang)) || voices.find(v => /^ar/i.test(v.lang)) || null;
    };
    load();
    window.speechSynthesis.onvoiceschanged = load;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  toggleSound() {
    this.soundEnabled = !this.soundEnabled;
    if (!this.soundEnabled) this.stopAll();
    return this.soundEnabled;
  }

  stopAll() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  speak(text, rate = 0.94, pitch = 1.12, onEnd = null) {
    if (!this.soundEnabled || !('speechSynthesis' in window)) {
      if (onEnd) setTimeout(onEnd, 450);
      return;
    }
    this.stopAll();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'id-ID';
    if (this.idVoice) u.voice = this.idVoice;
    u.rate = rate;
    u.pitch = pitch;
    u.onend = () => { if (onEnd) onEnd(); };
    u.onerror = () => { if (onEnd) onEnd(); };
    window.speechSynthesis.speak(u);
  }

  speakArabic(arabicText, translitFallback, onEnd = null) {
    if (!this.soundEnabled || !('speechSynthesis' in window)) {
      if (onEnd) setTimeout(onEnd, 700);
      return;
    }
    this.stopAll();
    const u = new SpeechSynthesisUtterance(this.arVoice ? arabicText : translitFallback);
    u.lang = this.arVoice ? 'ar-SA' : 'id-ID';
    u.voice = this.arVoice || this.idVoice;
    u.rate = 0.85;
    u.pitch = 1.05;
    u.onend = () => { if (onEnd) onEnd(); };
    u.onerror = () => { if (onEnd) onEnd(); };
    window.speechSynthesis.speak(u);
  }

  playPop() {
    if (!this.soundEnabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(720, now + 0.11);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  playSuccessFanfare() {
    if (!this.soundEnabled) return;
    this.init();
    if (!this.ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const now = this.ctx.currentTime + idx * 0.1;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    });
  }

  playGentleTryAgain() {
    if (!this.soundEnabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.linearRampToValueAtTime(240, now + 0.22);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  playAnimalSound(animalKey = '') {
    if (!this.soundEnabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const k = String(animalKey).toLowerCase();

    const makeTone = (freqStart, freqEnd, dur, type = 'triangle', startOffset = 0, gainPeak = 0.22) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, now + startOffset);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + startOffset + dur);
      }
      gain.gain.setValueAtTime(0.001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + dur + 0.03);
    };

    if (k.includes('kucing')) {
      makeTone(520, 760, 0.22, 'triangle', 0, 0.22);
      makeTone(740, 460, 0.35, 'triangle', 0.2, 0.2);
    } else if (k.includes('sapi')) {
      makeTone(145, 125, 0.65, 'sawtooth', 0, 0.14);
    } else if (k.includes('ayam')) {
      makeTone(480, 620, 0.12, 'square', 0, 0.12);
      makeTone(520, 740, 0.14, 'square', 0.14, 0.12);
      makeTone(680, 440, 0.22, 'square', 0.3, 0.12);
    } else if (k.includes('bebek')) {
      makeTone(340, 260, 0.14, 'sawtooth', 0, 0.14);
      makeTone(340, 260, 0.14, 'sawtooth', 0.18, 0.14);
    } else if (k.includes('kambing') || k.includes('domba')) {
      makeTone(360, 310, 0.35, 'sawtooth', 0, 0.13);
    } else if (k.includes('singa')) {
      makeTone(165, 85, 0.65, 'sawtooth', 0, 0.2);
    } else if (k.includes('katak')) {
      makeTone(190, 420, 0.14, 'sine', 0, 0.22);
      makeTone(220, 140, 0.18, 'triangle', 0.16, 0.22);
    } else if (k.includes('anjing')) {
      makeTone(290, 170, 0.13, 'sawtooth', 0, 0.16);
      makeTone(310, 180, 0.13, 'sawtooth', 0.18, 0.16);
    } else if (k.includes('burung')) {
      makeTone(1150, 1550, 0.1, 'sine', 0, 0.16);
      makeTone(1350, 1750, 0.12, 'sine', 0.13, 0.16);
    } else {
      this.playPop();
    }
  }
}

const paudAudio = new PaudAudioEngine();
