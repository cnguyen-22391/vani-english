// Mock Tests View — 10 Full Cambridge Pre-A1 Starters & 10 Full A1 Movers Exams
// 3 Papers per Test: Listening -> Reading & Writing -> Speaking -> 15-Shield Certificate + Star Reward

window.StartersViews = window.StartersViews || {};

window.StartersViews.mocktests = (function () {
  let activeTestId = null;
  let lastLevelId = null;
  let paper = 1; // 1 = Listening, 2 = Reading & Writing, 3 = Speaking, 4 = Certificate Report
  let qIdx = 0;
  let answered = false;

  // Scores for current run
  let listenScore = 0;
  let readScore = 0;
  let speakDone = 0;
  let scrambleTiles = [];
  let scramblePicked = [];
  let showSpeakModel = false;
  let speakTranscript = '';
  let micActive = false;
  let lastReport = null;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function calcShields(score, total) {
    if (!total) return 5;
    const pct = (score / total) * 100;
    if (pct >= 90) return 5;
    if (pct >= 75) return 4;
    if (pct >= 55) return 3;
    if (pct >= 35) return 2;
    return 1;
  }

  function renderShields(n) {
    return '🛡️'.repeat(n) + '▫️'.repeat(Math.max(0, 5 - n));
  }

  function startTest(testId) {
    activeTestId = testId;
    paper = 1;
    qIdx = 0;
    answered = false;
    listenScore = 0;
    readScore = 0;
    speakDone = 0;
    scrambleTiles = [];
    scramblePicked = [];
    showSpeakModel = false;
    speakTranscript = '';
    micActive = false;
    lastReport = null;
  }

  function setupScramble(answer) {
    scrambleTiles = shuffle(answer.split('').map((ch, i) => ({ ch, id: i, used: false })));
    scramblePicked = [];
  }

  function render(container, params) {
    const S = window.StartersStorage;
    const curLevel = S.getActiveLevel();
    if (lastLevelId !== curLevel || (params && (params.resetHub || params.resetLevel))) {
      lastLevelId = curLevel;
      activeTestId = null;
    }
    if (params && params.testId) {
      startTest(params.testId);
    }

    const tests = S.getCourseData().MOCK_TESTS || [];
    if (!activeTestId) {
      renderHub(container, tests);
      return;
    }

    const test = tests.find((t) => t.id === activeTestId);
    if (!test) {
      activeTestId = null;
      renderHub(container, tests);
      return;
    }

    renderExamRunner(container, test);
  }

  function renderHub(container, tests) {
    const S = window.StartersStorage;
    const lv = S.getLevelState();
    const meta = S.getCourseMeta();
    const saved = lv.mockTests || {};

    const completedCount = tests.filter((t) => saved[t.id]).length;
    const totalShieldsEarned = tests.reduce((sum, t) => sum + (saved[t.id] ? saved[t.id].bestShields : 0), 0);
    const maxShields = tests.length * 15;

    container.innerHTML = `
      <section class="daily-quota-banner" style="background:linear-gradient(135deg,#EFF6FF,#F5F3FF);border-color:#C4B5FD;">
        <div style="flex:1;min-width:240px;">
          <h2 style="color:var(--primary-dark);margin-bottom:4px;">📝 ${meta.fullTitle} — 10 Full Mock Tests</h2>
          <p style="color:var(--text-muted);font-weight:700;font-size:0.92rem;">
            Practice all 3 real Cambridge papers (Listening, Reading &amp; Writing, Speaking) and earn up to <strong>15 Cambridge Shields 🛡️</strong> + <strong>Star Rewards ⭐</strong> per test!
          </p>
          <div class="progress-track" style="margin-top:10px;">
            <div class="progress-fill purple" style="width:${Math.round((completedCount / Math.max(1, tests.length)) * 100)}%"></div>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <span class="badge badge-blue">✅ ${completedCount} / ${tests.length} Tests Done</span>
          <span class="badge badge-amber">🛡️ ${totalShieldsEarned} / ${maxShields} Shields</span>
        </div>
      </section>

      <div class="topics-grid">
        ${tests
          .map((t) => {
            const rec = saved[t.id];
            return `
              <div class="topic-card ${rec ? 'completed' : ''}">
                <div class="topic-top">
                  <div class="topic-icon" style="background:${t.themeColor}22;">${t.icon}</div>
                  <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
                    <span class="badge badge-purple">Full Test ${t.number}</span>
                    ${rec ? `<span class="badge badge-green">🛡️ ${rec.bestShields}/15 • ${rec.bestPct}%</span>` : `<span class="badge badge-blue">~${t.durationMin} min</span>`}
                  </div>
                </div>
                <div>
                  <h3 style="margin-bottom:6px;">${t.title}</h3>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;font-size:0.78rem;font-weight:800;color:var(--text-muted);">
                    <span>🎧 ${t.listening.length} Qs</span> •
                    <span>📖 ${t.reading.length} Qs</span> •
                    <span>🗣️ ${t.speaking.length} Cards</span>
                  </div>
                </div>
                <button class="btn ${rec ? 'btn-outline' : 'btn-primary'}" data-start-test="${t.id}">
                  ${rec ? '🔄 Retake Full Test' : '📝 Start Full Test'}
                </button>
              </div>
            `;
          })
          .join('')}
      </div>
    `;

    container.querySelectorAll('[data-start-test]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.StartersAudio.playSound('click');
        startTest(btn.dataset.startTest);
        render(container);
      });
    });
  }

  function renderExamRunner(container, test) {
    const paperLabels = [
      { n: 1, label: `1. Listening (${test.listening.length})` },
      { n: 2, label: `2. Reading & Writing (${test.reading.length})` },
      { n: 3, label: `3. Speaking (${test.speaking.length})` },
      { n: 4, label: '4. Shield Report 🛡️' }
    ];

    container.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
        <button class="btn btn-outline btn-sm" id="mock-exit">← All 10 Tests</button>
        <h2 style="display:flex;align-items:center;gap:8px;font-size:1.25rem;">${test.icon} ${test.title}</h2>
        <span class="badge badge-amber">Paper ${Math.min(paper, 3)} / 3</span>
      </div>

      <div class="stepper">
        ${paperLabels
          .map((p) => {
            const cls = paper === p.n ? 'active' : paper > p.n ? 'done' : '';
            return `<div class="step-pill ${cls}">${paper > p.n ? '✔ ' : ''}${p.label}</div>`;
          })
          .join('')}
      </div>

      <div id="mock-stage"></div>
    `;

    container.querySelector('#mock-exit').addEventListener('click', () => {
      if (window.StartersAudio.stopAllAudio) window.StartersAudio.stopAllAudio();
      activeTestId = null;
      render(container);
    });

    const stage = container.querySelector('#mock-stage');
    if (paper === 1) renderListeningPaper(stage, container, test);
    else if (paper === 2) renderReadingPaper(stage, container, test);
    else if (paper === 3) renderSpeakingPaper(stage, container, test);
    else renderCertificate(stage, container, test);
  }

  // ---------------- PAPER 1: LISTENING ----------------
  function renderListeningPaper(stage, root, test) {
    const q = test.listening[qIdx];
    stage.innerHTML = `
      <div class="flashcard-stage">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span class="badge badge-blue">🎧 ${q.part}</span>
            <span class="badge badge-amber">Question ${qIdx + 1} / ${test.listening.length}</span>
          </div>
          <div class="progress-track" style="margin-bottom:16px;">
            <div class="progress-fill" style="width:${((qIdx + 1) / test.listening.length) * 100}%"></div>
          </div>

          <h3 style="font-size:1.2rem;margin-bottom:14px;">${q.prompt}</h3>
          <div class="audio-controls" style="margin-bottom:10px;">
            <button class="btn btn-primary" id="ml-play">🔊 Play Audio</button>
            <button class="btn btn-outline" id="ml-slow">🐢 Slow Audio</button>
          </div>

          <div class="options-grid">
            ${q.options.map((opt, i) => `<button class="option-btn" data-ml-opt="${i}">${opt}</button>`).join('')}
          </div>
          <div id="ml-fb"></div>
        </div>
      </div>
    `;

    stage.querySelector('#ml-play').addEventListener('click', () => window.StartersAudio.speak(q.audio));
    stage.querySelector('#ml-slow').addEventListener('click', () => window.StartersAudio.speak(q.audio, 0.72));

    stage.querySelectorAll('[data-ml-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const picked = Number(btn.dataset.mlOpt);
        const fb = stage.querySelector('#ml-fb');

        stage.querySelectorAll('[data-ml-opt]').forEach((b) => {
          b.disabled = true;
          if (Number(b.dataset.mlOpt) === q.correct) b.classList.add('correct');
        });

        if (picked === q.correct) {
          listenScore += 1;
          window.StartersAudio.playSound('correct');
          fb.innerHTML = `<div class="feedback-box success">🎉 Correct! "${q.audio}"</div>`;
        } else {
          btn.classList.add('wrong');
          window.StartersAudio.playSound('wrong');
          fb.innerHTML = `<div class="feedback-box error">Answer: <strong>${q.options[q.correct]}</strong> — "${q.audio}"</div>`;
        }

        const nextBtn = document.createElement('button');
        nextBtn.className = 'btn btn-success';
        nextBtn.style.marginTop = '14px';
        nextBtn.textContent = qIdx < test.listening.length - 1 ? 'Next Question →' : 'Paper 1 Done! Start Reading & Writing →';
        nextBtn.addEventListener('click', () => {
          if (qIdx < test.listening.length - 1) {
            qIdx += 1;
            answered = false;
            render(root);
          } else {
            paper = 2;
            qIdx = 0;
            answered = false;
            scrambleTiles = [];
            scramblePicked = [];
            render(root);
          }
        });
        fb.appendChild(nextBtn);
      });
    });
  }

  // ---------------- PAPER 2: READING & WRITING ----------------
  function renderReadingPaper(stage, root, test) {
    const q = test.reading[qIdx];
    if (q.type === 'scramble' && scrambleTiles.length === 0) {
      setupScramble(q.answer);
    }

    let body = '';
    if (q.type === 'tf') {
      body = `
        <div style="font-size:4.2rem;margin:8px 0;">${q.visual}</div>
        <div class="flashcard-sentence">"${q.text}"</div>
        <div class="options-grid">
          <button class="option-btn" data-mr-tf="true">✔ Tick / Yes</button>
          <button class="option-btn" data-mr-tf="false">✘ Cross / No</button>
        </div>
      `;
    } else if (q.type === 'mcq') {
      body = `
        <div style="font-size:3.8rem;margin:6px 0;">${q.visual}</div>
        <div class="flashcard-sentence">${q.text}</div>
        <div class="options-grid">
          ${q.options.map((opt, i) => `<button class="option-btn" data-mr-mcq="${i}">${opt}</button>`).join('')}
        </div>
      `;
    } else if (q.type === 'scramble') {
      body = `
        <div style="font-size:4rem;margin:6px 0;">${q.visual}</div>
        <p style="color:var(--text-muted);font-weight:700;">Hint: ${q.hint}</p>
        <div class="letter-slots">
          ${q.answer
            .split('')
            .map((_, i) => {
              const p = scramblePicked[i];
              return `<button class="letter-slot ${p ? 'filled' : ''}" data-ms-slot="${i}">${p ? p.ch : ''}</button>`;
            })
            .join('')}
        </div>
        <div class="letter-bank">
          ${scrambleTiles
            .map((t, i) => `<button class="letter-tile" data-ms-tile="${i}" ${t.used || answered ? 'disabled' : ''}>${t.ch}</button>`)
            .join('')}
        </div>
        <div style="display:flex;justify-content:center;gap:10px;">
          <button class="btn btn-outline btn-sm" id="ms-clear" ${answered ? 'disabled' : ''}>🔄 Clear</button>
          <button class="btn btn-primary btn-sm" id="ms-check" ${answered ? 'disabled' : ''}>✔ Check Word</button>
        </div>
      `;
    }

    stage.innerHTML = `
      <div class="flashcard-stage">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span class="badge badge-amber">📖 ${q.part}</span>
            <span class="badge badge-blue">Question ${qIdx + 1} / ${test.reading.length}</span>
          </div>
          <div class="progress-track" style="margin-bottom:14px;">
            <div class="progress-fill amber" style="width:${((qIdx + 1) / test.reading.length) * 100}%"></div>
          </div>
          ${body}
          <div id="mr-fb"></div>
        </div>
      </div>
    `;

    function addNextBtn(fb) {
      const nextBtn = document.createElement('button');
      nextBtn.className = 'btn btn-success';
      nextBtn.style.marginTop = '14px';
      nextBtn.textContent = qIdx < test.reading.length - 1 ? 'Next Question →' : 'Paper 2 Done! Start Speaking →';
      nextBtn.addEventListener('click', () => {
        if (qIdx < test.reading.length - 1) {
          qIdx += 1;
          answered = false;
          scrambleTiles = [];
          scramblePicked = [];
          render(root);
        } else {
          paper = 3;
          qIdx = 0;
          answered = false;
          showSpeakModel = false;
          speakTranscript = '';
          render(root);
        }
      });
      fb.appendChild(nextBtn);
    }

    if (q.type === 'tf') {
      stage.querySelectorAll('[data-mr-tf]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const ok = (btn.dataset.mrTf === 'true') === q.correct;
          const fb = stage.querySelector('#mr-fb');
          stage.querySelectorAll('[data-mr-tf]').forEach((b) => (b.disabled = true));
          btn.classList.add(ok ? 'correct' : 'wrong');
          if (ok) {
            readScore += 1;
            window.StartersAudio.playSound('correct');
            fb.innerHTML = `<div class="feedback-box success">✔ Well done!</div>`;
          } else {
            window.StartersAudio.playSound('wrong');
            fb.innerHTML = `<div class="feedback-box error">The correct answer is <strong>${q.correct ? 'Tick / Yes' : 'Cross / No'}</strong>.</div>`;
          }
          addNextBtn(fb);
        });
      });
    } else if (q.type === 'mcq') {
      stage.querySelectorAll('[data-mr-mcq]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const idx = Number(btn.dataset.mrMcq);
          const fb = stage.querySelector('#mr-fb');
          stage.querySelectorAll('[data-mr-mcq]').forEach((b) => {
            b.disabled = true;
            if (Number(b.dataset.mrMcq) === q.correct) b.classList.add('correct');
          });
          if (idx === q.correct) {
            readScore += 1;
            window.StartersAudio.playSound('correct');
            fb.innerHTML = `<div class="feedback-box success">🎉 Great choice!</div>`;
          } else {
            btn.classList.add('wrong');
            window.StartersAudio.playSound('wrong');
            fb.innerHTML = `<div class="feedback-box error">Correct answer: <strong>${q.options[q.correct]}</strong>.</div>`;
          }
          addNextBtn(fb);
        });
      });
    } else if (q.type === 'scramble') {
      stage.querySelectorAll('[data-ms-tile]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          const i = Number(btn.dataset.msTile);
          if (scrambleTiles[i].used) return;
          scrambleTiles[i].used = true;
          scramblePicked.push(scrambleTiles[i]);
          window.StartersAudio.playSound('click');
          render(root);
        });
      });
      stage.querySelectorAll('[data-ms-slot]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          const i = Number(btn.dataset.msSlot);
          const item = scramblePicked[i];
          if (!item) return;
          item.used = false;
          scramblePicked.splice(i, 1);
          render(root);
        });
      });
      stage.querySelector('#ms-clear').addEventListener('click', () => {
        scrambleTiles.forEach((t) => (t.used = false));
        scramblePicked = [];
        render(root);
      });
      stage.querySelector('#ms-check').addEventListener('click', () => {
        const attempt = scramblePicked.map((t) => t.ch).join('').toLowerCase();
        const fb = stage.querySelector('#mr-fb');
        answered = true;
        if (attempt === q.answer.toLowerCase()) {
          readScore += 1;
          window.StartersAudio.playSound('correct');
          window.StartersAudio.speak(q.answer);
          fb.innerHTML = `<div class="feedback-box success">🌟 Perfect spelling: <strong>${q.answer}</strong>!</div>`;
        } else {
          window.StartersAudio.playSound('wrong');
          fb.innerHTML = `<div class="feedback-box error">Correct spelling: <strong>${q.answer}</strong>.</div>`;
        }
        addNextBtn(fb);
      });
    }
  }

  // ---------------- PAPER 3: SPEAKING ----------------
  function renderSpeakingPaper(stage, root, test) {
    const card = test.speaking[qIdx];
    const hasMic = !!(window.SpeechRecognition || window.webkitSpeechRecognition);

    stage.innerHTML = `
      <div class="flashcard-stage">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span class="badge badge-purple">🗣️ ${card.part}</span>
            <span class="badge badge-blue">Card ${qIdx + 1} / ${test.speaking.length}</span>
          </div>
          <div class="progress-track" style="margin-bottom:14px;">
            <div class="progress-fill purple" style="width:${((qIdx + 1) / test.speaking.length) * 100}%"></div>
          </div>

          <div style="font-size:4rem;margin:8px 0;">${card.icon}</div>
          <h3 style="font-size:1.25rem;margin-bottom:14px;">"${card.question}"</h3>

          <div class="audio-controls" style="margin-bottom:14px;">
            <button class="btn btn-primary" id="msp-hear">🔊 Hear Examiner</button>
            <button class="btn btn-outline" id="msp-toggle">${showSpeakModel ? '🙈 Hide Model' : '💡 Model Answer'}</button>
          </div>

          ${
            showSpeakModel
              ? `<div class="flashcard-sentence" style="background:var(--purple-soft);">
                  <div><strong>Example:</strong> "${card.model}"</div>
                  <button class="btn btn-purple btn-sm" id="msp-hear-model" style="margin-top:8px;">🔊 Listen to Example</button>
                </div>`
              : ''
          }

          ${
            hasMic
              ? `<div style="margin:12px 0;">
                  <button class="btn ${micActive ? 'btn-danger' : 'btn-warning'}" id="msp-mic">
                    ${micActive ? '🎙️ Listening...' : '🎙️ Speak with Mic'}
                  </button>
                  ${speakTranscript ? `<div class="feedback-box success" style="margin-top:8px;">You said: "${speakTranscript}"</div>` : ''}
                </div>`
              : ''
          }

          <button class="btn btn-success" id="msp-done" style="width:100%;margin-top:12px;">
            ${qIdx < test.speaking.length - 1 ? '✅ I Answered! Next Card →' : '🏆 Finish Full Test & Get Shields!'}
          </button>
        </div>
      </div>
    `;

    stage.querySelector('#msp-hear').addEventListener('click', () => window.StartersAudio.speak(card.question));
    stage.querySelector('#msp-toggle').addEventListener('click', () => {
      showSpeakModel = !showSpeakModel;
      render(root);
    });
    const hearModel = stage.querySelector('#msp-hear-model');
    if (hearModel) hearModel.addEventListener('click', () => window.StartersAudio.speak(card.model));

    const micBtn = stage.querySelector('#msp-mic');
    if (micBtn && hasMic) {
      micBtn.addEventListener('click', () => {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        const rec = new SR();
        rec.lang = window.StartersStorage.getState().settings.voiceLang || 'en-GB';
        micActive = true;
        render(root);
        rec.onresult = (e) => {
          speakTranscript = e.results[0][0].transcript;
          micActive = false;
          window.StartersAudio.playSound('correct');
          render(root);
        };
        rec.onerror = () => { micActive = false; render(root); };
        rec.onend = () => { micActive = false; render(root); };
        rec.start();
      });
    }

    stage.querySelector('#msp-done').addEventListener('click', () => {
      speakDone += 1;
      window.StartersAudio.playSound('correct');
      if (qIdx < test.speaking.length - 1) {
        qIdx += 1;
        showSpeakModel = false;
        speakTranscript = '';
        render(root);
      } else {
        // Compute Cambridge Shields & save!
        const lShields = calcShields(listenScore, test.listening.length);
        const rShields = calcShields(readScore, test.reading.length);
        const sShields = calcShields(speakDone, test.speaking.length);
        const totalShields = lShields + rShields + sShields;
        const totalCorrect = listenScore + readScore + speakDone;
        const totalPossible = test.listening.length + test.reading.length + test.speaking.length;
        const pct = Math.round((totalCorrect / totalPossible) * 100);
        const rating = pct >= 85 ? 3 : pct >= 60 ? 2 : 1;

        const stars = window.StartersStorage.recordMockTestResult(test.id, test.title, totalShields, pct);
        lastReport = { lShields, rShields, sShields, totalShields, pct, stars };
        paper = 4;
        render(root);

        window.StartersApp.showStarReward({
          starsEarned: stars,
          rating,
          title: `${test.title} Complete!`,
          subtitle: `You earned ${totalShields} / 15 Cambridge Shields 🛡️ (${pct}%)!`
        });
      }
    });
  }

  // ---------------- PAPER 4: OFFICIAL SHIELD CERTIFICATE ----------------
  function renderCertificate(stage, root, test) {
    const meta = window.StartersStorage.getCourseMeta();
    const rep = lastReport || { lShields: 5, rShields: 5, sShields: 5, totalShields: 15, pct: 100, stars: 35 };

    stage.innerHTML = `
      <div class="flashcard-stage">
        <div class="card" style="padding:30px 22px;border:3px solid #FCD34D;background:linear-gradient(180deg,#FFFDF5,#FFFFFF);">
          <div style="font-size:4rem;margin-bottom:6px;">🎓🏆</div>
          <span class="badge badge-amber" style="margin-bottom:8px;">${meta.fullTitle} Mock Certificate</span>
          <h2 style="font-size:1.7rem;color:var(--primary-dark);margin-bottom:6px;">${test.title}</h2>
          <p style="color:var(--text-muted);font-weight:700;margin-bottom:18px;">
            Overall Score: <strong>${rep.pct}%</strong> • Total Shields: <strong>${rep.totalShields} / 15 🛡️</strong> • Earned <strong>+${rep.stars} ⭐</strong>
          </p>

          <div style="display:flex;flex-direction:column;gap:10px;text-align:left;background:var(--surface-soft);border:2px solid var(--border);border-radius:16px;padding:16px;margin-bottom:20px;">
            <div style="display:flex;justify-content:space-between;align-items:center;font-weight:800;">
              <span>🎧 Listening (${listenScore}/${test.listening.length})</span>
              <span>${renderShields(rep.lShields)} (${rep.lShields}/5)</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-weight:800;">
              <span>📖 Reading &amp; Writing (${readScore}/${test.reading.length})</span>
              <span>${renderShields(rep.rShields)} (${rep.rShields}/5)</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-weight:800;">
              <span>🗣️ Speaking (${speakDone}/${test.speaking.length})</span>
              <span>${renderShields(rep.sShields)} (${rep.sShields}/5)</span>
            </div>
          </div>

          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-primary" id="cert-all">📝 All 10 Mock Tests</button>
            <button class="btn btn-outline" id="cert-retake">🔄 Retake Test</button>
            <button class="btn btn-success" id="cert-dash">🏠 Dashboard</button>
          </div>
        </div>
      </div>
    `;

    stage.querySelector('#cert-all').addEventListener('click', () => {
      activeTestId = null;
      render(root);
    });
    stage.querySelector('#cert-retake').addEventListener('click', () => {
      startTest(test.id);
      render(root);
    });
    stage.querySelector('#cert-dash').addEventListener('click', () => {
      activeTestId = null;
      window.StartersApp.navigate('dashboard');
    });
  }

  return render;
})();
