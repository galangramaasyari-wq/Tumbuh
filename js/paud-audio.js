### 2. `js/paud-audio.js`

```javascript
class PaudAudioEngine {
  constructor() {
    this.soundEnabled = true;
    this.ctx = null;
    this.quranPlayer = new Audio();
    this.sfxPlayer = new Audio();
    this.isPlayingQuran = false;

    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
      };
    }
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
    this.quranPlayer.onended = null;
    this.quranPlayer.onerror = null;
    this.isPlayingQuran = false;

    this.sfxPlayer.pause();
    this.sfxPlayer.currentTime = 0;
    this.sfxPlayer.onended = null;
    this.sfxPlayer.onerror = null;
  }

  speak(text, rate = 0.92, onStart = null, onEnd = null) {
    if (!this.soundEnabled) {
      if (onEnd) onEnd();
      return;
    }
    this.stopAll();
    if ('speechSynthesis' in window) {
      const cleanText = text.replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '').trim();
      const utter = new SpeechSynthesisUtterance(cleanText);
      utter.lang = 'id-ID';
      utter.rate = rate;
      utter.pitch = 1.14;

      const voices = window.speechSynthesis.getVoices();
      const idVoice = voices.find(v => v.lang && v.lang.toLowerCase().includes('id'));
      if (idVoice) utter.voice = idVoice;

      utter.onstart = () => { if (onStart) onStart(); };
      utter.onend = () => { if (onEnd) onEnd(); };
      utter.onerror = () => { if (onEnd) onEnd(); };
      window.speechSynthesis.speak(utter);
    } else {
      if (onStart) onStart();
      setTimeout(() => { if (onEnd) onEnd(); }, 800);
    }
  }

  playLocalAudio(src, fallbackText = '', onEnd = null, rate = 0.88) {
    if (!this.soundEnabled) {
      if (onEnd) onEnd();
      return;
    }
    this.stopAll();
    if (!src) {
      this.speak(fallbackText, rate, null, onEnd);
      return;
    }

    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      if (onEnd) onEnd();
    };

    this.sfxPlayer.src = src;
    this.sfxPlayer.onended = finish;
    this.sfxPlayer.onerror = () => {
      if (settled) return;
      if (fallbackText) {
        this.speak(fallbackText, rate, null, finish);
      } else {
        finish();
      }
    };

    const p = this.sfxPlayer.play();
    if (p && p.catch) {
      p.catch(() => {
        if (this.sfxPlayer.onerror) this.sfxPlayer.onerror();
      });
    }
  }

  playHusaryAyat(surahNum, ayatNum, arabicFallbackText, onEndedCallback, onErrorCallback) {
    this.stopAll();
    const sPad = String(surahNum).padStart(3, '0');
    const aPad = String(ayatNum).padStart(3, '0');
    const url = `https://everyayah.com/data/Husary_128kbps/${sPad}${aPad}.mp3`;

    this.quranPlayer.src = url;
    this.isPlayingQuran = true;

    this.quranPlayer.onended = () => {
      this.isPlayingQuran = false;
      if (onEndedCallback) onEndedCallback();
    };

    let failed = false;
    this.quranPlayer.onerror = () => {
      if (failed) return;
      failed = true;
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

    const pp = this.quranPlayer.play();
    if (pp && pp.catch) pp.catch(() => { if (this.quranPlayer.onerror) this.quranPlayer.onerror(); });
  }

  playNote(freq, duration = 0.15, type = 'sine', delay = 0) {
    if (!this.soundEnabled) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
    gain.gain.setValueAtTime(0.001, this.ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.14, this.ctx.currentTime + delay + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(this.ctx.currentTime + delay);
    osc.stop(this.ctx.currentTime + delay + duration + 0.02);
  }

  playPop() {
    this.playNote(520, 0.11, 'sine', 0);
    this.playNote(680, 0.11, 'sine', 0.05);
  }

  playSnap() {
    this.playNote(440, 0.13, 'triangle', 0);
    this.playNote(659.25, 0.17, 'triangle', 0.07);
  }

  playSuccess() {
    this.playNote(523.25, 0.15, 'triangle', 0);
    this.playNote(659.25, 0.15, 'triangle', 0.1);
    this.playNote(783.99, 0.18, 'triangle', 0.2);
    this.playNote(1046.5, 0.26, 'triangle', 0.3);
  }

  playGentleTryAgain() {
    this.playNote(280, 0.16, 'sine', 0);
    this.playNote(230, 0.20, 'sine', 0.12);
  }
}

const paudAudio = new PaudAudioEngine();
```[cite: 9]

---
