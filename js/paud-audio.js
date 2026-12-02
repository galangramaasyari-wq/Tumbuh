class PaudAudioEngine {
  constructor() {
    this.soundEnabled = true;
    this.ctx = null;
    this.quranPlayer = new Audio();
    this.isPlayingQuran = false;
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

  stopAll() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.quranPlayer.pause();
    this.quranPlayer.currentTime = 0;
    this.isPlayingQuran = false;
  }

  speak(text, rate = 0.9) {
    if (!this.soundEnabled) return;
    this.stopAll();
    if ('speechSynthesis' in window) {
      const cleanText = text.replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '').trim();
      const utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = 'id-ID';
      utter.rate = rate;
      utter.pitch = 1.15;
      window.speechSynthesis.speak(utter);
    }
  }

  playHusaryAyat(surahNum, ayatNum, arabicFallbackText, onEndedCallback, onErrorCallback) {
    this.stopAll();
    const sPad = String(surahNum).padStart(3, '0');
    const aPad = String(ayatNum).padStart(3, '0');
    // Murattal Syekh Mahmoud Khalil Al-Husary per-ayat (EveryAyah CDN)
    const url = `https://everyayah.com/data/Husary_128kbps/${sPad}${aPad}.mp3`;

    this.quranPlayer.src = url;
    this.isPlayingQuran = true;

    this.quranPlayer.onended = () => {
      this.isPlayingQuran = false;
      if (onEndedCallback) onEndedCallback();
    };

    this.quranPlayer.onerror = () => {
      this.isPlayingQuran = false;
      if ('speechSynthesis' in window && arabicFallbackText) {
        const utter = new SpeechSynthesisUtterance(arabicFallbackText);
        utter.lang = 'ar-SA';
        utter.rate = 0.78;
        utter.onend = () => { if (onEndedCallback) onEndedCallback(); };
        window.speechSynthesis.speak(utter);
      }
      if (onErrorCallback) onErrorCallback();
    };

    this.quranPlayer.play().catch(() => {
      this.quranPlayer.onerror();
    });
  }

  playNote(freq, duration = 0.15, type = 'sine') {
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
    setTimeout(() => this.playNote(1046.5, 0.25), 330);
  }

  playGentleTryAgain() {
    this.playNote(330, 0.15, 'sine');
    setTimeout(() => this.playNote(293.66, 0.2, 'sine'), 140);
  }
}

const paudAudio = new PaudAudioEngine();
