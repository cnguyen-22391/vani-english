// Main Application Router & UI Controller (Starters + Movers Dual Course)

window.StartersApp = (function () {
  let currentView = 'dashboard';
  let pickedAvatar = '🦁';

  function getViewTitle(viewName) {
    const meta = window.StartersStorage.getCourseMeta();
    const map = {
      dashboard: `${meta.shortName} Dashboard`,
      roadmap: `${meta.durationMonths}-Month ${meta.shortName} Plan`,
      vocabulary: `${meta.shortName} Vocabulary (10 Words/Day)`,
      skills: `${meta.shortName} Skills Practice`,
      history: `${meta.shortName} History & Local Data`
    };
    return map[viewName] || 'StarSteps';
  }

  function applyLevelTheme() {
    const S = window.StartersStorage;
    const level = S.getActiveLevel();
    const meta = S.getCourseMeta();

    document.body.classList.toggle('theme-movers', level === 'movers');

    const brandLogo = document.getElementById('brand-logo');
    const brandSub = document.getElementById('brand-subtitle');
    const navRoadmap = document.getElementById('nav-roadmap-label');
    const mobileRoadmap = document.getElementById('mobile-roadmap-label');

    if (brandLogo) brandLogo.textContent = meta.badge;
    if (brandSub) brandSub.textContent = `${meta.name} • ${meta.tagline}`;
    if (navRoadmap) navRoadmap.textContent = `${meta.durationMonths}-Month Plan`;
    if (mobileRoadmap) mobileRoadmap.textContent = `${meta.durationMonths}-Mo`;

    document.querySelectorAll('.level-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.level === level);
    });
  }

  function switchLevel(level) {
    const S = window.StartersStorage;
    if (S.getActiveLevel() === level) return;
    S.setActiveLevel(level);
    const meta = S.getCourseMeta();
    applyLevelTheme();
    updateTopbar();
    showToast(`Switched to ${meta.fullTitle} (${meta.durationMonths}-Month Plan) ${meta.badge}`);
    navigate(currentView, { resetHub: true, resetLevel: true });
  }

  function navigate(viewName, params) {
    if (!window.StartersViews[viewName]) viewName = 'dashboard';
    currentView = viewName;

    const titleEl = document.getElementById('page-title');
    if (titleEl) titleEl.textContent = getViewTitle(viewName);

    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === viewName);
    });

    const main = document.getElementById('view-container');
    window.StartersViews[viewName](main, params || {});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateTopbar() {
    const S = window.StartersStorage;
    const state = S.getState();
    const lv = S.getLevelState();
    const meta = S.getCourseMeta();

    const dayEl = document.getElementById('stat-day');
    const streakEl = document.getElementById('stat-streak');
    const starsEl = document.getElementById('stat-stars');
    const soundBtn = document.getElementById('btn-sound-toggle');

    if (dayEl) dayEl.textContent = `Day ${S.getDayOfJourney()} / ${meta.durationDays}`;
    if (streakEl) streakEl.textContent = `${S.getStreak()}d`;
    if (starsEl) starsEl.textContent = `${lv.totalStars}`;
    if (soundBtn) {
      soundBtn.textContent = state.settings.soundEnabled ? '🔊' : '🔇';
      soundBtn.title = state.settings.soundEnabled ? 'Sound Effects: ON' : 'Sound Effects: OFF';
    }
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('app-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('hidden');
    }, 2800);
  }

  function openProfileModal() {
    const modal = document.getElementById('profile-modal');
    const S = window.StartersStorage;
    const state = S.getState();
    const lv = S.getLevelState();
    const meta = S.getCourseMeta();

    pickedAvatar = state.profile.avatar;
    document.getElementById('profile-name-input').value = state.profile.name;
    document.getElementById('profile-start-input').value = lv.startDate;
    const startLabel = document.getElementById('profile-start-label');
    if (startLabel) {
      startLabel.textContent = `${meta.shortName} (${meta.durationMonths}-Month) Start Date`;
    }

    document.querySelectorAll('.avatar-opt').forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.avatar === state.profile.avatar);
    });

    modal.classList.remove('hidden');
  }

  function init() {
    // Course Level Switcher bindings (Sidebar + Mobile Topbar)
    document.querySelectorAll('.level-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.StartersAudio.playSound('click');
        switchLevel(btn.dataset.level);
      });
    });

    // Nav bindings
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.StartersAudio.playSound('click');
        navigate(btn.dataset.nav, { resetHub: true });
      });
    });

    // Sync & Backup quick shortcut
    const syncBtn = document.getElementById('btn-sync-open');
    if (syncBtn) {
      syncBtn.addEventListener('click', () => {
        window.StartersAudio.playSound('click');
        navigate('history');
      });
    }

    // Sound toggle
    document.getElementById('btn-sound-toggle').addEventListener('click', () => {
      const S = window.StartersStorage;
      const enabled = !S.getState().settings.soundEnabled;
      S.updateSettings({ soundEnabled: enabled });
      updateTopbar();
      showToast(enabled ? 'Sound effects turned ON 🔊' : 'Sound effects muted 🔇');
    });

    // Profile modal
    document.getElementById('btn-profile-open').addEventListener('click', openProfileModal);
    document.getElementById('profile-cancel').addEventListener('click', () => {
      document.getElementById('profile-modal').classList.add('hidden');
    });

    document.querySelectorAll('.avatar-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        pickedAvatar = btn.dataset.avatar;
        document.querySelectorAll('.avatar-opt').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });

    document.getElementById('profile-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('profile-name-input').value.trim() || 'Little Star';
      const startDate = document.getElementById('profile-start-input').value || window.StartersStorage.getTodayKey();
      window.StartersStorage.updateProfile({ name, avatar: pickedAvatar, startDate });
      document.getElementById('profile-modal').classList.add('hidden');
      updateTopbar();
      showToast(`Profile saved for ${name}! ${pickedAvatar}`);
      navigate(currentView);
    });

    applyLevelTheme();
    updateTopbar();
    navigate('dashboard');
  }

  document.addEventListener('DOMContentLoaded', init);

  return {
    navigate,
    switchLevel,
    updateTopbar,
    showToast
  };
})();
