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
      mocktests: `${meta.shortName} Full Mock Tests (10)`,
      history: `${meta.shortName} History & Local Data`
    };
    return map[viewName] || 'StarSteps';
  }

  function applyLevelTheme() {
    const S = window.StartersStorage;
    const level = S.getActiveLevel();
    const meta = S.getCourseMeta();

    document.body.classList.toggle('theme-movers', level === 'movers');
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', level === 'movers' ? '#0D9488' : '#3B82F6');
    }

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

  let rewardOnCollect = null;

  function animateStarBump(amount) {
    const pill = document.getElementById('stat-stars-pill');
    if (pill) {
      pill.classList.remove('star-bump');
      void pill.offsetWidth;
      pill.classList.add('star-bump');
    }

    if (amount && amount > 0) {
      const layer = document.getElementById('star-float-layer');
      if (layer) {
        const pop = document.createElement('div');
        pop.className = 'star-float-pop';
        pop.textContent = `+${amount} ⭐`;
        layer.appendChild(pop);
        setTimeout(() => pop.remove(), 1250);
      }
    }
  }

  function closeStarReward() {
    const modal = document.getElementById('star-reward-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    animateStarBump(0);
    const cb = rewardOnCollect;
    rewardOnCollect = null;
    if (typeof cb === 'function') cb();
  }

  function showStarReward(opts) {
    const options = opts || {};
    const S = window.StartersStorage;
    const lv = S.getLevelState();
    const lastEv = S.getLastStarEvent();

    const starsEarned = typeof options.starsEarned === 'number'
      ? options.starsEarned
      : (lastEv ? lastEv.added : 0);
    if (!starsEarned || starsEarned <= 0) {
      if (typeof options.onCollect === 'function') options.onCollect();
      return;
    }

    const newTotal = typeof options.newTotal === 'number'
      ? options.newTotal
      : lv.totalStars;
    const prevTotal = typeof options.prevTotal === 'number'
      ? options.prevTotal
      : Math.max(0, newTotal - starsEarned);
    const rank = options.rank || S.getLevelInfo(newTotal);
    const prevRank = S.getLevelInfo(prevTotal);
    const leveledUp = typeof options.leveledUp === 'boolean'
      ? options.leveledUp
      : (prevRank.title !== rank.title);

    const rating = Math.max(1, Math.min(3, Number(options.rating) || 3));
    const modal = document.getElementById('star-reward-modal');
    if (!modal) return;

    const starsRow = document.getElementById('reward-stars-row');
    const levelupEl = document.getElementById('reward-levelup');
    const titleEl = document.getElementById('reward-title');
    const subEl = document.getElementById('reward-subtitle');
    const badgeEl = document.getElementById('reward-earned-badge');
    const prevEl = document.getElementById('reward-prev-stars');
    const newEl = document.getElementById('reward-new-stars');
    const rankNameEl = document.getElementById('reward-rank-name');
    const rankNextEl = document.getElementById('reward-rank-next');
    const rankBarEl = document.getElementById('reward-rank-bar');
    const confettiEl = document.getElementById('reward-confetti');

    // Render 3 star slots (filled vs outline) with staggered pop animation
    starsRow.innerHTML = [1, 2, 3]
      .map((n) => {
        const earned = n <= rating;
        return `<span class="reward-big-star ${earned ? 'earned' : 'dim'}" style="animation-delay:${(n - 1) * 0.14}s;">${earned ? '⭐' : '☆'}</span>`;
      })
      .join('');

    if (leveledUp) {
      levelupEl.textContent = `🎉 NEW RANK: ${rank.badge} ${rank.title}!`;
      levelupEl.classList.remove('hidden');
    } else {
      levelupEl.classList.add('hidden');
    }

    titleEl.textContent = options.title || 'Amazing Job!';
    subEl.textContent = options.subtitle || 'You completed the lesson!';
    badgeEl.textContent = `+${starsEarned} ⭐ Stars Earned!`;
    prevEl.textContent = `${prevTotal} ⭐`;
    newEl.textContent = `${prevTotal} ⭐`;

    const span = Math.max(1, rank.next - (rank.min || 0));
    const pct = Math.min(100, Math.round(((newTotal - (rank.min || 0)) / span) * 100));
    rankNameEl.textContent = `${rank.badge} ${rank.title}`;
    rankNextEl.textContent = `${newTotal} / ${rank.next} ⭐`;
    rankBarEl.style.width = '0%';

    // Sparkle confetti
    const symbols = ['⭐', '🌟', '✨', '🎉', '💛'];
    confettiEl.innerHTML = Array.from({ length: 16 })
      .map((_, i) => {
        const left = Math.round(5 + (i * 6.1) % 90);
        const delay = ((i % 6) * 0.12).toFixed(2);
        const dur = (1.4 + (i % 4) * 0.3).toFixed(2);
        return `<span class="confetti-bit" style="left:${left}%;animation-delay:${delay}s;animation-duration:${dur}s;">${symbols[i % symbols.length]}</span>`;
      })
      .join('');

    rewardOnCollect = options.onCollect || null;
    modal.classList.remove('hidden');

    window.StartersAudio.playSound(leveledUp ? 'levelup' : 'celebrate');
    updateTopbar();
    animateStarBump(starsEarned);

    // Animate star count rolling up from prevTotal -> newTotal
    const steps = Math.min(20, Math.max(8, starsEarned));
    let stepIdx = 0;
    const stepTimer = setInterval(() => {
      stepIdx += 1;
      const cur = Math.round(prevTotal + ((newTotal - prevTotal) * stepIdx) / steps);
      newEl.textContent = `${cur} ⭐`;
      if (stepIdx >= steps) {
        newEl.textContent = `${newTotal} ⭐`;
        clearInterval(stepTimer);
      }
    }, 35);

    requestAnimationFrame(() => {
      setTimeout(() => {
        rankBarEl.style.width = `${pct}%`;
      }, 120);
    });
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

    // Star Reward modal
    const rewardCollectBtn = document.getElementById('reward-collect-btn');
    if (rewardCollectBtn) {
      rewardCollectBtn.addEventListener('click', () => {
        window.StartersAudio.playSound('star');
        closeStarReward();
      });
    }
    const rewardModal = document.getElementById('star-reward-modal');
    if (rewardModal) {
      rewardModal.addEventListener('click', (e) => {
        if (e.target === rewardModal) closeStarReward();
      });
    }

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
    showToast,
    showStarReward,
    animateStarBump
  };
})();
