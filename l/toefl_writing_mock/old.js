console.log(`toefl_writing_mock`);
//(() => {
  // https://demo-ielts.inspera.com/player/?assessmentRunId=131013741&context=exam#/section/128125100/question/128121843/scorableItem/1
  https://example.com/mod/quiz/attempt.php?attempt=92&cmid=433&mnio_blocks=toefl_writing_mock

//})();
console.log(`toefl_writing_mock`);
(() => {
  const TASK_SELECTOR = '.toefl-discussion-task';
  const ANSWER_SELECTOR = 'textarea.qtype_essay_response, textarea[name$="_answer"]';

  const task = document.querySelector(TASK_SELECTOR);
  const textarea = document.querySelector(ANSWER_SELECTOR);
  if (!task || !textarea || document.getElementById('toefl-ibt-root')) return;

  // ---------------------------------------------------------------------------
  // 1. Extract content from Moodle's existing DOM
  // ---------------------------------------------------------------------------
  const headerTitle =
    task.querySelector('h3')?.textContent?.trim() || 'Writing | Question 1 of 1';

  const taskPromptEl = task.querySelector('.task-prompt');
  const profPostEl = task.querySelector('.professor-post');
  const studentPostEls = Array.from(task.querySelectorAll('.student-post'));

  const promptClone = taskPromptEl ? taskPromptEl.cloneNode(true) : null;
  let instructionsHtml = '';
  if (promptClone) {
    profPostEl && promptClone.querySelector('.professor-post')?.remove();
    instructionsHtml = promptClone.innerHTML;
  }

  const getPostData = (el) => {
    if (!el) return { img: '', name: '', text: '' };
    const imgEl = el.querySelector('img');
    const img = imgEl ? imgEl.getAttribute('src') : '';
    const paragraphs = Array.from(el.querySelectorAll('p')).filter(
      (p) => !p.querySelector('img') && p.textContent.trim() !== ''
    );
    const nameP = paragraphs.find(
      (p) => p.querySelector('strong') && paragraphs.indexOf(p) <= 1
    );
    const name = nameP ? nameP.textContent.trim() : '';
    const bodyParas = paragraphs.filter((p) => p !== nameP);
    const text = bodyParas.map((p) => p.textContent.trim()).join('\n\n');
    return { img, name, text };
  };

  const profData = getPostData(profPostEl);
  const studentData = studentPostEls.map(getPostData);

  // ---------------------------------------------------------------------------
  // 2. Inject CSS matching the TOEFL iBT mock UI + Volume Popover
  // ---------------------------------------------------------------------------
  const style = document.createElement('style');
  style.id = 'toefl-ibt-styles';
  style.textContent = `
    body.toefl-mock-active {
      background: #8f9296 !important;
      margin: 0 !important;
      padding: 0 !important;
      overflow-x: hidden;
    }
    body.toefl-mock-active #page,
    body.toefl-mock-active #page-wrapper,
    body.toefl-mock-active #topofscroll,
    body.toefl-mock-active #region-main-box {
      background: transparent !important;
      margin: 0 !important;
      padding: 0 !important;
      max-width: none !important;
    }
    body.toefl-mock-active #region-main-box > *:not(#toefl-ibt-root) {
      display: none !important;
    }

    #toefl-ibt-root {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      position: fixed;
      inset: 0;
      z-index: 99999;
      display: flex;
      justify-content: center;
      background: #8f9296;
      color: #2b2b2b;
    }

    .toefl-app {
      width: 100%;
      max-width: 1260px;
      height: 100%;
      background: #fff;
      display: flex;
      flex-direction: column;
      box-shadow: 0 0 30px rgba(0, 0, 0, 0.25);
      overflow: hidden;
      position: relative;
    }

    /* Top Header */
    .toefl-header {
      background: #0f766e;
      color: #fff;
      height: 58px;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 22px;
      position: relative;
    }
    .toefl-brand {
      font-size: 20px;
      font-weight: 700;
      letter-spacing: 0.2px;
      display: flex;
      align-items: center;
      gap: 2px;
    }
    .toefl-brand sup {
      font-size: 12px;
      top: -0.4em;
      position: relative;
      margin-right: 2px;
    }
    .toefl-header-actions {
      display: flex;
      align-items: center;
      gap: 12px;
      position: relative;
    }
    .toefl-btn-volume {
      background: #fff;
      border: 1px solid #fff;
      color: #0f766e;
      border-radius: 8px;
      height: 38px;
      padding: 0 16px;
      font-size: 14px;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      transition: background 0.15s;
    }
    .toefl-btn-volume:hover {
      background: #f0fdfa;
    }
    .toefl-btn-next {
      background: #fff;
      border: 1px solid #fff;
      color: #0f766e;
      border-radius: 8px;
      height: 38px;
      padding: 0 20px;
      font-size: 14px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
    }

    /* Volume Popover (matches attached image) */
    .toefl-volume-popover {
      position: absolute;
      top: 52px;
      right: 92px;
      width: 316px;
      background: #fff;
      border: 1.5px solid #d7d7d7;
      border-radius: 20px;
      padding: 20px 18px 14px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14);
      display: none;
      z-index: 500;
    }
    .toefl-volume-popover.open {
      display: block;
    }
    .toefl-volume-close {
      position: absolute;
      top: 10px;
      right: 10px;
      width: 24px;
      height: 24px;
      background: #fff;
      border: 1.5px solid #0f766e;
      color: #0f766e;
      border-radius: 3px;
      font-size: 14px;
      font-weight: 700;
      line-height: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
    }
    .toefl-volume-bars {
      display: flex;
      align-items: flex-end;
      justify-content: center;
      gap: 6px;
      height: 46px;
      margin: 8px 6px 14px;
    }
    .toefl-volume-bar {
      width: 7px;
      border-radius: 4px;
      background: #0f766e;
      transition: background 0.12s, opacity 0.12s;
    }
    .toefl-volume-bar.dim {
      background: #b7d6d3;
    }
    .toefl-volume-slider-wrap {
      display: flex;
      justify-content: center;
    }
    .toefl-volume-slider {
      -webkit-appearance: none;
      appearance: none;
      width: 100%;
      height: 12px;
      border-radius: 999px;
      border: 1.5px solid #8a8a8a;
      background: #fff;
      outline: none;
    }
    .toefl-volume-slider::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: #e6e6e6;
      border: 1.5px solid #b5b5b5;
      cursor: pointer;
    }
    .toefl-volume-slider::-moz-range-thumb {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: #e6e6e6;
      border: 1.5px solid #b5b5b5;
      cursor: pointer;
    }

    /* Intro Screen */
    .toefl-intro-screen {
      flex: 1;
      background: #fff;
      display: flex;
      flex-direction: column;
      position: relative;
      padding: 18px 22px;
    }
    .toefl-intro-label {
      font-size: 16px;
      font-weight: 700;
      color: #333;
      margin-bottom: 36px;
    }
    .toefl-intro-card {
      margin: 0 auto;
      width: 78%;
      max-width: 760px;
    }
    .toefl-intro-title {
      font-size: 26px;
      font-weight: 400;
      color: #3c4043;
      padding-bottom: 14px;
      border-bottom: 1px solid #e0e0e0;
      margin: 0 0 26px 0;
    }
    .toefl-intro-text p {
      font-size: 15px;
      color: #3c4043;
      margin: 0 0 16px 0;
      line-height: 1.5;
    }

    /* Main Writing 2-column screen */
    .toefl-main-screen {
      flex: 1;
      display: none;
      flex-direction: column;
      padding: 12px 20px 18px;
      overflow: hidden;
      background: #fff;
      position: relative;
    }
    .toefl-main-screen.active {
      display: flex;
    }
    .toefl-subbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 10px;
      font-size: 14px;
      padding: 0 4px;
    }
    .toefl-subbar-left {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      color: #2b2b2b;
    }
    .toefl-subbar-left .pipe {
      color: #c4c4c4;
      font-weight: 400;
    }
    .toefl-subbar-left .q-sub {
      font-weight: 600;
      color: #555;
      font-size: 13px;
    }
    .toefl-subbar-right {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      color: #333;
    }
    .toefl-timer-display {
      font-variant-numeric: tabular-nums;
      font-weight: 600;
      color: #2b2b2b;
    }
    .toefl-toggle-timer {
      background: none;
      border: none;
      color: #0f766e;
      font-weight: 600;
      font-size: 13px;
      display: flex;
      align-items: center;
      gap: 5px;
      cursor: pointer;
      padding: 2px 4px;
    }
    .toefl-toggle-timer svg {
      width: 18px;
      height: 18px;
    }

    .toefl-columns {
      flex: 1;
      display: grid;
      grid-template-columns: 41% 59%;
      gap: 18px;
      min-height: 0;
    }

    /* Left Column */
    .toefl-left-panel {
      border: 1px solid #dcdcdc;
      border-radius: 10px;
      padding: 16px 18px;
      overflow-y: auto;
      background: #fff;
      font-size: 15px;
      line-height: 1.5;
    }
    .toefl-left-panel p {
      margin: 0 0 12px 0;
    }
    .toefl-left-panel ul {
      padding-left: 22px;
      margin: 8px 0 14px 0;
    }
    .toefl-left-panel li {
      margin-bottom: 4px;
    }
    .toefl-professor-block {
      text-align: center;
      margin-top: 12px;
    }
    .toefl-professor-block img {
      width: 104px;
      height: 104px;
      border-radius: 50%;
      object-fit: cover;
      display: inline-block;
      margin-bottom: 6px;
    }
    .toefl-professor-name {
      font-weight: 700;
      font-size: 15px;
      margin-bottom: 10px;
      color: #2b2b2b;
    }
    .toefl-professor-text {
      text-align: left;
      color: #3c3c3c;
    }

    /* Right Column */
    .toefl-right-panel {
      display: flex;
      flex-direction: column;
      min-height: 0;
      gap: 12px;
    }
    .toefl-students-list {
      display: flex;
      flex-direction: column;
      gap: 14px;
      padding-right: 4px;
    }
    .toefl-student-row {
      display: flex;
      gap: 16px;
      align-items: flex-start;
    }
    .toefl-student-avatar-col {
      width: 88px;
      flex-shrink: 0;
      text-align: center;
    }
    .toefl-student-avatar-col img {
      width: 72px;
      height: 72px;
      border-radius: 50%;
      object-fit: cover;
      margin-bottom: 4px;
    }
    .toefl-student-name {
      font-weight: 700;
      font-size: 14px;
      color: #2b2b2b;
    }
    .toefl-student-text {
      font-size: 15px;
      line-height: 1.48;
      color: #333;
      padding-top: 2px;
    }

    /* Editor Box */
    .toefl-editor-box {
      margin-top: auto;
      border: 1px solid #dcdcdc;
      border-radius: 10px;
      background: #fff;
      display: flex;
      flex-direction: column;
      min-height: 255px;
      overflow: hidden;
    }
    .toefl-editor-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 14px;
      gap: 10px;
    }
    .toefl-toolbar-btns {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .toefl-tool-btn {
      border: none;
      border-radius: 7px;
      height: 34px;
      padding: 0 15px;
      font-size: 13px;
      font-weight: 600;
      background: #d3d6d9;
      color: #555;
      cursor: pointer;
      transition: background 0.15s, color 0.15s;
    }
    .toefl-tool-btn.active-teal {
      background: #0f766e;
      color: #fff;
    }
    .toefl-tool-btn:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
    .toefl-wordcount-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .toefl-wc-toggle {
      background: #fff;
      border: 1.5px solid transparent;
      border-radius: 7px;
      height: 34px;
      padding: 0 12px;
      font-size: 13px;
      font-weight: 600;
      color: #0f766e;
      display: flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
    }
    .toefl-wc-toggle.focused-ring {
      border-color: #0f766e;
    }
    .toefl-wc-count {
      font-size: 14px;
      font-weight: 600;
      color: #333;
      min-width: 18px;
      text-align: left;
    }

    .toefl-editor-textarea {
      flex: 1;
      border: none;
      outline: none;
      resize: none;
      padding: 8px 18px 16px;
      font-size: 15px;
      line-height: 1.5;
      font-family: inherit;
      color: #2b2b2b;
      background: transparent;
      width: 100%;
      box-sizing: border-box;
    }

    /* Spinner Overlay */
    .toefl-spinner-overlay {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.22);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 50;
    }
    .toefl-spinner-overlay.show {
      display: flex;
    }
    .toefl-spinner {
      width: 44px;
      height: 44px;
      position: relative;
    }
    .toefl-spinner span {
      position: absolute;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #222;
      opacity: 0.25;
      animation: toefl-dot-spin 1.1s linear infinite;
    }
    @keyframes toefl-dot-spin {
      0%, 100% { opacity: 0.2; transform: scale(0.85); }
      50% { opacity: 1; transform: scale(1.1); }
    }

    /* Time Expired Modal */
    .toefl-modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.35);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 100000;
    }
    .toefl-modal-overlay.show {
      display: flex;
    }
    .toefl-modal {
      background: #fff;
      width: 420px;
      max-width: 90vw;
      border-radius: 14px;
      padding: 36px 42px 44px;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.25);
      text-align: left;
    }
    .toefl-modal h3 {
      font-size: 18px;
      font-weight: 600;
      color: #333;
      margin: 0 0 16px 0;
      padding-bottom: 14px;
      border-bottom: 1px solid #e2e2e2;
    }
    .toefl-modal p {
      font-size: 14px;
      color: #555;
      margin: 0 0 26px 0;
      line-height: 1.45;
    }
    .toefl-modal-btn {
      background: #0f766e;
      color: #fff;
      border: 2px solid #0f766e;
      outline: 1px solid #0f766e;
      outline-offset: 2px;
      border-radius: 7px;
      padding: 9px 22px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
    }
  `;
  document.head.appendChild(style);
  document.body.classList.add('toefl-mock-active');

  // ---------------------------------------------------------------------------
  // 3. Build the TOEFL iBT Application DOM
  // ---------------------------------------------------------------------------
  const root = document.createElement('div');
  root.id = 'toefl-ibt-root';

  const studentRowsHtml = studentData
    .map(
      (s) => `
      <div class="toefl-student-row">
        <div class="toefl-student-avatar-col">
          <img src="${s.img}" alt="${s.name}">
          <div class="toefl-student-name">${s.name}</div>
        </div>
        <div class="toefl-student-text">${s.text.replace(/\n\n/g, '</p><p>')}</div>
      </div>`
    )
    .join('');

  // 18 equalizer bars for Volume popover
  const barHeights = [14, 17, 19, 21, 22, 24, 26, 28, 29, 31, 32, 34, 35, 37, 39, 40, 42, 44];
  const volumeBarsHtml = barHeights
    .map((h, i) => `<span class="toefl-volume-bar" data-index="${i}" style="height:${h}px"></span>`)
    .join('');

  root.innerHTML = `
    <div class="toefl-app">
      <!-- Top Header -->
      <header class="toefl-header">
        <div class="toefl-brand"><sup>*</sup>toefl ibt</div>
        <div class="toefl-header-actions">
          <button type="button" class="toefl-btn-volume" id="toefl-volume-btn">
            Volume
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
            </svg>
          </button>
          <button type="button" class="toefl-btn-next" id="toefl-header-next-btn">
            Continue
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>

          <!-- Volume Popover -->
          <div class="toefl-volume-popover" id="toefl-volume-popover" role="dialog" aria-label="Volume control">
            <button type="button" class="toefl-volume-close" id="toefl-volume-close" aria-label="Close volume">×</button>
            <div class="toefl-volume-bars" id="toefl-volume-bars">
              ${volumeBarsHtml}
            </div>
            <div class="toefl-volume-slider-wrap">
              <input type="range" min="0" max="100" value="55" class="toefl-volume-slider" id="toefl-volume-slider" aria-label="Volume slider">
            </div>
          </div>
        </div>
      </header>

      <!-- Intro Screen -->
      <section class="toefl-intro-screen" id="toefl-intro-screen">
        <div class="toefl-intro-label">Writing</div>
        <div class="toefl-intro-card">
          <h1 class="toefl-intro-title">Sample TOEFL iBT Writing Question</h1>
          <div class="toefl-intro-text">
            <p>This is one type of question that appears in the Writing section of the test.</p>
            <p>You can practice responding to the question, but no feedback is provided.</p>
          </div>
        </div>
        <div class="toefl-spinner-overlay" id="toefl-intro-spinner">
          <div class="toefl-spinner">
            <span style="top:0;left:17px;animation-delay:0s"></span>
            <span style="top:5px;left:29px;animation-delay:0.12s"></span>
            <span style="top:17px;left:34px;animation-delay:0.24s"></span>
            <span style="top:29px;left:29px;animation-delay:0.36s"></span>
            <span style="top:34px;left:17px;animation-delay:0.48s"></span>
            <span style="top:29px;left:5px;animation-delay:0.6s"></span>
            <span style="top:17px;left:0;animation-delay:0.72s"></span>
            <span style="top:5px;left:5px;animation-delay:0.84s"></span>
          </div>
        </div>
      </section>

      <!-- Main Writing Question Screen -->
      <section class="toefl-main-screen" id="toefl-main-screen">
        <div class="toefl-subbar">
          <div class="toefl-subbar-left">
            <span>Writing</span>
            <span class="pipe">|</span>
            <span class="q-sub">${headerTitle.replace(/^Writing\s*\|\s*/i, '')}</span>
          </div>
          <div class="toefl-subbar-right">
            <span class="toefl-timer-display" id="toefl-mock-timer">00:10:00</span>
            <button type="button" class="toefl-toggle-timer" id="toefl-hide-timer-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                <line x1="1" y1="1" x2="23" y2="23"></line>
              </svg>
              <span id="toefl-hide-timer-text">Hide Timer</span>
            </button>
          </div>
        </div>

        <div class="toefl-columns">
          <!-- Left Column -->
          <div class="toefl-left-panel">
            ${instructionsHtml}
            <div class="toefl-professor-block">
              <img src="${profData.img}" alt="${profData.name}">
              <div class="toefl-professor-name">${profData.name}</div>
              <div class="toefl-professor-text">${profData.text}</div>
            </div>
          </div>

          <!-- Right Column -->
          <div class="toefl-right-panel">
            <div class="toefl-students-list">
              ${studentRowsHtml}
            </div>

            <div class="toefl-editor-box">
              <div class="toefl-editor-toolbar">
                <div class="toefl-toolbar-btns">
                  <button type="button" class="toefl-tool-btn active-teal" data-action="cut">Cut</button>
                  <button type="button" class="toefl-tool-btn" data-action="paste">Paste</button>
                  <button type="button" class="toefl-tool-btn" data-action="undo">Undo</button>
                  <button type="button" class="toefl-tool-btn" data-action="redo">Redo</button>
                </div>
                <div class="toefl-wordcount-wrap">
                  <button type="button" class="toefl-wc-toggle" id="toefl-wc-toggle-btn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                    <span id="toefl-wc-toggle-text">Hide Word Count</span>
                  </button>
                  <span class="toefl-wc-count" id="toefl-wc-count">0</span>
                </div>
              </div>
              <textarea class="toefl-editor-textarea" id="toefl-editor-textarea" spellcheck="false"></textarea>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- Time Expired Modal -->
    <div class="toefl-modal-overlay" id="toefl-time-expired-modal">
      <div class="toefl-modal">
        <h3>Writing Time Expired</h3>
        <p>Your time for answering this question has ended.</p>
        <button type="button" class="toefl-modal-btn" id="toefl-modal-continue-btn">Continue</button>
      </div>
    </div>
  `;

  document.body.appendChild(root);

  // ---------------------------------------------------------------------------
  // 4. Volume Popover Logic
  // ---------------------------------------------------------------------------
  const volumeBtn = root.querySelector('#toefl-volume-btn');
  const volumePopover = root.querySelector('#toefl-volume-popover');
  const volumeClose = root.querySelector('#toefl-volume-close');
  const volumeSlider = root.querySelector('#toefl-volume-slider');
  const volumeBars = Array.from(root.querySelectorAll('.toefl-volume-bar'));

  const updateVolumeBars = (val) => {
    // 0..100 -> active bars count 0..18
    const activeCount = Math.round((val / 100) * volumeBars.length);
    volumeBars.forEach((bar, i) => {
      bar.classList.toggle('dim', i >= activeCount);
    });
  };
  updateVolumeBars(Number(volumeSlider.value));

  volumeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    volumePopover.classList.toggle('open');
  });

  volumeClose.addEventListener('click', (e) => {
    e.stopPropagation();
    volumePopover.classList.remove('open');
  });

  volumeSlider.addEventListener('input', () => {
    updateVolumeBars(Number(volumeSlider.value));
  });

  // Close popover when clicking outside
  document.addEventListener('click', (e) => {
    if (
      volumePopover.classList.contains('open') &&
      !volumePopover.contains(e.target) &&
      e.target !== volumeBtn
    ) {
      volumePopover.classList.remove('open');
    }
  });

  // ---------------------------------------------------------------------------
  // 5. Wire up state, textarea sync, toolbar, word count, timer, auto-submit
  // ---------------------------------------------------------------------------
  const introScreen = root.querySelector('#toefl-intro-screen');
  const introSpinner = root.querySelector('#toefl-intro-spinner');
  const mainScreen = root.querySelector('#toefl-main-screen');
  const headerNextBtn = root.querySelector('#toefl-header-next-btn');
  const headerNextText = headerNextBtn.childNodes[0];

  const mockTextarea = root.querySelector('#toefl-editor-textarea');
  const wcCountEl = root.querySelector('#toefl-wc-count');
  const wcToggleBtn = root.querySelector('#toefl-wc-toggle-btn');
  const wcToggleText = root.querySelector('#toefl-wc-toggle-text');

  const mockTimerEl = root.querySelector('#toefl-mock-timer');
  const hideTimerBtn = root.querySelector('#toefl-hide-timer-btn');
  const hideTimerText = root.querySelector('#toefl-hide-timer-text');
  const modalOverlay = root.querySelector('#toefl-time-expired-modal');
  const modalContinueBtn = root.querySelector('#toefl-modal-continue-btn');

  // Sync initial textarea value
  mockTextarea.value = textarea.value || '';

  const updateWordCount = () => {
    const text = mockTextarea.value.trim();
    const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
    wcCountEl.textContent = String(words);
  };
  updateWordCount();

  // Keep Moodle's native textarea in sync
  mockTextarea.addEventListener('input', () => {
    textarea.value = mockTextarea.value;
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    textarea.dispatchEvent(new Event('change', { bubbles: true }));
    updateWordCount();
  });

  // Cut / Paste / Undo / Redo
  root.querySelectorAll('.toefl-tool-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const action = btn.dataset.action;
      mockTextarea.focus();
      if (action === 'cut') {
        const start = mockTextarea.selectionStart;
        const end = mockTextarea.selectionEnd;
        if (start !== end) {
          const selected = mockTextarea.value.substring(start, end);
          try {
            await navigator.clipboard.writeText(selected);
          } catch (_) {}
          mockTextarea.setRangeText('', start, end, 'end');
          mockTextarea.dispatchEvent(new Event('input', { bubbles: true }));
        }
      } else if (action === 'paste') {
        try {
          const clip = await navigator.clipboard.readText();
          if (clip) {
            const start = mockTextarea.selectionStart;
            const end = mockTextarea.selectionEnd;
            mockTextarea.setRangeText(clip, start, end, 'end');
            mockTextarea.dispatchEvent(new Event('input', { bubbles: true }));
          }
        } catch (_) {
          document.execCommand('paste');
        }
      } else if (action === 'undo') {
        document.execCommand('undo');
        mockTextarea.dispatchEvent(new Event('input', { bubbles: true }));
      } else if (action === 'redo') {
        document.execCommand('redo');
        mockTextarea.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });
  });

  // Word Count Toggle
  let wcVisible = true;
  wcToggleBtn.addEventListener('click', () => {
    wcVisible = !wcVisible;
    wcCountEl.style.display = wcVisible ? 'inline' : 'none';
    wcToggleText.textContent = wcVisible ? 'Hide Word Count' : 'Show Word Count';
  });

  // ---------------------------------------------------------------------------
  // 6. 10-Minute Countdown Timer + Auto-Submit
  // ---------------------------------------------------------------------------
  const TOTAL_SECONDS = 10 * 60; // 10 minutes
  let remainingSeconds = TOTAL_SECONDS;
  let countdownInterval = null;
  let timeExpired = false;

  const formatTime = (secs) => {
    const h = String(Math.floor(secs / 3600)).padStart(2, '0');
    const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  const autoSubmitQuiz = () => {
    // Ensure latest response is synced
    textarea.value = mockTextarea.value;

    // Click the Finish attempt button if present
    const finishBtn = document.getElementById('mod_quiz-next-nav');
    if (finishBtn) {
      finishBtn.click();
      return;
    }

    // Fallback: submit responseform
    const form = document.getElementById('responseform');
    if (form) {
      const submitInput = document.createElement('input');
      submitInput.type = 'hidden';
      submitInput.name = 'next';
      submitInput.value = 'Finish attempt ...';
      form.appendChild(submitInput);
      form.submit();
    }
  };

  const startCountdown = () => {
    if (countdownInterval) return;
    mockTimerEl.textContent = formatTime(remainingSeconds);

    countdownInterval = setInterval(() => {
      remainingSeconds = Math.max(0, remainingSeconds - 1);
      mockTimerEl.textContent = formatTime(remainingSeconds);

      if (remainingSeconds <= 0) {
        clearInterval(countdownInterval);
        countdownInterval = null;
        timeExpired = true;
        // Disable editor & tools
        mockTextarea.disabled = true;
        root.querySelectorAll('.toefl-tool-btn').forEach((b) => (b.disabled = true));
        // Show Time Expired modal
        modalOverlay.classList.add('show');
      }
    }, 1000);
  };

  // Hide/Show timer toggle
  let timerVisible = true;
  hideTimerBtn.addEventListener('click', () => {
    timerVisible = !timerVisible;
    mockTimerEl.style.visibility = timerVisible ? 'visible' : 'hidden';
    hideTimerText.textContent = timerVisible ? 'Hide Timer' : 'Show Timer';
  });

  // Header Continue / Next button flow
  let onMainScreen = false;
  headerNextBtn.addEventListener('click', () => {
    if (!onMainScreen) {
      // Show spinner over intro screen, then transition to question
      introSpinner.classList.add('show');
      setTimeout(() => {
        introSpinner.classList.remove('show');
        introScreen.style.display = 'none';
        mainScreen.classList.add('active');
        onMainScreen = true;
        headerNextText.textContent = 'Next ';
        startCountdown();
      }, 650);
    } else {
      // Manual submit
      autoSubmitQuiz();
    }
  });

  modalContinueBtn.addEventListener('click', () => {
    modalOverlay.classList.remove('show');
    autoSubmitQuiz();
  });

  window.addEventListener('beforeunload', () => {
    if (countdownInterval) clearInterval(countdownInterval);
  });
})();
