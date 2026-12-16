// Upgraded Audio Engine:
// 1. Real Human Pronunciation MP3s (via Free Dictionary API, cached locally in memory) for single words when online
// 2. Smart Natural/Neural TTS Voice Ranking (Microsoft Online Natural, Google UK/US, Apple Enhanced/Siri)
// 3. Clean pitch=1.0 playback & click-free Web Audio API sound effects

window.StartersAudio = (function () {
  let audioCtx = null;
  let currentHtmlAudio = null;
  let speakTimer = null;
  const wordAudioCache = {}; // { 'cat|en-GB': url | null }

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

  function stopAllAudio() {
    clearTimeout(speakTimer);
    if (currentHtmlAudio) {
      try {
        currentHtmlAudio.pause();
        currentHtmlAudio.currentTime = 0;
      } catch (e) {}
      currentHtmlAudio = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
  }

  // Score English voices: strongly prefer warm, clear FEMALE neural/natural voices for kids
  function isFemaleVoiceName(name) {
    const n = (name || '').toLowerCase();
    if (n.includes('female')) return true;
    const femaleNames = [
      'libby', 'sonia', 'maisie', 'jenny', 'aria', 'ava', 'emma', 'michelle', 'ana',
      'samantha', 'serena', 'kate', 'karen', 'moira', 'tessa', 'fiona', 'victoria',
      'martha', 'stephanie', 'allison', 'zoe', 'nicky', 'susan', 'hazel', 'zira',
      'clara', 'emily', 'natasha', 'neerja', 'sara', 'jessica', 'linda', 'catherine'
    ];
    return femaleNames.some((f) => n.includes(f));
  }

  function isMaleVoiceName(name) {
    const n = (name || '').toLowerCase();
    if (n.includes(' male') || n.includes('(male')) return true;
    const maleNames = [
      'david', 'george', 'mark', 'ryan', 'thomas', 'guy', 'christopher', 'eric',
      'andrew', 'brian', 'daniel', 'arthur', 'oliver', 'alex', 'fred', 'aaron',
      'gordon', 'rishi', 'james', 'liam', 'connor', 'william', 'roger', 'steffan'
    ];
    return maleNames.some((m) => n.includes(m));
  }

  function scoreVoice(voice, targetLang) {
    const name = (voice.name || '').toLowerCase();
    const lang = (voice.lang || '').toLowerCase();
    const target = (targetLang || 'en-GB').toLowerCase();
    let score = 0;

    // Language match
    if (lang === target) score += 55;
    else if (lang.startsWith(target.slice(0, 2))) score += 20;
    else return -1000;

    // Strong preference for Female voices
    if (isFemaleVoiceName(name)) score += 110;
    if (isMaleVoiceName(name)) score -= 120;

    // Top-tier Neural / Online / Enhanced voices
    if (name.includes('natural')) score += 130;
    if (name.includes('online')) score += 65;
    if (name.includes('neural')) score += 105;
    if (name.includes('google')) score += 100;
    if (name.includes('premium') || name.includes('enhanced')) score += 95;
    if (name.includes('siri')) score += 85;

    // Extra boost for warmest kid-friendly female voices
    const topKidFemale = ['libby', 'sonia', 'maisie', 'jenny', 'aria', 'ava', 'samantha', 'serena', 'google uk english female', 'google us english'];
    if (topKidFemale.some((n) => name.includes(n))) score += 45;

    // Penalize legacy robotic voices
    if (name.includes('espeak') || name.includes('compact')) score -= 65;
    if (name.includes('microsoft zira') || name.includes('microsoft hazel')) score -= 15;

    return score;
  }

  function getEnglishVoices(targetLang) {
    if (!('speechSynthesis' in window)) return [];
    const all = window.speechSynthesis.getVoices() || [];
    const lang = targetLang || window.StartersStorage.getState().settings.voiceLang || 'en-GB';
    return all
      .filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'))
      .sort((a, b) => scoreVoice(b, lang) - scoreVoice(a, lang));
  }

  function pickBestVoice(targetLang, preferredVoiceName) {
    const voices = getEnglishVoices(targetLang);
    if (!voices.length) return null;
    if (preferredVoiceName && preferredVoiceName !== 'auto') {
      const exact = voices.find((v) => v.name === preferredVoiceName);
      if (exact) return exact;
    }
    return voices[0];
  }

  function speakWithTTS(text, rateOverride) {
    if (!('speechSynthesis' in window)) return false;
    try {
      const settings = window.StartersStorage.getState().settings;
      const targetLang = settings.voiceLang || 'en-GB';
      const rate = Math.max(0.55, Math.min(1.25, rateOverride || settings.speechRate || 0.9));

      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = targetLang;
      utter.rate = rate;
      utter.pitch = 1.0; // Natural pitch avoids robotic/crackly distortion
      utter.volume = 1.0;

      const best = pickBestVoice(targetLang, settings.voiceName);
      if (best) {
        utter.voice = best;
        utter.lang = best.lang;
      }

      // Small delay after cancel prevents Chrome/Safari audio stutter
      speakTimer = setTimeout(() => {
        try {
          window.speechSynthesis.speak(utter);
        } catch (e) {
          console.warn('TTS speak error:', e);
        }
      }, 40);
      return true;
    } catch (e) {
      console.warn('Speech synthesis error:', e);
      return false;
    }
  }

  function isSingleVocabularyWord(text) {
    return /^[a-zA-Z-]+$/.test((text || '').trim());
  }

  async function fetchHumanWordAudioUrl(word, targetLang) {
    const clean = word.trim().toLowerCase();
    const key = `${clean}|${targetLang}`;
    if (key in wordAudioCache) return wordAudioCache[key];

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1400);
    try {
      const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(clean)}`, {
        signal: controller.signal
      });
      clearTimeout(timeout);
      if (!res.ok) {
        wordAudioCache[key] = null;
        return null;
      }
      const data = await res.json();
      const urls = [];
      if (Array.isArray(data)) {
        data.forEach((entry) => {
          (entry.phonetics || []).forEach((p) => {
            if (p.audio && p.audio.startsWith('http')) urls.push(p.audio);
          });
        });
      }
      if (!urls.length) {
        wordAudioCache[key] = null;
        return null;
      }
      const wantUK = (targetLang || 'en-GB').toLowerCase().includes('gb');
      const preferred =
        urls.find((u) => (wantUK ? u.includes('-uk.') : u.includes('-us.'))) ||
        urls.find((u) => u.includes('-uk.') || u.includes('-us.')) ||
        urls[0];
      wordAudioCache[key] = preferred;
      return preferred;
    } catch (e) {
      clearTimeout(timeout);
      return null;
    }
  }

  function playHtmlAudio(url, rate) {
    return new Promise((resolve, reject) => {
      const audio = new Audio(url);
      audio.playbackRate = Math.max(0.65, Math.min(1.2, rate || 1.0));
      currentHtmlAudio = audio;
      audio.onended = () => {
        if (currentHtmlAudio === audio) currentHtmlAudio = null;
        resolve(true);
      };
      audio.onerror = () => {
        if (currentHtmlAudio === audio) currentHtmlAudio = null;
        reject(new Error('Audio playback failed'));
      };
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(reject);
      }
    });
  }

  function speak(text, rateOverride) {
    if (!text) return false;
    stopAllAudio();

    const settings = window.StartersStorage.getState().settings;
    const useHuman = settings.useHumanWordAudio !== false;
    const targetLang = settings.voiceLang || 'en-GB';

    // For single vocabulary words when online, try real studio human pronunciation first
    if (useHuman && navigator.onLine && isSingleVocabularyWord(text)) {
      const rate = rateOverride ? Math.max(0.7, rateOverride) : 1.0;
      fetchHumanWordAudioUrl(text, targetLang).then((url) => {
        if (url) {
          playHtmlAudio(url, rate).catch(() => {
            speakWithTTS(text, rateOverride);
          });
        } else {
          speakWithTTS(text, rateOverride);
        }
      });
      return true;
    }

    return speakWithTTS(text, rateOverride);
  }

  // Smooth attack/release envelope prevents pops/crackles in Web Audio SFX
  function playTone(freq, duration, startTimeOffset, type, volume) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;

    const start = ctx.currentTime + (startTimeOffset || 0);
    const peak = volume || 0.1;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(peak, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  function playSound(kind) {
    if (!isSoundEnabled()) return;
    try {
      if (kind === 'correct') {
        playTone(523.25, 0.14, 0, 'sine', 0.11);     // C5
        playTone(659.25, 0.18, 0.09, 'sine', 0.11);  // E5
        playTone(783.99, 0.24, 0.18, 'sine', 0.12);  // G5
      } else if (kind === 'wrong') {
        playTone(280, 0.15, 0, 'sine', 0.08);
        playTone(220, 0.2, 0.12, 'sine', 0.08);
      } else if (kind === 'celebrate') {
        playTone(523.25, 0.12, 0, 'sine', 0.12);
        playTone(659.25, 0.12, 0.09, 'sine', 0.12);
        playTone(783.99, 0.14, 0.18, 'sine', 0.12);
        playTone(1046.5, 0.34, 0.29, 'sine', 0.13);
      } else if (kind === 'star') {
        playTone(659.25, 0.1, 0, 'sine', 0.11);      // E5
        playTone(880.0, 0.12, 0.08, 'sine', 0.11);   // A5
        playTone(1174.66, 0.22, 0.16, 'sine', 0.12); // D6
      } else if (kind === 'levelup') {
        playTone(523.25, 0.11, 0, 'sine', 0.12);
        playTone(659.25, 0.11, 0.09, 'sine', 0.12);
        playTone(783.99, 0.11, 0.18, 'sine', 0.12);
        playTone(1046.5, 0.14, 0.27, 'sine', 0.13);
        playTone(1318.5, 0.34, 0.39, 'sine', 0.13);
      } else if (kind === 'click') {
        playTone(580, 0.045, 0, 'sine', 0.045);
      }
    } catch (e) {
      // Ignore Web Audio autoplay restrictions
    }
  }

  // Preload voices in Chrome/Edge/Safari
  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = function () {
      window.speechSynthesis.getVoices();
    };
  }

  return {
    speak,
    stopAllAudio,
    playSound,
    getEnglishVoices,
    pickBestVoice,
    isFemaleVoiceName
  };
})();
