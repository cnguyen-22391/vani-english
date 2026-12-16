// History, Local Data Management & Settings View

window.StartersViews = window.StartersViews || {};

window.StartersViews.history = function (container) {
  const S = window.StartersStorage;
  const state = S.getState();
  const lv = S.getLevelState();
  const meta = S.getCourseMeta();
  const sizeKB = S.getStorageSizeKB();
  const learnedCount = Object.keys(lv.vocab.learnedWords).length;
  const linkedFile = S.getLinkedFileName();
  const canLinkFile = S.supportsFileSystemAccess();

  container.innerHTML = `
    <section class="card" style="margin-bottom:22px;border-color:#BFDBFE;background:linear-gradient(135deg,#FFFFFF,#F8FAFF);">
      <div class="card-header">
        <h3 class="card-title">🔄 Sync Data Across Browsers (100% Local)</h3>
        <span class="badge ${linkedFile ? 'badge-green' : 'badge-blue'}">
          ${linkedFile ? `🔗 Auto-Saving to: ${linkedFile}` : 'Browser-Local Storage'}
        </span>
      </div>
      <p style="color:var(--text-muted);font-size:0.9rem;margin-bottom:14px;">
        Each browser (Chrome, Edge, Firefox, Safari) keeps its own separate local storage for security. To share progress between browsers on your computer, use one of the local sync options below:
      </p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;">
        <div style="background:var(--surface-soft);border:1.5px solid var(--border);border-radius:16px;padding:14px;">
          <h4 style="margin-bottom:6px;">1. 🔗 Auto-Save to a Local File</h4>
          <p style="font-size:0.84rem;color:var(--text-muted);margin-bottom:10px;">
            Pick a single <code>starsteps-data.json</code> file on your PC (e.g. in OneDrive/Documents). Progress auto-saves to it!
          </p>
          ${
            canLinkFile
              ? `<div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button class="btn btn-primary btn-sm" id="btn-link-new">💾 Create &amp; Link File</button>
                  <button class="btn btn-success btn-sm" id="btn-link-open">📂 Open Saved File</button>
                  ${linkedFile ? `<button class="btn btn-outline btn-sm" id="btn-unlink">Unlink</button>` : ''}
                </div>`
              : `<p style="font-size:0.82rem;color:#B45309;font-weight:700;">Available on Chrome/Edge via GitHub Pages (HTTPS). Use Option 2 or 3 below right now.</p>`
          }
        </div>

        <div style="background:var(--surface-soft);border:1.5px solid var(--border);border-radius:16px;padding:14px;">
          <h4 style="margin-bottom:6px;">2. 📋 Instant Copy / Paste Sync Code</h4>
          <p style="font-size:0.84rem;color:var(--text-muted);margin-bottom:10px;">
            Copy your code in one browser and paste it in another browser to transfer everything in 2 seconds.
          </p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <button class="btn btn-purple btn-sm" id="btn-copy-code">📋 Copy Sync Code</button>
            <button class="btn btn-outline btn-sm" id="btn-paste-code">📥 Paste &amp; Restore Code</button>
          </div>
          <textarea id="sync-code-box" class="form-control" rows="2" placeholder="Paste a STARSTEPS1:... sync code here, then click Paste & Restore Code" style="font-size:0.78rem;display:none;"></textarea>
        </div>
      </div>
    </section>

    <section class="dashboard-grid" style="margin-bottom:22px;">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">💾 Local File Backup &amp; Restore</h3>
          <span class="badge badge-green">100% On-Device</span>
        </div>
        <p style="color:var(--text-muted);font-size:0.92rem;margin-bottom:14px;">
          All <strong>Starters &amp; Movers</strong> progress, vocabulary mastery, streaks, and history are saved locally in this browser (<strong>${sizeKB} KB</strong> used) and backed up together in one file.
        </p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
          <button class="btn btn-primary btn-sm" id="btn-export">⬇️ Export Backup (.json)</button>
          <label class="btn btn-outline btn-sm" style="cursor:pointer;">
            ⬆️ Import Backup (.json)
            <input type="file" id="input-import" accept=".json,application/json" style="display:none;" />
          </label>
          <button class="btn btn-danger btn-sm" id="btn-reset-level">🗑️ Reset ${meta.shortName}</button>
          <button class="btn btn-danger btn-sm" id="btn-reset">⚠️ Reset All</button>
        </div>
        <div style="font-size:0.84rem;color:var(--text-muted);font-weight:700;">
          ${meta.shortName} Started: ${lv.startDate} • Mastered Words: ${learnedCount} • History Entries: ${lv.history.length}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">🔊 Voice &amp; Sound Settings</h3>
          <span class="badge badge-blue">HD Audio</span>
        </div>
        <div class="form-group">
          <label for="set-voice-lang">English Accent</label>
          <select id="set-voice-lang" class="form-control">
            <option value="en-GB" ${state.settings.voiceLang === 'en-GB' ? 'selected' : ''}>🇬🇧 British English (Cambridge Standard)</option>
            <option value="en-US" ${state.settings.voiceLang === 'en-US' ? 'selected' : ''}>🇺🇸 American English</option>
          </select>
        </div>
        <div class="form-group">
          <label for="set-voice-name">Sentence Voice (Female Natural Voices First)</label>
          <select id="set-voice-name" class="form-control">
            <option value="auto" ${(state.settings.voiceName || 'auto') === 'auto' ? 'selected' : ''}>✨ Auto (Best Female Natural Voice)</option>
            ${window.StartersAudio.getEnglishVoices(state.settings.voiceLang)
              .map((v) => {
                const tag = window.StartersAudio.isFemaleVoiceName(v.name) ? '👩 ' : '';
                return `<option value="${v.name.replace(/"/g, '&quot;')}" ${state.settings.voiceName === v.name ? 'selected' : ''}>${tag}${v.name} (${v.lang})</option>`;
              })
              .join('')}
          </select>
        </div>
        <div class="form-group">
          <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
            <input type="checkbox" id="set-human-audio" ${state.settings.useHumanWordAudio !== false ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--primary);" />
            <span>🎙️ Use Real Human Dictionary Audio for Vocabulary Words (when online)</span>
          </label>
        </div>
        <div class="form-group">
          <label for="set-speech-rate">Speaking Speed: <span id="rate-val">${state.settings.speechRate}x</span></label>
          <input type="range" id="set-speech-rate" min="0.65" max="1.15" step="0.05" value="${state.settings.speechRate}" style="width:100%;" />
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" id="btn-test-word">🎙️ Test Word ("elephant")</button>
          <button class="btn btn-outline btn-sm" id="btn-test-voice">🔊 Test Sentence</button>
        </div>
      </div>
    </section>

    <section class="card">
      <div class="card-header">
        <h3 class="card-title">📜 ${meta.shortName} Activity History</h3>
        <span class="badge badge-purple">${lv.history.length} Records</span>
      </div>
      ${
        lv.history.length === 0
          ? `<p style="color:var(--text-muted);font-weight:700;">Your child's completed ${meta.shortName} lessons, quizzes, and milestones will appear here automatically.</p>`
          : `<div class="history-list">
              ${lv.history
                .map((h) => {
                  const iconMap = { vocabulary: '📚', listening: '🎧', reading: '📖', speaking: '🗣️', roadmap: '🗺️', mocktest: '📝' };
                  const timeStr = new Date(h.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                  return `
                    <div class="history-item">
                      <div class="history-left">
                        <div class="history-icon">${iconMap[h.type] || '⭐'}</div>
                        <div>
                          <div style="font-weight:800;">${h.title}</div>
                          <div style="font-size:0.84rem;color:var(--text-muted);">${h.detail} • ${h.date} at ${timeStr}</div>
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

  const linkNewBtn = container.querySelector('#btn-link-new');
  if (linkNewBtn) {
    linkNewBtn.addEventListener('click', async () => {
      try {
        const name = await S.linkNewLocalFile();
        window.StartersApp.showToast(`Auto-saving to ${name}! 🔗`);
        window.StartersViews.history(container);
      } catch (err) {
        if (err.name !== 'AbortError') alert(err.message);
      }
    });
  }

  const linkOpenBtn = container.querySelector('#btn-link-open');
  if (linkOpenBtn) {
    linkOpenBtn.addEventListener('click', async () => {
      try {
        const name = await S.openExistingLocalFile();
        window.StartersApp.updateTopbar();
        window.StartersApp.showToast(`Loaded & linked ${name}! 🎉`);
        window.StartersViews.history(container);
      } catch (err) {
        if (err.name !== 'AbortError') alert('Could not open file: ' + err.message);
      }
    });
  }

  const unlinkBtn = container.querySelector('#btn-unlink');
  if (unlinkBtn) {
    unlinkBtn.addEventListener('click', () => {
      S.unlinkLocalFile();
      window.StartersApp.showToast('Unlinked local file.');
      window.StartersViews.history(container);
    });
  }

  const codeBox = container.querySelector('#sync-code-box');
  container.querySelector('#btn-copy-code').addEventListener('click', async () => {
    const code = S.exportSyncCode();
    codeBox.style.display = 'block';
    codeBox.value = code;
    try {
      await navigator.clipboard.writeText(code);
      window.StartersApp.showToast('Sync Code copied! Paste it in your other browser 📋');
    } catch (e) {
      codeBox.select();
      window.StartersApp.showToast('Sync Code ready — press Ctrl+C to copy 📋');
    }
  });

  container.querySelector('#btn-paste-code').addEventListener('click', () => {
    if (codeBox.style.display === 'none' || !codeBox.value.trim()) {
      codeBox.style.display = 'block';
      codeBox.focus();
      window.StartersApp.showToast('Paste your STARSTEPS1:... code in the box and click again!');
      return;
    }
    try {
      S.importSyncCode(codeBox.value);
      window.StartersApp.updateTopbar();
      window.StartersApp.showToast('Progress synced from code! 🎉');
      window.StartersViews.history(container);
    } catch (err) {
      alert(err.message);
    }
  });

  container.querySelector('#btn-export').addEventListener('click', () => {
    const json = S.exportJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `starsteps-backup-${S.getTodayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    window.StartersApp.showToast('Progress backup downloaded! 💾');
  });

  container.querySelector('#input-import').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        S.importJSON(reader.result);
        window.StartersApp.updateTopbar();
        window.StartersApp.showToast('Backup restored successfully! 🎉');
        window.StartersViews.history(container);
      } catch (err) {
        alert('Could not import file: ' + err.message);
      }
    };
    reader.readAsText(file);
  });

  container.querySelector('#btn-reset-level').addEventListener('click', () => {
    if (confirm(`Reset only ${meta.fullTitle} progress? Your other level's data will remain safe.`)) {
      S.resetCurrentLevel();
      window.StartersApp.updateTopbar();
      window.StartersApp.showToast(`${meta.shortName} progress has been reset.`);
      window.StartersViews.history(container);
    }
  });

  container.querySelector('#btn-reset').addEventListener('click', () => {
    if (confirm('Are you sure you want to erase ALL Starters & Movers progress? Consider exporting a backup first.')) {
      S.resetAll();
      window.StartersApp.updateTopbar();
      window.StartersApp.showToast('All progress has been reset.');
      window.StartersViews.history(container);
    }
  });

  container.querySelector('#set-voice-lang').addEventListener('change', (e) => {
    S.updateSettings({ voiceLang: e.target.value, voiceName: 'auto' });
    window.StartersApp.showToast('Voice accent updated!');
    window.StartersViews.history(container);
  });

  const voiceSelect = container.querySelector('#set-voice-name');
  if (voiceSelect) {
    voiceSelect.addEventListener('change', (e) => {
      S.updateSettings({ voiceName: e.target.value });
      window.StartersApp.showToast('Voice updated! Tap Test Sentence to hear it 🔊');
    });
  }

  const humanCheck = container.querySelector('#set-human-audio');
  if (humanCheck) {
    humanCheck.addEventListener('change', (e) => {
      S.updateSettings({ useHumanWordAudio: e.target.checked });
      window.StartersApp.showToast(e.target.checked ? 'Real human word audio ON 🎙️' : 'Using browser TTS only');
    });
  }

  const rateInput = container.querySelector('#set-speech-rate');
  rateInput.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    container.querySelector('#rate-val').textContent = val + 'x';
    S.updateSettings({ speechRate: val });
  });

  const testWordBtn = container.querySelector('#btn-test-word');
  if (testWordBtn) {
    testWordBtn.addEventListener('click', () => {
      window.StartersAudio.speak('elephant');
    });
  }

  container.querySelector('#btn-test-voice').addEventListener('click', () => {
    window.StartersAudio.speak('Hello! Welcome to StarSteps! Let us learn ten new English words today!');
  });
};
