// Dashboard View — Monitor Learning Progress & Today's Mission (Starters & Movers)

window.StartersViews = window.StartersViews || {};

window.StartersViews.dashboard = function (container) {
  const S = window.StartersStorage;
  const state = S.getState();
  const lv = S.getLevelState();
  const meta = S.getCourseMeta();
  const data = S.getCourseData();

  const topics = data.VOCAB_TOPICS;
  const roadmap = data.ROADMAP;
  const skills = data.SKILLS;

  const totalWords = topics.reduce((sum, t) => sum + t.words.length, 0);
  const learnedCount = Object.keys(lv.vocab.learnedWords).length;
  const vocabPct = Math.round((learnedCount / totalWords) * 100);

  const todayWords = S.getTodayWordCount();
  const todayStars = S.getTodayStars();
  const dailyGoal = state.profile.dailyWordGoal || 10;
  const streak = S.getStreak();
  const dayNum = S.getDayOfJourney();
  const level = S.getLevelInfo();
  const rankSpan = Math.max(1, level.next - (level.min || 0));
  const rankPct = Math.min(100, Math.round(((lv.totalStars - (level.min || 0)) / rankSpan) * 100));
  const starsToNext = Math.max(0, level.next - lv.totalStars);

  // Roadmap completion stats
  let totalTasks = 0;
  let doneTasks = 0;
  roadmap.forEach((m) =>
    m.weeks.forEach((w) =>
      w.tasks.forEach((t) => {
        totalTasks += 1;
        if (lv.roadmap.completedTasks[t.id]) doneTasks += 1;
      })
    )
  );
  const roadmapPct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

  // Skill readiness
  const listenPct = Math.round((lv.skills.listening.completedIds.length / skills.listening.length) * 100);
  const readPct = Math.round((lv.skills.reading.completedIds.length / skills.reading.length) * 100);
  const speakPct = Math.round((lv.skills.speaking.completedIds.length / skills.speaking.length) * 100);

  // Recommended next topic (first uncompleted topic)
  const nextTopic = topics.find((t) => !lv.vocab.completedTopics[t.id]) || topics[0];

  // Current month phase
  const currentMonth = Math.min(meta.durationMonths, Math.ceil(dayNum / 30));
  const monthInfo = roadmap[currentMonth - 1] || roadmap[0];

  // 7-day chart data
  const last7 = S.getLast7DaysActivity();
  const maxVal = Math.max(10, ...last7.map((d) => d.words + d.exercises * 3));

  const recentHistory = lv.history.slice(0, 5);

  container.innerHTML = `
    <section class="hero-banner">
      <div class="hero-left">
        <div class="hero-avatar">${state.profile.avatar}</div>
        <div>
          <div style="margin-bottom:4px;">
            <span class="badge" style="background:rgba(255,255,255,0.22);color:#FFFFFF;">${meta.badge} ${meta.fullTitle} • ${meta.durationMonths}-Month Track</span>
          </div>
          <h2>Welcome back, ${escapeHtml(state.profile.name)}! ${level.badge}</h2>
          <p><strong>${level.title}</strong> • Day ${dayNum} of ${meta.durationDays} (${monthInfo.title})</p>
        </div>
      </div>
      <div class="hero-actions">
        <button class="btn hero-btn" id="dash-start-vocab">📚 Today's 10 Words (${nextTopic.title})</button>
        <button class="btn btn-warning" id="dash-open-mock">📝 10 Full Mock Tests</button>
        <button class="btn btn-success" id="dash-open-roadmap">🗺️ ${meta.durationMonths}-Month Plan</button>
      </div>
    </section>

    <section class="kpi-grid">
      <div class="kpi-card kpi-card-stars">
        <div class="kpi-icon" style="background:#FFFBEB;">⭐</div>
        <div>
          <div class="kpi-value">${lv.totalStars} ⭐</div>
          <div class="kpi-label">${todayStars > 0 ? `+${todayStars} ⭐ earned today!` : 'Total Stars Earned'}</div>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-icon" style="background:#FFF7ED;">🔥</div>
        <div>
          <div class="kpi-value">${streak} ${streak === 1 ? 'day' : 'days'}</div>
          <div class="kpi-label">${meta.shortName} Streak</div>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-icon" style="background:#EFF6FF;">📚</div>
        <div>
          <div class="kpi-value">${learnedCount} / ${totalWords}</div>
          <div class="kpi-label">${meta.shortName} Words</div>
        </div>
      </div>
      <div class="kpi-card">
        <div class="kpi-icon" style="background:#ECFDF5;">🎯</div>
        <div>
          <div class="kpi-value">${todayWords} / ${dailyGoal}</div>
          <div class="kpi-label">Today's New Words</div>
        </div>
      </div>
    </section>

    <section class="star-rank-banner">
      <div class="star-rank-left">
        <div class="star-rank-badge">${level.badge}</div>
        <div>
          <div class="star-rank-title">Star Bank: <strong>${level.title}</strong></div>
          <div class="star-rank-sub">
            ${
              starsToNext > 0
                ? `Collect <strong>${starsToNext} more ⭐</strong> to reach the next Star Rank!`
                : `You reached the highest Star Rank! Keep shining! 👑`
            }
          </div>
        </div>
      </div>
      <div class="star-rank-progress">
        <div class="star-rank-nums">
          <span>${lv.totalStars} ⭐</span>
          <span>Goal: ${level.next} ⭐</span>
        </div>
        <div class="progress-track" style="background:#FDE68A;">
          <div class="progress-fill amber" style="width:${rankPct}%"></div>
        </div>
      </div>
    </section>

    <section class="card" style="margin-bottom:24px;">
      <div class="card-header">
        <h3 class="card-title">${meta.badge} Today's ${meta.shortName} Mission</h3>
        <span class="badge badge-blue">${todayWords >= dailyGoal ? 'Daily Word Goal Reached! 🎉' : `${dailyGoal - todayWords} words left today`}</span>
      </div>
      <div class="mission-grid">
        <div class="mission-card">
          <h4>1. Learn 10 New Words ${nextTopic.icon}</h4>
          <p>Topic: <strong>${nextTopic.title}</strong>. Listen, match, spell, and take the mini quiz!</p>
          <button class="btn btn-primary btn-sm" data-goto="vocabulary" data-topic="${nextTopic.id}">Start Topic →</button>
        </div>
        <div class="mission-card">
          <h4>2. ${meta.shortName} Skills Practice 🎧</h4>
          <p>Train Cambridge ${meta.name} Listening and Reading &amp; Writing questions.</p>
          <button class="btn btn-success btn-sm" data-goto="skills" data-tab="listening">Practice Skills →</button>
        </div>
        <div class="mission-card">
          <h4>3. Speak Aloud Card 🗣️</h4>
          <p>Practice answering ${meta.shortName} examiner prompts clearly in full sentences.</p>
          <button class="btn btn-purple btn-sm" data-goto="skills" data-tab="speaking">Open Speaking →</button>
        </div>
      </div>
    </section>

    <section class="dashboard-grid">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">📊 Last 7 Days (${meta.shortName})</h3>
          <span class="badge badge-green">Local Progress</span>
        </div>
        <div class="chart-bars">
          ${last7
            .map((d) => {
              const score = d.words + d.exercises * 3;
              const h = score > 0 ? Math.max(14, Math.round((score / maxVal) * 100)) : 5;
              return `
                <div class="chart-col ${d.isToday ? 'today' : ''}" title="${d.key}: ${d.words} words, ${d.exercises} quizzes, ${d.stars} stars">
                  <div class="chart-num">${d.words > 0 ? d.words + 'w' : d.stars > 0 ? d.stars + '⭐' : '·'}</div>
                  <div class="chart-bar-wrap">
                    <div class="chart-bar-fill" style="height:${h}%"></div>
                  </div>
                  <div class="chart-day">${d.isToday ? 'Today' : d.label}</div>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">🌟 ${meta.name} Readiness</h3>
          <span class="badge badge-amber">${lv.totalStars} ⭐</span>
        </div>
        <div class="skill-meter-list">
          <div class="skill-meter-row">
            <div class="row-top"><span>📚 Vocabulary (${learnedCount}/${totalWords})</span><span>${vocabPct}%</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${vocabPct}%"></div></div>
          </div>
          <div class="skill-meter-row">
            <div class="row-top"><span>🎧 Listening (${lv.skills.listening.completedIds.length}/${skills.listening.length})</span><span>${listenPct}%</span></div>
            <div class="progress-track"><div class="progress-fill green" style="width:${listenPct}%"></div></div>
          </div>
          <div class="skill-meter-row">
            <div class="row-top"><span>📖 Reading &amp; Writing (${lv.skills.reading.completedIds.length}/${skills.reading.length})</span><span>${readPct}%</span></div>
            <div class="progress-track"><div class="progress-fill amber" style="width:${readPct}%"></div></div>
          </div>
          <div class="skill-meter-row">
            <div class="row-top"><span>🗣️ Speaking (${lv.skills.speaking.completedIds.length}/${skills.speaking.length})</span><span>${speakPct}%</span></div>
            <div class="progress-track"><div class="progress-fill purple" style="width:${speakPct}%"></div></div>
          </div>
        </div>
      </div>
    </section>

    <section class="card">
      <div class="card-header">
        <h3 class="card-title">🕒 Recent ${meta.shortName} History</h3>
        <button class="btn btn-outline btn-sm" id="dash-view-history">View All &amp; Sync →</button>
      </div>
      ${
        recentHistory.length === 0
          ? `<p style="color:var(--text-muted);font-weight:700;">No ${meta.shortName} activities recorded yet! Start today's 10 vocabulary words to earn your first stars ⭐.</p>`
          : `<div class="history-list">
              ${recentHistory
                .map((h) => {
                  const iconMap = { vocabulary: '📚', listening: '🎧', reading: '📖', speaking: '🗣️', roadmap: '🗺️', mocktest: '📝' };
                  return `
                    <div class="history-item">
                      <div class="history-left">
                        <div class="history-icon">${iconMap[h.type] || '⭐'}</div>
                        <div>
                          <div style="font-weight:800;">${escapeHtml(h.title)}</div>
                          <div style="font-size:0.84rem;color:var(--text-muted);">${escapeHtml(h.detail)} • ${h.date}</div>
                        </div>
                      </div>
                      <span class="badge badge-amber">+${h.stars} ⭐</span>
                    </div>
                  `;
                })
                .join('')}
            </div>`
      }
    </section>
  `;

  container.querySelector('#dash-start-vocab').addEventListener('click', () => {
    window.StartersApp.navigate('vocabulary', { topicId: nextTopic.id });
  });
  container.querySelector('#dash-open-mock').addEventListener('click', () => {
    window.StartersApp.navigate('mocktests', { resetHub: true });
  });
  container.querySelector('#dash-open-roadmap').addEventListener('click', () => {
    window.StartersApp.navigate('roadmap');
  });
  container.querySelector('#dash-view-history').addEventListener('click', () => {
    window.StartersApp.navigate('history');
  });
  container.querySelectorAll('[data-goto]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.StartersApp.navigate(btn.dataset.goto, {
        topicId: btn.dataset.topic,
        tab: btn.dataset.tab
      });
    });
  });
};

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
