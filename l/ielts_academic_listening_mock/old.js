console.log(`ielts_academic_listening_mock`);
//(() => {
  // https://demo-ielts.inspera.com/player/?assessmentRunId=131013741&context=exam#/section/128125100/question/128121843/scorableItem/1
  https://example.com/mod/quiz/attempt.php?attempt=92&cmid=433&mnio_blocks=ielts_academic_listening_mock

//})();

console.log(`ielts_academic_listening_mock`);
(() => {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const CSS = `
    :root{
      --ip-brand:#0b6670;
      --ip-ink:#131a2b;
      --ip-ink-soft:#5b6470;
      --ip-line:#d9dde3;
      --ip-red:#e31837;
      --ip-bar-h:56px;
      --ip-footer-h:56px;
      --ip-panel:#f1f4f2;
      --gap-w:160px;
      --gap-h:30px;
    }

    html, body.ielts-mock{
      width:100vw !important;
      height:100vh !important;
      max-width:100vw !important;
      max-height:100vh !important;
      margin:0 !important;
      padding:0 !important;
      overflow:hidden !important;
      background:#fff !important;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif !important;
    }

    /* Hide Moodle outer chrome safely */
    body.ielts-mock .ls-topbar,
    body.ielts-mock .ls-nav-focusbar,
    body.ielts-mock #theme_boost-drawers-courseindex,
    body.ielts-mock #theme_boost-drawers-blocks,
    body.ielts-mock .secondary-navigation,
    body.ielts-mock #page-header,
    body.ielts-mock .ls-blocks,
    body.ielts-mock .ls-editswitch,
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
    body.ielts-mock .toast-wrapper{
      display:none !important;
    }

    /* Hide original Moodle question meta info */
    body.ielts-mock #responseform .que > .info,
    body.ielts-mock #responseform .que .editquestion,
    body.ielts-mock #responseform .que .questionflag,
    body.ielts-mock #responseform .submitbtns{
      display:none !important;
    }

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
      background:#fff !important;
    }

    .ielts-shell{
      width:100%;
      height:100vh;
      max-height:100vh;
      display:flex;
      flex-direction:column;
      padding-bottom:var(--ip-footer-h);
      box-sizing:border-box;
      background:#fff;
      position:relative;
      overflow:hidden;
    }

    /* Top Bar */
    .ielts-topbar{
      position:sticky;
      top:0;
      z-index:40;
      height:var(--ip-bar-h);
      width:100%;
      display:flex;
      align-items:center;
      gap:16px;
      background:#fff;
      border-bottom:1px solid var(--ip-line);
      padding:0 20px;
      box-sizing:border-box;
      flex:0 0 auto;
    }
    .ielts-topbar .ielts-logo{
      font-weight:900;
      font-size:24px;
      color:var(--ip-red);
      line-height:1;
      letter-spacing:.5px;
    }
    .ielts-topbar .ielts-tid-wrap{
      display:flex;
      flex-direction:column;
      justify-content:center;
      gap:1px;
    }
    .ielts-topbar .ielts-tid{
      font-size:13px;
      font-weight:700;
      color:var(--ip-ink);
      line-height:1.2;
    }
    .ielts-topbar .ielts-audio{
      font-size:11px;
      color:var(--ip-ink-soft);
      display:flex;
      align-items:center;
      gap:4px;
      line-height:1.2;
    }
    .ielts-topbar .ielts-spacer{ flex:1; }
    .ielts-topbar .ielts-icgroup{
      display:flex;
      align-items:center;
      gap:18px;
    }
    .ielts-topbar .ielts-icbtn{
      background:none;
      border:0;
      padding:4px;
      cursor:pointer;
      display:inline-flex;
      align-items:center;
      justify-content:center;
      color:var(--ip-ink);
      border-radius:4px;
    }
    .ielts-topbar .ielts-icbtn:hover{ background:#f1f2f4; }
    .ielts-topbar .ielts-ic{ width:20px; height:20px; }

    /* Main Scrolling Content Area */
    .ielts-work{
      flex:1 1 auto;
      width:100%;
      min-height:0;
      overflow-y:auto;
      overflow-x:hidden;
      box-sizing:border-box;
      padding:20px 28px 120px;
      background:#fff;
      scroll-behavior:smooth;
    }

    .ielts-content-inner{
      max-width: 980px;
      margin: 0 auto;
      width: 100%;
    }

    /* Part Banner / Grey Rubric Box */
    .ielts-part-banner{
      background: var(--ip-panel);
      border: 1px solid #d5ddd7;
      border-radius: 4px;
      padding: 14px 18px;
      margin-bottom: 20px;
      color: var(--ip-ink);
    }

    /* Question Blocks */
    body.ielts-mock #responseform .que{
      margin: 0 0 32px 0 !important;
      padding: 0 !important;
      border: 0 !important;
      background: transparent !important;
      width: 100% !important;
      max-width: 100% !important;
    }

    body.ielts-mock #responseform .que .content,
    body.ielts-mock #responseform .que .formulation{
      margin: 0 !important;
      padding: 0 !important;
      border: 0 !important;
      width: 100% !important;
      max-width: 100% !important;
    }

    body.ielts-mock #responseform .qtext h4,
    body.ielts-mock #responseform .qtext h5,
    body.ielts-mock #responseform .qtext h6,
    body.ielts-mock #responseform .question-rubric h4,
    body.ielts-mock #responseform .question-rubric h5,
    body.ielts-mock #responseform .question-rubric h6{
      font-size: 14px;
      font-weight: 700;
      color: #000;
      margin: 8px 0 6px 0;
      line-height: 1.45;
    }

    body.ielts-mock #responseform .qtext p,
    body.ielts-mock #responseform .question-rubric p,
    body.ielts-mock #responseform .qtext div,
    body.ielts-mock #responseform .question-rubric div{
      font-size: 14px;
      line-height: 1.55;
      color: #111;
    }

    /* =========================================================
       PART 1 NOTES LAYOUT (QTIAssessmentItem 2-column pairing)
       ========================================================= */
    body.ielts-mock #responseform .QTIAssessmentItem__QTIAssessmentItemWrapper___gZJ1b{
      margin-top: 10px;
      font-size: 14px;
      color: #111;
    }
    .ielts-notes-table{
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-top: 10px;
    }
    .ielts-notes-row{
      display: grid;
      grid-template-columns: 150px 1fr;
      align-items: center;
      gap: 12px;
      min-height: 32px;
      line-height: 1.6;
    }
    .ielts-notes-row .notes-label{
      font-weight: 500;
      color: #111;
    }
    .ielts-notes-row .notes-detail{
      color: #111;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 4px;
    }
    .ielts-notes-row .notes-detail.empty-detail{
      display: none;
    }

    /* Text inputs (Part 1 notes, Part 4 table/notes) */
    body.ielts-mock #responseform input[type="text"]{
      border: 1px solid #444 !important;
      border-radius: 4px !important;
      padding: 2px 8px !important;
      font-size: 14px !important;
      background: #fff !important;
      color: #000 !important;
      text-align: center !important;
      height: var(--gap-h) !important;
      line-height: 26px !important;
      margin: 0 4px !important;
      box-shadow: none !important;
      outline: none !important;
      display: inline-block !important;
      vertical-align: middle !important;
      transition: box-shadow .2s, border-color .2s;
    }
    body.ielts-mock #responseform input[type="text"]:focus{
      border-color: #007bff !important;
      box-shadow: 0 0 0 2px rgba(0,123,255,0.2) !important;
    }
    body.ielts-mock #responseform input[type="text"].ielts-q-highlight{
      border-color: #0b6670 !important;
      box-shadow: 0 0 0 3px rgba(11,102,112,0.28) !important;
    }

    /* =========================================================
       DRAG & DROP MATCHING (Part 2, Part 3)
       FIX: Dropped item sits centered inside single gap border
       ========================================================= */
    body.ielts-mock .draghome.user-select-none{
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      border: 1px solid #333 !important;
      border-radius: 4px !important;
      background: #fff !important;
      padding: 0 10px !important;
      margin: 4px 8px 4px 0 !important;
      font-size: 13px !important;
      color: #111 !important;
      cursor: grab !important;
      height: var(--gap-h) !important;
      line-height: 28px !important;
      box-sizing: border-box !important;
      box-shadow: 0 1px 2px rgba(0,0,0,0.06) !important;
      white-space: nowrap !important;
    }

    body.ielts-mock .draghome.dragplaceholder{
      visibility: hidden !important;
      pointer-events: none !important;
      opacity: 0 !important;
      margin: 0 !important;
      padding: 0 !important;
      border: 0 !important;
    }

    body.ielts-mock .drop,
    body.ielts-mock .dropzone{
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      border: 1px solid #333 !important;
      border-radius: 4px !important;
      background: #fff !important;
      height: var(--gap-h) !important;
      min-height: var(--gap-h) !important;
      line-height: 28px !important;
      padding: 0 4px !important;
      vertical-align: middle !important;
      box-sizing: border-box !important;
      color: #111 !important;
      font-size: 13px !important;
      margin: 2px 4px !important;
      overflow: hidden !important;
      position: relative !important;
      transition: box-shadow .2s, border-color .2s;
    }

    /* Dropped item fills drop box flush with NO second border or offset */
    body.ielts-mock .drop > .draghome.user-select-none,
    body.ielts-mock .dropzone > .draghome.user-select-none{
      position: static !important;
      top: auto !important;
      left: auto !important;
      transform: none !important;
      margin: 0 !important;
      box-shadow: none !important;
      border: 0 !important;
      border-radius: 0 !important;
      background: transparent !important;
      height: 100% !important;
      width: 100% !important;
      min-width: 0 !important;
      line-height: 28px !important;
      padding: 0 4px !important;
      white-space: nowrap !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
    }

    body.ielts-mock .drop .dragplaceholder,
    body.ielts-mock .dropzone .dragplaceholder{
      display: none !important;
    }

    /* Navigation highlight ring */
    body.ielts-mock .drop.ielts-q-highlight,
    body.ielts-mock .dropzone.ielts-q-highlight,
    body.ielts-mock .que.ielts-q-highlight,
    body.ielts-mock .ielts-match-row.ielts-q-highlight,
    body.ielts-mock .ielts-notes-row.ielts-q-highlight{
      box-shadow: 0 0 0 3px rgba(11,102,112,0.35) !important;
      border-color: #0b6670 !important;
      border-radius: 4px;
    }

    /* =========================================================
       PART 2 STAFF RESPONSIBILITIES CLEAN ALIGNED GRID
       ========================================================= */
    .ielts-match-row{
      display: flex !important;
      align-items: center !important;
      gap: 16px !important;
      margin: 12px 0 !important;
      line-height: 1.5 !important;
      min-height: 32px !important;
      padding: 4px 6px;
      border-radius: 4px;
      transition: background .2s;
    }
    .ielts-match-person{
      width: 170px;
      flex: 0 0 170px;
      font-size: 14px;
      color: #111;
      white-space: nowrap;
    }
    .ielts-match-slot{
      display: flex;
      align-items: center;
      flex: 1 1 auto;
    }
    .ielts-match-slot .drop{
      width: var(--gap-w) !important;
      min-width: var(--gap-w) !important;
      max-width: var(--gap-w) !important;
      margin: 0 !important;
      justify-content: center !important;
    }

    /* Map / Flowchart drag-drop backgrounds */
    body.ielts-mock .ddarea{
      position: relative;
      margin: 14px 0;
    }
    body.ielts-mock .droparea{
      position: relative;
      display: inline-block;
      max-width: 100%;
    }
    body.ielts-mock .dropbackground{
      max-width: 100%;
      height: auto;
      display: block;
      border: 1px solid #e2e5e9;
      border-radius: 4px;
    }
    body.ielts-mock .dropzones{
      position: absolute;
      inset: 0;
    }
    body.ielts-mock .dropzones .dropzone{
      position: absolute !important;
      margin: 0 !important;
      height: var(--gap-h) !important;
      min-height: var(--gap-h) !important;
      padding: 0 4px !important;
      background: rgba(255,255,255,0.92) !important;
    }
    body.ielts-mock .draghomes{
      margin-top: 14px;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding: 10px;
      border-top: 1px dashed #d9dde3;
      background: #fafafa;
      border-radius: 4px;
    }

    /* Radio buttons (Part 4 Q31-32) */
    body.ielts-mock #responseform fieldset.ablock{
      border: 0 !important;
      padding: 0 !important;
      margin: 8px 0 20px 0 !important;
      width: 100% !important;
    }
    body.ielts-mock #responseform fieldset.ablock .answer{
      display: flex !important;
      flex-direction: column !important;
      gap: 8px !important;
    }
    body.ielts-mock #responseform fieldset.ablock .r0,
    body.ielts-mock #responseform fieldset.ablock .r1{
      display: flex !important;
      align-items: center !important;
      gap: 8px !important;
      margin: 0 !important;
      padding: 4px 0 !important;
      background: transparent !important;
      border: 0 !important;
    }
    body.ielts-mock #responseform fieldset.ablock input[type="radio"]{
      margin: 0 !important;
      width: 16px !important;
      height: 16px !important;
      accent-color: #0b6670;
    }
    body.ielts-mock #responseform fieldset.ablock p{
      margin: 0 !important;
      font-size: 14px !important;
    }
    body.ielts-mock #responseform .qtype_multichoice_clearchoice{
      display: none !important;
    }

    /* Bottom Bar */
    .ielts-bottombar{
      position:fixed;
      left:0;
      right:0;
      bottom:0;
      z-index:40;
      height:var(--ip-footer-h);
      width:100vw;
      display:flex;
      align-items:center;
      gap:16px;
      background:#fff;
      border-top:1px solid var(--ip-line);
      padding:0 20px;
      box-sizing:border-box;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    }
    .ielts-bottombar .ielts-bb-part{
      font-size:14px;
      font-weight:700;
      color:#000;
    }
    .ielts-bottombar .ielts-bb-nav-nums{
      display:flex;
      align-items:center;
      gap:6px;
      margin-left:8px;
    }
    .ielts-bottombar .ielts-bb-num{
      display:inline-flex;
      align-items:center;
      justify-content:center;
      width:24px;
      height:24px;
      font-size:13px;
      color:#333;
      border-radius:4px;
      cursor:pointer;
      border:2px solid transparent;
    }
    .ielts-bottombar .ielts-bb-num:hover{
      background:#f1f4f2;
    }
    .ielts-bottombar .ielts-bb-num.is-active{
      border-color:#0b6670;
      color:#0b6670;
      font-weight:700;
    }
    .ielts-bottombar .ielts-bb-part-stats{
      margin-left:auto;
      display:flex;
      align-items:center;
      gap:24px;
      font-size:13px;
      color:#555;
    }
    .ielts-bottombar .ielts-bb-stat{
      cursor:pointer;
      padding:4px 8px;
      border-radius:4px;
      border:2px solid transparent;
      user-select:none;
      transition:background .15s, border-color .15s, color .15s;
    }
    .ielts-bottombar .ielts-bb-stat:hover{
      background:#f1f4f2;
      color:#111;
    }
    .ielts-bottombar .ielts-bb-stat.is-current-part{
      border-color:#0b6670;
      color:#0b6670;
      font-weight:700;
    }
    .ielts-bottombar .ielts-bb-stat b{
      color:#888;
      font-weight:400;
      margin-left:4px;
    }
    .ielts-bottombar .ielts-bb-actions{
      display:flex;
      align-items:center;
      gap:8px;
      margin-left:16px;
    }
    .ielts-bottombar .ielts-bb-btn{
      width:38px;
      height:36px;
      display:inline-flex;
      align-items:center;
      justify-content:center;
      border:1px solid var(--ip-line);
      background:#f1f2f4;
      color:#1f2328;
      font-size:18px;
      font-weight:700;
      cursor:pointer;
      border-radius:4px;
    }
    .ielts-bottombar .ielts-bb-btn.is-primary{
      background:#0a0a0a;
      color:#fff;
      border-color:#0a0a0a;
    }
    .ielts-bottombar .ielts-bb-btn:disabled{
      opacity:.35;
      cursor:default;
    }
    .ielts-bottombar .ielts-bb-check{
      width:44px;
      height:44px;
      display:inline-flex;
      align-items:center;
      justify-content:center;
      background:#e9eaec;
      color:#6b7280;
      border:0;
      cursor:pointer;
      border-radius:4px;
      font-size:20px;
      font-weight:800;
      margin-left:8px;
    }
    .ielts-bottombar .ielts-bb-check.is-ready{
      background:#0a0a0a;
      color:#fff;
    }
  `;

  const style = document.createElement('style');
  style.id = 'ielts-listening-mock-css';
  style.textContent = CSS;
  document.head.appendChild(style);

  const formatPart1Notes = (q1) => {
    if (!q1) return;
    const wrapper = q1.querySelector('.QTIAssessmentItem__QTIAssessmentItemWrapper___gZJ1b');
    if (!wrapper) return;

    const containers = Array.from(wrapper.children).filter(el => el.classList.contains('container'));
    const table = document.createElement('div');
    table.className = 'ielts-notes-table';

    let i = 0;
    while (i < containers.length) {
      const left = containers[i];
      const right = containers[i + 1];
      const leftText = left ? left.textContent.replace(/\u00a0/g, ' ').trim() : '';
      const rightText = right ? right.textContent.replace(/\u00a0/g, ' ').trim() : '';

      if (leftText && !left.querySelector('input') && right && !rightText && !right.querySelector('input')) {
        i += 2;
        continue;
      }

      const row = document.createElement('div');
      row.className = 'ielts-notes-row';

      if (leftText) {
        const labelEl = document.createElement('div');
        labelEl.className = 'notes-label';
        labelEl.innerHTML = left.innerHTML;
        row.appendChild(labelEl);

        const detailEl = document.createElement('div');
        detailEl.className = 'notes-detail';
        if (right && rightText) {
          detailEl.innerHTML = right.innerHTML;
          row.appendChild(detailEl);
          i += 2;
        } else {
          detailEl.classList.add('empty-detail');
          row.appendChild(detailEl);
          i += 1;
        }
        table.appendChild(row);
      } else if (rightText) {
        const labelEl = document.createElement('div');
        labelEl.className = 'notes-label';
        row.appendChild(labelEl);

        const detailEl = document.createElement('div');
        detailEl.className = 'notes-detail';
        detailEl.innerHTML = right.innerHTML;
        row.appendChild(detailEl);
        table.appendChild(row);
        i += 2;
      } else {
        i += 2;
      }
    }

    if (table.children.length) {
      wrapper.innerHTML = '';
      wrapper.appendChild(table);
    }
  };

  const formatPart2Rows = (q2) => {
    if (!q2) return;
    const paras = $$('.listeningMatching1 p', q2);
    paras.forEach(p => {
      if (!p.querySelector('.drop')) return;
      const html = p.innerHTML;
      const personMatch = html.match(/^(.*?\(\s*(?:<span[^>]*>)?\s*\d+\s*\)?)\s*(<span class="place)/i)
        || html.match(/^([^<]*?\(\d+\)\s*)\s*(.*)$/);
      if (personMatch && personMatch[2] && personMatch[2].includes('place')) {
        const personText = personMatch[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
        const restHtml = personMatch[2];
        p.innerHTML = '';
        p.classList.add('ielts-match-row');

        const personEl = document.createElement('span');
        personEl.className = 'ielts-match-person';
        personEl.textContent = personText;

        const slotEl = document.createElement('span');
        slotEl.className = 'ielts-match-slot';
        slotEl.innerHTML = restHtml;

        p.appendChild(personEl);
        p.appendChild(slotEl);
      }
    });
  };

  const init = () => {
    const form = $('#responseform');
    if (!form) return false;

    document.body.classList.add('ielts-mock');
    form.classList.add('ielts-form');

    const forceFullWidth = () => {
      let el = form;
      while (el && el !== document.documentElement) {
        el.style.setProperty('width', '100vw', 'important');
        el.style.setProperty('max-width', '100vw', 'important');
        el.style.setProperty('margin', '0', 'important');
        el.style.setProperty('padding', '0', 'important');
        el.style.setProperty('box-sizing', 'border-box', 'important');
        el = el.parentElement;
      }

      document.querySelectorAll('body > *').forEach(child => {
        if (child === form || child.contains(form)) return;
        if (['SCRIPT','STYLE','LINK','META'].includes(child.tagName)) return;
        child.style.setProperty('display', 'none', 'important');
      });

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
    };

    const shell = document.createElement('div');
    shell.className = 'ielts-shell';

    const topbar = document.createElement('div');
    topbar.className = 'ielts-topbar';
    topbar.innerHTML = `
      <span class="ielts-logo">IELTS</span>
      <div class="ielts-tid-wrap">
        <span class="ielts-tid">Test taker ID</span>
        <span class="ielts-audio">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
          Audio is Playing
        </span>
      </div>
      <span class="ielts-spacer"></span>
      <span class="ielts-icgroup">
        <button type="button" class="ielts-icbtn" disabled aria-label="Network">
          <svg class="ielts-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"></path><path d="M1.42 9a16 16 0 0 1 21.16 0"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12.01" y2="20"></line></svg>
        </button>
        <button type="button" class="ielts-icbtn" disabled aria-label="Notifications">
          <svg class="ielts-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
        </button>
        <button type="button" class="ielts-icbtn" disabled aria-label="Menu">
          <svg class="ielts-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </button>
        <button type="button" class="ielts-icbtn" disabled aria-label="Notes">
          <svg class="ielts-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
        </button>
      </span>
    `;

    const work = document.createElement('div');
    work.className = 'ielts-work';

    const contentInner = document.createElement('div');
    contentInner.className = 'ielts-content-inner';

    const questions = $$('.que', form);
    questions.forEach(q => {
      contentInner.appendChild(q);
    });

    const q1 = questions[0];
    formatPart1Notes(q1);

    if (q1) {
      const q1Rubric = q1.querySelector('.question-rubric');
      if (q1Rubric) {
        q1Rubric.classList.add('ielts-part-banner');
        const h4 = q1.querySelector('h4.autolink');
        const pInstr = q1.querySelector('p[id^="sectionRubricInstructions"]');
        if (h4) {
          h4.style.fontSize = '14px';
          h4.style.fontWeight = '700';
          h4.style.margin = '0 0 4px 0';
          q1Rubric.insertBefore(h4, q1Rubric.firstChild);
        }
        if (pInstr) {
          pInstr.style.fontSize = '14px';
          pInstr.style.margin = '0 0 12px 0';
          if (h4) h4.after(pInstr);
          else q1Rubric.insertBefore(pInstr, q1Rubric.firstChild);
        }
      }
    }

    const q2 = questions[1];
    formatPart2Rows(q2);

    // ── Map every question number (1–40) to its exact DOM element ──
    const prefixMatch = form.querySelector('input[name^="q"]')?.name.match(/^(q\d+):/);
    const PREFIX = prefixMatch ? prefixMatch[1] + ':' : 'q42:';

    const anchors = new Map();

    const bindAnchor = (n, el) => {
      if (!el || n < 1 || n > 40) return;
      if (!anchors.has(n)) anchors.set(n, el);
    };

    // 1) Part 1 (1–10): bind by input name q42:1_subN_answer -> closest .ielts-notes-row
    for (let n = 1; n <= 10; n++) {
      const inp = form.querySelector(`input[name="${PREFIX}1_sub${n}_answer"]`)
        || form.querySelector(`input[name$="_sub${n}_answer"]`);
      if (inp) {
        bindAnchor(n, inp.closest('.ielts-notes-row') || inp.parentElement || inp);
      }
    }

    // 2) Part 2 (11–15): bind by .listeningMatching1 .drop in order
    if (q2) {
      const drops = $$('.drop, .dropzone', q2);
      drops.forEach((d, idx) => {
        if (idx < 5) bindAnchor(11 + idx, d.closest('.ielts-match-row') || d);
      });
    }

    // 3) Part 3 (16–20) map dropzones by their .accesshide number (16–20) or order
    const q3 = questions[2];
    if (q3) {
      const mapZones = $$('.dropzone', q3);
      mapZones.forEach((z, idx) => {
        const numTxt = (z.querySelector('.accesshide')?.textContent || '').trim();
        const parsed = parseInt(numTxt, 10);
        const qNum = (parsed >= 16 && parsed <= 20) ? parsed : (16 + idx);
        bindAnchor(qNum, z);
      });
    }

    // 4) Part 3 (21–25) ddwtos drops
    const q4 = questions[3];
    if (q4) {
      const drops = $$('.drop, .dropzone', q4);
      drops.forEach((d, idx) => {
        bindAnchor(21 + idx, d.closest('p, li, tr') || d);
      });
    }

    // 5) Part 4 (26–30) ddimageortext flowchart dropzones
    const q5 = questions[4];
    if (q5) {
      const mapZones = $$('.dropzone', q5);
      mapZones.forEach((z, idx) => {
        const numTxt = (z.querySelector('.accesshide')?.textContent || '').trim();
        const parsed = parseInt(numTxt, 10);
        const qNum = (parsed >= 26 && parsed <= 30) ? parsed : (26 + idx);
        bindAnchor(qNum, z);
      });
    }

    // 6) Part 4 (31–40) multichoice + multianswer (table / notes)
    if (q4 && questions[4] && questions[5]) {
      // Q31 & Q32: radios
      const mcQues = questions.filter(q => q.classList.contains('multichoice'));
      mcQues.forEach((q, idx) => {
        const qNum = 31 + idx;
        const prompt = q.querySelector('.qtext p') || q.querySelector('.qtext') || q;
        bindAnchor(qNum, prompt.closest('div') || prompt);
      });

      // Q33–37: table inputs (q42:8_sub1..4_answer + any 5th)
      const tableInputs = $$('input[type="text"]', questions.find(q => q.id.includes('question-') && q.className.includes('multianswer')) || form);
      // Better: locate multianswer with table (q42:8)
      const q8 = form.querySelector('.que.multianswer .subquestion input[name*="8_sub"]')?.closest('.que')
        || questions.find(q => q.className.includes('multianswer'));
      if (q8) {
        const inps = $$('input[type="text"]', q8);
        inps.forEach((inp, idx) => {
          bindAnchor(33 + idx, inp.closest('td, li, p') || inp);
        });
      }

      // Q38–40: notes multianswer (q42:9_sub1..3_answer)
      const q9 = form.querySelector('.que.multianswer .subquestion input[name*="9_sub"]')?.closest('.que')
        || questions[questions.length - 1];
      if (q9) {
        const inps = $$('input[type="text"]', q9);
        inps.forEach((inp, idx) => {
          bindAnchor(38 + idx, inp.closest('li, p, pre') || inp);
        });
      }
    }

    // Fallback: if any number 1..40 is missing, map it to the nearest question block
    for (let n = 1; n <= 40; n++) {
      if (!anchors.has(n)) {
        const part = n <= 10 ? 0 : (n <= 20 ? 1 : (n <= 30 ? 2 : (n <= 35 ? 3 : 4)));
        if (questions[part]) anchors.set(n, questions[part]);
      }
    }

    work.appendChild(contentInner);

    const bottombar = document.createElement('div');
    bottombar.className = 'ielts-bottombar';
    bottombar.innerHTML = `
      <span class="ielts-bb-part">Part 1</span>
      <div class="ielts-bb-nav-nums">
        ${[1,2,3,4,5,6,7,8,9,10].map(n => `<span class="ielts-bb-num ${n===1?'is-active':''}" data-n="${n}">${n}</span>`).join('')}
      </div>
      <div class="ielts-bb-part-stats">
        <span class="ielts-bb-stat" data-part-jump="2" role="button" tabindex="0">Part 2 <b>0 of 10</b></span>
        <span class="ielts-bb-stat" data-part-jump="3" role="button" tabindex="0">Part 3 <b>0 of 10</b></span>
        <span class="ielts-bb-stat" data-part-jump="4" role="button" tabindex="0">Part 4 <b>0 of 10</b></span>
      </div>
      <div class="ielts-bb-actions">
        <button type="button" class="ielts-bb-btn ielts-prev" aria-label="Previous" disabled>&#8592;</button>
        <button type="button" class="ielts-bb-btn is-primary ielts-next" aria-label="Next">&#8594;</button>
        <button type="button" class="ielts-bb-check" id="ielts-bb-check" aria-label="Submit" title="Submit">&#10003;</button>
      </div>
    `;

    shell.appendChild(topbar);
    shell.appendChild(work);
    shell.appendChild(bottombar);

    form.insertBefore(shell, form.firstChild);
    forceFullWidth();

    const submitWrap = $('.submitbtns', form);
    if (submitWrap) {
      submitWrap.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden;';
    }
    const realSubmit = $('#mod_quiz-next-nav');
    const checkBtn = $('#ielts-bb-check', bottombar);
    checkBtn.addEventListener('click', () => {
      if (realSubmit) realSubmit.click();
      else form.submit();
    });

    // ── Bottom Bar Part 1–4 Navigation & Exact Question Anchoring ──
    const bbPartLabel = $('.ielts-bb-part', bottombar);
    const numsWrap = $('.ielts-bb-nav-nums', bottombar);
    const statEls = $$('.ielts-bb-stat', bottombar);
    const prevBtn = $('.ielts-prev', bottombar);
    const nextBtn = $('.ielts-next', bottombar);

    let currentPart = 1;
    let currentNum = 1;

    const PART_RANGES = {
      1: { start: 1, end: 10 },
      2: { start: 11, end: 20 },
      3: { start: 21, end: 30 },
      4: { start: 31, end: 40 }
    };

    const clearHighlights = () => {
      $$('.ielts-q-highlight', form).forEach(el => el.classList.remove('ielts-q-highlight'));
    };

    const updateBottomBar = () => {
      const range = PART_RANGES[currentPart];
      bbPartLabel.textContent = `Part ${currentPart}`;

      const nums = [];
      for (let n = range.start; n <= range.end; n++) {
        nums.push(`<span class="ielts-bb-num ${n === currentNum ? 'is-active' : ''}" data-n="${n}">${n}</span>`);
      }
      numsWrap.innerHTML = nums.join('');

      $$('.ielts-bb-num', numsWrap).forEach(el => {
        el.addEventListener('click', () => {
          const n = parseInt(el.dataset.n, 10);
          scrollToQuestionNum(n);
        });
      });

      statEls.forEach(el => {
        el.classList.toggle('is-current-part', parseInt(el.dataset.partJump, 10) === currentPart);
      });

      prevBtn.disabled = currentNum <= 1;
      nextBtn.disabled = currentNum >= 40;
    };

    const scrollToQuestionNum = (n) => {
      n = Math.max(1, Math.min(40, n));
      const partNum = n <= 10 ? 1 : (n <= 20 ? 2 : (n <= 30 ? 3 : 4));
      currentPart = partNum;
      currentNum = n;

      updateBottomBar();
      clearHighlights();

      const target = anchors.get(n);
      if (!target) return;

      // Highlight prompt/drop/input
      const highlightEl = target.matches('.drop, .dropzone, input, .ielts-notes-row, .ielts-match-row')
        ? target
        : (target.closest('.drop, .dropzone, .ielts-notes-row, .ielts-match-row, p, li, tr, .qtext') || target);
      highlightEl.classList.add('ielts-q-highlight');

      // Scroll inside .ielts-work container precisely
      const workRect = work.getBoundingClientRect();
      const targetRect = highlightEl.getBoundingClientRect();
      const scrollDelta = (targetRect.top - workRect.top) - (workRect.height / 2) + (targetRect.height / 2);
      work.scrollTo({
        top: Math.max(0, work.scrollTop + scrollDelta),
        behavior: 'smooth'
      });

      // Focus text inputs
      const inputToFocus = target.matches('input[type="text"]')
        ? target
        : highlightEl.querySelector('input[type="text"]');
      if (inputToFocus) {
        setTimeout(() => inputToFocus.focus({ preventScroll: true }), 280);
      }

      // Remove highlight after a short pulse
      setTimeout(() => {
        highlightEl.classList.remove('ielts-q-highlight');
      }, 1800);
    };

    const setActiveNum = (n) => scrollToQuestionNum(n);

    // Part 2, 3, 4 jump labels
    statEls.forEach(el => {
      const jumpPart = parseInt(el.dataset.partJump, 10);
      const handler = () => {
        const range = PART_RANGES[jumpPart];
        scrollToQuestionNum(range.start);
      };
      el.addEventListener('click', handler);
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handler();
        }
      });
    });

    prevBtn.addEventListener('click', () => {
      if (currentNum > 1) setActiveNum(currentNum - 1);
    });
    nextBtn.addEventListener('click', () => {
      if (currentNum < 40) setActiveNum(currentNum + 1);
    });

    // Sync footer as user scrolls manually
    let scrollTimer = null;
    work.addEventListener('scroll', () => {
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const workRect = work.getBoundingClientRect();
        let closestNum = currentNum;
        let minDist = Infinity;

        anchors.forEach((el, num) => {
          const r = el.getBoundingClientRect();
          if (r.bottom < workRect.top || r.top > workRect.bottom) return;
          const dist = Math.abs(r.top - workRect.top - 60);
          if (dist < minDist) {
            minDist = dist;
            closestNum = num;
          }
        });

        const partForNum = closestNum <= 10 ? 1 : (closestNum <= 20 ? 2 : (closestNum <= 30 ? 3 : 4));
        if (partForNum !== currentPart || closestNum !== currentNum) {
          currentPart = partForNum;
          currentNum = closestNum;
          updateBottomBar();
        }
      }, 120);
    }, { passive: true });

    updateBottomBar();
    return true;
  };

  const onReady = (fn) => {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  };

  onReady(() => {
    let tries = 0;
    const tick = () => {
      tries++;
      if (init()) return;
      if (tries < 80) setTimeout(tick, 250);
    };
    tick();
  });
})();



