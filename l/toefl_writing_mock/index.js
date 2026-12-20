console.log(`toefl_writing_mock`);
//(() => {
  // https://demo-ielts.inspera.com/player/?assessmentRunId=131013741&context=exam#/section/128125100/question/128121843/scorableItem/1
  https://example.com/mod/quiz/attempt.php?attempt=92&cmid=433&mnio_blocks=toefl_writing_mock

//})();
console.log(`toefl_writing_mock`);
(() => {
  if (document.getElementById('toefl-ibt-root')) return;

  const form = document.getElementById('responseform');
  if (!form) return;

  const queNodes = Array.from(form.querySelectorAll('.que'));
  const ddwtosNodes = queNodes.filter((n) => n.classList.contains('ddwtos'));
  const essayNodes = queNodes.filter((n) => n.classList.contains('essay'));

  const emailNode =
    essayNodes.find((n) => n.querySelector('.toefl-email-task')) || essayNodes[0];
  const discussionNode =
    essayNodes.find((n) => n.querySelector('.toefl-discussion-task')) ||
    essayNodes[1] ||
    essayNodes[0];

  // ---------------------------------------------------------------------------
  // 1. Extract Drag-and-Drop Sentence Questions WITH choice-index map
  // ---------------------------------------------------------------------------
  const sentenceQuestions = ddwtosNodes.map((node, idx) => {
    const title =
      node.querySelector('.toefl-sentence-title')?.textContent?.trim() ||
      'Make an appropriate sentence.';

    const rows = Array.from(node.querySelectorAll('.toefl-dialogue-row')).map((row) => {
      const img = row.querySelector('img')?.getAttribute('src') || '';
      const textEl = row.querySelector('.toefl-dialogue-text');
      const isBlanks = !!row.querySelector('.toefl-sentence-blanks');
      const rawHtml = textEl ? textEl.innerHTML : '';
      const blankCount = row.querySelectorAll('.place').length;
      return {
        img,
        isBlanks,
        rawHtml,
        blankCount,
        plainText: textEl ? textEl.textContent.replace(/\s+/g, ' ').trim() : '',
      };
    });

    // Build word -> choiceNumber map from the real `.draghome:not(.dragplaceholder)`
    const wordEntries = [];
    const seenChoices = new Set();
    Array.from(node.querySelectorAll('.draghome')).forEach((el) => {
      if (el.classList.contains('dragplaceholder')) return;
      const txt = el.textContent.trim();
      if (!txt) return;
      const choiceClass = Array.from(el.classList).find((c) => /^choice\d+$/.test(c));
      if (!choiceClass) return;
      if (seenChoices.has(choiceClass)) return;
      seenChoices.add(choiceClass);
      const choiceNum = choiceClass.replace('choice', '');
      wordEntries.push({
        word: txt,
        choiceNum: String(choiceNum),
        cls: choiceClass,
      });
    });

    // Map word text -> choiceNum (and unique by choiceNum)
    const wordToChoice = new Map();
    wordEntries.forEach((e) => {
      if (!wordToChoice.has(e.word)) wordToChoice.set(e.word, e.choiceNum);
    });

    return {
      id: idx + 1,
      title,
      rows,
      words: wordEntries.map((e) => e.word),
      wordToChoice,
      node,
    };
  });

  // ---------------------------------------------------------------------------
  // 2. Extract Essay Data
  // ---------------------------------------------------------------------------
  const extractEssay = (node, type) => {
    if (!node) return null;
    const textarea = node.querySelector('textarea.qtype_essay_response');
    if (!textarea) return null;

    if (type === 'email') {
      const promptEl = node.querySelector('.toefl-email-prompt');
      const headerEl = node.querySelector('.toefl-email-header');
      return {
        node,
        textarea,
        promptHtml: promptEl ? promptEl.innerHTML : '',
        headerHtml: headerEl ? headerEl.innerHTML : '',
        minWords: 100,
        seconds: 7 * 60,
      };
    }

    const taskEl = node.querySelector('.toefl-discussion-task');
    const promptWrap = taskEl ? taskEl.querySelector('.task-prompt')?.cloneNode(true) : null;
    const profPost = taskEl ? taskEl.querySelector('.professor-post')?.cloneNode(true) : null;
    if (promptWrap && profPost) promptWrap.querySelector('.professor-post')?.remove();
    const instructionsHtml = promptWrap ? promptWrap.innerHTML : '';

    const parsePost = (el) => {
      if (!el) return { img: '', name: '', text: '' };
      const img = el.querySelector('img')?.getAttribute('src') || '';
      const ps = Array.from(el.querySelectorAll('p')).filter(
        (p) => !p.querySelector('img') && p.textContent.trim() !== ''
      );
      const nameP = ps.find((p) => p.querySelector('strong') && ps.indexOf(p) <= 1);
      const name = nameP ? nameP.textContent.trim() : '';
      const body = ps.filter((p) => p !== nameP).map((p) => p.textContent.trim()).join('\n\n');
      return { img, name, text: body };
    };

    return {
      node,
      textarea,
      instructionsHtml,
      prof: parsePost(profPost),
      students: Array.from(taskEl.querySelectorAll('.student-post')).map(parsePost),
      minWords: 100,
      seconds: 10 * 60,
    };
  };

  const emailData = extractEssay(emailNode, 'email');
  const discussionData = extractEssay(discussionNode, 'discussion');

  // ---------------------------------------------------------------------------
  // 3. CSS (same as before)
  // ---------------------------------------------------------------------------
  const style = document.createElement('style');
  style.id = 'toefl-ibt-styles';
  style.textContent = `
    body.toefl-mock-active { background:#8f9296!important; margin:0!important; padding:0!important; overflow:hidden!important; }
    body.toefl-mock-active #page, body.toefl-mock-active #page-wrapper, body.toefl-mock-active #topofscroll, body.toefl-mock-active #region-main-box { background:transparent!important; margin:0!important; padding:0!important; max-width:none!important; }
    body.toefl-mock-active #region-main-box > *:not(#toefl-ibt-root) { display:none!important; }
    #toefl-ibt-root { font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif; position:fixed; inset:0; z-index:99999; display:flex; justify-content:center; background:#8f9296; color:#2b2b2b; }
    .toefl-app { width:100%; max-width:1260px; height:100%; background:#fff; display:flex; flex-direction:column; box-shadow:0 0 30px rgba(0,0,0,.25); overflow:hidden; position:relative; }
    .toefl-header { background:#0f766e; color:#fff; height:56px; flex-shrink:0; display:flex; align-items:center; justify-content:space-between; padding:0 22px; position:relative; }
    .toefl-brand { font-size:20px; font-weight:700; display:flex; align-items:center; gap:2px; cursor:pointer; }
    .toefl-brand sup { font-size:12px; top:-0.35em; position:relative; }
    .toefl-header-actions { display:flex; align-items:center; gap:10px; position:relative; }
    .toefl-btn-header { background:#fff; border:1px solid #fff; color:#0f766e; border-radius:8px; height:36px; padding:0 18px; font-size:14px; font-weight:600; display:inline-flex; align-items:center; gap:6px; cursor:pointer; }
    .toefl-btn-header.toefl-btn-back { background:#1b837b; border:1px solid rgba(255,255,255,.55); color:#fff; }
    .toefl-btn-header.hidden { display:none; }
    .toefl-volume-popover { position:absolute; top:48px; right:88px; width:316px; background:#fff; border:1.5px solid #d7d7d7; border-radius:20px; padding:20px 18px 14px; box-shadow:0 8px 24px rgba(0,0,0,.14); display:none; z-index:500; }
    .toefl-volume-popover.open { display:block; }
    .toefl-volume-close { position:absolute; top:10px; right:10px; width:24px; height:24px; background:#fff; border:1.5px solid #0f766e; color:#0f766e; border-radius:3px; font-size:14px; font-weight:700; cursor:pointer; }
    .toefl-volume-bars { display:flex; align-items:flex-end; justify-content:center; gap:6px; height:46px; margin:8px 6px 14px; }
    .toefl-volume-bar { width:7px; border-radius:4px; background:#0f766e; transition:background .12s; }
    .toefl-volume-bar.dim { background:#b7d6d3; }
    .toefl-volume-slider { width:100%; height:12px; accent-color:#0f766e; }
    .toefl-subbar { display:flex; align-items:center; justify-content:space-between; padding:10px 22px 6px; font-size:14px; border-bottom:1px solid #eee; background:#fff; flex-shrink:0; }
    .toefl-subbar.hidden { display:none; }
    .toefl-subbar-left { display:flex; align-items:center; gap:10px; font-weight:700; color:#2b2b2b; }
    .toefl-subbar-left .pipe { color:#c4c4c4; font-weight:400; }
    .toefl-subbar-left .q-sub { font-weight:600; color:#555; font-size:13px; }
    .toefl-subbar-right { display:flex; align-items:center; gap:8px; font-size:13px; }
    .toefl-timer-display { font-variant-numeric:tabular-nums; font-weight:600; }
    .toefl-toggle-timer { background:none; border:none; color:#0f766e; font-weight:600; font-size:13px; display:flex; align-items:center; gap:5px; cursor:pointer; }
    .toefl-stage { flex:1; position:relative; overflow:hidden; background:#fff; display:flex; flex-direction:column; }
    .toefl-info-screen { display:none; flex-direction:column; padding:26px 24px; height:100%; box-sizing:border-box; overflow-y:auto; }
    .toefl-info-screen.active { display:flex; }
    .toefl-info-toplabel { font-size:15px; font-weight:700; color:#333; margin-bottom:26px; }
    .toefl-info-card { margin:0 auto; width:82%; max-width:760px; }
    .toefl-info-title { font-size:25px; font-weight:400; color:#3c4043; padding-bottom:12px; border-bottom:1px solid #e0e0e0; margin:0 0 22px 0; }
    .toefl-info-body p { font-size:15px; color:#3c4043; margin:0 0 14px 0; line-height:1.5; }
    .toefl-task-table { border-collapse:collapse; margin-top:14px; width:380px; max-width:100%; font-size:14px; color:#222; }
    .toefl-task-table th, .toefl-task-table td { border:1.5px solid #222; padding:5px 10px; text-align:left; }
    .toefl-task-table th { background:#f4a261; font-weight:700; }
    .toefl-sentence-screen { display:none; flex-direction:column; height:100%; padding:18px 24px 30px; box-sizing:border-box; border:1.5px solid #444; border-radius:2px; overflow-y:auto; }
    .toefl-sentence-screen.active { display:flex; }
    .toefl-sentence-heading { text-align:center; font-size:24px; font-weight:700; color:#111; margin:4px 0 40px; }
    .toefl-sentence-body { width:84%; max-width:900px; margin:0 auto; display:flex; flex-direction:column; gap:28px; flex:1; }
    .toefl-dlg-item { display:flex; align-items:center; gap:22px; }
    .toefl-dlg-avatar { width:96px; height:96px; border-radius:50%; border:2.5px solid #2f968d; overflow:hidden; flex-shrink:0; background:#eee; }
    .toefl-dlg-avatar img { width:100%; height:100%; object-fit:cover; }
    .toefl-dlg-text { font-size:16px; color:#111; line-height:2.1; flex:1; }
    .toefl-blank { display:inline-flex; align-items:center; justify-content:center; min-width:110px; height:24px; border-bottom:1.5px solid #222; margin:0 8px; vertical-align:middle; cursor:pointer; padding:0 6px; font-size:15px; color:#111; background:transparent; transition:background .12s; }
    .toefl-blank.filled { background:#f7f7f7; border-bottom:1.5px solid #222; }
    .toefl-blank.over { background:#e6f4f3; }
    .toefl-wordbank { display:flex; flex-wrap:wrap; justify-content:center; gap:12px 18px; margin-top:34px; padding:12px; }
    .toefl-word-chip { padding:5px 12px; font-size:15px; color:#111; background:#fff; border-radius:4px; cursor:pointer; user-select:none; transition:background .12s,opacity .12s; }
    .toefl-word-chip:hover { background:#f2f2f2; }
    .toefl-word-chip.used { background:#ececec; color:#aaa; pointer-events:none; }
    .toefl-essay-screen { display:none; flex-direction:column; flex:1; padding:12px 20px 18px; box-sizing:border-box; overflow:hidden; border:1.5px solid #444; border-radius:2px; background:#fff; }
    .toefl-essay-screen.active { display:flex; }
    .toefl-columns { flex:1; display:grid; grid-template-columns:41% 59%; gap:18px; min-height:0; }
    .toefl-left-panel { border:1px solid #dcdcdc; border-radius:8px; padding:16px 18px; overflow-y:auto; background:#fff; font-size:15px; line-height:1.5; }
    .toefl-left-panel p { margin:0 0 12px 0; }
    .toefl-left-panel ul { padding-left:22px; margin:8px 0 14px 0; }
    .toefl-professor-block { text-align:center; margin-top:12px; }
    .toefl-professor-block img { width:104px; height:104px; border-radius:50%; object-fit:cover; margin-bottom:6px; }
    .toefl-professor-name { font-weight:700; font-size:15px; margin-bottom:10px; }
    .toefl-professor-text { text-align:left; }
    .toefl-right-panel { display:flex; flex-direction:column; min-height:0; gap:12px; }
    .toefl-email-header-box { font-size:15px; line-height:1.55; color:#222; padding:2px 4px; }
    .toefl-email-header-box p { margin:0 0 4px 0; }
    .toefl-students-list { display:flex; flex-direction:column; gap:14px; }
    .toefl-student-row { display:flex; gap:16px; align-items:flex-start; }
    .toefl-student-avatar-col { width:88px; flex-shrink:0; text-align:center; }
    .toefl-student-avatar-col img { width:72px; height:72px; border-radius:50%; object-fit:cover; margin-bottom:4px; }
    .toefl-student-name { font-weight:700; font-size:14px; }
    .toefl-student-text { font-size:15px; line-height:1.48; color:#333; }
    .toefl-editor-box { margin-top:auto; border:1px solid #dcdcdc; border-radius:10px; background:#fff; display:flex; flex-direction:column; min-height:255px; overflow:hidden; }
    .toefl-editor-toolbar { display:flex; align-items:center; justify-content:space-between; padding:10px 14px; gap:10px; }
    .toefl-toolbar-btns { display:flex; align-items:center; gap:8px; }
    .toefl-tool-btn { border:none; border-radius:7px; height:34px; padding:0 15px; font-size:13px; font-weight:600; background:#d3d6d9; color:#555; cursor:pointer; }
    .toefl-tool-btn.active-teal { background:#0f766e; color:#fff; }
    .toefl-wordcount-wrap { display:flex; align-items:center; gap:8px; }
    .toefl-wc-toggle { background:#fff; border:1.5px solid transparent; border-radius:7px; height:34px; padding:0 12px; font-size:13px; font-weight:600; color:#0f766e; display:flex; align-items:center; gap:6px; cursor:pointer; }
    .toefl-wc-count { font-size:14px; font-weight:600; color:#333; min-width:18px; }
    .toefl-editor-textarea { flex:1; border:none; outline:none; resize:none; padding:8px 18px 16px; font-size:15px; line-height:1.5; font-family:inherit; color:#2b2b2b; width:100%; box-sizing:border-box; }
    .toefl-modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,.35); display:none; align-items:center; justify-content:center; z-index:100000; }
    .toefl-modal-overlay.show { display:flex; }
    .toefl-modal { background:#fff; width:420px; max-width:90vw; border-radius:14px; padding:36px 42px 44px; box-shadow:0 12px 40px rgba(0,0,0,.25); }
    .toefl-modal h3 { font-size:18px; font-weight:600; margin:0 0 16px 0; padding-bottom:14px; border-bottom:1px solid #e2e2e2; }
    .toefl-modal p { font-size:14px; color:#555; margin:0 0 26px 0; }
    .toefl-modal-btn { background:#0f766e; color:#fff; border:2px solid #0f766e; outline:1px solid #0f766e; outline-offset:2px; border-radius:7px; padding:9px 22px; font-size:14px; font-weight:600; cursor:pointer; }
  `;
  document.head.appendChild(style);
  document.body.classList.add('toefl-mock-active');

  // ---------------------------------------------------------------------------
  // 4. Build Root DOM (same markup)
  // ---------------------------------------------------------------------------
  const root = document.createElement('div');
  root.id = 'toefl-ibt-root';
  const barHeights = [14, 17, 19, 21, 22, 24, 26, 28, 29, 31, 32, 34, 35, 37, 39, 40, 42, 44];
  const volumeBarsHtml = barHeights
    .map((h, i) => `<span class="toefl-volume-bar" data-index="${i}" style="height:${h}px"></span>`)
    .join('');

  const studentsHtml = (discussionData?.students || [])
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

  root.innerHTML = `
    <div class="toefl-app">
      <header class="toefl-header">
        <div class="toefl-brand" id="toefl-brand-btn" title="Volume"><sup>*</sup>toefl ibt</div>
        <div class="toefl-header-actions">
          <button type="button" class="toefl-btn-header toefl-btn-back hidden" id="toefl-header-back-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            Back
          </button>
          <button type="button" class="toefl-btn-header" id="toefl-header-main-btn">
            <span id="toefl-header-main-text">Continue</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
          <div class="toefl-volume-popover" id="toefl-volume-popover">
            <button type="button" class="toefl-volume-close" id="toefl-volume-close">×</button>
            <div class="toefl-volume-bars" id="toefl-volume-bars">${volumeBarsHtml}</div>
            <input type="range" min="0" max="100" value="55" class="toefl-volume-slider" id="toefl-volume-slider">
          </div>
        </div>
      </header>

      <div class="toefl-subbar hidden" id="toefl-subbar">
        <div class="toefl-subbar-left">
          <span>Writing</span><span class="pipe">|</span>
          <span class="q-sub" id="toefl-q-sub">Question 1 of 10</span>
        </div>
        <div class="toefl-subbar-right">
          <span class="toefl-timer-display" id="toefl-mock-timer">00:10:00</span>
          <button type="button" class="toefl-toggle-timer" id="toefl-hide-timer-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
            <span id="toefl-hide-timer-text">Hide Time</span>
          </button>
        </div>
      </div>

      <div class="toefl-stage">
        <section class="toefl-info-screen active" id="screen-writing-intro">
          <div class="toefl-info-toplabel">Writing</div>
          <div class="toefl-info-card">
            <h1 class="toefl-info-title">Writing</h1>
            <div class="toefl-info-body">
              <p>In the writing section, you will answer 12 questions to demonstrate how well you can write in English. There are three types of tasks.</p>
              <table class="toefl-task-table">
                <thead><tr><th>Type of Task</th><th>Description</th></tr></thead>
                <tbody>
                  <tr><td>Build a Sentence</td><td>Create a grammatical sentence.</td></tr>
                  <tr><td>Write an Email</td><td>Write an email using information provided.</td></tr>
                  <tr><td>Write for an Academic Discussion</td><td>Participate in an online discussion.</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section class="toefl-info-screen" id="screen-build-intro">
          <div class="toefl-info-toplabel">Writing</div>
          <div class="toefl-info-card">
            <h1 class="toefl-info-title">Build a Sentence</h1>
            <div class="toefl-info-body">
              <p>Move the words in the boxes to create grammatical sentences.</p>
              <p>In an actual test, a clock will show you how much time you have to complete this task.</p>
            </div>
          </div>
        </section>

        <section class="toefl-sentence-screen" id="screen-sentence-question">
          <h2 class="toefl-sentence-heading" id="toefl-sentence-heading">Make an appropriate sentence.</h2>
          <div class="toefl-sentence-body" id="toefl-sentence-body"></div>
          <div class="toefl-wordbank" id="toefl-wordbank"></div>
        </section>

        <section class="toefl-info-screen" id="screen-email-intro">
          <div class="toefl-info-toplabel">Writing</div>
          <div class="toefl-info-card">
            <h1 class="toefl-info-title">Write an Email</h1>
            <div class="toefl-info-body">
              <p>You will read some information and use the information to write an email.</p>
              <p>You will have 7 minutes to write the email.</p>
            </div>
          </div>
        </section>

        <section class="toefl-essay-screen" id="screen-email-question">
          <div class="toefl-columns">
            <div class="toefl-left-panel">${emailData ? emailData.promptHtml : ''}</div>
            <div class="toefl-right-panel">
              <div class="toefl-email-header-box">${emailData ? emailData.headerHtml : ''}</div>
              <div class="toefl-editor-box">
                <div class="toefl-editor-toolbar">
                  <div class="toefl-toolbar-btns">
                    <button type="button" class="toefl-tool-btn active-teal" data-action="cut">Cut</button>
                    <button type="button" class="toefl-tool-btn" data-action="paste">Paste</button>
                    <button type="button" class="toefl-tool-btn" data-action="undo">Undo</button>
                    <button type="button" class="toefl-tool-btn" data-action="redo">Redo</button>
                  </div>
                  <div class="toefl-wordcount-wrap">
                    <button type="button" class="toefl-wc-toggle" data-wc-toggle="email"><span>Hide Word Count</span></button>
                    <span class="toefl-wc-count" id="toefl-wc-email">0</span>
                  </div>
                </div>
                <textarea class="toefl-editor-textarea" id="toefl-textarea-email" spellcheck="false"></textarea>
              </div>
            </div>
          </div>
        </section>

        <section class="toefl-info-screen" id="screen-time-remaining">
          <div class="toefl-info-toplabel" style="font-weight:400;color:#777;">Writing</div>
          <div class="toefl-info-card">
            <h1 class="toefl-info-title">Time Remaining</h1>
            <div class="toefl-info-body">
              <p>You still have time to respond. As long as there is time remaining, you can keep writing or revise your response.</p>
              <p>Select <strong>Back</strong> to keep writing or revising.</p>
              <p>Select <strong>Continue</strong> to leave this question.</p>
              <p>Once you leave this question, you will NOT be able to return to it.</p>
            </div>
          </div>
        </section>

        <section class="toefl-info-screen" id="screen-discussion-intro">
          <div class="toefl-info-toplabel">Writing</div>
          <div class="toefl-info-card">
            <h1 class="toefl-info-title">Write for an Academic Discussion</h1>
            <div class="toefl-info-body">
              <p>A professor has posted a question about a topic and students have responded with their thoughts and ideas. Make a contribution to the discussion.</p>
              <p>You will have 10 minutes to write.</p>
            </div>
          </div>
        </section>

        <section class="toefl-essay-screen" id="screen-discussion-question">
          <div class="toefl-columns">
            <div class="toefl-left-panel">
              ${discussionData ? discussionData.instructionsHtml : ''}
              ${
                discussionData
                  ? `<div class="toefl-professor-block">
                      <img src="${discussionData.prof.img}" alt="${discussionData.prof.name}">
                      <div class="toefl-professor-name">${discussionData.prof.name}</div>
                      <div class="toefl-professor-text">${discussionData.prof.text}</div>
                    </div>`
                  : ''
              }
            </div>
            <div class="toefl-right-panel">
              <div class="toefl-students-list">${studentsHtml}</div>
              <div class="toefl-editor-box">
                <div class="toefl-editor-toolbar">
                  <div class="toefl-toolbar-btns">
                    <button type="button" class="toefl-tool-btn active-teal" data-action="cut">Cut</button>
                    <button type="button" class="toefl-tool-btn" data-action="paste">Paste</button>
                    <button type="button" class="toefl-tool-btn" data-action="undo">Undo</button>
                    <button type="button" class="toefl-tool-btn" data-action="redo">Redo</button>
                  </div>
                  <div class="toefl-wordcount-wrap">
                    <button type="button" class="toefl-wc-toggle" data-wc-toggle="discussion"><span>Hide Word Count</span></button>
                    <span class="toefl-wc-count" id="toefl-wc-discussion">0</span>
                  </div>
                </div>
                <textarea class="toefl-editor-textarea" id="toefl-textarea-discussion" spellcheck="false"></textarea>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>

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
  // 5. Volume Popover
  // ---------------------------------------------------------------------------
  const volumePopover = root.querySelector('#toefl-volume-popover');
  const volumeClose = root.querySelector('#toefl-volume-close');
  const volumeSlider = root.querySelector('#toefl-volume-slider');
  const volumeBars = Array.from(root.querySelectorAll('.toefl-volume-bar'));
  const updateVolBars = (val) => {
    const active = Math.round((val / 100) * volumeBars.length);
    volumeBars.forEach((b, i) => b.classList.toggle('dim', i >= active));
  };
  updateVolBars(Number(volumeSlider.value));
  volumeSlider.addEventListener('input', () => updateVolBars(Number(volumeSlider.value)));
  volumeClose.addEventListener('click', () => volumePopover.classList.remove('open'));
  root.querySelector('#toefl-brand-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    volumePopover.classList.toggle('open');
  });

  // ---------------------------------------------------------------------------
  // 6. Screens & Header Controls
  // ---------------------------------------------------------------------------
  const screens = {
    writingIntro: root.querySelector('#screen-writing-intro'),
    buildIntro: root.querySelector('#screen-build-intro'),
    sentenceQ: root.querySelector('#screen-sentence-question'),
    emailIntro: root.querySelector('#screen-email-intro'),
    emailQ: root.querySelector('#screen-email-question'),
    timeRemaining: root.querySelector('#screen-time-remaining'),
    discussionIntro: root.querySelector('#screen-discussion-intro'),
    discussionQ: root.querySelector('#screen-discussion-question'),
  };
  const subbar = root.querySelector('#toefl-subbar');
  const qSubEl = root.querySelector('#toefl-q-sub');
  const timerEl = root.querySelector('#toefl-mock-timer');
  const hideTimerBtn = root.querySelector('#toefl-hide-timer-btn');
  const hideTimerText = root.querySelector('#toefl-hide-timer-text');
  const backBtn = root.querySelector('#toefl-header-back-btn');
  const mainBtn = root.querySelector('#toefl-header-main-btn');
  const mainBtnText = root.querySelector('#toefl-header-main-text');
  const modalOverlay = root.querySelector('#toefl-time-expired-modal');
  const modalContinueBtn = root.querySelector('#toefl-modal-continue-btn');

  let currentState = 'writingIntro';
  let currentSentenceIdx = 0;
  let activeEssayKey = null;
  let timerInterval = null;
  let remainingSeconds = 0;

  const showScreen = (key) => {
    currentState = key;
    Object.values(screens).forEach((s) => s.classList.remove('active'));
    screens[key].classList.add('active');
  };
  const updateHeaderButtons = (showBack, mainLabel) => {
    backBtn.classList.toggle('hidden', !showBack);
    mainBtnText.textContent = mainLabel;
  };
  const formatTime = (secs) => {
    const h = String(Math.floor(secs / 3600)).padStart(2, '0');
    const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  };
  const stopTimer = () => { if (timerInterval) { clearInterval(timerInterval); timerInterval = null; } };
  const startTimer = (totalSecs, onExpire) => {
    stopTimer();
    remainingSeconds = totalSecs;
    timerEl.textContent = formatTime(remainingSeconds);
    timerInterval = setInterval(() => {
      remainingSeconds = Math.max(0, remainingSeconds - 1);
      timerEl.textContent = formatTime(remainingSeconds);
      if (remainingSeconds <= 0) { stopTimer(); onExpire && onExpire(); }
    }, 1000);
  };
  let timerVisible = true;
  hideTimerBtn.addEventListener('click', () => {
    timerVisible = !timerVisible;
    timerEl.style.visibility = timerVisible ? 'visible' : 'hidden';
    hideTimerText.textContent = timerVisible ? 'Hide Time' : 'Show Time';
  });

  // ---------------------------------------------------------------------------
  // 7. Sentence Question Engine — FIXED Moodle `.placeinput` SAVING
  // ---------------------------------------------------------------------------
  const sentenceHeading = root.querySelector('#toefl-sentence-heading');
  const sentenceBody = root.querySelector('#toefl-sentence-body');
  const wordbankEl = root.querySelector('#toefl-wordbank');

  // Persist per-question blankState across re-renders
  const sentenceStateStore = sentenceQuestions.map(() => new Map());

  const renderSentenceQuestion = (idx) => {
    const q = sentenceQuestions[idx];
    if (!q) return;
    currentSentenceIdx = idx;
    subbar.classList.remove('hidden');
    qSubEl.textContent = `Question ${idx + 1} of ${sentenceQuestions.length}`;
    sentenceHeading.textContent = q.title;

    // Build dialogue rows
    sentenceBody.innerHTML = q.rows
      .map((row) => {
        let textHtml = '';
        if (row.isBlanks) {
          let blankIdx = 0;
          textHtml = row.rawHtml.replace(
            /<span class="place\d+[^"]*"[^>]*>.*?<\/span>\s*(?:<\/span>)?/gi,
            () => {
              blankIdx++;
              return `<span class="toefl-blank" data-blank="${blankIdx}"></span>`;
            }
          );
          if (blankIdx === 0) textHtml = row.plainText;
        } else {
          textHtml = row.plainText;
        }
        return `
          <div class="toefl-dlg-item">
            <div class="toefl-dlg-avatar"><img src="${row.img}" alt=""></div>
            <div class="toefl-dlg-text">${textHtml}</div>
          </div>`;
      })
      .join('');

    // Render word bank
    wordbankEl.innerHTML = q.words
      .map(
        (w, i) =>
          `<span class="toefl-word-chip" draggable="true" data-word="${w}" data-widx="${i}">${w}</span>`
      )
      .join('');

    const blankState = sentenceStateStore[idx];
    const blanks = Array.from(sentenceBody.querySelectorAll('.toefl-blank'));
    const chips = Array.from(wordbankEl.querySelectorAll('.toefl-word-chip'));

    // IMPORTANT: Sync to Moodle's hidden inputs using choiceNum, not word string
    const syncToMoodle = () => {
      // 1) Update our visual blanks
      blanks.forEach((b) => {
        const val = blankState.get(Number(b.dataset.blank)) || '';
        b.textContent = val;
        b.classList.toggle('filled', !!val);
      });

      // 2) Update chip disabled state
      const usedWords = new Set(Array.from(blankState.values()));
      chips.forEach((chip) => {
        chip.classList.toggle('used', usedWords.has(chip.dataset.word));
      });

      // 3) Write numeric choice index into each hidden input q136:X_pY
      const placeInputs = Array.from(q.node.querySelectorAll('input.placeinput'));
      placeInputs.forEach((inp, i) => {
        const word = blankState.get(i + 1);
        const choiceNum = word ? q.wordToChoice.get(word) || '0' : '0';
        inp.value = choiceNum;
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        inp.dispatchEvent(new Event('change', { bubbles: true }));
      });

      // 4) Also update Moodle's native .place / .draghome DOM classes so YUI
      //    autosave / validation hooks see consistent state if they inspect DOM.
      const nativePlaces = Array.from(q.node.querySelectorAll('.place'));
      nativePlaces.forEach((placeEl, i) => {
        const word = blankState.get(i + 1);
        const choiceNum = word ? q.wordToChoice.get(word) || null : null;
        if (choiceNum) {
          const choiceEl = q.node.querySelector(
            `.draghome.choice${choiceNum}:not(.dragplaceholder)`
          );
          if (choiceEl) placeEl.textContent = choiceEl.textContent.trim();
        } else {
          placeEl.innerHTML = `&nbsp;<span class="accesshide">Blank ${i + 1}</span>`;
        }
      });

      // 5) Trigger Moodle quiz form change so autosave picks it up
      form.dispatchEvent(new Event('change', { bubbles: true }));
      if (window.M && window.M.core && window.M.core.form) {
        try {
          window.M.core.form.changeCheck();
        } catch (_) {}
      }
    };

    // Click blank: place next unused word or clear existing
    blanks.forEach((blank) => {
      blank.addEventListener('click', () => {
        const bIdx = Number(blank.dataset.blank);
        if (blankState.has(bIdx)) {
          blankState.delete(bIdx);
          syncToMoodle();
          return;
        }
        const used = new Set(Array.from(blankState.values()));
        const nextChip = chips.find((c) => !used.has(c.dataset.word));
        if (nextChip) {
          // Remove that word from any other blank first (single-use enforcement)
          for (const [k, v] of Array.from(blankState.entries())) {
            if (v === nextChip.dataset.word) blankState.delete(k);
          }
          blankState.set(bIdx, nextChip.dataset.word);
          syncToMoodle();
        }
      });
      blank.addEventListener('dragover', (e) => {
        e.preventDefault();
        blank.classList.add('over');
      });
      blank.addEventListener('dragleave', () => blank.classList.remove('over'));
      blank.addEventListener('drop', (e) => {
        e.preventDefault();
        blank.classList.remove('over');
        const word = e.dataTransfer.getData('text/plain');
        if (word) {
          // Remove from any other blank
          for (const [k, v] of Array.from(blankState.entries())) {
            if (v === word) blankState.delete(k);
          }
          blankState.set(Number(blank.dataset.blank), word);
          syncToMoodle();
        }
      });
    });

    // Click chip: place in first empty blank
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const emptyBlank = blanks.find((b) => !blankState.has(Number(b.dataset.blank)));
        if (emptyBlank) {
          for (const [k, v] of Array.from(blankState.entries())) {
            if (v === chip.dataset.word) blankState.delete(k);
          }
          blankState.set(Number(emptyBlank.dataset.blank), chip.dataset.word);
          syncToMoodle();
        }
      });
      chip.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', chip.dataset.word);
      });
    });

    // Initial sync (renders saved state & updates hidden inputs)
    syncToMoodle();
    updateHeaderButtons(idx > 0, 'Next');
  };

  // ---------------------------------------------------------------------------
  // 8. Essay Textarea Sync + Toolbar + Word Counter
  // ---------------------------------------------------------------------------
  const emailTextarea = root.querySelector('#toefl-textarea-email');
  const discussionTextarea = root.querySelector('#toefl-textarea-discussion');
  const wcEmailEl = root.querySelector('#toefl-wc-email');
  const wcDiscussionEl = root.querySelector('#toefl-wc-discussion');

  if (emailData) emailTextarea.value = emailData.textarea.value || '';
  if (discussionData) discussionTextarea.value = discussionData.textarea.value || '';

  const updateWordCount = (ta, countEl) => {
    const txt = ta.value.trim();
    const words = txt ? txt.split(/\s+/).filter(Boolean).length : 0;
    countEl.textContent = String(words);
  };
  if (emailData) updateWordCount(emailTextarea, wcEmailEl);
  if (discussionData) updateWordCount(discussionTextarea, wcDiscussionEl);

  const wireEssayTextarea = (mockTa, moodleTa, wcEl) => {
    if (!mockTa || !moodleTa) return;
    mockTa.addEventListener('input', () => {
      moodleTa.value = mockTa.value;
      moodleTa.dispatchEvent(new Event('input', { bubbles: true }));
      moodleTa.dispatchEvent(new Event('change', { bubbles: true }));
      updateWordCount(mockTa, wcEl);
    });
  };
  if (emailData) wireEssayTextarea(emailTextarea, emailData.textarea, wcEmailEl);
  if (discussionData) wireEssayTextarea(discussionTextarea, discussionData.textarea, wcDiscussionEl);

  const getActiveTextarea = () => {
    if (currentState === 'emailQ') return emailTextarea;
    if (currentState === 'discussionQ') return discussionTextarea;
    return null;
  };

  root.querySelectorAll('.toefl-essay-screen .toefl-tool-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const ta = getActiveTextarea();
      if (!ta) return;
      ta.focus();
      const action = btn.dataset.action;
      if (action === 'cut') {
        const s = ta.selectionStart, e = ta.selectionEnd;
        if (s !== e) {
          const sel = ta.value.substring(s, e);
          try { await navigator.clipboard.writeText(sel); } catch (_) {}
          ta.setRangeText('', s, e, 'end');
          ta.dispatchEvent(new Event('input', { bubbles: true }));
        }
      } else if (action === 'paste') {
        try {
          const clip = await navigator.clipboard.readText();
          if (clip) {
            const s = ta.selectionStart, e = ta.selectionEnd;
            ta.setRangeText(clip, s, e, 'end');
            ta.dispatchEvent(new Event('input', { bubbles: true }));
          }
        } catch (_) { document.execCommand('paste'); }
      } else if (action === 'undo') {
        document.execCommand('undo');
        ta.dispatchEvent(new Event('input', { bubbles: true }));
      } else if (action === 'redo') {
        document.execCommand('redo');
        ta.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });
  });

  root.querySelectorAll('.toefl-wc-toggle').forEach((btn) => {
    const key = btn.dataset.wcToggle;
    const countEl = key === 'email' ? wcEmailEl : wcDiscussionEl;
    const labelEl = btn.querySelector('span');
    let visible = true;
    btn.addEventListener('click', () => {
      visible = !visible;
      countEl.style.display = visible ? 'inline' : 'none';
      labelEl.textContent = visible ? 'Hide Word Count' : 'Show Word Count';
    });
  });

  // ---------------------------------------------------------------------------
  // 9. Screen Transitions
  // ---------------------------------------------------------------------------
  const goToEmailQuestion = () => {
    activeEssayKey = 'email';
    showScreen('emailQ');
    subbar.classList.remove('hidden');
    qSubEl.textContent = 'Question 1 of 2';
    updateHeaderButtons(false, 'Next');
    startTimer(emailData ? emailData.seconds : 7 * 60, () => modalOverlay.classList.add('show'));
  };

  const goToDiscussionQuestion = () => {
    activeEssayKey = 'discussion';
    showScreen('discussionQ');
    subbar.classList.remove('hidden');
    qSubEl.textContent = 'Question 2 of 2';
    updateHeaderButtons(false, 'Next');
    startTimer(discussionData ? discussionData.seconds : 10 * 60, () => modalOverlay.classList.add('show'));
  };

  backBtn.addEventListener('click', () => {
    if (currentState === 'sentenceQ' && currentSentenceIdx > 0) {
      renderSentenceQuestion(currentSentenceIdx - 1);
      return;
    }
    if (currentState === 'timeRemaining' && activeEssayKey === 'email') {
      showScreen('emailQ');
      updateHeaderButtons(false, 'Next');
      startTimer(Math.max(1, remainingSeconds), () => modalOverlay.classList.add('show'));
      return;
    }
    if (currentState === 'discussionQ') {
      showScreen('discussionIntro');
      stopTimer();
      updateHeaderButtons(false, 'Begin');
      return;
    }
    if (currentState === 'emailQ') {
      showScreen('emailIntro');
      stopTimer();
      updateHeaderButtons(false, 'Begin');
      return;
    }
  });

  mainBtn.addEventListener('click', () => {
    if (currentState === 'writingIntro') {
      showScreen('buildIntro');
      subbar.classList.add('hidden');
      stopTimer();
      updateHeaderButtons(false, 'Begin');
      return;
    }
    if (currentState === 'buildIntro') {
      renderSentenceQuestion(0);
      showScreen('sentenceQ');
      return;
    }
    if (currentState === 'sentenceQ') {
      if (currentSentenceIdx < sentenceQuestions.length - 1) {
        renderSentenceQuestion(currentSentenceIdx + 1);
      } else {
        subbar.classList.add('hidden');
        stopTimer();
        showScreen('emailIntro');
        updateHeaderButtons(false, 'Begin');
      }
      return;
    }
    if (currentState === 'emailIntro') { goToEmailQuestion(); return; }
    if (currentState === 'emailQ') {
      showScreen('timeRemaining');
      updateHeaderButtons(true, 'Continue');
      return;
    }
    if (currentState === 'timeRemaining') {
      stopTimer();
      subbar.classList.add('hidden');
      showScreen('discussionIntro');
      updateHeaderButtons(false, 'Begin');
      return;
    }
    if (currentState === 'discussionIntro') { goToDiscussionQuestion(); return; }
    if (currentState === 'discussionQ') {
      stopTimer();
      const finishBtn = document.getElementById('mod_quiz-next-nav');
      if (finishBtn) finishBtn.click();
      return;
    }
  });

  modalContinueBtn.addEventListener('click', () => {
    modalOverlay.classList.remove('show');
    stopTimer();
    subbar.classList.add('hidden');
    showScreen('discussionIntro');
    updateHeaderButtons(false, 'Begin');
  });

  updateHeaderButtons(false, 'Continue');
})();