console.log(`ielts_academic_writing_mock`);
//(() => {
  // https://demo-ielts.inspera.com/player/?assessmentRunId=131013741&context=exam#/section/128125100/question/128121843/scorableItem/1
  https://example.com/mod/quiz/attempt.php?attempt=92&cmid=433&mnio_blocks=ielts_academic_writing_mock

//})();

console.log(`ielts_academic_writing_mock`);
(() => {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const CSS = `
    :root{
      --ip-brand:#0b6670; --ip-ink:#131a2b; --ip-ink-soft:#5b6470;
      --ip-line:#d9dde3; --ip-card:#ffffff; --ip-red:#e31837;
      --ip-bar-h:56px; --ip-footer-h:60px;
      --ip-note-blue:#2a57b5; --ip-note-panel-w:360px;
    }

    /* Lock viewport so the page itself never scrolls */
    html, body.ielts-mock{
      width:100vw !important; height:100vh !important;
      max-width:100vw !important; max-height:100vh !important;
      margin:0 !important; padding:0 !important;
      overflow:hidden !important;
      background:#fff !important;
    }

    body.ielts-mock #page-wrapper,
    body.ielts-mock #page,
    body.ielts-mock #topofscroll,
    body.ielts-mock #page-content,
    body.ielts-mock #region-main-box,
    body.ielts-mock #region-main,
    body.ielts-mock [role="main"]{
      width:100vw !important; max-width:100vw !important;
      margin:0 !important; padding:0 !important;
      border:0 !important; box-shadow:none !important;
      background:transparent !important; box-sizing:border-box !important;
    }
    body.ielts-mock .limitedwidth{ max-width:none !important; width:100vw !important; }

    body.ielts-mock .ls-topbar,
    body.ielts-mock .ls-nav-focusbar,
    body.ielts-mock #theme_boost-drawers-courseindex,
    body.ielts-mock #theme_boost-drawers-blocks,
    body.ielts-mock .secondary-navigation,
    body.ielts-mock #page-header,
    body.ielts-mock .ls-blocks,
    body.ielts-mock .ls-editswitch,
    body.ielts-mock .tertiary-navigation,
    body.ielts-mock #quiz-timer-wrapper,
    body.ielts-mock .ls-nav-linear,
    body.ielts-mock .ls-sidecol,
    body.ielts-mock #connection-error,
    body.ielts-mock #connection-ok,
    body.ielts-mock #page-footer,
    body.ielts-mock .ls-fab,
    body.ielts-mock .ls-bottombar,
    body.ielts-mock #ls-mobilemenu,
    body.ielts-mock .lsm-msgr-dock,
    body.ielts-mock #lsm-msgr-nav,
    body.ielts-mock #lsm-ntf,
    body.ielts-mock .lsm-scrim,
    body.ielts-mock #ls-nav-palette,
    body.ielts-mock #ls-nav-map,
    body.ielts-mock #ls-a11y-panel,
    body.ielts-mock #savian-chat-widget,
    body.ielts-mock .toast-wrapper{ display:none !important; }

    body.ielts-mock #responseform.ielts-form{
      display:block !important;
      width:100vw !important;
      height:100vh !important;
      max-width:100vw !important;
      max-height:100vh !important;
      margin:0 !important;
      padding:0 !important;
      overflow:hidden !important;
      box-sizing:border-box !important;
      background:#fff;
    }

    .ielts-shell{
      width:100%; height:100vh; max-height:100vh;
      display:flex; flex-direction:column;
      padding-bottom:var(--ip-footer-h);
      box-sizing:border-box;
      background:#fff; position:relative;
      overflow:hidden;
    }

    /* Top Bar */
    .ielts-topbar{
      position:sticky; top:0; z-index:40; height:var(--ip-bar-h); width:100%;
      display:flex; align-items:center; gap:16px;
      background:#fff; border-bottom:1px solid var(--ip-line);
      padding:0 24px; box-sizing:border-box;
      flex:0 0 auto;
    }
    .ielts-topbar .ielts-logo{ font-weight:900; font-size:23px; color:var(--ip-red); line-height:1; }
    .ielts-topbar .ielts-tid{ font-size:13px; font-weight:700; color:var(--ip-ink); }
    .ielts-topbar .ielts-spacer{ flex:1; }
    .ielts-topbar .ielts-timer{
      display:inline-flex; align-items:center; gap:6px;
      font-size:13px; font-weight:600; color:var(--ip-ink-soft); font-variant-numeric:tabular-nums;
    }
    .ielts-topbar .ielts-timer::before{
      content:""; width:7px; height:7px; border-radius:50%; background:var(--ip-brand); display:inline-block;
    }
    .ielts-topbar .ielts-timer.is-warn{ color:#b91c1c; }
    .ielts-topbar .ielts-timer.is-warn::before{ background:#dc2626; }
    .ielts-topbar .ielts-icgroup{ display:flex; align-items:center; gap:16px; }
    .ielts-topbar .ielts-icbtn{
      background:none; border:0; padding:4px; cursor:pointer;
      display:inline-flex; align-items:center; justify-content:center;
      color:var(--ip-ink); border-radius:4px;
    }
    .ielts-topbar .ielts-icbtn:hover{ background:#f1f2f4; }
    .ielts-topbar .ielts-ic{ width:20px; height:20px; }

    /* Part Banner */
    .ielts-partbanner{
      width:100%; background:#f2f3f1; border-bottom:1px solid var(--ip-line);
      padding:12px 24px; box-sizing:border-box;
      flex:0 0 auto;
    }
    .ielts-partbanner .ielts-parttitle{ font-size:14px; font-weight:700; margin:0 0 4px; }
    .ielts-partbanner .ielts-partdesc{ font-size:14px; margin:0; line-height:1.45; }

    /* Split Workspace */
    .ielts-work{
      display:flex; flex:1 1 auto; width:100%;
      min-height:0; height:0; /* allows inner columns to scroll */
      overflow:hidden;
      box-sizing:border-box;
    }
    .ielts-left{
      flex:1 1 50%; min-width:0;
      padding:24px 28px;
      overflow-y:auto; overflow-x:hidden;
      box-sizing:border-box;
    }
    .ielts-right{
      flex:1 1 50%; min-width:0;
      padding:24px 28px;
      display:flex; flex-direction:column;
      overflow-y:auto; overflow-x:hidden;
      box-sizing:border-box;
    }
    .ielts-divider{
      flex:0 0 16px; cursor:col-resize; position:relative;
      background:linear-gradient(to right, transparent 6px, #b9bec6 6px, #b9bec6 10px, transparent 10px);
    }
    .ielts-divider .ielts-grip{
      position:absolute; top:50%; left:50%; transform:translate(-50%,-50%);
      width:28px; height:28px; border:1px solid #8c939d; background:#fff;
      border-radius:3px; display:flex; align-items:center; justify-content:center;
      font-size:13px; color:#333; user-select:none;
    }
    @media (max-width:900px){
      .ielts-work{ flex-direction:column; } .ielts-divider{ display:none; }
      .ielts-left, .ielts-right{ flex:1 1 auto; padding:16px; }
    }

    .ielts-stimulus .qtext p{ margin:0 0 14px; line-height:1.55; color:var(--ip-ink); font-weight:600; font-size:15px; }
    .ielts-stimulus .qtext p:first-child{ font-weight:400; }
    .ielts-stimulus .qtext img{ max-width:100%; height:auto; }

    .ielts-answerwrap{
      display:flex; flex-direction:column; flex:1 1 auto; min-height:0;
      width:100% !important; max-width:none !important;
    }
    .ielts-answerwrap .qtype_essay_editor{
      display:flex; flex-direction:column; flex:1 1 auto; min-height:260px;
      width:100% !important;
    }
    .ielts-answerwrap .tox-tinymce{
      border:1px solid #2b2f36 !important; border-radius:0 !important;
      min-height:260px !important; flex:1 1 auto;
      visibility:visible !important; opacity:1 !important; display:block !important;
      width:100% !important; max-width:none !important;
      box-sizing:border-box !important;
    }
    .ielts-answerwrap .tox-editor-container{ display:flex; flex-direction:column; flex:1 1 auto; width:100% !important; }
    .ielts-answerwrap .tox-sidebar-wrap{ flex:1 1 auto; min-height:160px; width:100% !important; }
    .ielts-words{ align-self:flex-end; margin-top:8px; font-size:13px; color:var(--ip-ink); font-weight:500; }
    .ielts-words.is-ok{ color:var(--ip-brand); font-weight:700; }

    /* Hide original .que blocks (we move .qtext & .answer into columns) */
    body.ielts-mock #responseform .que{ display:none !important; }
    body.ielts-mock #responseform .que .info{ display:none !important; }
    body.ielts-mock #responseform .que .ablock .answer > label{ display:none !important; }

    .ielts-question{ display:none; }
    .ielts-question.is-active{ display:flex; flex-direction:column; flex:1 1 auto; }

    /* Stable answer slots — never reparented */
    .ielts-answer-slot{
      display:none; flex:1 1 auto; flex-direction:column; min-height:0;
      width:100% !important; max-width:none !important;
    }
    .ielts-answer-slot.is-active{ display:flex; }

    /* Neutralize Moodle's answer/ablock constraints */
    body.ielts-mock #responseform .answer,
    body.ielts-mock #responseform .ablock,
    body.ielts-mock #responseform .qtype_essay_editor,
    body.ielts-mock #responseform .qtype_essay_editor .editor,
    body.ielts-mock #responseform .qtype_essay_editor .editor > div{
      width:100% !important;
      max-width:none !important;
      margin-left:0 !important;
      margin-right:0 !important;
      padding-left:0 !important;
      padding-right:0 !important;
      box-sizing:border-box !important;
    }

    /* TinyMCE & textarea stretch to 100% */
    body.ielts-mock .tox-tinymce{
      width:100% !important;
      max-width:none !important;
      box-sizing:border-box !important;
    }
    body.ielts-mock .tox .tox-editor-container,
    body.ielts-mock .tox .tox-sidebar-wrap,
    body.ielts-mock .tox .tox-edit-area,
    body.ielts-mock .tox .tox-edit-area__iframe{
      width:100% !important;
      max-width:none !important;
      box-sizing:border-box !important;
    }
    body.ielts-mock .ielts-answerwrap textarea{
      width:100% !important;
      max-width:none !important;
      box-sizing:border-box !important;
    }

    body.ielts-mock #region-main .main-inner,
    body.ielts-mock #region-main .card,
    body.ielts-mock #region-main .card-body,
    body.ielts-mock #page-content .row,
    body.ielts-mock #page-content > *,
    body.ielts-mock .main-inner,
    body.ielts-mock .course-content,
    body.ielts-mock .container,
    body.ielts-mock .container-fluid{
      width:100vw !important;
      max-width:100vw !important;
      margin-left:0 !important;
      margin-right:0 !important;
      padding-left:0 !important;
      padding-right:0 !important;
    }

    /* Highlights & Popups */
    .ielts-hl{ background:#2b6cb0; color:#fff; padding:1px 3px; border-radius:2px; cursor:pointer; }
    .ielts-hl.is-noted{ background:var(--ip-note-blue); }
    .ielts-sel-popup{
      position:fixed; z-index:80; display:none; align-items:center;
      background:#fff; border:1px solid #cbd5e1; border-radius:4px;
      box-shadow:0 3px 10px rgba(0,0,0,.15); padding:4px; gap:2px;
      transform:translate(-50%, 6px);
    }
    .ielts-sel-popup::before{
      content:""; position:absolute; top:-6px; left:50%; transform:translateX(-50%);
      border-left:6px solid transparent; border-right:6px solid transparent; border-bottom:6px solid #cbd5e1;
    }
    .ielts-sel-popup button{
      display:flex; flex-direction:column; align-items:center; gap:3px;
      background:none; border:0; padding:6px 10px; cursor:pointer;
      font-size:11px; color:#334155; border-radius:3px;
    }
    .ielts-sel-popup button:hover{ background:#f1f5f9; }
    .ielts-sel-popup button svg{ width:16px; height:16px; stroke:#475569; fill:none; stroke-width:1.9; }

    .ielts-hl-popup{
      position:fixed; z-index:85; display:none; align-items:center;
      background:#fff; border:1px solid #cbd5e1; border-radius:4px;
      box-shadow:0 3px 10px rgba(0,0,0,.15); padding:6px 10px; gap:8px;
      transform:translate(-50%, 6px); font-size:12px; color:#334155; white-space:nowrap;
    }
    .ielts-hl-popup::before{
      content:""; position:absolute; top:-6px; left:50%; transform:translateX(-50%);
      border-left:6px solid transparent; border-right:6px solid transparent; border-bottom:6px solid #cbd5e1;
    }
    .ielts-hl-popup button{
      display:inline-flex; align-items:center; gap:6px;
      background:none; border:0; padding:4px 6px; cursor:pointer;
      font-size:12px; color:#111; border-radius:3px;
    }
    .ielts-hl-popup button:hover{ background:#f1f5f9; }
    .ielts-hl-popup button svg{ width:15px; height:15px; stroke:#475569; fill:none; stroke-width:1.9; }

    /* Bottom Bar */
    .ielts-bottombar{
      position:fixed; left:0; right:0; bottom:0; z-index:40;
      height:var(--ip-footer-h); width:100vw;
      display:flex; align-items:center; gap:18px;
      background:#fff; border-top:1px solid var(--ip-line);
      padding:0 24px; box-sizing:border-box;
    }
    .ielts-bottombar .ielts-bb-part{ font-size:14px; font-weight:700; }
    .ielts-bottombar .ielts-bb-pos{ font-size:14px; }
    .ielts-bottombar .ielts-bb-pos b{ font-weight:700; }
    .ielts-bottombar .ielts-spacer{ flex:1; }
    .ielts-bottombar .ielts-bb-btn{
      width:52px; height:40px; display:inline-flex; align-items:center; justify-content:center;
      border:1px solid var(--ip-line); background:#f1f2f4; color:#1f2328;
      font-size:18px; font-weight:700; cursor:pointer; border-radius:4px;
    }
    .ielts-bottombar .ielts-bb-btn.is-primary{ background:#0a0a0a; color:#fff; border-color:#0a0a0a; }
    .ielts-bottombar .ielts-bb-btn:disabled{ opacity:.4; cursor:default; }
    .ielts-bottombar .ielts-bb-check{
      width:60px; height:60px; display:inline-flex; align-items:center; justify-content:center;
      background:#e9eaec; color:#6b7280; border:0; cursor:pointer; border-radius:0;
      font-size:24px; font-weight:800;
    }
    .ielts-bottombar .ielts-bb-check.is-ready{ background:#0a0a0a; color:#fff; }

    /* Notes Panel */
    .ielts-notes{
      position:fixed; top:0; right:0; bottom:0;
      width:var(--ip-note-panel-w); max-width:85vw;
      background:#f3f4f6; border-left:1px solid var(--ip-line);
      box-shadow:-4px 0 16px rgba(0,0,0,.08);
      z-index:60; display:none; flex-direction:column;
    }
    .ielts-notes.is-open{ display:flex; }
    .ielts-notes-head{
      height:var(--ip-bar-h); background:#fff; border-bottom:1px solid var(--ip-line);
      display:flex; align-items:center; justify-content:space-between; padding:0 20px; flex:0 0 auto;
    }
    .ielts-notes-head h3{ font-size:15px; font-weight:600; margin:0; }
    .ielts-notes-close{ background:none; border:0; font-size:20px; line-height:1; color:#111; cursor:pointer; padding:4px; }
    .ielts-notes-list{ flex:1 1 auto; overflow-y:auto; padding:0; display:flex; flex-direction:column; }
    .ielts-note-card{
      background:#fff; color:var(--ip-ink); padding:16px 18px 12px;
      display:flex; flex-direction:column; gap:10px;
      position:relative; border-bottom:1px solid var(--ip-line);
    }
    .ielts-note-card.is-focused{ background:var(--ip-note-blue); color:#fff; }
    .ielts-note-meta{ font-size:13px; font-weight:700; display:flex; align-items:center; gap:6px; flex-wrap:wrap; }
    .ielts-note-card.is-focused .ielts-note-meta{ color:#fff; }
    .ielts-note-meta em{ font-style:italic; font-weight:400; opacity:.9; }
    .ielts-note-card textarea{
      width:100%; min-height:52px; resize:vertical;
      background:#fff; color:#111; border:1px solid #d1d5db; border-radius:2px;
      padding:8px 10px; font-size:14px; line-height:1.4; box-sizing:border-box;
    }
    .ielts-note-del{ align-self:flex-end; background:none; border:0; color:#374151; font-size:14px; cursor:pointer; padding:2px 0; }
    .ielts-note-card.is-focused .ielts-note-del{ color:#fff; }
    .ielts-note-del:hover{ text-decoration:underline; }
    .ielts-notes-empty{ padding:24px; color:#6b7280; font-size:14px; text-align:center; }
  `;

  const style = document.createElement('style');
  style.id = 'ielts-mock-css';
  style.textContent = CSS;
  document.head.appendChild(style);

  const esc = (s) => String(s).replace(/[&<>"']/g, m => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[m]);

  const LS_KEY = 'ielts_mock_notes_v1';
  const loadNotes = () => { try { return JSON.parse(localStorage.getItem(LS_KEY) || '[]'); } catch (e) { return []; } };
  const saveNotes = (notes) => { try { localStorage.setItem(LS_KEY, JSON.stringify(notes)); } catch (e) {} };

  const init = () => {
    const form = $('#responseform');
    if (!form) return false;
    const questions = $$('.que.essay', form);
    if (!questions.length) return false;

    document.body.classList.add('ielts-mock');

    // FIX: Do NOT move form or hide ancestors. Only hide non-ancestor Moodle chrome.
    Array.from(document.body.children).forEach(child => {
      if (child === form || child.contains(form)) return;
      if (['SCRIPT','STYLE','LINK','META'].includes(child.tagName)) return;
      if (child.classList.contains('ielts-sel-popup') || child.classList.contains('ielts-hl-popup')) return;
      if (
        child.id === 'page-footer' ||
        child.id === 'theme_boost-drawers-courseindex' ||
        child.id === 'theme_boost-drawers-blocks' ||
        child.classList.contains('toast-wrapper') ||
        child.classList.contains('ls-topbar') ||
        child.classList.contains('ls-bottombar')
      ) {
        child.style.setProperty('display', 'none', 'important');
      }
    });

    const shell = document.createElement('div');
    shell.className = 'ielts-shell';

    const topbar = document.createElement('div');
    topbar.className = 'ielts-topbar';
    topbar.innerHTML = `
      <span class="ielts-logo">IELTS</span>
      <span class="ielts-tid">Test taker ID</span>
      <span class="ielts-spacer"></span>
      <span class="ielts-timer" aria-live="off">--:--</span>
      <span class="ielts-icgroup">
        <button type="button" class="ielts-icbtn" disabled aria-label="Network"><svg class="ielts-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0"></path><circle cx="12" cy="19" r="1.2" fill="currentColor" stroke="none"></circle></svg></button>
        <button type="button" class="ielts-icbtn" disabled aria-label="Notifications"><svg class="ielts-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path></svg></button>
        <button type="button" class="ielts-icbtn" disabled aria-label="Menu"><svg class="ielts-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16"></path></svg></button>
        <button type="button" class="ielts-icbtn" id="ielts-notes-toggle" aria-label="Toggle notes panel" title="Notes"><svg class="ielts-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"></path><path d="m13.5 6.5 4 4"></path></svg></button>
      </span>
    `;

    const partBanner = document.createElement('div');
    partBanner.className = 'ielts-partbanner';
    partBanner.innerHTML = `<p class="ielts-parttitle">Part 1</p><p class="ielts-partdesc"></p>`;

    const work = document.createElement('div');
    work.className = 'ielts-work';
    const leftCol = document.createElement('div');
    leftCol.className = 'ielts-left';
    const divider = document.createElement('div');
    divider.className = 'ielts-divider';
    divider.innerHTML = `<span class="ielts-grip" aria-hidden="true">↔</span>`;
    const rightCol = document.createElement('div');
    rightCol.className = 'ielts-right';
    work.appendChild(leftCol);
    work.appendChild(divider);
    work.appendChild(rightCol);

    const bottombar = document.createElement('div');
    bottombar.className = 'ielts-bottombar';
    bottombar.innerHTML = `
      <span class="ielts-bb-part">Part 1</span>
      <span class="ielts-bb-pos" id="ielts-bb-pos"></span>
      <span class="ielts-spacer"></span>
      <button type="button" class="ielts-bb-btn ielts-prev" aria-label="Previous">&#8592;</button>
      <button type="button" class="ielts-bb-btn is-primary ielts-next" aria-label="Next">&#8594;</button>
      <button type="button" class="ielts-bb-check" id="ielts-bb-check" aria-label="Submit" title="Submit">&#10003;</button>
    `;

    const notesPanel = document.createElement('aside');
    notesPanel.className = 'ielts-notes';
    notesPanel.innerHTML = `
      <div class="ielts-notes-head"><h3>Notes</h3><button type="button" class="ielts-notes-close" aria-label="Close notes">&times;</button></div>
      <div class="ielts-notes-list" id="ielts-notes-list"></div>
    `;

    const notesToggleBtn = $('#ielts-notes-toggle', topbar);
    const notesCloseBtn = $('.ielts-notes-close', notesPanel);
    const notesListEl = $('#ielts-notes-list', notesPanel);
    let focusedNoteId = null;
    notesToggleBtn.addEventListener('click', () => { notesPanel.classList.toggle('is-open'); renderNotes(); });
    notesCloseBtn.addEventListener('click', () => notesPanel.classList.remove('is-open'));

    // Popups
    const selPopup = document.createElement('div');
    selPopup.className = 'ielts-sel-popup';
    selPopup.innerHTML = `
      <button type="button" data-act="note"><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg><span>Note</span></button>
      <button type="button" data-act="highlight"><svg viewBox="0 0 24 24"><path d="m9 11-6 6v3h9l3-3"></path><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"></path></svg><span>Highlight</span></button>
    `;
    document.body.appendChild(selPopup);

    const hlPopup = document.createElement('div');
    hlPopup.className = 'ielts-hl-popup';
    hlPopup.innerHTML = `<button type="button" data-act="del-hl"><svg viewBox="0 0 24 24"><path d="M3 6h18"></path><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg><span>Delete Highlight (d)</span></button>`;
    document.body.appendChild(hlPopup);

    // Build panels
    const panels = [];
    questions.forEach((que, idx) => {
      const qno = (que.querySelector('h3.no .qno')?.textContent || String(idx + 1)).trim();
      const qtext = que.querySelector('.qtext');
      const answer = que.querySelector('.answer') || que.querySelector('.ablock');
      if (!qtext || !answer) return;

      const target = idx === 0 ? 150 : 250;
      const panel = document.createElement('div');
      panel.className = 'ielts-question';
      panel.dataset.qno = qno;
      panel.id = `ielts-panel-${qno}`;
      panel.setAttribute('role', 'tabpanel');

      const stimulus = document.createElement('div');
      stimulus.className = 'ielts-stimulus';
      stimulus.appendChild(qtext);

      const answerWrap = document.createElement('div');
      answerWrap.className = 'ielts-answerwrap';
      answerWrap.appendChild(answer);

      const words = document.createElement('div');
      words.className = 'ielts-words';
      words.textContent = 'Words: 0';
      answerWrap.appendChild(words);

      const slot = document.createElement('div');
      slot.className = 'ielts-answer-slot';
      slot.appendChild(answerWrap);

      panel._stimulus = stimulus;
      panel._answerWrap = answerWrap;
      panel._slot = slot;
      panel._words = words;
      panel._target = target;
      panel._taskNo = idx + 1;

      const ta = answer.querySelector('textarea');
      if (ta) {
        const update = () => {
          let val = ta.value;
          if (!val) {
            const ifr = answer.querySelector('.tox-tinymce iframe');
            try { val = ifr?.contentDocument?.body?.innerText || ''; } catch (e) {}
          }
          const n = (val.match(/\S+/g) || []).length;
          words.textContent = `Words: ${n}`;
          words.classList.toggle('is-ok', n >= target);
        };
        ta.addEventListener('input', update);
        ta.addEventListener('change', update);
        panel._updateWords = update;
        panel._textarea = ta;
        update();
      }
      panels.push(panel);
    });

    if (!panels.length) return false;

    // Append ALL answer slots once — never reparent them
    panels.forEach(p => rightCol.appendChild(p._slot));

    // Timer
    const timer = $('#quiz-timer');
    const slotEl = $('.ielts-timer', topbar);
    if (timer && slotEl) {
      slotEl.textContent = '';
      timer.style.cssText = 'background:transparent;border:0;padding:0;color:inherit;font:inherit;';
      slotEl.appendChild(timer);
      $('#toggle-timer')?.remove();
    }
    const timeLeft = $('#quiz-time-left');
    const timerPill = $('.ielts-timer', topbar);
    const watchTimer = () => {
      if (!timeLeft || !timerPill) return;
      const txt = timeLeft.textContent.trim();
      const parts = txt.split(':').map(p => parseInt(p, 10)).filter(n => !isNaN(n));
      if (!parts.length) return;
      const secs = parts.reduce((a, b) => a * 60 + b, 0);
      timerPill.classList.toggle('is-warn', secs > 0 && secs <= 300);
    };
    setInterval(watchTimer, 1000);
    watchTimer();

    // Assemble shell
    shell.appendChild(topbar);
    shell.appendChild(partBanner);
    shell.appendChild(work);
    shell.appendChild(bottombar);
    shell.appendChild(notesPanel);

    form.classList.add('ielts-form');
    form.style.cssText = 'display:block !important; width:100vw !important; height:100vh !important; max-width:100vw !important; max-height:100vh !important; margin:0 !important; padding:0 !important; overflow:hidden !important;';

    // FIX: ancestor-safe full width/height enforcer (never hides form's ancestors)
    const forceFullWidth = () => {
      // 1. Force every ancestor of #responseform to full viewport, zero chrome spacing
      let el = form;
      while (el && el !== document.documentElement) {
        el.style.setProperty('width', '100vw', 'important');
        el.style.setProperty('max-width', '100vw', 'important');
        el.style.setProperty('margin', '0', 'important');
        el.style.setProperty('padding', '0', 'important');
        el.style.setProperty('box-sizing', 'border-box', 'important');
        el = el.parentElement;
      }

      // 2. Hide non-ancestor body children (Moodle chrome) — safe because we check contains(form)
      document.querySelectorAll('body > *').forEach(child => {
        if (child === form || child.contains(form)) return;
        if (['SCRIPT','STYLE','LINK','META'].includes(child.tagName)) return;
        if (child.classList.contains('ielts-sel-popup') || child.classList.contains('ielts-hl-popup')) return;
        child.style.setProperty('display', 'none', 'important');
      });

      // 3. Inside each ancestor of form, hide sibling branches so nothing above/below adds height
      el = form;
      while (el && el !== document.body) {
        const parent = el.parentElement;
        if (!parent) break;
        Array.from(parent.children).forEach(sib => {
          if (sib === el) return;
          if (['SCRIPT','STYLE','LINK','META'].includes(sib.tagName)) return;
          sib.style.setProperty('display', 'none', 'important');
        });
        el = parent;
      }

      shell.style.setProperty('width', '100vw', 'important');
      shell.style.setProperty('max-width', '100vw', 'important');
      shell.style.setProperty('height', '100vh', 'important');
      shell.style.setProperty('max-height', '100vh', 'important');
    };

    form.insertBefore(shell, form.firstChild);
    forceFullWidth();

    // Hide description item and original submitbtns (keep in DOM)
    const descItem = $('#question-91-3');
    if (descItem) descItem.style.display = 'none';
    const submitWrap = $('.submitbtns', form);
    if (submitWrap) submitWrap.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden;';

    const realSubmit = $('#mod_quiz-next-nav');

    // Activation
    const prevBtn = $('.ielts-prev', bottombar);
    const nextBtn = $('.ielts-next', bottombar);
    const checkBtn = $('#ielts-bb-check', bottombar);
    const posEl = $('#ielts-bb-pos', bottombar);
    const partTitle = $('.ielts-parttitle', partBanner);
    const partDesc = $('.ielts-partdesc', partBanner);
    const bbPart = $('.ielts-bb-part', bottombar);

    let active = 0;
    const TAB_KEY = 'ielts_mock_active_task';
    const hidePopups = () => { selPopup.style.display = 'none'; hlPopup.style.display = 'none'; };

    const activate = (i) => {
      active = Math.max(0, Math.min(panels.length - 1, i));

      panels.forEach((p, k) => {
        const on = k === active;
        p.classList.toggle('is-active', on);
        p._slot.classList.toggle('is-active', on);
      });

      const p = panels[active];
      leftCol.textContent = '';
      leftCol.appendChild(p._stimulus);
      p._updateWords?.();

      const taskNo = active + 1;
      partTitle.textContent = `Part ${taskNo}`;
      bbPart.textContent = `Part ${taskNo}`;

      const firstP = p._stimulus.querySelector('.qtext p');
      if (firstP) {
        partDesc.textContent = firstP.textContent.trim();
        firstP.style.display = 'none';
      } else {
        partDesc.textContent = '';
      }

      const nextNo = active + 2;
      posEl.innerHTML = nextNo <= panels.length
        ? `Part ${nextNo}&nbsp;&nbsp;<b>0 of 1</b>`
        : `<b>${panels.length} of ${panels.length}</b>`;

      prevBtn.disabled = active === 0;
      nextBtn.style.display = active < panels.length - 1 ? '' : 'none';
      checkBtn.classList.toggle('is-ready', active === panels.length - 1);

      hidePopups();
      focusedNoteId = null;
      renderNotes();

      try { sessionStorage.setItem(TAB_KEY, String(active)); } catch (e) {}
    };

    const repairWidths = () => {
      forceFullWidth();

      $$('.ielts-answerwrap, .ielts-answer-slot').forEach(el => {
        el.style.width = '100%';
        el.style.maxWidth = 'none';
      });
      $$('#responseform .answer, #responseform .ablock, #responseform .qtype_essay_editor').forEach(el => {
        el.style.width = '100%';
        el.style.maxWidth = 'none';
        el.style.marginLeft = '0';
        el.style.marginRight = '0';
      });
      $$('#responseform .tox-tinymce').forEach(tox => {
        tox.style.width = '100%';
        tox.style.maxWidth = 'none';
        tox.style.flex = '1 1 auto';
        const outer = tox.parentElement;
        if (outer) { outer.style.width = '100%'; outer.style.maxWidth = 'none'; }
        const ifr = tox.querySelector('iframe');
        if (ifr) { ifr.style.width = '100%'; ifr.style.minWidth = '0'; }
      });
      $$('#responseform textarea').forEach(ta => {
        ta.style.width = '100%';
        ta.style.maxWidth = 'none';
        ta.style.boxSizing = 'border-box';
      });
    };

    const syncAllEditors = () => {
      $$('#responseform .tox-tinymce').forEach(tox => {
        const iframe = tox.querySelector('iframe');
        const wrapper = tox.closest('.answer, .ablock, .qtype_essay_editor') || tox.parentElement;
        const textarea = wrapper?.querySelector('textarea');
        if (!iframe || !textarea) return;

        let html = '';
        try {
          const doc = iframe.contentDocument || iframe.contentWindow?.document;
          html = doc?.body?.innerHTML || '';
        } catch (e) {}

        if (html || !textarea.value) {
          textarea.value = html;
          textarea.dispatchEvent(new Event('input', { bubbles: true }));
          textarea.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });

      try {
        const et = M?.editor_tinymce;
        if (et && typeof et.getEditor === 'function') {
          $$('#responseform textarea').forEach(ta => {
            try {
              const ed = et.getEditor(ta.id);
              if (ed && typeof ed.save === 'function') ed.save();
            } catch (e) {}
          });
        }
      } catch (e) {}

      if (window.tinymce && typeof window.tinymce.get === 'function') {
        try {
          window.tinymce.get().forEach(ed => { try { ed.save(); } catch (e) {} });
        } catch (e) {}
      }

      try { M?.mod_quiz?.autosave?.save && M.mod_quiz.autosave.save(); } catch (e) {}
    };

    checkBtn.addEventListener('click', () => {
      syncAllEditors();
      setTimeout(() => {
        if (realSubmit) {
          realSubmit.click();
        } else {
          form.submit();
        }
      }, 300);
    });

    window.addEventListener('beforeunload', syncAllEditors);

    // Divider drag
    let dragging = false;
    const onMove = (e) => {
      if (!dragging) return;
      const rect = work.getBoundingClientRect();
      const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      const pct = Math.max(20, Math.min(80, (x / rect.width) * 100));
      leftCol.style.setProperty('flex', `0 0 ${pct}%`, 'important');
      rightCol.style.setProperty('flex', `0 0 ${100 - pct}%`, 'important');
    };
    const startDrag = (e) => { dragging = true; e.preventDefault(); };
    const endDrag = () => { dragging = false; };
    divider.addEventListener('mousedown', startDrag);
    divider.addEventListener('touchstart', startDrag, { passive: false });
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('mouseup', endDrag);
    window.addEventListener('touchend', endDrag);

    // Highlight & Note
    let savedRange = null, activeMark = null;
    const hideSelPopupOnly = () => { selPopup.style.display = 'none'; };
    const hideHlPopupOnly = () => { hlPopup.style.display = 'none'; };
    const getSelRange = (root) => {
      const sel = window.getSelection();
      if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return null;
      const range = sel.getRangeAt(0);
      if (!root.contains(range.commonAncestorContainer)) return null;
      return range.cloneRange();
    };
    const showSelPopupAtRange = (range) => {
      const rect = range.getBoundingClientRect();
      selPopup.style.display = 'flex';
      selPopup.style.left = `${rect.left + rect.width / 2}px`;
      selPopup.style.top  = `${rect.bottom}px`;
    };
    const removeHighlightMark = (mark, alsoDeleteNote = true) => {
      if (!mark || !mark.parentNode) return;
      const noteId = mark.dataset.noteId;
      const parent = mark.parentNode;
      while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
      parent.removeChild(mark);
      parent.normalize();
      if (alsoDeleteNote && noteId) {
        saveNotes(loadNotes().filter(n => n.id !== noteId));
        renderNotes();
      }
    };
    const applyHighlight = (alsoCreateNote) => {
      if (!savedRange) return;
      const range = savedRange;
      const text = range.toString().trim();
      if (!text) return;
      const mark = document.createElement('mark');
      mark.className = 'ielts-hl' + (alsoCreateNote ? ' is-noted' : '');
      try { range.surroundContents(mark); }
      catch (e) {
        try { mark.appendChild(range.extractContents()); range.insertNode(mark); }
        catch (e2) { return; }
      }
      const taskNo = panels[active]._taskNo || (active + 1);
      let noteId = null;
      if (alsoCreateNote) {
        noteId = 'n' + Date.now() + Math.random().toString(36).slice(2, 6);
        const notes = loadNotes();
        notes.push({ id: noteId, task: taskNo, quote: text, body: '' });
        saveNotes(notes);
        mark.dataset.noteId = noteId;
        focusedNoteId = noteId;
        notesPanel.classList.add('is-open');
        renderNotes();
        requestAnimationFrame(() => {
          const card = notesListEl.querySelector(`[data-note-id="${noteId}"]`);
          const ta = card?.querySelector('textarea');
          if (ta) ta.focus();
          card?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        });
      }
      mark.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation();
        const linkedNoteId = mark.dataset.noteId;
        if (linkedNoteId) {
          hideHlPopupOnly(); activeMark = null;
          focusedNoteId = linkedNoteId;
          notesPanel.classList.add('is-open');
          renderNotes();
          requestAnimationFrame(() => {
            const card = notesListEl.querySelector(`[data-note-id="${linkedNoteId}"]`);
            const ta = card?.querySelector('textarea');
            card?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            if (ta) ta.focus();
          });
        } else {
          activeMark = mark;
          selPopup.style.display = 'none';
          const rect = mark.getBoundingClientRect();
          hlPopup.style.display = 'flex';
          hlPopup.style.left = `${rect.left + rect.width / 2}px`;
          hlPopup.style.top  = `${rect.bottom}px`;
        }
      });
      window.getSelection()?.removeAllRanges();
      savedRange = null;
      hideSelPopupOnly();
    };

    selPopup.addEventListener('mousedown', (e) => e.preventDefault());
    selPopup.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-act]');
      if (!btn) return;
      applyHighlight(btn.dataset.act === 'note');
    });
    hlPopup.addEventListener('mousedown', (e) => e.preventDefault());
    hlPopup.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-act="del-hl"]');
      if (!btn || !activeMark) return;
      removeHighlightMark(activeMark, true);
      activeMark = null;
      hideHlPopupOnly();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key.toLowerCase() !== 'd') return;
      const t = e.target;
      if (t && (t.tagName === 'TEXTAREA' || t.tagName === 'INPUT' || t.isContentEditable)) return;
      if (activeMark && hlPopup.style.display !== 'none') {
        e.preventDefault();
        removeHighlightMark(activeMark, true);
        activeMark = null;
        hideHlPopupOnly();
      }
    });

    const renderNotes = () => {
      if (!notesListEl) return;
      const notes = loadNotes().filter(n => n.task === (active + 1));
      notesListEl.innerHTML = '';
      if (!notes.length) {
        const empty = document.createElement('div');
        empty.className = 'ielts-notes-empty';
        empty.textContent = 'Select text on the left and click Note to add notes for this part.';
        notesListEl.appendChild(empty);
        return;
      }
      notes.forEach(n => {
        const isFocused = n.id === focusedNoteId;
        const card = document.createElement('div');
        card.className = 'ielts-note-card' + (isFocused ? ' is-focused' : '');
        card.dataset.noteId = n.id;
        card.innerHTML = `
          <div class="ielts-note-meta">Part ${n.task} <em>${esc(n.quote)}</em></div>
          <div class="ielts-note-body-wrap"><textarea placeholder="Start typing your note">${esc(n.body || '')}</textarea></div>
          <button type="button" class="ielts-note-del">Delete</button>
        `;
        const ta = card.querySelector('textarea');
        ta.addEventListener('focus', () => { if (focusedNoteId !== n.id) { focusedNoteId = n.id; renderNotes(); } });
        ta.addEventListener('input', () => {
          const all = loadNotes();
          const target = all.find(x => x.id === n.id);
          if (target) { target.body = ta.value; saveNotes(all); }
        });
        card.querySelector('.ielts-note-del').addEventListener('click', (e) => {
          e.stopPropagation();
          const mark = leftCol.querySelector(`mark.ielts-hl[data-note-id="${n.id}"]`);
          if (mark) removeHighlightMark(mark, false);
          saveNotes(loadNotes().filter(x => x.id !== n.id));
          if (focusedNoteId === n.id) focusedNoteId = null;
          renderNotes();
        });
        notesListEl.appendChild(card);
      });
    };

    leftCol.addEventListener('mouseup', () => {
      hideHlPopupOnly(); activeMark = null;
      const range = getSelRange(leftCol);
      if (!range) { hideSelPopupOnly(); return; }
      const text = range.toString().trim();
      if (!text) { hideSelPopupOnly(); return; }
      savedRange = range;
      showSelPopupAtRange(range);
    });

    document.addEventListener('mousedown', (e) => {
      if (selPopup.style.display !== 'none' && !selPopup.contains(e.target)) hideSelPopupOnly();
      if (hlPopup.style.display !== 'none' && !hlPopup.contains(e.target) && !activeMark?.contains(e.target)) {
        hideHlPopupOnly(); activeMark = null;
      }
    });
    window.addEventListener('scroll', () => { hidePopups(); activeMark = null; }, true);
    window.addEventListener('resize', () => { hidePopups(); activeMark = null; });

    prevBtn.addEventListener('click', () => activate(active - 1));
    nextBtn.addEventListener('click', () => activate(active + 1));

    setInterval(() => panels[active]?._updateWords?.(), 3000);

    let start = 0;
    try {
      const saved = parseInt(sessionStorage.getItem(TAB_KEY), 10);
      if (!isNaN(saved) && saved >= 0 && saved < panels.length) start = saved;
    } catch (e) {}
    activate(start);

    if (!leftCol.style.flex) {
      leftCol.style.setProperty('flex', '1 1 50%', 'important');
      rightCol.style.setProperty('flex', '1 1 50%', 'important');
    }

    repairWidths();
    window.addEventListener('resize', repairWidths);
    setTimeout(repairWidths, 300);
    setTimeout(repairWidths, 1000);

    return true;
  };

  const onReady = (fn) => {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  };

  onReady(() => {
    let tries = 0;
    const tick = () => { tries++; if (init()) return; if (tries < 80) setTimeout(tick, 250); };
    tick();
  });
})();