console.log(`ielts_academic_listening_mock`);
(() => {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));




  let AUDIO_URL  = 'https://1mn-io.github.io/mnio-blocks/l/ielts_academic_listening_mock/sample/listen_test.wav';
  let DIALOG_URL = 'https://1mn-io.github.io/mnio-blocks/l/ielts_academic_listening_mock/sample/listen_test_dialog.json';


  try {
    let _d = JSON.parse(document.querySelector("[data-mnio]").getAttribute("data-mnio"));
    AUDIO_URL = _d[`audio_url`];
    DIALOG_URL = _d[`audio_text`];
  } catch (err) {
    console.error(err);
    return;
  }


  const CSS = `
    :root{
      --ip-brand:#0b6670;
      --ip-ink:#131a2b;
      --ip-ink-soft:#5b6470;
      --ip-line:#d9dde3;
      --ip-red:#e31837;
      --ip-bar-h:56px;
      --ip-footer-h:56px;
      --ip-panel:#f1f4f2;
      --gap-w:160px;
      --gap-h:30px;
    }

    html, body.ielts-mock{
      width:100vw !important;
      height:100vh !important;
      max-width:100vw !important;
      max-height:100vh !important;
      margin:0 !important;
      padding:0 !important;
      overflow:hidden !important;
      background:#fff !important;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif !important;
    }

    /* Hide Moodle outer chrome safely */
    body.ielts-mock .ls-topbar,
    body.ielts-mock .ls-nav-focusbar,
    body.ielts-mock #theme_boost-drawers-courseindex,
    body.ielts-mock #theme_boost-drawers-blocks,
    body.ielts-mock .secondary-navigation,
    body.ielts-mock #page-header,
    body.ielts-mock .ls-blocks,
    body.ielts-mock .ls-editswitch,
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
    body.ielts-mock .toast-wrapper{
      display:none !important;
    }

    /* Hide original Moodle question meta info */
    body.ielts-mock #responseform .que > .info,
    body.ielts-mock #responseform .que .editquestion,
    body.ielts-mock #responseform .que .questionflag,
    body.ielts-mock #responseform .submitbtns{
      display:none !important;
    }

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
      background:#fff !important;
    }

    .ielts-shell{
      width:100%;
      height:100vh;
      max-height:100vh;
      display:flex;
      flex-direction:column;
      padding-bottom:var(--ip-footer-h);
      box-sizing:border-box;
      background:#fff;
      position:relative;
      overflow:hidden;
    }

    /* Top Bar */
    .ielts-topbar{
      position:sticky;
      top:0;
      z-index:40;
      height:var(--ip-bar-h);
      width:100%;
      display:flex;
      align-items:center;
      gap:16px;
      background:#fff;
      border-bottom:1px solid var(--ip-line);
      padding:0 20px;
      box-sizing:border-box;
      flex:0 0 auto;
    }
    .ielts-topbar .ielts-logo{
      font-weight:900;
      font-size:24px;
      color:var(--ip-red);
      line-height:1;
      letter-spacing:.5px;
    }
    .ielts-topbar .ielts-tid-wrap{
      display:flex;
      flex-direction:column;
      justify-content:center;
      gap:1px;
    }
    .ielts-topbar .ielts-tid{
      font-size:13px;
      font-weight:700;
      color:var(--ip-ink);
      line-height:1.2;
    }
    .ielts-topbar .ielts-audio{
      font-size:11px;
      color:var(--ip-ink-soft);
      display:flex;
      align-items:center;
      gap:4px;
      line-height:1.2;
    }
    .ielts-topbar .ielts-spacer{ flex:1; }
    .ielts-topbar .ielts-icgroup{
      display:flex;
      align-items:center;
      gap:14px;
    }
    .ielts-topbar .ielts-listen-btn{
      display:inline-flex;
      align-items:center;
      gap:6px;
      height:32px;
      padding:0 14px;
      border:1px solid var(--ip-brand);
      border-radius:4px;
      background:var(--ip-brand);
      color:#fff;
      font-size:13px;
      font-weight:700;
      cursor:pointer;
      transition:background .15s, opacity .15s;
    }
    .ielts-topbar .ielts-listen-btn:hover{ background:#09525a; }
    .ielts-topbar .ielts-listen-btn.is-playing{
      background:#e31837;
      border-color:#e31837;
    }
    .ielts-topbar .ielts-listen-btn:disabled{
      opacity:.5;
      cursor:default;
    }
    .ielts-topbar .ielts-icbtn{
      background:none;
      border:0;
      padding:4px;
      cursor:pointer;
      display:inline-flex;
      align-items:center;
      justify-content:center;
      color:var(--ip-ink);
      border-radius:4px;
    }
    .ielts-topbar .ielts-icbtn:hover{ background:#f1f2f4; }
    .ielts-topbar .ielts-ic{ width:20px; height:20px; }

    /* Main Scrolling Content Area */
    .ielts-work{
      flex:1 1 auto;
      width:100%;
      min-height:0;
      overflow-y:auto;
      overflow-x:hidden;
      box-sizing:border-box;
      padding:20px 28px 120px;
      background:#fff;
      scroll-behavior:smooth;
    }

    .ielts-content-inner{
      max-width: 980px;
      margin: 0 auto;
      width: 100%;
    }

    /* Part Banner / Grey Rubric Box */
    .ielts-part-banner{
      background: var(--ip-panel);
      border: 1px solid #d5ddd7;
      border-radius: 4px;
      padding: 14px 18px;
      margin-bottom: 20px;
      color: var(--ip-ink);
    }

    /* Hide parts by default until triggered by audio/dialog */
    .ielts-hidden-until-trigger{
      display: none !important;
    }

    /* Question Blocks */
    body.ielts-mock #responseform .que{
      margin: 0 0 32px 0 !important;
      padding: 0 !important;
      border: 0 !important;
      background: transparent !important;
      width: 100% !important;
      max-width: 100% !important;
    }

    body.ielts-mock #responseform .que .content,
    body.ielts-mock #responseform .que .formulation{
      margin: 0 !important;
      padding: 0 !important;
      border: 0 !important;
      width: 100% !important;
      max-width: 100% !important;
    }

    body.ielts-mock #responseform .qtext h4,
    body.ielts-mock #responseform .qtext h5,
    body.ielts-mock #responseform .qtext h6,
    body.ielts-mock #responseform .question-rubric h4,
    body.ielts-mock #responseform .question-rubric h5,
    body.ielts-mock #responseform .question-rubric h6{
      font-size: 14px;
      font-weight: 700;
      color: #000;
      margin: 8px 0 6px 0;
      line-height: 1.45;
    }

    body.ielts-mock #responseform .qtext p,
    body.ielts-mock #responseform .question-rubric p,
    body.ielts-mock #responseform .qtext div,
    body.ielts-mock #responseform .question-rubric div{
      font-size: 14px;
      line-height: 1.55;
      color: #111;
    }

    /* =========================================================
       PART 1 NOTES LAYOUT (QTIAssessmentItem 2-column pairing)
       ========================================================= */
    body.ielts-mock #responseform .QTIAssessmentItem__QTIAssessmentItemWrapper___gZJ1b{
      margin-top: 10px;
      font-size: 14px;
      color: #111;
    }
    .ielts-notes-table{
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-top: 10px;
    }
    .ielts-notes-row{
      display: grid;
      grid-template-columns: 150px 1fr;
      align-items: center;
      gap: 12px;
      min-height: 32px;
      line-height: 1.6;
    }
    .ielts-notes-row .notes-label{
      font-weight: 500;
      color: #111;
    }
    .ielts-notes-row .notes-detail{
      color: #111;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 4px;
    }
    .ielts-notes-row .notes-detail.empty-detail{
      display: none;
    }

    /* Text inputs (Part 1 notes, Part 4 table/notes) */
    body.ielts-mock #responseform input[type="text"]{
      border: 1px solid #444 !important;
      border-radius: 4px !important;
      padding: 2px 8px !important;
      font-size: 14px !important;
      background: #fff !important;
      color: #000 !important;
      text-align: center !important;
      height: var(--gap-h) !important;
      line-height: 26px !important;
      margin: 0 4px !important;
      box-shadow: none !important;
      outline: none !important;
      display: inline-block !important;
      vertical-align: middle !important;
      transition: box-shadow .2s, border-color .2s;
    }
    body.ielts-mock #responseform input[type="text"]:focus{
      border-color: #007bff !important;
      box-shadow: 0 0 0 2px rgba(0,123,255,0.2) !important;
    }
    body.ielts-mock #responseform input[type="text"].ielts-q-highlight{
      border-color: #0b6670 !important;
      box-shadow: 0 0 0 3px rgba(11,102,112,0.28) !important;
    }

    /* =========================================================
       DRAG & DROP MATCHING (Part 2, Part 3)
       ========================================================= */
    body.ielts-mock .draghome.user-select-none{
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      border: 1px solid #333 !important;
      border-radius: 4px !important;
      background: #fff !important;
      padding: 0 10px !important;
      margin: 4px 8px 4px 0 !important;
      font-size: 13px !important;
      color: #111 !important;
      cursor: grab !important;
      height: var(--gap-h) !important;
      line-height: 28px !important;
      box-sizing: border-box !important;
      box-shadow: 0 1px 2px rgba(0,0,0,0.06) !important;
      white-space: nowrap !important;
    }

    body.ielts-mock .draghome.dragplaceholder{
      visibility: hidden !important;
      pointer-events: none !important;
      opacity: 0 !important;
      margin: 0 !important;
      padding: 0 !important;
      border: 0 !important;
    }

    body.ielts-mock .drop,
    body.ielts-mock .dropzone{
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      border: 1px solid #333 !important;
      border-radius: 4px !important;
      background: #fff !important;
      height: var(--gap-h) !important;
      min-height: var(--gap-h) !important;
      line-height: 28px !important;
      padding: 0 4px !important;
      vertical-align: middle !important;
      box-sizing: border-box !important;
      color: #111 !important;
      font-size: 13px !important;
      margin: 2px 4px !important;
      overflow: hidden !important;
      position: relative !important;
      transition: box-shadow .2s, border-color .2s;
    }

    body.ielts-mock .drop > .draghome.user-select-none,
    body.ielts-mock .dropzone > .draghome.user-select-none{
      position: static !important;
      top: auto !important;
      left: auto !important;
      transform: none !important;
      margin: 0 !important;
      box-shadow: none !important;
      border: 0 !important;
      border-radius: 0 !important;
      background: transparent !important;
      height: 100% !important;
      width: 100% !important;
      min-width: 0 !important;
      line-height: 28px !important;
      padding: 0 4px !important;
      white-space: nowrap !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
    }

    body.ielts-mock .drop .dragplaceholder,
    body.ielts-mock .dropzone .dragplaceholder{
      display: none !important;
    }

    body.ielts-mock .drop.ielts-q-highlight,
    body.ielts-mock .dropzone.ielts-q-highlight,
    body.ielts-mock .que.ielts-q-highlight,
    body.ielts-mock .ielts-match-row.ielts-q-highlight,
    body.ielts-mock .ielts-notes-row.ielts-q-highlight{
      box-shadow: 0 0 0 3px rgba(11,102,112,0.35) !important;
      border-color: #0b6670 !important;
      border-radius: 4px;
    }

    /* PART 2 STAFF RESPONSIBILITIES CLEAN ALIGNED GRID */
    .ielts-match-row{
      display: flex !important;
      align-items: center !important;
      gap: 16px !important;
      margin: 12px 0 !important;
      line-height: 1.5 !important;
      min-height: 32px !important;
      padding: 4px 6px;
      border-radius: 4px;
      transition: background .2s;
    }
    .ielts-match-person{
      width: 170px;
      flex: 0 0 170px;
      font-size: 14px;
      color: #111;
      white-space: nowrap;
    }
    .ielts-match-slot{
      display: flex;
      align-items: center;
      flex: 1 1 auto;
    }
    .ielts-match-slot .drop{
      width: var(--gap-w) !important;
      min-width: var(--gap-w) !important;
      max-width: var(--gap-w) !important;
      margin: 0 !important;
      justify-content: center !important;
    }

    /* Map / Flowchart drag-drop backgrounds */
    body.ielts-mock .ddarea{
      position: relative;
      margin: 14px 0;
    }
    body.ielts-mock .droparea{
      position: relative;
      display: inline-block;
      max-width: 100%;
    }
    body.ielts-mock .dropbackground{
      max-width: 100%;
      height: auto;
      display: block;
      border: 1px solid #e2e5e9;
      border-radius: 4px;
    }
    body.ielts-mock .dropzones{
      position: absolute;
      inset: 0;
    }
    body.ielts-mock .dropzones .dropzone{
      position: absolute !important;
      margin: 0 !important;
      height: var(--gap-h) !important;
      min-height: var(--gap-h) !important;
      padding: 0 4px !important;
      background: rgba(255,255,255,0.92) !important;
    }
    body.ielts-mock .draghomes{
      margin-top: 14px;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding: 10px;
      border-top: 1px dashed #d9dde3;
      background: #fafafa;
      border-radius: 4px;
    }

    /* Radio buttons (Part 4 Q31-32) */
    body.ielts-mock #responseform fieldset.ablock{
      border: 0 !important;
      padding: 0 !important;
      margin: 8px 0 20px 0 !important;
      width: 100% !important;
    }
    body.ielts-mock #responseform fieldset.ablock .answer{
      display: flex !important;
      flex-direction: column !important;
      gap: 8px !important;
    }
    body.ielts-mock #responseform fieldset.ablock .r0,
    body.ielts-mock #responseform fieldset.ablock .r1{
      display: flex !important;
      align-items: center !important;
      gap: 8px !important;
      margin: 0 !important;
      padding: 4px 0 !important;
      background: transparent !important;
      border: 0 !important;
    }
    body.ielts-mock #responseform fieldset.ablock input[type="radio"]{
      margin: 0 !important;
      width: 16px !important;
      height: 16px !important;
      accent-color: #0b6670;
    }
    body.ielts-mock #responseform fieldset.ablock p{
      margin: 0 !important;
      font-size: 14px !important;
    }
    body.ielts-mock #responseform .qtype_multichoice_clearchoice{
      display: none !important;
    }

    /* Bottom Bar */
    .ielts-bottombar{
      position:fixed;
      left:0;
      right:0;
      bottom:0;
      z-index:40;
      height:var(--ip-footer-h);
      width:100vw;
      display:flex;
      align-items:center;
      gap:16px;
      background:#fff;
      border-top:1px solid var(--ip-line);
      padding:0 20px;
      box-sizing:border-box;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    }
    .ielts-bottombar .ielts-bb-part{
      font-size:14px;
      font-weight:700;
      color:#000;
    }
    .ielts-bottombar .ielts-bb-nav-nums{
      display:flex;
      align-items:center;
      gap:6px;
      margin-left:8px;
    }
    .ielts-bottombar .ielts-bb-num{
      display:inline-flex;
      align-items:center;
      justify-content:center;
      width:24px;
      height:24px;
      font-size:13px;
      color:#333;
      border-radius:4px;
      cursor:pointer;
      border:2px solid transparent;
    }
    .ielts-bottombar .ielts-bb-num:hover{
      background:#f1f4f2;
    }
    .ielts-bottombar .ielts-bb-num.is-active{
      border-color:#0b6670;
      color:#0b6670;
      font-weight:700;
    }
    .ielts-bottombar .ielts-bb-part-stats{
      margin-left:auto;
      display:flex;
      align-items:center;
      gap:24px;
      font-size:13px;
      color:#555;
    }
    .ielts-bottombar .ielts-bb-stat{
      cursor:pointer;
      padding:4px 8px;
      border-radius:4px;
      border:2px solid transparent;
      user-select:none;
      transition:background .15s, border-color .15s, color .15s;
    }
    .ielts-bottombar .ielts-bb-stat:hover{
      background:#f1f4f2;
      color:#111;
    }
    .ielts-bottombar .ielts-bb-stat.is-current-part{
      border-color:#0b6670;
      color:#0b6670;
      font-weight:700;
    }
    .ielts-bottombar .ielts-bb-stat b{
      color:#888;
      font-weight:400;
      margin-left:4px;
    }
    .ielts-bottombar .ielts-bb-actions{
      display:flex;
      align-items:center;
      gap:8px;
      margin-left:16px;
    }
    .ielts-bottombar .ielts-bb-btn{
      width:38px;
      height:36px;
      display:inline-flex;
      align-items:center;
      justify-content:center;
      border:1px solid var(--ip-line);
      background:#f1f2f4;
      color:#1f2328;
      font-size:18px;
      font-weight:700;
      cursor:pointer;
      border-radius:4px;
    }
    .ielts-bottombar .ielts-bb-btn.is-primary{
      background:#0a0a0a;
      color:#fff;
      border-color:#0a0a0a;
    }
    .ielts-bottombar .ielts-bb-btn:disabled{
      opacity:.35;
      cursor:default;
    }
    .ielts-bottombar .ielts-bb-check{
      width:44px;
      height:44px;
      display:inline-flex;
      align-items:center;
      justify-content:center;
      background:#e9eaec;
      color:#6b7280;
      border:0;
      cursor:pointer;
      border-radius:4px;
      font-size:20px;
      font-weight:800;
      margin-left:8px;
    }
    .ielts-bottombar .ielts-bb-check.is-ready{
      background:#0a0a0a;
      color:#fff;
    }
  `;

  const style = document.createElement('style');
  style.id = 'ielts-listening-mock-css';
  style.textContent = CSS;
  document.head.appendChild(style);

  const parseTimestamp = (ts) => {
    if (!ts) return 0;
    const parts = String(ts).split(':').map(Number);
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    return Number(ts) || 0;
  };

  const formatPart1Notes = (q1) => {
    if (!q1) return;
    const wrapper = q1.querySelector('.QTIAssessmentItem__QTIAssessmentItemWrapper___gZJ1b');
    if (!wrapper) return;

    const containers = Array.from(wrapper.children).filter(el => el.classList.contains('container'));
    const table = document.createElement('div');
    table.className = 'ielts-notes-table';

    let i = 0;
    while (i < containers.length) {
      const left = containers[i];
      const right = containers[i + 1];
      const leftText = left ? left.textContent.replace(/\u00a0/g, ' ').trim() : '';
      const rightText = right ? right.textContent.replace(/\u00a0/g, ' ').trim() : '';

      if (leftText && !left.querySelector('input') && right && !rightText && !right.querySelector('input')) {
        i += 2;
        continue;
      }

      const row = document.createElement('div');
      row.className = 'ielts-notes-row';

      if (leftText) {
        const labelEl = document.createElement('div');
        labelEl.className = 'notes-label';
        labelEl.innerHTML = left.innerHTML;
        row.appendChild(labelEl);

        const detailEl = document.createElement('div');
        detailEl.className = 'notes-detail';
        if (right && rightText) {
          detailEl.innerHTML = right.innerHTML;
          row.appendChild(detailEl);
          i += 2;
        } else {
          detailEl.classList.add('empty-detail');
          row.appendChild(detailEl);
          i += 1;
        }
        table.appendChild(row);
      } else if (rightText) {
        const labelEl = document.createElement('div');
        labelEl.className = 'notes-label';
        row.appendChild(labelEl);

        const detailEl = document.createElement('div');
        detailEl.className = 'notes-detail';
        detailEl.innerHTML = right.innerHTML;
        row.appendChild(detailEl);
        table.appendChild(row);
        i += 2;
      } else {
        i += 2;
      }
    }

    if (table.children.length) {
      wrapper.innerHTML = '';
      wrapper.appendChild(table);
    }
  };

  const formatPart2Rows = (q2) => {
    if (!q2) return;
    const paras = $$('.listeningMatching1 p', q2);
    paras.forEach(p => {
      if (!p.querySelector('.drop')) return;
      const html = p.innerHTML;
      const personMatch = html.match(/^(.*?\(\s*(?:<span[^>]*>)?\s*\d+\s*\)?)\s*(<span class="place)/i)
        || html.match(/^([^<]*?\(\d+\)\s*)\s*(.*)$/);
      if (personMatch && personMatch[2] && personMatch[2].includes('place')) {
        const personText = personMatch[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
        const restHtml = personMatch[2];
        p.innerHTML = '';
        p.classList.add('ielts-match-row');

        const personEl = document.createElement('span');
        personEl.className = 'ielts-match-person';
        personEl.textContent = personText;

        const slotEl = document.createElement('span');
        slotEl.className = 'ielts-match-slot';
        slotEl.innerHTML = restHtml;

        p.appendChild(personEl);
        p.appendChild(slotEl);
      }
    });
  };

  // Determine which Part (1-4) a .que block belongs to based on its question numbers / headings
  const detectPartOfQue = (que, idx) => {
    const txt = (que.textContent || '');
    const headings = $$('h4, h5, h6', que).map(h => (h.textContent || '').trim());
    for (const h of headings) {
      const rangeM = h.match(/(\d+)\s*[–-]\s*(\d+)/);
      if (rangeM) {
        const start = Number(rangeM[1]);
        return start <= 10 ? 1 : (start <= 20 ? 2 : (start <= 30 ? 3 : 4));
      }
      const singleM = h.match(/Questions?\s+(\d+)/i);
      if (singleM) {
        const n = Number(singleM[1]);
        return n <= 10 ? 1 : (n <= 20 ? 2 : (n <= 30 ? 3 : 4));
      }
    }
    if (/Part\s+([1-4])/i.test(txt)) {
      const m = txt.match(/Part\s+([1-4])/i);
      if (m) return Number(m[1]);
    }
    // Fallbacks by block order:
    // q1 -> Part1, q2 & q3 -> Part2, q4 & q5 -> Part3, q6+ -> Part4
    if (idx === 0) return 1;
    if (idx === 1 || idx === 2) return 2;
    if (idx === 3 || idx === 4) return 3;
    return 4;
  };

  const init = () => {
    const form = $('#responseform');
    if (!form) return false;

    document.body.classList.add('ielts-mock');
    form.classList.add('ielts-form');

    const forceFullWidth = () => {
      let el = form;
      while (el && el !== document.documentElement) {
        el.style.setProperty('width', '100vw', 'important');
        el.style.setProperty('max-width', '100vw', 'important');
        el.style.setProperty('margin', '0', 'important');
        el.style.setProperty('padding', '0', 'important');
        el.style.setProperty('box-sizing', 'border-box', 'important');
        el = el.parentElement;
      }

      document.querySelectorAll('body > *').forEach(child => {
        if (child === form || child.contains(form)) return;
        if (['SCRIPT','STYLE','LINK','META'].includes(child.tagName)) return;
        child.style.setProperty('display', 'none', 'important');
      });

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
    };

    const shell = document.createElement('div');
    shell.className = 'ielts-shell';

    const topbar = document.createElement('div');
    topbar.className = 'ielts-topbar';
    topbar.innerHTML = `
      <span class="ielts-logo">IELTS</span>
      <div class="ielts-tid-wrap">
        <span class="ielts-tid">Test taker ID</span>
        <span class="ielts-audio" id="ielts-audio-status">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
          <span id="ielts-audio-status-text">Audio stopped</span>
        </span>
      </div>
      <span class="ielts-spacer"></span>
      <span class="ielts-icgroup">
        <button type="button" class="ielts-listen-btn" id="ielts-listen-btn" aria-label="Listen">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          <span>Listen</span>
        </button>
        <button type="button" class="ielts-icbtn" disabled aria-label="Network">
          <svg class="ielts-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"></path><path d="M1.42 9a16 16 0 0 1 21.16 0"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12.01" y2="20"></line></svg>
        </button>
        <button type="button" class="ielts-icbtn" disabled aria-label="Notifications">
          <svg class="ielts-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
        </button>
        <button type="button" class="ielts-icbtn" disabled aria-label="Menu">
          <svg class="ielts-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </button>
        <button type="button" class="ielts-icbtn" disabled aria-label="Notes">
          <svg class="ielts-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
        </button>
      </span>
    `;

    const work = document.createElement('div');
    work.className = 'ielts-work';

    const contentInner = document.createElement('div');
    contentInner.className = 'ielts-content-inner';

    const questions = $$('.que', form);
    questions.forEach(q => {
      contentInner.appendChild(q);
    });

    const q1 = questions[0];
    formatPart1Notes(q1);

    if (q1) {
      const q1Rubric = q1.querySelector('.question-rubric');
      if (q1Rubric) {
        q1Rubric.classList.add('ielts-part-banner');
        const h4 = q1.querySelector('h4.autolink');
        const pInstr = q1.querySelector('p[id^="sectionRubricInstructions"]');
        if (h4) {
          h4.style.fontSize = '14px';
          h4.style.fontWeight = '700';
          h4.style.margin = '0 0 4px 0';
          q1Rubric.insertBefore(h4, q1Rubric.firstChild);
        }
        if (pInstr) {
          pInstr.style.fontSize = '14px';
          pInstr.style.margin = '0 0 12px 0';
          if (h4) h4.after(pInstr);
          else q1Rubric.insertBefore(pInstr, q1Rubric.firstChild);
        }
      }
    }

    const q2 = questions[1];
    formatPart2Rows(q2);

    // ── Map every question number (1–40) to its exact DOM element ──
    const prefixMatch = form.querySelector('input[name^="q"]')?.name.match(/^(q\d+):/);
    const PREFIX = prefixMatch ? prefixMatch[1] + ':' : 'q42:';

    const anchors = new Map();

    const bindAnchor = (n, el) => {
      if (!el || n < 1 || n > 40) return;
      if (!anchors.has(n)) anchors.set(n, el);
    };

    for (let n = 1; n <= 10; n++) {
      const inp = form.querySelector(`input[name="${PREFIX}1_sub${n}_answer"]`)
        || form.querySelector(`input[name$="_sub${n}_answer"]`);
      if (inp) {
        bindAnchor(n, inp.closest('.ielts-notes-row') || inp.parentElement || inp);
      }
    }

    if (q2) {
      const drops = $$('.drop, .dropzone', q2);
      drops.forEach((d, idx) => {
        if (idx < 5) bindAnchor(11 + idx, d.closest('.ielts-match-row') || d);
      });
    }

    const q3 = questions[2];
    if (q3) {
      const mapZones = $$('.dropzone', q3);
      mapZones.forEach((z, idx) => {
        const numTxt = (z.querySelector('.accesshide')?.textContent || '').trim();
        const parsed = parseInt(numTxt, 10);
        const qNum = (parsed >= 16 && parsed <= 20) ? parsed : (16 + idx);
        bindAnchor(qNum, z);
      });
    }

    const q4 = questions[3];
    if (q4) {
      const drops = $$('.drop, .dropzone', q4);
      drops.forEach((d, idx) => {
        bindAnchor(21 + idx, d.closest('p, li, tr') || d);
      });
    }

    const q5 = questions[4];
    if (q5) {
      const mapZones = $$('.dropzone', q5);
      mapZones.forEach((z, idx) => {
        const numTxt = (z.querySelector('.accesshide')?.textContent || '').trim();
        const parsed = parseInt(numTxt, 10);
        const qNum = (parsed >= 26 && parsed <= 30) ? parsed : (26 + idx);
        bindAnchor(qNum, z);
      });
    }

    if (q4 && questions[4] && questions[5]) {
      const mcQues = questions.filter(q => q.classList.contains('multichoice'));
      mcQues.forEach((q, idx) => {
        const qNum = 31 + idx;
        const prompt = q.querySelector('.qtext p') || q.querySelector('.qtext') || q;
        bindAnchor(qNum, prompt.closest('div') || prompt);
      });

      const q8 = form.querySelector('.que.multianswer .subquestion input[name*="8_sub"]')?.closest('.que')
        || questions.find(q => q.className.includes('multianswer'));
      if (q8) {
        const inps = $$('input[type="text"]', q8);
        inps.forEach((inp, idx) => {
          bindAnchor(33 + idx, inp.closest('td, li, p') || inp);
        });
      }

      const q9 = form.querySelector('.que.multianswer .subquestion input[name*="9_sub"]')?.closest('.que')
        || questions[questions.length - 1];
      if (q9) {
        const inps = $$('input[type="text"]', q9);
        inps.forEach((inp, idx) => {
          bindAnchor(38 + idx, inp.closest('li, p, pre') || inp);
        });
      }
    }

    for (let n = 1; n <= 40; n++) {
      if (!anchors.has(n)) {
        const part = n <= 10 ? 0 : (n <= 20 ? 1 : (n <= 30 ? 2 : (n <= 35 ? 3 : 4)));
        if (questions[part]) anchors.set(n, questions[part]);
      }
    }

    // ── EXACT Part-to-Question Block Mapping ──
    // Group each .que into its true part (1-4) and also track all question numbers inside each .que
    const partContainerMap = { 1: [], 2: [], 3: [], 4: [] };

    questions.forEach((que, idx) => {
      // Determine part by checking if any anchor num belonging to this que is in 1-10 / 11-20 / 21-30 / 31-40
      let part = detectPartOfQue(que, idx);

      // Refine using actual anchor numbers inside this que
      const numsInside = [];
      anchors.forEach((el, num) => {
        if (que.contains(el)) numsInside.push(num);
      });
      if (numsInside.length) {
        const minNum = Math.min(...numsInside);
        part = minNum <= 10 ? 1 : (minNum <= 20 ? 2 : (minNum <= 30 ? 3 : 4));
      }

      partContainerMap[part].push(que);
    });

    // By default: hide all parts until triggered by audio/dialog
    Object.values(partContainerMap).flat().forEach(el => {
      if (el) el.classList.add('ielts-hidden-until-trigger');
    });

    work.appendChild(contentInner);

    const bottombar = document.createElement('div');
    bottombar.className = 'ielts-bottombar';
    bottombar.innerHTML = `
      <span class="ielts-bb-part">Part 1</span>
      <div class="ielts-bb-nav-nums">
        ${[1,2,3,4,5,6,7,8,9,10].map(n => `<span class="ielts-bb-num ${n===1?'is-active':''}" data-n="${n}">${n}</span>`).join('')}
      </div>
      <div class="ielts-bb-part-stats">
        <span class="ielts-bb-stat" data-part-jump="2" role="button" tabindex="0">Part 2 <b>0 of 10</b></span>
        <span class="ielts-bb-stat" data-part-jump="3" role="button" tabindex="0">Part 3 <b>0 of 10</b></span>
        <span class="ielts-bb-stat" data-part-jump="4" role="button" tabindex="0">Part 4 <b>0 of 10</b></span>
      </div>
      <div class="ielts-bb-actions">
        <button type="button" class="ielts-bb-btn ielts-prev" aria-label="Previous" disabled>&#8592;</button>
        <button type="button" class="ielts-bb-btn is-primary ielts-next" aria-label="Next">&#8594;</button>
        <button type="button" class="ielts-bb-check" id="ielts-bb-check" aria-label="Submit" title="Submit">&#10003;</button>
      </div>
    `;

    shell.appendChild(topbar);
    shell.appendChild(work);
    shell.appendChild(bottombar);

    form.insertBefore(shell, form.firstChild);
    forceFullWidth();

    const submitWrap = $('.submitbtns', form);
    if (submitWrap) {
      submitWrap.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden;';
    }
    const realSubmit = $('#mod_quiz-next-nav');
    const checkBtn = $('#ielts-bb-check', bottombar);
    checkBtn.addEventListener('click', () => {
      if (realSubmit) realSubmit.click();
      else form.submit();
    });

    const bbPartLabel = $('.ielts-bb-part', bottombar);
    const numsWrap = $('.ielts-bb-nav-nums', bottombar);
    const statEls = $$('.ielts-bb-stat', bottombar);
    const prevBtn = $('.ielts-prev', bottombar);
    const nextBtn = $('.ielts-next', bottombar);

    let currentPart = 1;
    let currentNum = 1;

    const PART_RANGES = {
      1: { start: 1, end: 10 },
      2: { start: 11, end: 20 },
      3: { start: 21, end: 30 },
      4: { start: 31, end: 40 }
    };

    const clearHighlights = () => {
      $$('.ielts-q-highlight', form).forEach(el => el.classList.remove('ielts-q-highlight'));
    };

    const updateBottomBar = () => {
      const range = PART_RANGES[currentPart];
      bbPartLabel.textContent = `Part ${currentPart}`;

      const nums = [];
      for (let n = range.start; n <= range.end; n++) {
        nums.push(`<span class="ielts-bb-num ${n === currentNum ? 'is-active' : ''}" data-n="${n}">${n}</span>`);
      }
      numsWrap.innerHTML = nums.join('');

      $$('.ielts-bb-num', numsWrap).forEach(el => {
        el.addEventListener('click', () => {
          const n = parseInt(el.dataset.n, 10);
          scrollToQuestionNum(n);
        });
      });

      statEls.forEach(el => {
        el.classList.toggle('is-current-part', parseInt(el.dataset.partJump, 10) === currentPart);
      });

      prevBtn.disabled = currentNum <= 1;
      nextBtn.disabled = currentNum >= 40;
    };

    const revealOnlyPart = (partNum) => {
      Object.entries(partContainerMap).forEach(([pn, blocks]) => {
        blocks.forEach(el => {
          if (parseInt(pn, 10) === partNum) {
            el.classList.remove('ielts-hidden-until-trigger');
          } else {
            el.classList.add('ielts-hidden-until-trigger');
          }
        });
      });
    };

    const scrollToQuestionNum = (n) => {
      n = Math.max(1, Math.min(40, n));
      const partNum = n <= 10 ? 1 : (n <= 20 ? 2 : (n <= 30 ? 3 : 4));
      currentPart = partNum;
      currentNum = n;

      revealOnlyPart(partNum);
      updateBottomBar();
      clearHighlights();

      const target = anchors.get(n);
      if (!target) return;

      const highlightEl = target.matches('.drop, .dropzone, input, .ielts-notes-row, .ielts-match-row')
        ? target
        : (target.closest('.drop, .dropzone, .ielts-notes-row, .ielts-match-row, p, li, tr, .qtext') || target);
      highlightEl.classList.add('ielts-q-highlight');

      const workRect = work.getBoundingClientRect();
      const targetRect = highlightEl.getBoundingClientRect();
      const scrollDelta = (targetRect.top - workRect.top) - (workRect.height / 2) + (targetRect.height / 2);
      work.scrollTo({
        top: Math.max(0, work.scrollTop + scrollDelta),
        behavior: 'smooth'
      });

      const inputToFocus = target.matches('input[type="text"]')
        ? target
        : highlightEl.querySelector('input[type="text"]');
      if (inputToFocus) {
        setTimeout(() => inputToFocus.focus({ preventScroll: true }), 280);
      }

      setTimeout(() => {
        highlightEl.classList.remove('ielts-q-highlight');
      }, 1800);
    };

    const setActiveNum = (n) => scrollToQuestionNum(n);

    statEls.forEach(el => {
      const jumpPart = parseInt(el.dataset.partJump, 10);
      const handler = () => {
        const range = PART_RANGES[jumpPart];
        scrollToQuestionNum(range.start);
      };
      el.addEventListener('click', handler);
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handler();
        }
      });
    });

    prevBtn.addEventListener('click', () => {
      if (currentNum > 1) setActiveNum(currentNum - 1);
    });
    nextBtn.addEventListener('click', () => {
      if (currentNum < 40) setActiveNum(currentNum + 1);
    });

    let scrollTimer = null;
    work.addEventListener('scroll', () => {
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const workRect = work.getBoundingClientRect();
        let closestNum = currentNum;
        let minDist = Infinity;

        anchors.forEach((el, num) => {
          if (el.offsetParent === null) return;
          const r = el.getBoundingClientRect();
          if (r.bottom < workRect.top || r.top > workRect.bottom) return;
          const dist = Math.abs(r.top - workRect.top - 60);
          if (dist < minDist) {
            minDist = dist;
            closestNum = num;
          }
        });

        const partForNum = closestNum <= 10 ? 1 : (closestNum <= 20 ? 2 : (closestNum <= 30 ? 3 : 4));
        if (partForNum !== currentPart || closestNum !== currentNum) {
          currentPart = partForNum;
          currentNum = closestNum;
          updateBottomBar();
        }
      }, 120);
    }, { passive: true });

    // ── Audio & Dialog Trigger Integration ──
    const listenBtn = $('#ielts-listen-btn', topbar);
    const statusText = $('#ielts-audio-status-text', topbar);
    const audio = new Audio(AUDIO_URL);
    audio.preload = 'auto';

    let dialogs = [];

    const applyDialogTrigger = (triggerStr) => {
      if (!triggerStr) return;
      const m = String(triggerStr).match(/part_?(\d+)/i);
      if (!m) return;
      const partNum = parseInt(m[1], 10);
      if (!PART_RANGES[partNum]) return;

      revealOnlyPart(partNum);
      currentPart = partNum;
      currentNum = PART_RANGES[partNum].start;
      updateBottomBar();
      scrollToQuestionNum(currentNum);
    };

    fetch(DIALOG_URL)
      .then(r => r.json())
      .then(data => {
        if (data && Array.isArray(data.list)) {
          dialogs = data.list.map(d => ({
            ...d,
            _from: parseTimestamp(d.from),
            _to: parseTimestamp(d.to)
          }));
        }
      })
      .catch(err => console.warn('[IELTS] Failed to load dialog JSON:', err));

    const setListenBtnState = (playing) => {
      if (playing) {
        listenBtn.classList.add('is-playing');
        listenBtn.innerHTML = `
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>
          <span>Pause</span>
        `;
        statusText.textContent = 'Audio is Playing';
      } else {
        listenBtn.classList.remove('is-playing');
        listenBtn.innerHTML = `
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          <span>Listen</span>
        `;
        statusText.textContent = audio.currentTime > 0 ? 'Audio paused' : 'Audio stopped';
      }
    };

    listenBtn.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().catch(err => console.warn('[IELTS] Audio play failed:', err));
      } else {
        audio.pause();
      }
    });

    audio.addEventListener('play', () => setListenBtnState(true));
    audio.addEventListener('pause', () => setListenBtnState(false));
    audio.addEventListener('ended', () => {
      setListenBtnState(false);
      statusText.textContent = 'Audio finished';
    });

    audio.addEventListener('timeupdate', () => {
      if (!dialogs.length) return;
      const t = audio.currentTime;
      for (const d of dialogs) {
        if (t >= d._from && t <= d._to) {
          const trig = d.custom && d.custom.trigger;
          if (trig && trig !== audio.dataset.lastTrigger) {
            audio.dataset.lastTrigger = trig;
            applyDialogTrigger(trig);
          }
          break;
        }
      }
      const inAny = dialogs.some(d => t >= d._from && t <= d._to);
      if (!inAny) delete audio.dataset.lastTrigger;
    });

    updateBottomBar();
    return true;
  };

  const onReady = (fn) => {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  };

  onReady(() => {
    let tries = 0;
    const tick = () => {
      tries++;
      if (init()) return;
      if (tries < 80) setTimeout(tick, 250);
    };
    tick();
  });
})();



