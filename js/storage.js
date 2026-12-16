// Local Storage Manager for StarSteps (100% Local-First Persistence)
// Supports both Cambridge Pre-A1 Starters (3 Months) and A1 Movers (6 Months)
// with completely isolated progress per level + unified local backup/sync.

window.StartersStorage = (function () {
  const STORAGE_KEY = 'starsteps_pre_a1_v1';

  const COURSES = {
    starters: {
      id: 'starters',
      shortName: 'Starters',
      name: 'Pre-A1 Starters',
      fullTitle: 'Cambridge Pre-A1 Starters',
      durationMonths: 3,
      durationDays: 90,
      badge: '⭐',
      tagline: '3-Month Prep'
    },
    movers: {
      id: 'movers',
      shortName: 'Movers',
      name: 'A1 Movers',
      fullTitle: 'Cambridge A1 Movers',
      durationMonths: 6,
      durationDays: 180,
      badge: '🚀',
      tagline: '6-Month Prep'
    }
  };

  function getTodayKey(dateObj) {
    const d = dateObj || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function createEmptyLevelState(startDate) {
    return {
      startDate: startDate || getTodayKey(),
      vocab: {
        learnedWords: {},      // { wordId: { topicId, masteredAt, reviews } }
        completedTopics: {},   // { topicId: { completedAt, bestScore } }
        dailyNewWords: {}      // { 'YYYY-MM-DD': [wordId, ...] }
      },
      roadmap: {
        completedTasks: {}     // { taskId: 'YYYY-MM-DD' }
      },
      skills: {
        listening: { completedIds: [], bestScore: 0, attempts: 0 },
        reading: { completedIds: [], bestScore: 0, attempts: 0 },
        speaking: { completedIds: [], attempts: 0 }
      },
      mockTests: {},           // { testId: { bestShields, bestPct, attempts, completedAt } }
      dailyActivity: {},       // { 'YYYY-MM-DD': { words: 0, exercises: 0, stars: 0 } }
      history: [],             // [{ id, date, timestamp, type, title, detail, stars }]
      totalStars: 0
    };
  }

  function createDefaultState() {
    const today = getTodayKey();
    return {
      version: 2,
      activeLevel: 'starters',
      profile: {
        name: 'Little Star',
        avatar: '🦁',
        dailyWordGoal: 10
      },
      settings: {
        soundEnabled: true,
        speechRate: 0.9,
        voiceLang: 'en-GB',
        voiceName: 'auto',
        useHumanWordAudio: true
      },
      levels: {
        starters: createEmptyLevelState(today),
        movers: createEmptyLevelState(today)
      }
    };
  }

  function normalizeLevelState(raw, fallbackStart) {
    const def = createEmptyLevelState(fallbackStart);
    if (!raw || typeof raw !== 'object') return def;
    return {
      startDate: raw.startDate || def.startDate,
      vocab: {
        learnedWords: (raw.vocab && raw.vocab.learnedWords) || {},
        completedTopics: (raw.vocab && raw.vocab.completedTopics) || {},
        dailyNewWords: (raw.vocab && raw.vocab.dailyNewWords) || {}
      },
      roadmap: {
        completedTasks: (raw.roadmap && raw.roadmap.completedTasks) || {}
      },
      skills: {
        listening: { ...def.skills.listening, ...((raw.skills && raw.skills.listening) || {}) },
        reading: { ...def.skills.reading, ...((raw.skills && raw.skills.reading) || {}) },
        speaking: { ...def.skills.speaking, ...((raw.skills && raw.skills.speaking) || {}) }
      },
      mockTests: (raw.mockTests && typeof raw.mockTests === 'object') ? raw.mockTests : {},
      dailyActivity: raw.dailyActivity || {},
      history: Array.isArray(raw.history) ? raw.history : [],
      totalStars: typeof raw.totalStars === 'number' ? raw.totalStars : 0
    };
  }

  function migrateAndNormalize(parsed) {
    const def = createDefaultState();
    if (!parsed || typeof parsed !== 'object') return def;

    // Migrate legacy v1 (Starters-only) schema seamlessly
    if (!parsed.levels) {
      const legacyStart = (parsed.profile && parsed.profile.startDate) || getTodayKey();
      return {
        version: 2,
        activeLevel: 'starters',
        profile: {
          name: (parsed.profile && parsed.profile.name) || def.profile.name,
          avatar: (parsed.profile && parsed.profile.avatar) || def.profile.avatar,
          dailyWordGoal: (parsed.profile && parsed.profile.dailyWordGoal) || 10
        },
        settings: { ...def.settings, ...(parsed.settings || {}) },
        levels: {
          starters: normalizeLevelState(
            {
              startDate: legacyStart,
              vocab: parsed.vocab,
              roadmap: parsed.roadmap,
              skills: parsed.skills,
              dailyActivity: parsed.dailyActivity,
              history: parsed.history,
              totalStars: parsed.totalStars
            },
            legacyStart
          ),
          movers: createEmptyLevelState(getTodayKey())
        }
      };
    }

    const active = COURSES[parsed.activeLevel] ? parsed.activeLevel : 'starters';
    return {
      version: 2,
      activeLevel: active,
      profile: { ...def.profile, ...(parsed.profile || {}) },
      settings: { ...def.settings, ...(parsed.settings || {}) },
      levels: {
        starters: normalizeLevelState(parsed.levels.starters),
        movers: normalizeLevelState(parsed.levels.movers)
      }
    };
  }

  let state = load();
  let linkedFileHandle = null;
  let fileWriteTimer = null;
  let lastStarEvent = null;

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      return migrateAndNormalize(JSON.parse(raw));
    } catch (e) {
      console.warn('Could not load local data, starting fresh:', e);
      return createDefaultState();
    }
  }

  function supportsFileSystemAccess() {
    return typeof window.showSaveFilePicker === 'function' && typeof window.showOpenFilePicker === 'function';
  }

  function getLinkedFileName() {
    return linkedFileHandle ? linkedFileHandle.name : null;
  }

  async function writeToLinkedFile() {
    if (!linkedFileHandle) return;
    try {
      const writable = await linkedFileHandle.createWritable();
      await writable.write(JSON.stringify(state, null, 2));
      await writable.close();
    } catch (e) {
      console.warn('Auto-save to linked file failed:', e);
    }
  }

  function scheduleFileWrite() {
    if (!linkedFileHandle) return;
    clearTimeout(fileWriteTimer);
    fileWriteTimer = setTimeout(writeToLinkedFile, 400);
  }

  async function linkNewLocalFile() {
    if (!supportsFileSystemAccess()) {
      throw new Error('Your browser or file:// mode does not support direct file linking. Use Export/Import or Sync Code instead.');
    }
    const handle = await window.showSaveFilePicker({
      suggestedName: 'starsteps-data.json',
      types: [{ description: 'JSON Data File', accept: { 'application/json': ['.json'] } }]
    });
    linkedFileHandle = handle;
    await writeToLinkedFile();
    return handle.name;
  }

  async function openExistingLocalFile() {
    if (!supportsFileSystemAccess()) {
      throw new Error('Your browser or file:// mode does not support direct file linking. Use Export/Import or Sync Code instead.');
    }
    const [handle] = await window.showOpenFilePicker({
      multiple: false,
      types: [{ description: 'JSON Data File', accept: { 'application/json': ['.json'] } }]
    });
    const file = await handle.getFile();
    const text = await file.text();
    importJSON(text);
    linkedFileHandle = handle;
    return handle.name;
  }

  function unlinkLocalFile() {
    linkedFileHandle = null;
  }

  function exportSyncCode() {
    const json = JSON.stringify(state);
    const bytes = new TextEncoder().encode(json);
    let binary = '';
    bytes.forEach((b) => (binary += String.fromCharCode(b)));
    return 'STARSTEPS1:' + btoa(binary);
  }

  function importSyncCode(code) {
    const trimmed = String(code || '').trim();
    if (!trimmed.startsWith('STARSTEPS1:')) {
      throw new Error('Invalid sync code format. Please copy the full code starting with STARSTEPS1:');
    }
    const b64 = trimmed.slice('STARSTEPS1:'.length);
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    return importJSON(json);
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }
    scheduleFileWrite();
  }

  function getState() {
    return state;
  }

  function getActiveLevel() {
    return state.activeLevel || 'starters';
  }

  function setActiveLevel(level) {
    if (!COURSES[level]) return;
    state.activeLevel = level;
    save();
  }

  function getCourseMeta(level) {
    const id = level || getActiveLevel();
    return COURSES[id] || COURSES.starters;
  }

  function getCourseData(level) {
    const id = level || getActiveLevel();
    return id === 'movers' ? window.MoversData : window.StartersData;
  }

  function getLevelState(level) {
    const id = level || getActiveLevel();
    if (!state.levels[id]) {
      state.levels[id] = createEmptyLevelState(getTodayKey());
    }
    return state.levels[id];
  }

  function ensureTodayActivity() {
    const lv = getLevelState();
    const today = getTodayKey();
    if (!lv.dailyActivity[today]) {
      lv.dailyActivity[today] = { words: 0, exercises: 0, stars: 0 };
    }
    return lv.dailyActivity[today];
  }

  function addHistory(type, title, detail, stars) {
    const lv = getLevelState();
    const now = new Date();
    lv.history.unshift({
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      date: getTodayKey(now),
      timestamp: now.toISOString(),
      type,
      title,
      detail,
      stars: stars || 0
    });
    if (lv.history.length > 250) {
      lv.history = lv.history.slice(0, 250);
    }
  }

  function addStars(amount) {
    if (!amount || amount <= 0) return { added: 0, prevTotal: getLevelState().totalStars, newTotal: getLevelState().totalStars, leveledUp: false };
    const lv = getLevelState();
    const prevTotal = lv.totalStars;
    const prevRank = getLevelInfo(prevTotal);
    lv.totalStars += amount;
    const newTotal = lv.totalStars;
    const newRank = getLevelInfo(newTotal);
    const act = ensureTodayActivity();
    act.stars += amount;
    const ev = {
      added: amount,
      prevTotal,
      newTotal,
      leveledUp: prevRank.title !== newRank.title,
      rank: newRank
    };
    lastStarEvent = ev;
    return ev;
  }

  function getLastStarEvent() {
    return lastStarEvent;
  }

  function recordLessonReward(type, title, detail, stars) {
    const amount = Math.max(1, Number(stars) || 5);
    const act = ensureTodayActivity();
    act.exercises += 1;
    const starResult = addStars(amount);
    addHistory(type || 'vocabulary', title, detail, amount);
    save();
    return starResult;
  }

  function getTodayStars() {
    const lv = getLevelState();
    const today = getTodayKey();
    const act = lv.dailyActivity[today];
    return act ? act.stars || 0 : 0;
  }

  function recordWordLearned(wordId, topicId) {
    const lv = getLevelState();
    const today = getTodayKey();
    const isNew = !lv.vocab.learnedWords[wordId];
    if (isNew) {
      lv.vocab.learnedWords[wordId] = {
        topicId,
        masteredAt: today,
        reviews: 1
      };
      if (!lv.vocab.dailyNewWords[today]) {
        lv.vocab.dailyNewWords[today] = [];
      }
      if (!lv.vocab.dailyNewWords[today].includes(wordId)) {
        lv.vocab.dailyNewWords[today].push(wordId);
      }
      const act = ensureTodayActivity();
      act.words += 1;
      addStars(2);
    } else {
      lv.vocab.learnedWords[wordId].reviews += 1;
    }
    save();
    return isNew;
  }

  function recordTopicCompleted(topicId, topicTitle, score, total) {
    const lv = getLevelState();
    const today = getTodayKey();
    const prev = lv.vocab.completedTopics[topicId];
    const bestScore = prev ? Math.max(prev.bestScore, score) : score;
    lv.vocab.completedTopics[topicId] = {
      completedAt: today,
      bestScore
    };
    const starsEarned = score >= total ? 25 : score >= 8 ? 20 : score >= 5 ? 15 : 10;
    const act = ensureTodayActivity();
    act.exercises += 1;
    addStars(starsEarned);
    addHistory(
      'vocabulary',
      `Completed Topic: ${topicTitle}`,
      `Scored ${score}/${total} in the 10-word mastery quiz.`,
      starsEarned
    );
    save();
    return starsEarned;
  }

  function recordSkillResult(skillType, completedItemIds, score, total, label) {
    const lv = getLevelState();
    const bucket = lv.skills[skillType];
    if (!bucket) return 0;
    bucket.attempts += 1;
    if (typeof score === 'number' && typeof bucket.bestScore === 'number') {
      const pct = total > 0 ? Math.round((score / total) * 100) : 0;
      bucket.bestScore = Math.max(bucket.bestScore, pct);
    }
    completedItemIds.forEach((id) => {
      if (!bucket.completedIds.includes(id)) {
        bucket.completedIds.push(id);
      }
    });
    const starsEarned = skillType === 'speaking' ? 10 : Math.max(5, (score || 1) * 3);
    const act = ensureTodayActivity();
    act.exercises += 1;
    addStars(starsEarned);
    addHistory(
      skillType,
      label || `${skillType.charAt(0).toUpperCase() + skillType.slice(1)} Practice`,
      total ? `Scored ${score}/${total} (${Math.round((score / total) * 100)}%)` : 'Practiced speaking aloud!',
      starsEarned
    );
    save();
    return starsEarned;
  }

  function recordMockTestResult(testId, testTitle, shields, pct) {
    const lv = getLevelState();
    if (!lv.mockTests) lv.mockTests = {};
    const prev = lv.mockTests[testId];
    const today = getTodayKey();
    lv.mockTests[testId] = {
      bestShields: prev ? Math.max(prev.bestShields, shields) : shields,
      bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
      attempts: prev ? prev.attempts + 1 : 1,
      completedAt: today
    };
    const starsEarned = pct >= 90 ? 40 : pct >= 75 ? 30 : 25;
    const act = ensureTodayActivity();
    act.exercises += 1;
    addStars(starsEarned);
    addHistory(
      'mocktest',
      `Full Mock Test: ${testTitle}`,
      `Earned ${shields}/15 Shields (${pct}%)`,
      starsEarned
    );
    save();
    return starsEarned;
  }

  function toggleRoadmapTask(taskId, taskText) {
    const lv = getLevelState();
    const today = getTodayKey();
    if (lv.roadmap.completedTasks[taskId]) {
      delete lv.roadmap.completedTasks[taskId];
    } else {
      lv.roadmap.completedTasks[taskId] = today;
      addStars(5);
      addHistory('roadmap', 'Roadmap Milestone Done', taskText || taskId, 5);
    }
    save();
    return !!lv.roadmap.completedTasks[taskId];
  }

  function updateProfile(updates) {
    const { startDate, ...profileUpdates } = updates || {};
    state.profile = { ...state.profile, ...profileUpdates };
    if (startDate) {
      getLevelState().startDate = startDate;
    }
    save();
  }

  function updateSettings(updates) {
    state.settings = { ...state.settings, ...updates };
    save();
  }

  function getTodayWordCount() {
    const lv = getLevelState();
    const today = getTodayKey();
    const list = lv.vocab.dailyNewWords[today] || [];
    return list.length;
  }

  function getStreak() {
    const lv = getLevelState();
    let streak = 0;
    const d = new Date();
    const todayKey = getTodayKey(d);
    if (
      lv.dailyActivity[todayKey] &&
      (lv.dailyActivity[todayKey].words > 0 || lv.dailyActivity[todayKey].exercises > 0 || lv.dailyActivity[todayKey].stars > 0)
    ) {
      streak = 1;
      d.setDate(d.getDate() - 1);
    } else {
      d.setDate(d.getDate() - 1);
    }
    while (true) {
      const k = getTodayKey(d);
      const act = lv.dailyActivity[k];
      if (act && (act.words > 0 || act.exercises > 0 || act.stars > 0)) {
        streak += 1;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  function getDayOfJourney() {
    const lv = getLevelState();
    const meta = getCourseMeta();
    const start = new Date(lv.startDate + 'T00:00:00');
    const now = new Date();
    const diffMs = now.getTime() - start.getTime();
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;
    return Math.max(1, Math.min(meta.durationDays, days));
  }

  function getLast7DaysActivity() {
    const lv = getLevelState();
    const days = [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = getTodayKey(d);
      const act = lv.dailyActivity[key] || { words: 0, exercises: 0, stars: 0 };
      days.push({
        key,
        label: dayNames[d.getDay()],
        isToday: i === 0,
        words: act.words || 0,
        exercises: act.exercises || 0,
        stars: act.stars || 0
      });
    }
    return days;
  }

  function getLevelInfo(starOverride) {
    const lv = getLevelState();
    const meta = getCourseMeta();
    const s = typeof starOverride === 'number' ? starOverride : lv.totalStars;
    if (s >= 600) return { title: `${meta.shortName} Champion`, badge: '👑', min: 600, next: 1000 };
    if (s >= 350) return { title: 'Super Speaker', badge: '🏆', min: 350, next: 600 };
    if (s >= 180) return { title: 'Word Wizard', badge: '🧙', min: 180, next: 350 };
    if (s >= 70) return { title: 'Bright Learner', badge: '🌟', min: 70, next: 180 };
    return { title: `${meta.shortName} Explorer`, badge: meta.badge, min: 0, next: 70 };
  }

  function getStorageSizeKB() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || '';
      return (new Blob([raw]).size / 1024).toFixed(2);
    } catch (e) {
      return '0.00';
    }
  }

  function exportJSON() {
    return JSON.stringify(state, null, 2);
  }

  function importJSON(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== 'object' || (!parsed.levels && !parsed.vocab)) {
      throw new Error('Invalid StarSteps backup file.');
    }
    const migrated = migrateAndNormalize(parsed);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
    state = migrated;
    return state;
  }

  function resetCurrentLevel() {
    const id = getActiveLevel();
    state.levels[id] = createEmptyLevelState(getTodayKey());
    save();
    return state;
  }

  function resetAll() {
    localStorage.removeItem(STORAGE_KEY);
    state = createDefaultState();
    save();
    return state;
  }

  return {
    COURSES,
    getState,
    getActiveLevel,
    setActiveLevel,
    getCourseMeta,
    getCourseData,
    getLevelState,
    getTodayKey,
    recordWordLearned,
    recordTopicCompleted,
    recordSkillResult,
    recordMockTestResult,
    recordLessonReward,
    toggleRoadmapTask,
    updateProfile,
    updateSettings,
    getTodayWordCount,
    getTodayStars,
    getLastStarEvent,
    getStreak,
    getDayOfJourney,
    getLast7DaysActivity,
    getLevelInfo,
    getStorageSizeKB,
    exportJSON,
    importJSON,
    resetCurrentLevel,
    resetAll,
    supportsFileSystemAccess,
    getLinkedFileName,
    linkNewLocalFile,
    openExistingLocalFile,
    unlinkLocalFile,
    exportSyncCode,
    importSyncCode
  };
})();
