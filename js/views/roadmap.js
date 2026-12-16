// Study Roadmap View — 3-Month Starters Plan / 6-Month Movers Plan

window.StartersViews = window.StartersViews || {};

window.StartersViews.roadmap = (function () {
  const selectedMonthByLevel = { starters: 1, movers: 1 };

  return function renderRoadmap(container) {
    const S = window.StartersStorage;
    const levelId = S.getActiveLevel();
    const lv = S.getLevelState();
    const meta = S.getCourseMeta();
    const data = S.getCourseData();
    const roadmap = data.ROADMAP;

    let selectedMonth = selectedMonthByLevel[levelId] || 1;
    if (selectedMonth > roadmap.length) selectedMonth = 1;

    const totalWords = data.VOCAB_TOPICS.reduce((sum, t) => sum + t.words.length, 0);
    const totalWeeks = roadmap.reduce((sum, m) => sum + m.weeks.length, 0);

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
    const overallPct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;
    const activeMonthObj = roadmap.find((m) => m.month === selectedMonth) || roadmap[0];

    container.innerHTML = `
      <section class="card" style="margin-bottom:20px;">
        <div class="card-header">
          <div>
            <h2 class="card-title">🗺️ ${meta.durationMonths}-Month ${meta.fullTitle} Plan</h2>
            <p style="color:var(--text-muted);font-size:0.92rem;margin-top:4px;">
              A step-by-step ${totalWeeks}-week (${meta.durationDays}-day) journey covering ${totalWords} core words, Listening, Reading &amp; Writing, and Speaking.
            </p>
          </div>
          <span class="badge badge-green" style="font-size:0.92rem;padding:7px 14px;">${doneTasks} / ${totalTasks} Milestones (${overallPct}%)</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill green" style="width:${overallPct}%"></div>
        </div>
      </section>

      <div class="month-tabs">
        ${roadmap
          .map((m) => {
            let mTotal = 0;
            let mDone = 0;
            m.weeks.forEach((w) =>
              w.tasks.forEach((t) => {
                mTotal += 1;
                if (lv.roadmap.completedTasks[t.id]) mDone += 1;
              })
            );
            return `
              <button class="month-tab ${m.month === selectedMonth ? 'active' : ''}" data-month="${m.month}">
                <div class="m-top">
                  <h3>${m.badge} Month ${m.month}</h3>
                  <span class="badge ${mDone === mTotal ? 'badge-green' : 'badge-blue'}">${mDone}/${mTotal}</span>
                </div>
                <p>${m.title.replace(/^Month \d+: /, '')}</p>
              </button>
            `;
          })
          .join('')}
      </div>

      <section class="daily-quota-banner" style="background:linear-gradient(135deg,#EFF6FF,#EEF2FF);border-color:#BFDBFE;">
        <div>
          <h3 style="color:var(--primary-dark);">${activeMonthObj.badge} ${activeMonthObj.title}</h3>
          <p style="color:var(--text-muted);font-weight:700;font-size:0.92rem;">${activeMonthObj.subtitle}</p>
        </div>
        <div class="badge badge-purple" style="padding:8px 14px;font-size:0.84rem;">
          ⏰ Daily Routine: ${activeMonthObj.dailyRoutine}
        </div>
      </section>

      <div class="weeks-grid">
        ${activeMonthObj.weeks
          .map((w) => {
            const wDone = w.tasks.filter((t) => lv.roadmap.completedTasks[t.id]).length;
            return `
              <div class="week-card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
                  <div>
                    <span class="badge badge-blue">Week ${w.week}</span>
                    <h3 style="margin-top:6px;">${w.title}</h3>
                  </div>
                  <span class="badge ${wDone === w.tasks.length ? 'badge-green' : 'badge-amber'}">${wDone}/${w.tasks.length}</span>
                </div>
                <p style="color:var(--text-muted);font-size:0.9rem;">${w.focus}</p>
                <div class="week-tasks">
                  ${w.tasks
                    .map((t) => {
                      const isDone = !!lv.roadmap.completedTasks[t.id];
                      return `
                        <div class="task-row ${isDone ? 'done' : ''}">
                          <label class="task-check-label">
                            <input type="checkbox" data-task-id="${t.id}" data-task-text="${t.text.replace(/"/g, '&quot;')}" ${isDone ? 'checked' : ''} />
                            <span class="task-text">${t.text}</span>
                          </label>
                          <button class="btn btn-outline btn-sm" data-action-view="${t.action.view}" data-action-topic="${t.action.topicId || ''}" data-action-tab="${t.action.tab || ''}">Go →</button>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;

    container.querySelectorAll('.month-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedMonthByLevel[levelId] = Number(btn.dataset.month);
        window.StartersAudio.playSound('click');
        renderRoadmap(container);
      });
    });

    container.querySelectorAll('input[data-task-id]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const nowDone = S.toggleRoadmapTask(cb.dataset.taskId, cb.dataset.taskText);
        if (nowDone) {
          window.StartersAudio.playSound('star');
          window.StartersApp.animateStarBump(5);
          window.StartersApp.showToast('Milestone completed! +5 ⭐');
        }
        window.StartersApp.updateTopbar();
        renderRoadmap(container);
      });
    });

    container.querySelectorAll('[data-action-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.StartersApp.navigate(btn.dataset.actionView, {
          topicId: btn.dataset.actionTopic || undefined,
          tab: btn.dataset.actionTab || undefined
        });
      });
    });
  };
})();