console.log(`ielts_academic_listening_mock`);
(() => {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  let AUDIO_URL  = 'https://1mn-io.github.io/mnio-blocks/l/ielts_academic_listening_mock/sample/listen_test.wav';
  let DIALOG_URL = 'https://1mn-io.github.io/mnio-blocks/l/ielts_academic_listening_mock/sample/listen_test_dialog.json';


  try {
    let _d = JSON.parse(document.querySelector("[data-mnio]").getAttribute("data-mnio"));
    AUDIO_URL = _d[`audio_url`].replace(`brokenfile.php#/`, `draftfile.php/`);
    DIALOG_URL = _d[`audio_text`].replace(`brokenfile.php#/`, `draftfile.php/`);
  } catch (err) {
    console.error(err);
    return;
  }


  const CSS = `
    :root{
      --ip-brand:#0b6670;
      --ip-ink:#131a2b;
      --ip-ink-soft:#5b6470;
      --ip-line:#d9dde3;
      --ip-red:#e31837;
      --ip-bar-h:56px;
      --ip-footer-h:56px;
      --ip-panel:#f1f4f2;
      --gap-w:160px;
      --gap-h:30px;
    }

    html, body.ielts-mock{
      width:100vw !important;
      height:100vh !important;
      max-width:100vw !important;
      max-height:100vh !important;
      margin:0 !important;
      padding:0 !important;
      overflow:hidden !important;
      background:#fff !important;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif !important;
    }

    /* Hide Moodle outer chrome safely */
    body.ielts-mock .ls-topbar,
    body.ielts-mock .ls-nav-focusbar,
    body.ielts-mock #theme_boost-drawers-courseindex,
    body.ielts-mock #theme_boost-drawers-blocks,
    body.ielts-mock .secondary-navigation,
    body.ielts-mock #page-header,
    body.ielts-mock .ls-blocks,
    body.ielts-mock .ls-editswitch,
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
    body.ielts-mock .toast-wrapper{
      display:none !important;
    }

    /* Hide original Moodle question meta info */
    body.ielts-mock #responseform .que > .info,
    body.ielts-mock #responseform .que .editquestion,
    body.ielts-mock #responseform .que .questionflag,
    body.ielts-mock #responseform .submitbtns{
      display:none !important;
    }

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
      background:#fff !important;
    }

    .ielts-shell{
      width:100%;
      height:100vh;
      max-height:100vh;
      display:flex;
      flex-direction:column;
      padding-bottom:var(--ip-footer-h);
      box-sizing:border-box;
      background:#fff;
      position:relative;
      overflow:hidden;
    }

    /* Top Bar */
    .ielts-topbar{
      position:sticky;
      top:0;
      z-index:40;
      height:var(--ip-bar-h);
      width:100%;
      display:flex;
      align-items:center;
      gap:16px;
      background:#fff;
      border-bottom:1px solid var(--ip-line);
      padding:0 20px;
      box-sizing:border-box;
      flex:0 0 auto;
    }
    .ielts-topbar .ielts-logo{
      font-weight:900;
      font-size:24px;
      color:var(--ip-red);
      line-height:1;
      letter-spacing:.5px;
    }
    .ielts-topbar .ielts-tid-wrap{
      display:flex;
      flex-direction:column;
      justify-content:center;
      gap:1px;
    }
    .ielts-topbar .ielts-tid{
      font-size:13px;
      font-weight:700;
      color:var(--ip-ink);
      line-height:1.2;
    }
    .ielts-topbar .ielts-audio{
      font-size:11px;
      color:var(--ip-ink-soft);
      display:flex;
      align-items:center;
      gap:4px;
      line-height:1.2;
    }
    .ielts-topbar .ielts-spacer{ flex:1; }
    .ielts-topbar .ielts-icgroup{
      display:flex;
      align-items:center;
      gap:18px;
    }
    .ielts-topbar .ielts-icbtn{
      background:none;
      border:0;
      padding:4px;
      cursor:pointer;
      display:inline-flex;
      align-items:center;
      justify-content:center;
      color:var(--ip-ink);
      border-radius:4px;
    }
    .ielts-topbar .ielts-icbtn:hover{ background:#f1f2f4; }
    .ielts-topbar .ielts-ic{ width:20px; height:20px; }

    /* Main Scrolling Content Area */
    .ielts-work{
      flex:1 1 auto;
      width:100%;
      min-height:0;
      overflow-y:auto;
      overflow-x:hidden;
      box-sizing:border-box;
      padding:20px 28px 120px;
      background:#fff;
      scroll-behavior:smooth;
    }

    .ielts-content-inner{
      max-width: 980px;
      margin: 0 auto;
      width: 100%;
    }

    /* Part Banner / Grey Rubric Box */
    .ielts-part-banner{
      background: var(--ip-panel);
      border: 1px solid #d5ddd7;
      border-radius: 4px;
      padding: 14px 18px;
      margin-bottom: 20px;
      color: var(--ip-ink);
    }

    /* Hide parts by default until triggered by audio/dialog */
    .ielts-hidden-until-trigger{
      display: none !important;
    }

    /* Question Blocks */
    body.ielts-mock #responseform .que{
      margin: 0 0 32px 0 !important;
      padding: 0 !important;
      border: 0 !important;
      background: transparent !important;
      width: 100% !important;
      max-width: 100% !important;
    }

    body.ielts-mock #responseform .que .content,
    body.ielts-mock #responseform .que .formulation{
      margin: 0 !important;
      padding: 0 !important;
      border: 0 !important;
      width: 100% !important;
      max-width: 100% !important;
    }

    body.ielts-mock #responseform .qtext h4,
    body.ielts-mock #responseform .qtext h5,
    body.ielts-mock #responseform .qtext h6,
    body.ielts-mock #responseform .question-rubric h4,
    body.ielts-mock #responseform .question-rubric h5,
    body.ielts-mock #responseform .question-rubric h6{
      font-size: 14px;
      font-weight: 700;
      color: #000;
      margin: 8px 0 6px 0;
      line-height: 1.45;
    }

    body.ielts-mock #responseform .qtext p,
    body.ielts-mock #responseform .question-rubric p,
    body.ielts-mock #responseform .qtext div,
    body.ielts-mock #responseform .question-rubric div{
      font-size: 14px;
      line-height: 1.55;
      color: #111;
    }

    /* =========================================================
       PART 1 NOTES LAYOUT (QTIAssessmentItem 2-column pairing)
       ========================================================= */
    body.ielts-mock #responseform .QTIAssessmentItem__QTIAssessmentItemWrapper___gZJ1b{
      margin-top: 10px;
      font-size: 14px;
      color: #111;
    }
    .ielts-notes-table{
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-top: 10px;
    }
    .ielts-notes-row{
      display: grid;
      grid-template-columns: 150px 1fr;
      align-items: center;
      gap: 12px;
      min-height: 32px;
      line-height: 1.6;
    }
    .ielts-notes-row .notes-label{
      font-weight: 500;
      color: #111;
    }
    .ielts-notes-row .notes-detail{
      color: #111;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 4px;
    }
    .ielts-notes-row .notes-detail.empty-detail{
      display: none;
    }

    /* Text inputs (Part 1 notes, Part 4 table/notes) */
    body.ielts-mock #responseform input[type="text"]{
      border: 1px solid #444 !important;
      border-radius: 4px !important;
      padding: 2px 8px !important;
      font-size: 14px !important;
      background: #fff !important;
      color: #000 !important;
      text-align: center !important;
      height: var(--gap-h) !important;
      line-height: 26px !important;
      margin: 0 4px !important;
      box-shadow: none !important;
      outline: none !important;
      display: inline-block !important;
      vertical-align: middle !important;
      transition: box-shadow .2s, border-color .2s;
    }
    body.ielts-mock #responseform input[type="text"]:focus{
      border-color: #007bff !important;
      box-shadow: 0 0 0 2px rgba(0,123,255,0.2) !important;
    }
    body.ielts-mock #responseform input[type="text"].ielts-q-highlight{
      border-color: #0b6670 !important;
      box-shadow: 0 0 0 3px rgba(11,102,112,0.28) !important;
    }

    /* =========================================================
       DRAG & DROP MATCHING (Part 2, Part 3)
       ========================================================= */
    body.ielts-mock .draghome.user-select-none{
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      border: 1px solid #333 !important;
      border-radius: 4px !important;
      background: #fff !important;
      padding: 0 10px !important;
      margin: 4px 8px 4px 0 !important;
      font-size: 13px !important;
      color: #111 !important;
      cursor: grab !important;
      height: var(--gap-h) !important;
      line-height: 28px !important;
      box-sizing: border-box !important;
      box-shadow: 0 1px 2px rgba(0,0,0,0.06) !important;
      white-space: nowrap !important;
    }

    body.ielts-mock .draghome.dragplaceholder{
      visibility: hidden !important;
      pointer-events: none !important;
      opacity: 0 !important;
      margin: 0 !important;
      padding: 0 !important;
      border: 0 !important;
    }

    body.ielts-mock .drop,
    body.ielts-mock .dropzone{
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      border: 1px solid #333 !important;
      border-radius: 4px !important;
      background: #fff !important;
      height: var(--gap-h) !important;
      min-height: var(--gap-h) !important;
      line-height: 28px !important;
      padding: 0 4px !important;
      vertical-align: middle !important;
      box-sizing: border-box !important;
      color: #111 !important;
      font-size: 13px !important;
      margin: 2px 4px !important;
      overflow: hidden !important;
      position: relative !important;
      transition: box-shadow .2s, border-color .2s;
    }

    body.ielts-mock .drop > .draghome.user-select-none,
    body.ielts-mock .dropzone > .draghome.user-select-none{
      position: static !important;
      top: auto !important;
      left: auto !important;
      transform: none !important;
      margin: 0 !important;
      box-shadow: none !important;
      border: 0 !important;
      border-radius: 0 !important;
      background: transparent !important;
      height: 100% !important;
      width: 100% !important;
      min-width: 0 !important;
      line-height: 28px !important;
      padding: 0 4px !important;
      white-space: nowrap !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
    }

    body.ielts-mock .drop .dragplaceholder,
    body.ielts-mock .dropzone .dragplaceholder{
      display: none !important;
    }

    body.ielts-mock .drop.ielts-q-highlight,
    body.ielts-mock .dropzone.ielts-q-highlight,
    body.ielts-mock .que.ielts-q-highlight,
    body.ielts-mock .ielts-match-row.ielts-q-highlight,
    body.ielts-mock .ielts-notes-row.ielts-q-highlight{
      box-shadow: 0 0 0 3px rgba(11,102,112,0.35) !important;
      border-color: #0b6670 !important;
      border-radius: 4px;
    }

    /* PART 2 STAFF RESPONSIBILITIES CLEAN ALIGNED GRID */
    .ielts-match-row{
      display: flex !important;
      align-items: center !important;
      gap: 16px !important;
      margin: 12px 0 !important;
      line-height: 1.5 !important;
      min-height: 32px !important;
      padding: 4px 6px;
      border-radius: 4px;
      transition: background .2s;
    }
    .ielts-match-person{
      width: 170px;
      flex: 0 0 170px;
      font-size: 14px;
      color: #111;
      white-space: nowrap;
    }
    .ielts-match-slot{
      display: flex;
      align-items: center;
      flex: 1 1 auto;
    }
    .ielts-match-slot .drop{
      width: var(--gap-w) !important;
      min-width: var(--gap-w) !important;
      max-width: var(--gap-w) !important;
      margin: 0 !important;
      justify-content: center !important;
    }

    /* Map / Flowchart drag-drop backgrounds */
    body.ielts-mock .ddarea{
      position: relative;
      margin: 14px 0;
    }
    body.ielts-mock .droparea{
      position: relative;
      display: inline-block;
      max-width: 100%;
    }
    body.ielts-mock .dropbackground{
      max-width: 100%;
      height: auto;
      display: block;
      border: 1px solid #e2e5e9;
      border-radius: 4px;
    }
    body.ielts-mock .dropzones{
      position: absolute;
      inset: 0;
    }
    body.ielts-mock .dropzones .dropzone{
      position: absolute !important;
      margin: 0 !important;
      height: var(--gap-h) !important;
      min-height: var(--gap-h) !important;
      padding: 0 4px !important;
      background: rgba(255,255,255,0.92) !important;
    }
    body.ielts-mock .draghomes{
      margin-top: 14px;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding: 10px;
      border-top: 1px dashed #d9dde3;
      background: #fafafa;
      border-radius: 4px;
    }

    /* Radio buttons (Part 4 Q31-32) */
    body.ielts-mock #responseform fieldset.ablock{
      border: 0 !important;
      padding: 0 !important;
      margin: 8px 0 20px 0 !important;
      width: 100% !important;
    }
    body.ielts-mock #responseform fieldset.ablock .answer{
      display: flex !important;
      flex-direction: column !important;
      gap: 8px !important;
    }
    body.ielts-mock #responseform fieldset.ablock .r0,
    body.ielts-mock #responseform fieldset.ablock .r1{
      display: flex !important;
      align-items: center !important;
      gap: 8px !important;
      margin: 0 !important;
      padding: 4px 0 !important;
      background: transparent !important;
      border: 0 !important;
    }
    body.ielts-mock #responseform fieldset.ablock input[type="radio"]{
      margin: 0 !important;
      width: 16px !important;
      height: 16px !important;
      accent-color: #0b6670;
    }
    body.ielts-mock #responseform fieldset.ablock p{
      margin: 0 !important;
      font-size: 14px !important;
    }
    body.ielts-mock #responseform .qtype_multichoice_clearchoice{
      display: none !important;
    }

    /* Bottom Bar */
    .ielts-bottombar{
      position:fixed;
      left:0;
      right:0;
      bottom:0;
      z-index:40;
      height:var(--ip-footer-h);
      width:100vw;
      display:flex;
      align-items:center;
      gap:16px;
      background:#fff;
      border-top:1px solid var(--ip-line);
      padding:0 20px;
      box-sizing:border-box;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    }
    .ielts-bottombar .ielts-bb-part{
      font-size:14px;
      font-weight:700;
      color:#000;
    }
    .ielts-bottombar .ielts-bb-nav-nums{
      display:flex;
      align-items:center;
      gap:6px;
      margin-left:8px;
    }
    .ielts-bottombar .ielts-bb-num{
      display:inline-flex;
      align-items:center;
      justify-content:center;
      width:24px;
      height:24px;
      font-size:13px;
      color:#333;
      border-radius:4px;
      cursor:pointer;
      border:2px solid transparent;
    }
    .ielts-bottombar .ielts-bb-num:hover{
      background:#f1f4f2;
    }
    .ielts-bottombar .ielts-bb-num.is-active{
      border-color:#0b6670;
      color:#0b6670;
      font-weight:700;
    }
    .ielts-bottombar .ielts-bb-part-stats{
      margin-left:auto;
      display:flex;
      align-items:center;
      gap:24px;
      font-size:13px;
      color:#555;
    }
    .ielts-bottombar .ielts-bb-stat{
      cursor:pointer;
      padding:4px 8px;
      border-radius:4px;
      border:2px solid transparent;
      user-select:none;
      transition:background .15s, border-color .15s, color .15s;
    }
    .ielts-bottombar .ielts-bb-stat:hover{
      background:#f1f4f2;
      color:#111;
    }
    .ielts-bottombar .ielts-bb-stat.is-current-part{
      border-color:#0b6670;
      color:#0b6670;
      font-weight:700;
    }
    .ielts-bottombar .ielts-bb-stat b{
      color:#888;
      font-weight:400;
      margin-left:4px;
    }
    .ielts-bottombar .ielts-bb-actions{
      display:flex;
      align-items:center;
      gap:8px;
      margin-left:16px;
    }
    .ielts-bottombar .ielts-bb-btn{
      width:38px;
      height:36px;
      display:inline-flex;
      align-items:center;
      justify-content:center;
      border:1px solid var(--ip-line);
      background:#f1f2f4;
      color:#1f2328;
      font-size:18px;
      font-weight:700;
      cursor:pointer;
      border-radius:4px;
    }
    .ielts-bottombar .ielts-bb-btn.is-primary{
      background:#0a0a0a;
      color:#fff;
      border-color:#0a0a0a;
    }
    .ielts-bottombar .ielts-bb-btn:disabled{
      opacity:.35;
      cursor:default;
    }
    .ielts-bottombar .ielts-bb-check{
      width:44px;
      height:44px;
      display:inline-flex;
      align-items:center;
      justify-content:center;
      background:#e9eaec;
      color:#6b7280;
      border:0;
      cursor:pointer;
      border-radius:4px;
      font-size:20px;
      font-weight:800;
      margin-left:8px;
    }
    .ielts-bottombar .ielts-bb-check.is-ready{
      background:#0a0a0a;
      color:#fff;
    }

    /* =========================================================
       IELTS AUDIO START OVERLAY (Matches Reference UI)
       ========================================================= */
    .ielts-audio-overlay{
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(18, 20, 23, 0.72);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 24px;
      box-sizing: border-box;
      color: #fff;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      transition: opacity .2s ease;
    }
    .ielts-audio-overlay.is-hidden{
      display: none !important;
    }
    .ielts-audio-overlay .overlay-headphones{
      width: 82px;
      height: 82px;
      margin-bottom: 28px;
      color: #fff;
    }
    .ielts-audio-overlay .overlay-desc{
      max-width: 680px;
      font-size: 15px;
      line-height: 1.6;
      font-weight: 400;
      color: #f3f4f6;
      margin: 0 0 22px 0;
    }
    .ielts-audio-overlay .overlay-continue{
      font-size: 15px;
      font-weight: 400;
      color: #f3f4f6;
      margin: 0 0 18px 0;
    }
    .ielts-audio-overlay .overlay-play-btn{
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      min-width: 112px;
      height: 44px;
      padding: 0 20px;
      background: #0a0a0a;
      color: #fff;
      border: 1px solid #2b2f36;
      border-radius: 4px;
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 4px 14px rgba(0,0,0,0.35);
      transition: background .15s, transform .1s;
    }
    .ielts-audio-overlay .overlay-play-btn:hover{
      background: #1a1d21;
    }
    .ielts-audio-overlay .overlay-play-btn:active{
      transform: scale(0.98);
    }
    .ielts-audio-overlay .overlay-play-btn svg{
      width: 18px;
      height: 18px;
      fill: currentColor;
    }
  `;

  const style = document.createElement('style');
  style.id = 'ielts-listening-mock-css';
  style.textContent = CSS;
  document.head.appendChild(style);

  const parseTimestamp = (ts) => {
    if (!ts) return 0;
    const parts = String(ts).split(':').map(Number);
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    return Number(ts) || 0;
  };

  const formatPart1Notes = (q1) => {
    if (!q1) return;
    const wrapper = q1.querySelector('.QTIAssessmentItem__QTIAssessmentItemWrapper___gZJ1b');
    if (!wrapper) return;

    const containers = Array.from(wrapper.children).filter(el => el.classList.contains('container'));
    const table = document.createElement('div');
    table.className = 'ielts-notes-table';

    let i = 0;
    while (i < containers.length) {
      const left = containers[i];
      const right = containers[i + 1];
      const leftText = left ? left.textContent.replace(/\u00a0/g, ' ').trim() : '';
      const rightText = right ? right.textContent.replace(/\u00a0/g, ' ').trim() : '';

      if (leftText && !left.querySelector('input') && right && !rightText && !right.querySelector('input')) {
        i += 2;
        continue;
      }

      const row = document.createElement('div');
      row.className = 'ielts-notes-row';

      if (leftText) {
        const labelEl = document.createElement('div');
        labelEl.className = 'notes-label';
        labelEl.innerHTML = left.innerHTML;
        row.appendChild(labelEl);

        const detailEl = document.createElement('div');
        detailEl.className = 'notes-detail';
        if (right && rightText) {
          detailEl.innerHTML = right.innerHTML;
          row.appendChild(detailEl);
          i += 2;
        } else {
          detailEl.classList.add('empty-detail');
          row.appendChild(detailEl);
          i += 1;
        }
        table.appendChild(row);
      } else if (rightText) {
        const labelEl = document.createElement('div');
        labelEl.className = 'notes-label';
        row.appendChild(labelEl);

        const detailEl = document.createElement('div');
        detailEl.className = 'notes-detail';
        detailEl.innerHTML = right.innerHTML;
        row.appendChild(detailEl);
        table.appendChild(row);
        i += 2;
      } else {
        i += 2;
      }
    }

    if (table.children.length) {
      wrapper.innerHTML = '';
      wrapper.appendChild(table);
    }
  };

  const formatPart2Rows = (q2) => {
    if (!q2) return;
    const paras = $$('.listeningMatching1 p', q2);
    paras.forEach(p => {
      if (!p.querySelector('.drop')) return;
      const html = p.innerHTML;
      const personMatch = html.match(/^(.*?\(\s*(?:<span[^>]*>)?\s*\d+\s*\)?)\s*(<span class="place)/i)
        || html.match(/^([^<]*?\(\d+\)\s*)\s*(.*)$/);
      if (personMatch && personMatch[2] && personMatch[2].includes('place')) {
        const personText = personMatch[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
        const restHtml = personMatch[2];
        p.innerHTML = '';
        p.classList.add('ielts-match-row');

        const personEl = document.createElement('span');
        personEl.className = 'ielts-match-person';
        personEl.textContent = personText;

        const slotEl = document.createElement('span');
        slotEl.className = 'ielts-match-slot';
        slotEl.innerHTML = restHtml;

        p.appendChild(personEl);
        p.appendChild(slotEl);
      }
    });
  };

  const detectPartOfQue = (que, idx) => {
    const txt = (que.textContent || '');
    const headings = $$('h4, h5, h6', que).map(h => (h.textContent || '').trim());
    for (const h of headings) {
      const rangeM = h.match(/(\d+)\s*[–-]\s*(\d+)/);
      if (rangeM) {
        const start = Number(rangeM[1]);
        return start <= 10 ? 1 : (start <= 20 ? 2 : (start <= 30 ? 3 : 4));
      }
      const singleM = h.match(/Questions?\s+(\d+)/i);
      if (singleM) {
        const n = Number(singleM[1]);
        return n <= 10 ? 1 : (n <= 20 ? 2 : (n <= 30 ? 3 : 4));
      }
    }
    if (/Part\s+([1-4])/i.test(txt)) {
      const m = txt.match(/Part\s+([1-4])/i);
      if (m) return Number(m[1]);
    }
    if (idx === 0) return 1;
    if (idx === 1 || idx === 2) return 2;
    if (idx === 3 || idx === 4) return 3;
    return 4;
  };

  const init = () => {
    const form = $('#responseform');
    if (!form) return false;

    document.body.classList.add('ielts-mock');
    form.classList.add('ielts-form');

    const forceFullWidth = () => {
      let el = form;
      while (el && el !== document.documentElement) {
        el.style.setProperty('width', '100vw', 'important');
        el.style.setProperty('max-width', '100vw', 'important');
        el.style.setProperty('margin', '0', 'important');
        el.style.setProperty('padding', '0', 'important');
        el.style.setProperty('box-sizing', 'border-box', 'important');
        el = el.parentElement;
      }

      document.querySelectorAll('body > *').forEach(child => {
        if (child === form || child.contains(form)) return;
        if (['SCRIPT','STYLE','LINK','META'].includes(child.tagName)) return;
        child.style.setProperty('display', 'none', 'important');
      });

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
    };

    const shell = document.createElement('div');
    shell.className = 'ielts-shell';

    const topbar = document.createElement('div');
    topbar.className = 'ielts-topbar';
    topbar.innerHTML = `
      <span class="ielts-logo">IELTS</span>
      <div class="ielts-tid-wrap">
        <span class="ielts-tid">Test taker ID</span>
        <span class="ielts-audio" id="ielts-audio-status">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>
          <span id="ielts-audio-status-text">Audio stopped</span>
        </span>
      </div>
      <span class="ielts-spacer"></span>
      <span class="ielts-icgroup">
        <button type="button" class="ielts-icbtn" disabled aria-label="Network">
          <svg class="ielts-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"></path><path d="M1.42 9a16 16 0 0 1 21.16 0"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12.01" y2="20"></line></svg>
        </button>
        <button type="button" class="ielts-icbtn" disabled aria-label="Notifications">
          <svg class="ielts-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
        </button>
        <button type="button" class="ielts-icbtn" disabled aria-label="Menu">
          <svg class="ielts-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </button>
        <button type="button" class="ielts-icbtn" disabled aria-label="Notes">
          <svg class="ielts-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
        </button>
      </span>
    `;

    const work = document.createElement('div');
    work.className = 'ielts-work';

    const contentInner = document.createElement('div');
    contentInner.className = 'ielts-content-inner';

    const questions = $$('.que', form);
    questions.forEach(q => {
      contentInner.appendChild(q);
    });

    const q1 = questions[0];
    formatPart1Notes(q1);

    if (q1) {
      const q1Rubric = q1.querySelector('.question-rubric');
      if (q1Rubric) {
        q1Rubric.classList.add('ielts-part-banner');
        const h4 = q1.querySelector('h4.autolink');
        const pInstr = q1.querySelector('p[id^="sectionRubricInstructions"]');
        if (h4) {
          h4.style.fontSize = '14px';
          h4.style.fontWeight = '700';
          h4.style.margin = '0 0 4px 0';
          q1Rubric.insertBefore(h4, q1Rubric.firstChild);
        }
        if (pInstr) {
          pInstr.style.fontSize = '14px';
          pInstr.style.margin = '0 0 12px 0';
          if (h4) h4.after(pInstr);
          else q1Rubric.insertBefore(pInstr, q1Rubric.firstChild);
        }
      }
    }

    const q2 = questions[1];
    formatPart2Rows(q2);

    const prefixMatch = form.querySelector('input[name^="q"]')?.name.match(/^(q\d+):/);
    const PREFIX = prefixMatch ? prefixMatch[1] + ':' : 'q42:';

    const anchors = new Map();

    const bindAnchor = (n, el) => {
      if (!el || n < 1 || n > 40) return;
      if (!anchors.has(n)) anchors.set(n, el);
    };

    for (let n = 1; n <= 10; n++) {
      const inp = form.querySelector(`input[name="${PREFIX}1_sub${n}_answer"]`)
        || form.querySelector(`input[name$="_sub${n}_answer"]`);
      if (inp) {
        bindAnchor(n, inp.closest('.ielts-notes-row') || inp.parentElement || inp);
      }
    }

    if (q2) {
      const drops = $$('.drop, .dropzone', q2);
      drops.forEach((d, idx) => {
        if (idx < 5) bindAnchor(11 + idx, d.closest('.ielts-match-row') || d);
      });
    }

    const q3 = questions[2];
    if (q3) {
      const mapZones = $$('.dropzone', q3);
      mapZones.forEach((z, idx) => {
        const numTxt = (z.querySelector('.accesshide')?.textContent || '').trim();
        const parsed = parseInt(numTxt, 10);
        const qNum = (parsed >= 16 && parsed <= 20) ? parsed : (16 + idx);
        bindAnchor(qNum, z);
      });
    }

    const q4 = questions[3];
    if (q4) {
      const drops = $$('.drop, .dropzone', q4);
      drops.forEach((d, idx) => {
        bindAnchor(21 + idx, d.closest('p, li, tr') || d);
      });
    }

    const q5 = questions[4];
    if (q5) {
      const mapZones = $$('.dropzone', q5);
      mapZones.forEach((z, idx) => {
        const numTxt = (z.querySelector('.accesshide')?.textContent || '').trim();
        const parsed = parseInt(numTxt, 10);
        const qNum = (parsed >= 26 && parsed <= 30) ? parsed : (26 + idx);
        bindAnchor(qNum, z);
      });
    }

    if (q4 && questions[4] && questions[5]) {
      const mcQues = questions.filter(q => q.classList.contains('multichoice'));
      mcQues.forEach((q, idx) => {
        const qNum = 31 + idx;
        const prompt = q.querySelector('.qtext p') || q.querySelector('.qtext') || q;
        bindAnchor(qNum, prompt.closest('div') || prompt);
      });

      const q8 = form.querySelector('.que.multianswer .subquestion input[name*="8_sub"]')?.closest('.que')
        || questions.find(q => q.className.includes('multianswer'));
      if (q8) {
        const inps = $$('input[type="text"]', q8);
        inps.forEach((inp, idx) => {
          bindAnchor(33 + idx, inp.closest('td, li, p') || inp);
        });
      }

      const q9 = form.querySelector('.que.multianswer .subquestion input[name*="9_sub"]')?.closest('.que')
        || questions[questions.length - 1];
      if (q9) {
        const inps = $$('input[type="text"]', q9);
        inps.forEach((inp, idx) => {
          bindAnchor(38 + idx, inp.closest('li, p, pre') || inp);
        });
      }
    }

    for (let n = 1; n <= 40; n++) {
      if (!anchors.has(n)) {
        const part = n <= 10 ? 0 : (n <= 20 ? 1 : (n <= 30 ? 2 : (n <= 35 ? 3 : 4)));
        if (questions[part]) anchors.set(n, questions[part]);
      }
    }

    // Exact Part-to-Question Block Mapping
    const partContainerMap = { 1: [], 2: [], 3: [], 4: [] };

    questions.forEach((que, idx) => {
      let part = detectPartOfQue(que, idx);
      const numsInside = [];
      anchors.forEach((el, num) => {
        if (que.contains(el)) numsInside.push(num);
      });
      if (numsInside.length) {
        const minNum = Math.min(...numsInside);
        part = minNum <= 10 ? 1 : (minNum <= 20 ? 2 : (minNum <= 30 ? 3 : 4));
      }
      partContainerMap[part].push(que);
    });

    // By default: hide all parts until triggered by audio/dialog
    Object.values(partContainerMap).flat().forEach(el => {
      if (el) el.classList.add('ielts-hidden-until-trigger');
    });

    work.appendChild(contentInner);

    const bottombar = document.createElement('div');
    bottombar.className = 'ielts-bottombar';
    bottombar.innerHTML = `
      <span class="ielts-bb-part">Part 1</span>
      <div class="ielts-bb-nav-nums">
        ${[1,2,3,4,5,6,7,8,9,10].map(n => `<span class="ielts-bb-num ${n===1?'is-active':''}" data-n="${n}">${n}</span>`).join('')}
      </div>
      <div class="ielts-bb-part-stats">
        <span class="ielts-bb-stat" data-part-jump="2" role="button" tabindex="0">Part 2 <b>0 of 10</b></span>
        <span class="ielts-bb-stat" data-part-jump="3" role="button" tabindex="0">Part 3 <b>0 of 10</b></span>
        <span class="ielts-bb-stat" data-part-jump="4" role="button" tabindex="0">Part 4 <b>0 of 10</b></span>
      </div>
      <div class="ielts-bb-actions">
        <button type="button" class="ielts-bb-btn ielts-prev" aria-label="Previous" disabled>&#8592;</button>
        <button type="button" class="ielts-bb-btn is-primary ielts-next" aria-label="Next">&#8594;</button>
        <button type="button" class="ielts-bb-check" id="ielts-bb-check" aria-label="Submit" title="Submit">&#10003;</button>
      </div>
    `;

    shell.appendChild(topbar);
    shell.appendChild(work);
    shell.appendChild(bottombar);

    form.insertBefore(shell, form.firstChild);
    forceFullWidth();

    const submitWrap = $('.submitbtns', form);
    if (submitWrap) {
      submitWrap.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden;';
    }
    const realSubmit = $('#mod_quiz-next-nav');
    const checkBtn = $('#ielts-bb-check', bottombar);
    checkBtn.addEventListener('click', () => {
      if (realSubmit) realSubmit.click();
      else form.submit();
    });

    const bbPartLabel = $('.ielts-bb-part', bottombar);
    const numsWrap = $('.ielts-bb-nav-nums', bottombar);
    const statEls = $$('.ielts-bb-stat', bottombar);
    const prevBtn = $('.ielts-prev', bottombar);
    const nextBtn = $('.ielts-next', bottombar);

    let currentPart = 1;
    let currentNum = 1;

    const PART_RANGES = {
      1: { start: 1, end: 10 },
      2: { start: 11, end: 20 },
      3: { start: 21, end: 30 },
      4: { start: 31, end: 40 }
    };

    const clearHighlights = () => {
      $$('.ielts-q-highlight', form).forEach(el => el.classList.remove('ielts-q-highlight'));
    };

    const updateBottomBar = () => {
      const range = PART_RANGES[currentPart];
      bbPartLabel.textContent = `Part ${currentPart}`;

      const nums = [];
      for (let n = range.start; n <= range.end; n++) {
        nums.push(`<span class="ielts-bb-num ${n === currentNum ? 'is-active' : ''}" data-n="${n}">${n}</span>`);
      }
      numsWrap.innerHTML = nums.join('');

      $$('.ielts-bb-num', numsWrap).forEach(el => {
        el.addEventListener('click', () => {
          const n = parseInt(el.dataset.n, 10);
          scrollToQuestionNum(n);
        });
      });

      statEls.forEach(el => {
        el.classList.toggle('is-current-part', parseInt(el.dataset.partJump, 10) === currentPart);
      });

      prevBtn.disabled = currentNum <= 1;
      nextBtn.disabled = currentNum >= 40;
    };

    const revealOnlyPart = (partNum) => {
      Object.entries(partContainerMap).forEach(([pn, blocks]) => {
        blocks.forEach(el => {
          if (parseInt(pn, 10) === partNum) {
            el.classList.remove('ielts-hidden-until-trigger');
          } else {
            el.classList.add('ielts-hidden-until-trigger');
          }
        });
      });
    };

    const scrollToQuestionNum = (n) => {
      n = Math.max(1, Math.min(40, n));
      const partNum = n <= 10 ? 1 : (n <= 20 ? 2 : (n <= 30 ? 3 : 4));
      currentPart = partNum;
      currentNum = n;

      revealOnlyPart(partNum);
      updateBottomBar();
      clearHighlights();

      const target = anchors.get(n);
      if (!target) return;

      const highlightEl = target.matches('.drop, .dropzone, input, .ielts-notes-row, .ielts-match-row')
        ? target
        : (target.closest('.drop, .dropzone, .ielts-notes-row, .ielts-match-row, p, li, tr, .qtext') || target);
      highlightEl.classList.add('ielts-q-highlight');

      const workRect = work.getBoundingClientRect();
      const targetRect = highlightEl.getBoundingClientRect();
      const scrollDelta = (targetRect.top - workRect.top) - (workRect.height / 2) + (targetRect.height / 2);
      work.scrollTo({
        top: Math.max(0, work.scrollTop + scrollDelta),
        behavior: 'smooth'
      });

      const inputToFocus = target.matches('input[type="text"]')
        ? target
        : highlightEl.querySelector('input[type="text"]');
      if (inputToFocus) {
        setTimeout(() => inputToFocus.focus({ preventScroll: true }), 280);
      }

      setTimeout(() => {
        highlightEl.classList.remove('ielts-q-highlight');
      }, 1800);
    };

    const setActiveNum = (n) => scrollToQuestionNum(n);

    statEls.forEach(el => {
      const jumpPart = parseInt(el.dataset.partJump, 10);
      const handler = () => {
        const range = PART_RANGES[jumpPart];
        scrollToQuestionNum(range.start);
      };
      el.addEventListener('click', handler);
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handler();
        }
      });
    });

    prevBtn.addEventListener('click', () => {
      if (currentNum > 1) setActiveNum(currentNum - 1);
    });
    nextBtn.addEventListener('click', () => {
      if (currentNum < 40) setActiveNum(currentNum + 1);
    });

    let scrollTimer = null;
    work.addEventListener('scroll', () => {
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const workRect = work.getBoundingClientRect();
        let closestNum = currentNum;
        let minDist = Infinity;

        anchors.forEach((el, num) => {
          if (el.offsetParent === null) return;
          const r = el.getBoundingClientRect();
          if (r.bottom < workRect.top || r.top > workRect.bottom) return;
          const dist = Math.abs(r.top - workRect.top - 60);
          if (dist < minDist) {
            minDist = dist;
            closestNum = num;
          }
        });

        const partForNum = closestNum <= 10 ? 1 : (closestNum <= 20 ? 2 : (closestNum <= 30 ? 3 : 4));
        if (partForNum !== currentPart || closestNum !== currentNum) {
          currentPart = partForNum;
          currentNum = closestNum;
          updateBottomBar();
        }
      }, 120);
    }, { passive: true });

    // ── Audio & Dialog Trigger Integration + IELTS Start Overlay ──
    const statusText = $('#ielts-audio-status-text', topbar);
    const audio = new Audio(AUDIO_URL);
    audio.preload = 'auto';

    // Build the IELTS Start Overlay (matches attached ref)
    const overlay = document.createElement('div');
    overlay.className = 'ielts-audio-overlay';
    overlay.id = 'ielts-audio-overlay';
    overlay.innerHTML = `
      <svg class="overlay-headphones" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
        <path d="M32 8C19.85 8 10 17.85 10 30v14c0 4.42 3.58 8 8 8h4c1.66 0 3-1.34 3-3V33c0-1.66-1.34-3-3-3h-6v-1c0-8.84 7.16-16 16-16s16 7.16 16 16v1h-6c-1.66 0-3 1.34-3 3v16c0 1.66 1.34 3 3 3h4c4.42 0 8-3.58 8-8V30C54 17.85 44.15 8 32 8z"/>
      </svg>
      <p class="overlay-desc">You will be listening to an audio clip during this test. You will not be permitted to pause or rewind the audio while answering the questions.</p>
      <p class="overlay-continue">To continue, click Play.</p>
      <button type="button" class="overlay-play-btn" id="ielts-overlay-play">
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        <span>Play</span>
      </button>
    `;
    document.body.appendChild(overlay);

    let dialogs = [];

    const applyDialogTrigger = (triggerStr) => {
      if (!triggerStr) return;
      const m = String(triggerStr).match(/part_?(\d+)/i);
      if (!m) return;
      const partNum = parseInt(m[1], 10);
      if (!PART_RANGES[partNum]) return;

      revealOnlyPart(partNum);
      currentPart = partNum;
      currentNum = PART_RANGES[partNum].start;
      updateBottomBar();
      scrollToQuestionNum(currentNum);
    };

    fetch(DIALOG_URL)
      .then(r => r.json())
      .then(data => {
        if (data && Array.isArray(data.list)) {
          dialogs = data.list.map(d => ({
            ...d,
            _from: parseTimestamp(d.from),
            _to: parseTimestamp(d.to)
          }));
        }
      })
      .catch(err => console.warn('[IELTS] Failed to load dialog JSON:', err));

    const playBtn = $('#ielts-overlay-play', overlay);
    playBtn.addEventListener('click', () => {
      overlay.classList.add('is-hidden');
      statusText.textContent = 'Audio is Playing';
      audio.play().catch(err => {
        console.warn('[IELTS] Audio play failed:', err);
        overlay.classList.remove('is-hidden');
      });
    });

    audio.addEventListener('play', () => {
      statusText.textContent = 'Audio is Playing';
      overlay.classList.add('is-hidden');
    });

    audio.addEventListener('ended', () => {
      statusText.textContent = 'Audio finished';
    });

    audio.addEventListener('timeupdate', () => {
      if (!dialogs.length) return;
      const t = audio.currentTime;
      for (const d of dialogs) {
        if (t >= d._from && t <= d._to) {
          const trig = d.custom && d.custom.trigger;
          if (trig && trig !== audio.dataset.lastTrigger) {
            audio.dataset.lastTrigger = trig;
            applyDialogTrigger(trig);
          }
          break;
        }
      }
      const inAny = dialogs.some(d => t >= d._from && t <= d._to);
      if (!inAny) delete audio.dataset.lastTrigger;
    });

    updateBottomBar();
    return true;
  };

  const onReady = (fn) => {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  };

  onReady(() => {
    let tries = 0;
    const tick = () => {
      tries++;
      if (init()) return;
      if (tries < 80) setTimeout(tick, 250);
    };
    tick();
  });
})();