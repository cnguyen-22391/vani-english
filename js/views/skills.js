// Skills Practice View — Cambridge Pre-A1 Starters Listening, Reading & Writing, Speaking

window.StartersViews = window.StartersViews || {};

window.StartersViews.skills = (function () {
  let activeTab = 'listening'; // listening | reading | speaking
  let lastLevelId = null;

  // Listening state
  let lIdx = 0;
  let lScore = 0;
  let lAnswered = false;
  let lDone = false;
  let lLastStars = 0;

  // Reading state
  let rIdx = 0;
  let rScore = 0;
  let rAnswered = false;
  let rDone = false;
  let rLastStars = 0;
  let rScrambleTiles = [];
  let rScramblePicked = [];

  // Speaking state
  let sIdx = 0;
  let sShowModel = false;
  let sTranscript = '';
  let sListeningMic = false;

  function resetAllSkillStates() {
    lIdx = 0; lScore = 0; lAnswered = false; lDone = false;
    rIdx = 0; rScore = 0; rAnswered = false; rDone = false;
    rScrambleTiles = []; rScramblePicked = [];
    sIdx = 0; sShowModel = false; sTranscript = ''; sListeningMic = false;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function setupReadingScramble(item) {
    if (item && item.type === 'scramble') {
      rScrambleTiles = shuffle(item.answer.split('').map((ch, idx) => ({ ch, id: idx, used: false })));
      rScramblePicked = [];
    }
  }

  function render(container, params) {
    const currentLevel = window.StartersStorage.getActiveLevel();
    if (lastLevelId !== currentLevel || (params && params.resetLevel)) {
      lastLevelId = currentLevel;
      resetAllSkillStates();
    }
    if (params && params.tab) {
      activeTab = params.tab;
    }

    container.innerHTML = `
      <div class="tabs-bar">
        <button class="tab-btn ${activeTab === 'listening' ? 'active' : ''}" data-skill-tab="listening">🎧 Listening</button>
        <button class="tab-btn ${activeTab === 'reading' ? 'active' : ''}" data-skill-tab="reading">📖 Reading &amp; Writing</button>
        <button class="tab-btn ${activeTab === 'speaking' ? 'active' : ''}" data-skill-tab="speaking">🗣️ Speaking</button>
      </div>
      <div id="skills-panel"></div>
    `;

    container.querySelectorAll('[data-skill-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.skillTab;
        window.StartersAudio.playSound('click');
        render(container);
      });
    });

    const panel = container.querySelector('#skills-panel');
    if (activeTab === 'listening') renderListening(panel, container);
    else if (activeTab === 'reading') renderReading(panel, container);
    else renderSpeaking(panel, container);
  }

  // ---------------- LISTENING ----------------
  function renderListening(panel, root) {
    const meta = window.StartersStorage.getCourseMeta();
    const items = window.StartersStorage.getCourseData().SKILLS.listening;

    if (lDone) {
      panel.innerHTML = `
        <div class="flashcard-stage">
          <div class="card" style="padding:34px 24px;">
            <div style="font-size:4.5rem;">🎧🏆</div>
            <h2 style="margin:8px 0;">${meta.shortName} Listening Complete!</h2>
            <p style="color:var(--text-muted);font-size:1.05rem;margin-bottom:14px;">
              You answered <strong>${lScore} / ${items.length}</strong> ${meta.shortName} listening questions correctly!
            </p>
            <div class="badge badge-amber" style="font-size:1.1rem;padding:9px 18px;margin-bottom:20px;">
              +${lLastStars} ⭐ Stars Added!
            </div>
            <div>
              <button class="btn btn-primary" id="l-restart">🔄 Practice Listening Again</button>
            </div>
          </div>
        </div>
      `;
      panel.querySelector('#l-restart').addEventListener('click', () => {
        lIdx = 0; lScore = 0; lAnswered = false; lDone = false;
        render(root);
      });
      return;
    }

    const q = items[lIdx];
    panel.innerHTML = `
      <div class="flashcard-stage">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span class="badge badge-blue">${q.part}</span>
            <span class="badge badge-amber">Question ${lIdx + 1} / ${items.length}</span>
          </div>
          <div class="progress-track" style="margin-bottom:18px;">
            <div class="progress-fill green" style="width:${((lIdx + 1) / items.length) * 100}%"></div>
          </div>

          <h3 style="font-size:1.25rem;margin-bottom:16px;">${q.prompt}</h3>
          <div class="audio-controls" style="margin-bottom:14px;">
            <button class="btn btn-primary" id="l-play">🔊 Play Audio</button>
            <button class="btn btn-outline" id="l-slow">🐢 Play Slowly</button>
          </div>

          <div class="options-grid">
            ${q.options
              .map(
                (opt, i) => `
              <button class="option-btn" data-l-opt="${i}">
                <span style="font-size:2rem;">${opt.icon}</span>
                <span>${opt.label}</span>
              </button>
            `
              )
              .join('')}
          </div>
          <div id="l-fb"></div>
        </div>
      </div>
    `;

    panel.querySelector('#l-play').addEventListener('click', () => window.StartersAudio.speak(q.audioText));
    panel.querySelector('#l-slow').addEventListener('click', () => window.StartersAudio.speak(q.audioText, 0.68));

    panel.querySelectorAll('[data-l-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (lAnswered) return;
        lAnswered = true;
        const picked = Number(btn.dataset.lOpt);
        const fb = panel.querySelector('#l-fb');

        panel.querySelectorAll('[data-l-opt]').forEach((b) => {
          b.disabled = true;
          if (Number(b.dataset.lOpt) === q.correctIndex) b.classList.add('correct');
        });

        if (picked === q.correctIndex) {
          lScore += 1;
          window.StartersAudio.playSound('correct');
          fb.innerHTML = `<div class="feedback-box success">🎉 Spot on! "${q.audioText}"</div>`;
        } else {
          btn.classList.add('wrong');
          window.StartersAudio.playSound('wrong');
          fb.innerHTML = `<div class="feedback-box error">Listen closely: "${q.audioText}"</div>`;
        }

        const nextBtn = document.createElement('button');
        nextBtn.className = 'btn btn-success';
        nextBtn.style.marginTop = '14px';
        nextBtn.textContent = lIdx < items.length - 1 ? 'Next Question →' : 'Finish & Save Stars ⭐';
        nextBtn.addEventListener('click', () => {
          if (lIdx < items.length - 1) {
            lIdx += 1;
            lAnswered = false;
            render(root);
          } else {
            const prevTotal = window.StartersStorage.getLevelState().totalStars;
            const stars = window.StartersStorage.recordSkillResult(
              'listening',
              items.map((x) => x.id),
              lScore,
              items.length,
              `${meta.shortName} Listening Practice`
            );
            lLastStars = stars;
            const pct = items.length ? lScore / items.length : 1;
            const rating = pct >= 0.8 ? 3 : pct >= 0.5 ? 2 : 1;
            lDone = true;
            render(root);
            window.StartersApp.showStarReward({
              title: `${meta.shortName} Listening Done! 🎧`,
              subtitle: `You got ${lScore} / ${items.length} listening answers right!`,
              starsEarned: stars,
              prevTotal,
              newTotal: window.StartersStorage.getLevelState().totalStars,
              rating
            });
          }
        });
        fb.appendChild(nextBtn);
      });
    });
  }

  // ---------------- READING & WRITING ----------------
  function renderReading(panel, root) {
    const meta = window.StartersStorage.getCourseMeta();
    const items = window.StartersStorage.getCourseData().SKILLS.reading;

    if (rDone) {
      panel.innerHTML = `
        <div class="flashcard-stage">
          <div class="card" style="padding:34px 24px;">
            <div style="font-size:4.5rem;">📖🌟</div>
            <h2 style="margin:8px 0;">Reading &amp; Writing Complete!</h2>
            <p style="color:var(--text-muted);font-size:1.05rem;margin-bottom:14px;">
              Great job! You scored <strong>${rScore} / ${items.length}</strong>!
            </p>
            <div class="badge badge-amber" style="font-size:1.1rem;padding:9px 18px;margin-bottom:20px;">
              +${rLastStars} ⭐ Stars Added!
            </div>
            <div>
              <button class="btn btn-primary" id="r-restart">🔄 Practice Again</button>
            </div>
          </div>
        </div>
      `;
      panel.querySelector('#r-restart').addEventListener('click', () => {
        rIdx = 0; rScore = 0; rAnswered = false; rDone = false;
        rScrambleTiles = []; rScramblePicked = [];
        render(root);
      });
      return;
    }

    const q = items[rIdx];
    if (q.type === 'scramble' && rScrambleTiles.length === 0) {
      setupReadingScramble(q);
    }

    let bodyHtml = '';
    if (q.type === 'truefalse') {
      bodyHtml = `
        <div style="font-size:4.8rem;margin:10px 0;">${q.visual}</div>
        <div class="flashcard-sentence">"${q.statement}"</div>
        <div class="options-grid">
          <button class="option-btn" data-tf="true">✔ Tick (Yes)</button>
          <button class="option-btn" data-tf="false">✘ Cross (No)</button>
        </div>
      `;
    } else if (q.type === 'scramble') {
      bodyHtml = `
        <div style="font-size:4.5rem;margin:6px 0;">${q.visual}</div>
        <p style="color:var(--text-muted);font-weight:700;">Hint: ${q.hint}</p>
        <div class="letter-slots">
          ${q.answer
            .split('')
            .map((_, i) => {
              const p = rScramblePicked[i];
              return `<button class="letter-slot ${p ? 'filled' : ''}" data-r-slot="${i}">${p ? p.ch : ''}</button>`;
            })
            .join('')}
        </div>
        <div class="letter-bank">
          ${rScrambleTiles
            .map((t, i) => `<button class="letter-tile" data-r-tile="${i}" ${t.used || rAnswered ? 'disabled' : ''}>${t.ch}</button>`)
            .join('')}
        </div>
        <div style="display:flex;justify-content:center;gap:10px;">
          <button class="btn btn-outline btn-sm" id="r-clear" ${rAnswered ? 'disabled' : ''}>🔄 Clear</button>
          <button class="btn btn-primary btn-sm" id="r-check" ${rAnswered ? 'disabled' : ''}>✔ Check Word</button>
        </div>
      `;
    } else if (q.type === 'gapfill') {
      bodyHtml = `
        <div style="font-size:4.2rem;margin:8px 0;">${q.visual}</div>
        <div class="flashcard-sentence">${q.sentence}</div>
        <div class="options-grid">
          ${q.options.map((o, i) => `<button class="option-btn" data-gap="${i}">${o}</button>`).join('')}
        </div>
      `;
    }

    panel.innerHTML = `
      <div class="flashcard-stage">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span class="badge badge-amber">${q.part}</span>
            <span class="badge badge-blue">Question ${rIdx + 1} / ${items.length}</span>
          </div>
          <div class="progress-track" style="margin-bottom:16px;">
            <div class="progress-fill amber" style="width:${((rIdx + 1) / items.length) * 100}%"></div>
          </div>
          ${bodyHtml}
          <div id="r-fb"></div>
        </div>
      </div>
    `;

    function appendNextReading(fb) {
      const nextBtn = document.createElement('button');
      nextBtn.className = 'btn btn-success';
      nextBtn.style.marginTop = '14px';
      nextBtn.textContent = rIdx < items.length - 1 ? 'Next Question →' : 'Finish & Save Stars ⭐';
      nextBtn.addEventListener('click', () => {
        if (rIdx < items.length - 1) {
          rIdx += 1;
          rAnswered = false;
          rScrambleTiles = [];
          rScramblePicked = [];
          render(root);
        } else {
          const prevTotal = window.StartersStorage.getLevelState().totalStars;
          const stars = window.StartersStorage.recordSkillResult(
            'reading',
            items.map((x) => x.id),
            rScore,
            items.length,
            `${meta.shortName} Reading & Writing`
          );
          rLastStars = stars;
          const pct = items.length ? rScore / items.length : 1;
          const rating = pct >= 0.8 ? 3 : pct >= 0.5 ? 2 : 1;
          rDone = true;
          render(root);
          window.StartersApp.showStarReward({
            title: 'Reading & Writing Done! 📖',
            subtitle: `You scored ${rScore} / ${items.length}!`,
            starsEarned: stars,
            prevTotal,
            newTotal: window.StartersStorage.getLevelState().totalStars,
            rating
          });
        }
      });
      fb.appendChild(nextBtn);
    }

    if (q.type === 'truefalse') {
      panel.querySelectorAll('[data-tf]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (rAnswered) return;
          rAnswered = true;
          const val = btn.dataset.tf === 'true';
          const ok = val === q.correct;
          const fb = panel.querySelector('#r-fb');
          panel.querySelectorAll('[data-tf]').forEach((b) => (b.disabled = true));
          btn.classList.add(ok ? 'correct' : 'wrong');
          if (ok) {
            rScore += 1;
            window.StartersAudio.playSound('correct');
            fb.innerHTML = `<div class="feedback-box success">🎉 ${q.explanation}</div>`;
          } else {
            window.StartersAudio.playSound('wrong');
            fb.innerHTML = `<div class="feedback-box error">${q.explanation}</div>`;
          }
          appendNextReading(fb);
        });
      });
    } else if (q.type === 'scramble') {
      panel.querySelectorAll('[data-r-tile]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (rAnswered) return;
          const idx = Number(btn.dataset.rTile);
          if (rScrambleTiles[idx].used) return;
          rScrambleTiles[idx].used = true;
          rScramblePicked.push(rScrambleTiles[idx]);
          window.StartersAudio.playSound('click');
          render(root);
        });
      });
      panel.querySelectorAll('[data-r-slot]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (rAnswered) return;
          const idx = Number(btn.dataset.rSlot);
          const item = rScramblePicked[idx];
          if (!item) return;
          item.used = false;
          rScramblePicked.splice(idx, 1);
          render(root);
        });
      });
      panel.querySelector('#r-clear').addEventListener('click', () => {
        rScrambleTiles.forEach((t) => (t.used = false));
        rScramblePicked = [];
        render(root);
      });
      panel.querySelector('#r-check').addEventListener('click', () => {
        const attempt = rScramblePicked.map((t) => t.ch).join('').toLowerCase();
        const fb = panel.querySelector('#r-fb');
        rAnswered = true;
        if (attempt === q.answer.toLowerCase()) {
          rScore += 1;
          window.StartersAudio.playSound('correct');
          window.StartersAudio.speak(q.answer);
          fb.innerHTML = `<div class="feedback-box success">🌟 Correct spelling: <strong>${q.answer}</strong>!</div>`;
        } else {
          window.StartersAudio.playSound('wrong');
          fb.innerHTML = `<div class="feedback-box error">The correct spelling is <strong>${q.answer}</strong>.</div>`;
        }
        appendNextReading(fb);
      });
    } else if (q.type === 'gapfill') {
      panel.querySelectorAll('[data-gap]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (rAnswered) return;
          rAnswered = true;
          const idx = Number(btn.dataset.gap);
          const fb = panel.querySelector('#r-fb');
          panel.querySelectorAll('[data-gap]').forEach((b) => {
            b.disabled = true;
            if (Number(b.dataset.gap) === q.correctIndex) b.classList.add('correct');
          });
          if (idx === q.correctIndex) {
            rScore += 1;
            window.StartersAudio.playSound('correct');
            fb.innerHTML = `<div class="feedback-box success">🎉 Great sentence! "${q.sentence.replace('_____', q.options[q.correctIndex])}"</div>`;
          } else {
            btn.classList.add('wrong');
            window.StartersAudio.playSound('wrong');
            fb.innerHTML = `<div class="feedback-box error">The best word is <strong>${q.options[q.correctIndex]}</strong>.</div>`;
          }
          appendNextReading(fb);
        });
      });
    }
  }

  // ---------------- SPEAKING ----------------
  function renderSpeaking(panel, root) {
    const cards = window.StartersStorage.getCourseData().SKILLS.speaking;
    const card = cards[sIdx];
    const doneIds = window.StartersStorage.getLevelState().skills.speaking.completedIds;
    const isCardDone = doneIds.includes(card.id);
    const hasSpeechRec = !!(window.SpeechRecognition || window.webkitSpeechRecognition);

    panel.innerHTML = `
      <div class="flashcard-stage">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span class="badge badge-purple">${card.part}</span>
            <span class="badge ${isCardDone ? 'badge-green' : 'badge-blue'}">Card ${sIdx + 1} / ${cards.length} ${isCardDone ? '✔' : ''}</span>
          </div>

          <div style="font-size:4.4rem;margin:10px 0;">${card.icon}</div>
          <h3 style="font-size:1.35rem;margin-bottom:10px;">"${card.question}"</h3>
          <p style="color:var(--text-muted);font-size:0.9rem;font-weight:700;margin-bottom:16px;">💡 Tip: ${card.tip}</p>

          <div class="audio-controls" style="margin-bottom:16px;">
            <button class="btn btn-primary" id="sp-hear-q">🔊 Hear Examiner</button>
            <button class="btn btn-outline" id="sp-toggle-model">${sShowModel ? '🙈 Hide Example' : '💡 Show Example Answer'}</button>
          </div>

          ${
            sShowModel
              ? `<div class="flashcard-sentence" style="background:var(--purple-soft);">
                  <div><strong>Example Answer:</strong> "${card.modelAnswer}"</div>
                  <button class="btn btn-purple btn-sm" id="sp-hear-model" style="margin-top:10px;">🔊 Listen to Example</button>
                </div>`
              : ''
          }

          ${
            hasSpeechRec
              ? `<div style="margin:14px 0;">
                  <button class="btn ${sListeningMic ? 'btn-danger' : 'btn-warning'}" id="sp-mic">
                    ${sListeningMic ? '🎙️ Listening... Speak Now!' : '🎙️ Try Speaking with Mic'}
                  </button>
                  ${sTranscript ? `<div class="feedback-box success" style="margin-top:10px;">You said: "${sTranscript}"</div>` : ''}
                </div>`
              : ''
          }

          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:18px;flex-wrap:wrap;">
            <button class="btn btn-outline" id="sp-prev" ${sIdx === 0 ? 'disabled style="opacity:0.45;"' : ''}>← Previous</button>
            <button class="btn btn-success" id="sp-complete">✅ I Said It Loud &amp; Clear! (+10 ⭐)</button>
            <button class="btn btn-outline" id="sp-next" ${sIdx === cards.length - 1 ? 'disabled style="opacity:0.45;"' : ''}>Next →</button>
          </div>
        </div>
      </div>
    `;

    panel.querySelector('#sp-hear-q').addEventListener('click', () => window.StartersAudio.speak(card.question));
    panel.querySelector('#sp-toggle-model').addEventListener('click', () => {
      sShowModel = !sShowModel;
      render(root);
    });

    const hearModel = panel.querySelector('#sp-hear-model');
    if (hearModel) {
      hearModel.addEventListener('click', () => window.StartersAudio.speak(card.modelAnswer));
    }

    const micBtn = panel.querySelector('#sp-mic');
    if (micBtn && hasSpeechRec) {
      micBtn.addEventListener('click', () => {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        const rec = new SR();
        rec.lang = 'en-GB';
        rec.interimResults = false;
        sListeningMic = true;
        render(root);
        rec.onresult = (e) => {
          sTranscript = e.results[0][0].transcript;
          sListeningMic = false;
          window.StartersAudio.playSound('correct');
          render(root);
        };
        rec.onerror = () => {
          sListeningMic = false;
          render(root);
        };
        rec.onend = () => {
          sListeningMic = false;
          render(root);
        };
        rec.start();
      });
    }

    panel.querySelector('#sp-complete').addEventListener('click', () => {
      const prevTotal = window.StartersStorage.getLevelState().totalStars;
      const stars = window.StartersStorage.recordSkillResult('speaking', [card.id], null, null, `Speaking Card: ${card.part}`);
      render(root);
      window.StartersApp.showStarReward({
        title: 'Wonderful Speaking! 🗣️',
        subtitle: `You completed "${card.part}" loud and clear!`,
        starsEarned: stars,
        prevTotal,
        newTotal: window.StartersStorage.getLevelState().totalStars,
        rating: 3
      });
    });

    panel.querySelector('#sp-prev').addEventListener('click', () => {
      if (sIdx > 0) { sIdx -= 1; sShowModel = false; sTranscript = ''; render(root); }
    });
    panel.querySelector('#sp-next').addEventListener('click', () => {
      if (sIdx < cards.length - 1) { sIdx += 1; sShowModel = false; sTranscript = ''; render(root); }
    });
  }

  return render;
})();
