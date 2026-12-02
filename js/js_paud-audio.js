class PaudAudioEngine {
  constructor() {
    this.soundEnabled = true;
    this.ctx = null;
    this.quranPlayer = new Audio();
    this.animalPlayer = new Audio();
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
    this.isPlayingQuran = false;

    this.animalPlayer.pause();
    this.animalPlayer.currentTime = 0;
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

  speakArabic(arabicText, rate = 0.78, onEnd = null) {
    if (!this.soundEnabled) {
      if (onEnd) onEnd();
      return;
    }
    this.stopAll();
    if ('speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance(arabicText);
      utter.lang = 'ar-SA';
      utter.rate = rate;
      utter.pitch = 1.05;
      const voices = window.speechSynthesis.getVoices();
      const arVoice = voices.find(v => v.lang && v.lang.toLowerCase().includes('ar'));
      if (arVoice) utter.voice = arVoice;
      utter.onend = () => { if (onEnd) onEnd(); };
      utter.onerror = () => { if (onEnd) onEnd(); };
      window.speechSynthesis.speak(utter);
    } else if (onEnd) {
      setTimeout(onEnd, 700);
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

  // Real animal sound player with realistic WebAudio bio-acoustic synthesizer fallback
  playAnimalRealSound(animalSpeciesKey, onEndCallback = null) {
    if (!this.soundEnabled) {
      if (onEndCallback) onEndCallback();
      return;
    }
    this.stopAll();
    this.init();

    const realAudioUrls = {
      kucing: 'https://upload.wikimedia.org/wikipedia/commons/6/66/Meow.ogg',
      anjing: 'https://upload.wikimedia.org/wikipedia/commons/d/d2/Barking_dog.ogg',
      sapi: 'https://upload.wikimedia.org/wikipedia/commons/0/0c/Cow_moo.ogg',
      ayam: 'https://upload.wikimedia.org/wikipedia/commons/5/52/Rooster_crowing.ogg',
      bebek: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Duck_quacking.ogg',
      kambing: 'https://upload.wikimedia.org/wikipedia/commons/b/b2/Goat_bleat.ogg',
      domba: 'https://upload.wikimedia.org/wikipedia/commons/3/38/Sheep_bleating.ogg',
      singa: 'https://upload.wikimedia.org/wikipedia/commons/7/73/Lion_roar.ogg',
      katak: 'https://upload.wikimedia.org/wikipedia/commons/8/86/Frog_croaking.ogg',
      gajah: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Elephant_trumpet.ogg',
      burung: 'https://upload.wikimedia.org/wikipedia/commons/9/9b/Bird_singing.ogg',
      kuda: 'https://upload.wikimedia.org/wikipedia/commons/6/63/Horse_neigh.ogg',
      monyet: 'https://upload.wikimedia.org/wikipedia/commons/c/c8/Monkey_chatter.ogg',
      serigala: 'https://upload.wikimedia.org/wikipedia/commons/5/5f/Wolf_howl.ogg',
      lebah: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Bee_buzzing.ogg',
      ular: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Snake_hiss.ogg',
      lumba: 'https://upload.wikimedia.org/wikipedia/commons/0/03/Dolphin_clicks.ogg',
      penguin: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/Penguin_call.ogg'
    };

    const url = realAudioUrls[animalSpeciesKey];
    let fallbackTriggered = false;

    const triggerFallback = () => {
      if (fallbackTriggered) return;
      fallbackTriggered = true;
      this.playSynthAnimalSound(animalSpeciesKey);
      if (onEndCallback) setTimeout(onEndCallback, 1100);
    };

    if (url) {
      this.animalPlayer.src = url;
      this.animalPlayer.volume = 1.0;
      this.animalPlayer.onended = () => {
        if (onEndCallback) onEndCallback();
      };
      this.animalPlayer.onerror = triggerFallback;
      const playPromise = this.animalPlayer.play();
      if (playPromise !== undefined) {
        playPromise.catch(triggerFallback);
      }
      // Safety timeout in case network hangs > 2.2s
      setTimeout(() => {
        if (this.animalPlayer.paused && !fallbackTriggered && this.animalPlayer.currentTime === 0) {
          triggerFallback();
        }
      }, 2200);
    } else {
      triggerFallback();
    }
  }

  playSynthAnimalSound(species) {
    if (!this.soundEnabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const makeOsc = (type, fStart, fEnd, dur, delay = 0, vol = 0.22) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(fStart, now + delay);
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, fEnd), now + delay + dur);
      gain.gain.setValueAtTime(0.001, now + delay);
      gain.gain.exponentialRampToValueAtTime(vol, now + delay + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.03);
    };

    switch (species) {
      case 'kucing': // Meong!
        makeOsc('triangle', 480, 760, 0.28, 0, 0.24);
        makeOsc('triangle', 760, 360, 0.45, 0.26, 0.24);
        break;
      case 'anjing': // Guk! Guk!
        makeOsc('sawtooth', 260, 140, 0.16, 0, 0.25);
        makeOsc('sawtooth', 290, 150, 0.18, 0.24, 0.25);
        break;
      case 'sapi': // Moooo~
        makeOsc('sawtooth', 145, 118, 0.95, 0, 0.22);
        makeOsc('triangle', 290, 236, 0.95, 0, 0.12);
        break;
      case 'ayam': // Kukuruyuuuk!
        makeOsc('sawtooth', 420, 520, 0.16, 0, 0.2);
        makeOsc('sawtooth', 460, 560, 0.16, 0.2, 0.2);
        makeOsc('sawtooth', 520, 680, 0.22, 0.4, 0.22);
        makeOsc('sawtooth', 680, 390, 0.55, 0.62, 0.22);
        break;
      case 'bebek': // Kwek kwek!
        makeOsc('sawtooth', 340, 240, 0.18, 0, 0.24);
        makeOsc('sawtooth', 330, 230, 0.2, 0.24, 0.24);
        makeOsc('sawtooth', 320, 220, 0.22, 0.5, 0.22);
        break;
      case 'kambing':
      case 'domba': // Mbekkk!
        for (let i = 0; i < 6; i++) {
          makeOsc('sawtooth', i % 2 === 0 ? 310 : 275, 260, 0.11, i * 0.1, 0.2);
        }
        break;
      case 'singa': // Aauuumm!
        makeOsc('sawtooth', 170, 72, 0.95, 0, 0.28);
        makeOsc('sine', 110, 55, 0.95, 0.05, 0.25);
        break;
      case 'katak': // Kong kong!
        makeOsc('square', 180, 340, 0.16, 0, 0.18);
        makeOsc('square', 185, 350, 0.18, 0.28, 0.18);
        break;
      case 'gajah': // Trumpet!
        makeOsc('sawtooth', 320, 780, 0.35, 0, 0.24);
        makeOsc('sawtooth', 780, 480, 0.45, 0.34, 0.24);
        break;
      case 'burung': // Cuit cuit!
        makeOsc('sine', 1400, 2200, 0.12, 0, 0.2);
        makeOsc('sine', 1800, 2500, 0.12, 0.16, 0.2);
        makeOsc('sine', 1500, 2300, 0.14, 0.34, 0.2);
        break;
      case 'kuda': // Hihihi!
        for (let i = 0; i < 5; i++) {
          makeOsc('sawtooth', 620 - i * 45, 480 - i * 40, 0.13, i * 0.12, 0.2);
        }
        break;
      case 'lebah': // Bzzzz!
        makeOsc('sawtooth', 195, 225, 0.45, 0, 0.16);
        makeOsc('sawtooth', 225, 185, 0.45, 0.44, 0.16);
        break;
      case 'ular': // Sssss!
        makeOsc('sawtooth', 3200, 2600, 0.75, 0, 0.08);
        break;
      case 'lumba': // Klik-klik-siul!
        makeOsc('sine', 1900, 3200, 0.22, 0, 0.2);
        makeOsc('sine', 2400, 1600, 0.24, 0.25, 0.2);
        break;
      default:
        makeOsc('triangle', 420, 560, 0.25, 0, 0.2);
        makeOsc('triangle', 560, 440, 0.25, 0.25, 0.2);
        break;
    }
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
