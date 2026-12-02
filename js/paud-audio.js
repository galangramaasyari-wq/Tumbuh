const PaudAudio = {
  idVoice: null,
  currentAudio: null,
  audioCtx: null,

  init() {
    if ('speechSynthesis' in window) {
      const loadVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        this.idVoice =
          voices.find(v => v.lang === 'id-ID' && v.name.toLowerCase().includes('google')) ||
          voices.find(v => v.lang && v.lang.startsWith('id')) ||
          null;
      };
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  },

  speak(text, lang = 'id-ID', rate = 0.92, pitch = 1.1) {
    if (!('speechSynthesis' in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      setTimeout(() => {
        const utter = new SpeechSynthesisUtterance(String(text));
        utter.lang = lang;
        utter.rate = rate;
        utter.pitch = pitch;
        if (this.idVoice && lang.startsWith('id')) {
          utter.voice = this.idVoice;
        }
        window.speechSynthesis.speak(utter);
      }, 50);
    } catch (e) {
      console.warn('TTS error:', e);
    }
  },

  playUrl(url, fallbackText = '') {
    this.stopUrl();
    if (!url) {
      if (fallbackText) this.speak(fallbackText, 'ar-SA', 0.85, 1.0);
      return;
    }
    try {
      this.currentAudio = new Audio(url);
      this.currentAudio.play().catch(() => {
        if (fallbackText) this.speak(fallbackText, 'ar-SA', 0.85, 1.0);
      });
    } catch (e) {
      if (fallbackText) this.speak(fallbackText, 'ar-SA', 0.85, 1.0);
    }
  },

  stopUrl() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }
  },

  playTone(freq = 523.25, duration = 0.25, type = 'sine') {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      if (!this.audioCtx) this.audioCtx = new AudioContext();
      if (this.audioCtx.state === 'suspended') this.audioCtx.resume();

      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
      gain.gain.setValueAtTime(0.22, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + duration);
    } catch (e) {
      console.warn('WebAudio error:', e);
    }
  },

  playSuccess() {
    this.playTone(523.25, 0.14, 'triangle');
    setTimeout(() => this.playTone(659.25, 0.14, 'triangle'), 110);
    setTimeout(() => this.playTone(783.99, 0.26, 'triangle'), 220);
  },

  playWrong() {
    this.playTone(220, 0.22, 'sawtooth');
  }
};
