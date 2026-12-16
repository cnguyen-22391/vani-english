// Web Speech API (TTS) + Web Audio API (Cheerful Sound Effects)
// Works 100% locally in the browser with zero external audio files.

window.StartersAudio = (function () {
  let audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function isSoundEnabled() {
    return window.StartersStorage.getState().settings.soundEnabled;
  }

  function speak(text, rateOverride) {
    if (!('speechSynthesis' in window)) {
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      const settings = window.StartersStorage.getState().settings;
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = settings.voiceLang || 'en-GB';
      utter.rate = rateOverride || settings.speechRate || 0.9;
      utter.pitch = 1.05;

      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length) {
        const preferred =
          voices.find((v) => v.lang === utter.lang) ||
          voices.find((v) => v.lang.startsWith('en-GB')) ||
          voices.find((v) => v.lang.startsWith('en-US')) ||
          voices.find((v) => v.lang.startsWith('en'));
        if (preferred) utter.voice = preferred;
      }

      window.speechSynthesis.speak(utter);
      return true;
    } catch (e) {
      console.warn('Speech synthesis error:', e);
      return false;
    }
  }

  function playTone(freq, duration, startTimeOffset, type, volume) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;
    const start = ctx.currentTime + (startTimeOffset || 0);
    gain.gain.setValueAtTime(volume || 0.12, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration);
  }

  function playSound(kind) {
    if (!isSoundEnabled()) return;
    try {
      if (kind === 'correct') {
        playTone(523.25, 0.14, 0, 'triangle', 0.14);    // C5
        playTone(659.25, 0.18, 0.1, 'triangle', 0.14);  // E5
        playTone(783.99, 0.24, 0.2, 'triangle', 0.14);  // G5
      } else if (kind === 'wrong') {
        playTone(280, 0.16, 0, 'sine', 0.1);
        playTone(220, 0.22, 0.14, 'sine', 0.1);
      } else if (kind === 'celebrate') {
        playTone(523.25, 0.12, 0, 'triangle', 0.15);
        playTone(659.25, 0.12, 0.1, 'triangle', 0.15);
        playTone(783.99, 0.14, 0.2, 'triangle', 0.15);
        playTone(1046.5, 0.35, 0.32, 'triangle', 0.16);
      } else if (kind === 'star') {
        playTone(659.25, 0.1, 0, 'triangle', 0.14);     // E5
        playTone(880.0, 0.12, 0.08, 'triangle', 0.14);  // A5
        playTone(1174.66, 0.22, 0.16, 'triangle', 0.15); // D6
      } else if (kind === 'levelup') {
        playTone(523.25, 0.11, 0, 'triangle', 0.15);
        playTone(659.25, 0.11, 0.09, 'triangle', 0.15);
        playTone(783.99, 0.11, 0.18, 'triangle', 0.15);
        playTone(1046.5, 0.14, 0.27, 'triangle', 0.16);
        playTone(1318.5, 0.36, 0.39, 'triangle', 0.17);
      } else if (kind === 'click') {
        playTone(600, 0.05, 0, 'sine', 0.06);
      }
    } catch (e) {
      // Ignore Web Audio autoplay restrictions
    }
  }

  // Preload voices in Chrome/Edge
  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = function () {
      window.speechSynthesis.getVoices();
    };
  }

  return {
    speak,
    playSound
  };
})();
