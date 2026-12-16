// Vocabulary Module — Topic-Based 10 New Words / Day 4-Step Workflow
// Step 1: Learn & Listen -> Step 2: Listen & Match -> Step 3: Spell It -> Step 4: 10-Word Quiz

window.StartersViews = window.StartersViews || {};

window.StartersViews.vocabulary = (function () {
  let activeTopicId = null;
  let step = 1; // 1..4, 5 = celebration
  let cardIdx = 0;

  // Step 2 (Listen & Match) state
  let matchQueue = [];
  let matchIdx = 0;
  let matchAnswered = false;

  // Step 3 (Spell It) state
  let spellQueue = [];
  let spellIdx = 0;
  let spellTiles = [];
  let spellSelected = [];
  let spellDone = false;

  // Step 4 (10-Word Quiz) state
  let quizQueue = [];
  let quizIdx = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let lastEarnedStars = 0;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startTopic(topicId) {
    activeTopicId = topicId;
    step = 1;
    cardIdx = 0;
  }

  function initStep2(topic) {
    step = 2;
    matchQueue = shuffle(topic.words).slice(0, 5);
    matchIdx = 0;
    matchAnswered = false;
  }

  function initStep3(topic) {
    step = 3;
    // Prefer single words for spelling scramble, fallback to all
    const singleWords = topic.words.filter((w) => !w.word.includes(' '));
    spellQueue = shuffle(singleWords.length >= 5 ? singleWords : topic.words).slice(0, 5);
    spellIdx = 0;
    setupSpellWord();
  }

  function setupSpellWord() {
    const item = spellQueue[spellIdx];
    const cleanLetters = item.word.replace(/\s+/g, '').split('');
    spellTiles = shuffle(cleanLetters.map((ch, idx) => ({ ch, id: idx, used: false })));
    spellSelected = [];
    spellDone = false;
  }

  function initStep4(topic) {
    step = 4;
    quizQueue = shuffle(topic.words);
    quizIdx = 0;
    quizScore = 0;
    quizAnswered = false;
  }

  function render(container, params) {
    if (params && params.topicId) {
      startTopic(params.topicId);
    } else if (params && (params.resetHub || params.resetLevel)) {
      activeTopicId = null;
    }

    const topics = window.StartersStorage.getCourseData().VOCAB_TOPICS;

    if (!activeTopicId) {
      renderTopicHub(container);
    } else {
      const topic = topics.find((t) => t.id === activeTopicId);
      if (!topic) {
        activeTopicId = null;
        renderTopicHub(container);
        return;
      }
      renderTopicStudio(container, topic);
    }
  }

  function renderTopicHub(container) {
    const S = window.StartersStorage;
    const state = S.getState();
    const lv = S.getLevelState();
    const meta = S.getCourseMeta();
    const topics = S.getCourseData().VOCAB_TOPICS;
    const todayCount = S.getTodayWordCount();
    const goal = state.profile.dailyWordGoal || 10;
    const goalPct = Math.min(100, Math.round((todayCount / goal) * 100));

    container.innerHTML = `
      <section class="daily-quota-banner">
        <div style="flex:1;min-width:240px;">
          <h2 style="color:#92400E;margin-bottom:4px;">🎯 ${meta.shortName} Daily Goal: 10 New Words Every Day</h2>
          <p style="color:#78350F;font-weight:700;font-size:0.92rem;">
            ${
              todayCount >= goal
                ? `Awesome job! You learned ${todayCount} new ${meta.shortName} words today. Feel free to review or explore more! 🌟`
                : `You have learned <strong>${todayCount} of ${goal}</strong> new ${meta.shortName} words today. Pick a topic below to finish today's 10-word adventure!`
            }
          </p>
          <div class="progress-track" style="margin-top:10px;background:#FDE68A;">
            <div class="progress-fill amber" style="width:${goalPct}%"></div>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <span class="badge badge-blue">1. Learn &amp; Listen</span>
          <span class="badge badge-purple">2. Listen &amp; Match</span>
          <span class="badge badge-amber">3. Spell It</span>
          <span class="badge badge-green">4. 10-Word Quiz</span>
        </div>
      </section>

      <div class="topics-grid">
        ${topics
          .map((t) => {
            const mastered = t.words.filter((w) => lv.vocab.learnedWords[w.id]).length;
            const comp = lv.vocab.completedTopics[t.id];
            const pct = Math.round((mastered / t.words.length) * 100);
            return `
              <div class="topic-card ${comp ? 'completed' : ''}">
                <div class="topic-top">
                  <div class="topic-icon" style="background:${t.color}20;">${t.icon}</div>
                  <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
                    <span class="badge badge-blue">Day ${t.day} • 10 Words</span>
                    ${comp ? `<span class="badge badge-green">✔ Best: ${comp.bestScore}/10</span>` : ''}
                  </div>
                </div>
                <div>
                  <h3 style="margin-bottom:4px;">${t.title}</h3>
                  <p style="color:var(--text-muted);font-size:0.86rem;">${t.description}</p>
                </div>
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:800;margin-bottom:5px;">
                    <span>Mastered</span>
                    <span>${mastered} / ${t.words.length}</span>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill ${comp ? 'green' : ''}" style="width:${pct}%"></div>
                  </div>
                </div>
                <button class="btn ${comp ? 'btn-outline' : 'btn-primary'}" data-open-topic="${t.id}">
                  ${comp ? '🔄 Review 10 Words' : mastered > 0 ? '▶ Continue Topic' : '✨ Learn 10 Words'}
                </button>
              </div>
            `;
          })
          .join('')}
      </div>
    `;

    container.querySelectorAll('[data-open-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.StartersAudio.playSound('click');
        startTopic(btn.dataset.openTopic);
        render(container);
      });
    });
  }

  function renderTopicStudio(container, topic) {
    const stepLabels = [
      { n: 1, label: '1. Learn (10)' },
      { n: 2, label: '2. Listen & Match' },
      { n: 3, label: '3. Spell It!' },
      { n: 4, label: '4. Final Quiz' }
    ];

    container.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px;flex-wrap:wrap;">
        <button class="btn btn-outline btn-sm" id="vocab-back-hub">← All Topics</button>
        <h2 style="display:flex;align-items:center;gap:8px;">${topic.icon} ${topic.title} <span class="badge badge-blue">Day ${topic.day} • 10 Words</span></h2>
        <div style="width:90px;"></div>
      </div>

      <div class="stepper">
        ${stepLabels
          .map((s) => {
            const cls = step === s.n ? 'active' : step > s.n ? 'done' : '';
            return `<button class="step-pill ${cls}" data-jump-step="${s.n}">${step > s.n ? '✔ ' : ''}${s.label}</button>`;
          })
          .join('')}
      </div>

      <div id="vocab-stage"></div>
    `;

    container.querySelector('#vocab-back-hub').addEventListener('click', () => {
      activeTopicId = null;
      render(container);
    });

    container.querySelectorAll('[data-jump-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = Number(btn.dataset.jumpStep);
        if (target === 1) { step = 1; cardIdx = 0; }
        else if (target === 2) initStep2(topic);
        else if (target === 3) initStep3(topic);
        else if (target === 4) initStep4(topic);
        render(container);
      });
    });

    const stage = container.querySelector('#vocab-stage');
    if (step === 1) renderStep1Flashcards(stage, container, topic);
    else if (step === 2) renderStep2Match(stage, container, topic);
    else if (step === 3) renderStep3Spell(stage, container, topic);
    else if (step === 4) renderStep4Quiz(stage, container, topic);
    else renderStep5Celebrate(stage, container, topic);
  }

  function renderStep1Flashcards(stage, root, topic) {
    const wordObj = topic.words[cardIdx];
    const S = window.StartersStorage;
    const isMastered = !!S.getLevelState().vocab.learnedWords[wordObj.id];

    stage.innerHTML = `
      <div class="flashcard-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-weight:800;color:var(--text-muted);">
          <span>Word ${cardIdx + 1} of ${topic.words.length}</span>
          <span>${isMastered ? '✅ Learned' : '🆕 New Word'}</span>
        </div>
        <div class="progress-track" style="margin-bottom:18px;">
          <div class="progress-fill" style="width:${((cardIdx + 1) / topic.words.length) * 100}%"></div>
        </div>

        <div class="flashcard">
          <div class="flashcard-emoji">${wordObj.icon}</div>
          <div class="flashcard-word">${wordObj.word}</div>
          <div class="flashcard-phonetic">${wordObj.phonetic}</div>
          <div class="flashcard-sentence">"${wordObj.sentence}"</div>
          <div class="audio-controls">
            <button class="btn btn-primary" id="fc-speak">🔊 Listen</button>
            <button class="btn btn-outline" id="fc-slow">🐢 Slow</button>
            <button class="btn btn-purple" id="fc-sentence">📖 Hear Sentence</button>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;gap:12px;">
          <button class="btn btn-outline" id="fc-prev" ${cardIdx === 0 ? 'disabled style="opacity:0.45;"' : ''}>← Previous</button>
          <button class="btn btn-success" id="fc-next">
            ${cardIdx < topic.words.length - 1 ? 'Got It! Next Word →' : 'All 10 Learned! Start Listen & Match →'}
          </button>
        </div>
      </div>
    `;

    stage.querySelector('#fc-speak').addEventListener('click', () => window.StartersAudio.speak(wordObj.word));
    stage.querySelector('#fc-slow').addEventListener('click', () => window.StartersAudio.speak(wordObj.word, 0.62));
    stage.querySelector('#fc-sentence').addEventListener('click', () => window.StartersAudio.speak(wordObj.sentence));

    stage.querySelector('#fc-prev').addEventListener('click', () => {
      if (cardIdx > 0) {
        cardIdx -= 1;
        render(root);
      }
    });

    stage.querySelector('#fc-next').addEventListener('click', () => {
      const isNew = S.recordWordLearned(wordObj.id, topic.id);
      if (isNew) {
        window.StartersAudio.playSound('star');
        window.StartersApp.animateStarBump(2);
        window.StartersApp.showToast(`New word "${wordObj.word}" saved! +2 ⭐`);
      } else {
        window.StartersAudio.playSound('click');
      }
      window.StartersApp.updateTopbar();

      if (cardIdx < topic.words.length - 1) {
        cardIdx += 1;
        render(root);
      } else {
        const res = S.recordLessonReward(
          'vocabulary',
          `Flashcards Done: ${topic.title}`,
          `Learned all ${topic.words.length} words in ${topic.title}!`,
          5
        );
        window.StartersApp.showStarReward({
          title: 'Flashcards Complete!',
          subtitle: `You learned all ${topic.words.length} words in ${topic.title}!`,
          starsEarned: res.added,
          prevTotal: res.prevTotal,
          newTotal: res.newTotal,
          leveledUp: res.leveledUp,
          rank: res.rank,
          rating: 3,
          onCollect: () => {
            initStep2(topic);
            render(root);
          }
        });
      }
    });
  }

  function renderStep2Match(stage, root, topic) {
    const target = matchQueue[matchIdx];
    const distractors = shuffle(topic.words.filter((w) => w.id !== target.id)).slice(0, 3);
    const choices = shuffle([target, ...distractors]);

    stage.innerHTML = `
      <div class="flashcard-stage">
        <div class="card">
          <span class="badge badge-purple" style="margin-bottom:10px;">Listen &amp; Match • ${matchIdx + 1} / ${matchQueue.length}</span>
          <h3 style="margin-bottom:14px;">Tap the button, listen carefully, and pick the right word!</h3>
          <div class="audio-controls" style="margin-bottom:8px;">
            <button class="btn btn-primary" id="match-play">🔊 Play Word</button>
            <button class="btn btn-outline" id="match-slow">🐢 Slow</button>
          </div>

          <div class="options-grid" id="match-options">
            ${choices
              .map(
                (c) => `
              <button class="option-btn" data-choice-id="${c.id}">
                <span style="font-size:2rem;">${c.icon}</span>
                <span>${c.word}</span>
              </button>
            `
              )
              .join('')}
          </div>

          <div id="match-feedback"></div>
        </div>
      </div>
    `;

    // Speak automatically once
    setTimeout(() => window.StartersAudio.speak(target.word), 200);

    stage.querySelector('#match-play').addEventListener('click', () => window.StartersAudio.speak(target.word));
    stage.querySelector('#match-slow').addEventListener('click', () => window.StartersAudio.speak(target.word, 0.62));

    stage.querySelectorAll('[data-choice-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (matchAnswered) return;
        const picked = btn.dataset.choiceId;
        const fb = stage.querySelector('#match-feedback');
        if (picked === target.id) {
          matchAnswered = true;
          btn.classList.add('correct');
          window.StartersAudio.playSound('correct');
          fb.innerHTML = `
            <div class="feedback-box success">🎉 Great ears! That is <strong>${target.word}</strong> ${target.icon}</div>
            <button class="btn btn-success" id="match-next" style="margin-top:14px;">
              ${matchIdx < matchQueue.length - 1 ? 'Next Word →' : 'Awesome! Go to Step 3: Spell It! →'}
            </button>
          `;
          stage.querySelector('#match-next').addEventListener('click', () => {
            if (matchIdx < matchQueue.length - 1) {
              matchIdx += 1;
              matchAnswered = false;
              render(root);
            } else {
              const res = window.StartersStorage.recordLessonReward(
                'vocabulary',
                `Listen & Match: ${topic.title}`,
                `Matched all ${matchQueue.length} words by ear!`,
                5
              );
              window.StartersApp.showStarReward({
                title: 'Great Listening!',
                subtitle: `You matched all ${matchQueue.length} words in ${topic.title}!`,
                starsEarned: res.added,
                prevTotal: res.prevTotal,
                newTotal: res.newTotal,
                leveledUp: res.leveledUp,
                rank: res.rank,
                rating: 3,
                onCollect: () => {
                  initStep3(topic);
                  render(root);
                }
              });
            }
          });
        } else {
          btn.classList.add('wrong');
          window.StartersAudio.playSound('wrong');
          fb.innerHTML = `<div class="feedback-box error">Try again! Tap 🔊 Play Word to listen once more.</div>`;
        }
      });
    });
  }

  function renderStep3Spell(stage, root, topic) {
    const target = spellQueue[spellIdx];
    const cleanWord = target.word.replace(/\s+/g, '');

    stage.innerHTML = `
      <div class="flashcard-stage">
        <div class="card">
          <span class="badge badge-amber" style="margin-bottom:10px;">Spell It! • ${spellIdx + 1} / ${spellQueue.length}</span>
          <div style="font-size:4.5rem;margin:6px 0;">${target.icon}</div>
          <p style="color:var(--text-muted);font-weight:700;margin-bottom:10px;">Tap the letters in order to spell this word!</p>
          <button class="btn btn-outline btn-sm" id="spell-hear">🔊 Hear Word</button>

          <div class="letter-slots" id="spell-slots">
            ${cleanWord
              .split('')
              .map((_, i) => {
                const picked = spellSelected[i];
                return `<button class="letter-slot ${picked ? 'filled' : ''}" data-slot-idx="${i}">${picked ? picked.ch : ''}</button>`;
              })
              .join('')}
          </div>

          <div class="letter-bank" id="spell-bank">
            ${spellTiles
              .map(
                (t, i) => `
              <button class="letter-tile" data-tile-idx="${i}" ${t.used || spellDone ? 'disabled' : ''}>${t.ch}</button>
            `
              )
              .join('')}
          </div>

          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" id="spell-clear" ${spellDone ? 'disabled' : ''}>🔄 Clear</button>
            <button class="btn btn-primary btn-sm" id="spell-check" ${spellDone ? 'disabled' : ''}>✔ Check Spelling</button>
          </div>

          <div id="spell-feedback">
            ${
              spellDone
                ? `<div class="feedback-box success">🌟 Perfect spelling: <strong>${target.word}</strong>!</div>
                   <button class="btn btn-success" id="spell-next" style="margin-top:14px;">
                     ${spellIdx < spellQueue.length - 1 ? 'Next Word →' : 'Ready for Step 4: 10-Word Quiz! →'}
                   </button>`
                : ''
            }
          </div>
        </div>
      </div>
    `;

    stage.querySelector('#spell-hear').addEventListener('click', () => window.StartersAudio.speak(target.word));

    stage.querySelectorAll('[data-tile-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (spellDone) return;
        const idx = Number(btn.dataset.tileIdx);
        if (spellTiles[idx].used) return;
        spellTiles[idx].used = true;
        spellSelected.push(spellTiles[idx]);
        window.StartersAudio.playSound('click');
        render(root);
      });
    });

    stage.querySelectorAll('[data-slot-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (spellDone) return;
        const sIdx = Number(btn.dataset.slotIdx);
        const removed = spellSelected[sIdx];
        if (!removed) return;
        removed.used = false;
        spellSelected.splice(sIdx, 1);
        render(root);
      });
    });

    stage.querySelector('#spell-clear').addEventListener('click', () => {
      spellTiles.forEach((t) => (t.used = false));
      spellSelected = [];
      render(root);
    });

    stage.querySelector('#spell-check').addEventListener('click', () => {
      const attempt = spellSelected.map((t) => t.ch).join('').toLowerCase();
      const fb = stage.querySelector('#spell-feedback');
      if (attempt === cleanWord.toLowerCase()) {
        spellDone = true;
        window.StartersAudio.playSound('correct');
        window.StartersAudio.speak(target.word);
        render(root);
      } else {
        window.StartersAudio.playSound('wrong');
        fb.innerHTML = `<div class="feedback-box error">Not quite yet! Try again — starts with "<strong>${cleanWord[0]}</strong>".</div>`;
      }
    });

    const nextBtn = stage.querySelector('#spell-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (spellIdx < spellQueue.length - 1) {
          spellIdx += 1;
          setupSpellWord();
          render(root);
        } else {
          const res = window.StartersStorage.recordLessonReward(
            'vocabulary',
            `Spell It!: ${topic.title}`,
            `Spelled all ${spellQueue.length} words correctly!`,
            5
          );
          window.StartersApp.showStarReward({
            title: 'Super Speller!',
            subtitle: `You spelled all ${spellQueue.length} words in ${topic.title}!`,
            starsEarned: res.added,
            prevTotal: res.prevTotal,
            newTotal: res.newTotal,
            leveledUp: res.leveledUp,
            rank: res.rank,
            rating: 3,
            onCollect: () => {
              initStep4(topic);
              render(root);
            }
          });
        }
      });
    }
  }

  function renderStep4Quiz(stage, root, topic) {
    const target = quizQueue[quizIdx];
    const distractors = shuffle(topic.words.filter((w) => w.id !== target.id)).slice(0, 3);
    const choices = shuffle([target, ...distractors]);

    stage.innerHTML = `
      <div class="flashcard-stage">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span class="badge badge-green">10-Word Quiz • ${quizIdx + 1} / ${quizQueue.length}</span>
            <span class="badge badge-amber">Score: ${quizScore}</span>
          </div>
          <div style="font-size:4.8rem;margin:10px 0;">${target.icon}</div>
          <h3>What is this in English?</h3>
          <div class="options-grid">
            ${choices
              .map(
                (c) => `
              <button class="option-btn" data-quiz-id="${c.id}">${c.word}</button>
            `
              )
              .join('')}
          </div>
          <div id="quiz-feedback"></div>
        </div>
      </div>
    `;

    stage.querySelectorAll('[data-quiz-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const isCorrect = btn.dataset.quizId === target.id;
        const fb = stage.querySelector('#quiz-feedback');

        stage.querySelectorAll('[data-quiz-id]').forEach((b) => {
          b.disabled = true;
          if (b.dataset.quizId === target.id) b.classList.add('correct');
        });

        if (isCorrect) {
          quizScore += 1;
          window.StartersAudio.playSound('correct');
          window.StartersAudio.speak(target.word);
          fb.innerHTML = `<div class="feedback-box success">✔ Correct! It is <strong>${target.word}</strong>.</div>`;
        } else {
          btn.classList.add('wrong');
          window.StartersAudio.playSound('wrong');
          fb.innerHTML = `<div class="feedback-box error">Almost! The correct word is <strong>${target.word}</strong>.</div>`;
        }

        const nextBtn = document.createElement('button');
        nextBtn.className = 'btn btn-primary';
        nextBtn.style.marginTop = '14px';
        nextBtn.textContent = quizIdx < quizQueue.length - 1 ? 'Next Question →' : 'See My Trophy! 🏆';
        nextBtn.addEventListener('click', () => {
          if (quizIdx < quizQueue.length - 1) {
            quizIdx += 1;
            quizAnswered = false;
            render(root);
          } else {
            // Ensure all 10 words are marked learned & save topic completion
            topic.words.forEach((w) => window.StartersStorage.recordWordLearned(w.id, topic.id));
            const prevTotal = window.StartersStorage.getLevelState().totalStars;
            lastEarnedStars = window.StartersStorage.recordTopicCompleted(
              topic.id,
              topic.title,
              quizScore,
              quizQueue.length
            );
            const pct = quizQueue.length ? quizScore / quizQueue.length : 1;
            const rating = pct >= 0.8 ? 3 : pct >= 0.5 ? 2 : 1;
            step = 5;
            render(root);
            window.StartersApp.showStarReward({
              title: 'Topic Completed! 🏆',
              subtitle: `You scored ${quizScore} / ${quizQueue.length} in ${topic.title}!`,
              starsEarned: lastEarnedStars,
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

  function renderStep5Celebrate(stage, root, topic) {
    stage.innerHTML = `
      <div class="flashcard-stage">
        <div class="card" style="padding:36px 26px;">
          <div style="font-size:4.8rem;margin-bottom:8px;">🏆🎉</div>
          <h2 style="font-size:1.9rem;color:var(--primary-dark);margin-bottom:8px;">
            Amazing Work! Topic Completed!
          </h2>
          <p style="font-size:1.05rem;color:var(--text-muted);margin-bottom:18px;">
            You finished all 10 words in <strong>${topic.title}</strong> and scored <strong>${quizScore} / ${quizQueue.length}</strong>!
          </p>
          <div class="badge badge-amber" style="font-size:1.15rem;padding:10px 20px;margin-bottom:24px;">
            +${lastEarnedStars} ⭐ Stars Earned!
          </div>
          <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
            <button class="btn btn-primary" id="cel-hub">📚 Choose Another Topic</button>
            <button class="btn btn-success" id="cel-dash">🏠 Back to Dashboard</button>
          </div>
        </div>
      </div>
    `;

    stage.querySelector('#cel-hub').addEventListener('click', () => {
      activeTopicId = null;
      render(root);
    });
    stage.querySelector('#cel-dash').addEventListener('click', () => {
      activeTopicId = null;
      window.StartersApp.navigate('dashboard');
    });
  }

  return render;
})();
