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

    .ielts-part-banner{
      background: var(--ip-panel);
      border: 1px solid #d5ddd7;
      border-radius: 4px;
      padding: 14px 18px;
      margin-bottom: 20px;
      color: var(--ip-ink);
    }

    .ielts-hidden-until-trigger{
      display: none !important;
    }

    body.ielts-mock #responseform .que{
      margin: 0 0 32px 0 !important;
      padding: 0 !important;
      border: 0 !important;
      background: transparent !important;
      width: 100% !important;
      max-width: 100% !important;
    }

    body.ielts-mock #responseform .que.description,
    body.ielts-mock #responseform .que.informationitem{
      margin: 0 !important;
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

  const init = () => {
    const form = $('#responseform');
    if (!form) return false;

    document.body.classList.add('ielts-mock');
    form.classList.add('ielts-form');

    const hideBlock = (el) => {
      if (!el) return;
      el.classList.add('ielts-hidden-until-trigger');
      el.style.setProperty('display', 'none', 'important');
      el.dataset.ieltsHidden = '1';
    };
    const showBlock = (el) => {
      if (!el) return;
      el.classList.remove('ielts-hidden-until-trigger');
      el.style.removeProperty('display');
      delete el.dataset.ieltsHidden;
    };

    const queBlocks = $$('.que', form);
    const partContainerMap = { 1: [], 2: [], 3: [], 4: [] };

    const headingStartForQue = (que) => {
      const headings = $$('h4, h5, h6', que);
      for (const h of headings) {
        const txt = (h.textContent || '').trim();
        const rangeM = txt.match(/(\d+)\s*[–-]\s*(\d+)/);
        if (rangeM) return Number(rangeM[1]);
        const singleM = txt.match(/Questions?\s+(\d+)/i);
        if (singleM) return Number(singleM[1]);
      }
      return null;
    };

    const promptNumberForQue = (que) => {
      const strongs = $$('.qtext strong, .qtext b', que);
      for (const el of strongs) {
        const t = (el.textContent || '').trim();
        if (/^\d{1,2}$/.test(t)) {
          const n = parseInt(t, 10);
          if (n >= 1 && n <= 40) return n;
        }
      }
      return null;
    };

    const partForNumber = (n) => n <= 10 ? 1 : (n <= 20 ? 2 : (n <= 30 ? 3 : 4));

    const classifyQue = (que) => {
      const start = headingStartForQue(que);
      if (start != null) return partForNumber(start);
      const promptN = promptNumberForQue(que);
      if (promptN != null) return partForNumber(promptN);
      const m = (que.textContent || '').match(/Part\s+([1-4])/i);
      if (m) return Number(m[1]);
      return null;
    };

    queBlocks.forEach(que => {
      if (que.classList.contains('description') || que.classList.contains('informationitem')) return;
      const part = classifyQue(que);
      if (!part) {
        console.warn('[IELTS] Unclassified, force-hiding:', que.id);
        hideBlock(que);
        return;
      }
      partContainerMap[part].push(que);
    });

    Object.values(partContainerMap).flat().forEach(hideBlock);

    console.log('[IELTS] partContainerMap:', Object.fromEntries(
      Object.entries(partContainerMap).map(([k, v]) => [k, v.map(e => e.id)])
    ));
    console.log('[IELTS] visibility:', queBlocks.map(e => ({
      id: e.id,
      display: getComputedStyle(e).display
    })));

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

    queBlocks.forEach(q => contentInner.appendChild(q));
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

    // ── Submit button wiring (restored) ──
    const submitWrap = $('.submitbtns', form);
    if (submitWrap) {
      submitWrap.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden;';
    }

    const realSubmit = $('#mod_quiz-next-nav');
    const checkBtn = $('#ielts-bb-check', bottombar);
    if (checkBtn) {
      checkBtn.addEventListener('click', () => {
        if (realSubmit) {
          realSubmit.click();
        } else {
          form.submit();
        }
      });
    }

    // ── Bottom bar + navigation ──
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

    const revealOnlyPart = (partNum) => {
      Object.entries(partContainerMap).forEach(([pn, blocks]) => {
        blocks.forEach(el => {
          if (parseInt(pn, 10) === partNum) showBlock(el);
          else hideBlock(el);
        });
      });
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
      currentPart = partForNumber(n);
      currentNum = n;
      revealOnlyPart(currentPart);
      updateBottomBar();
    };

    statEls.forEach(el => {
      const jumpPart = parseInt(el.dataset.partJump, 10);
      el.addEventListener('click', () => scrollToQuestionNum(PART_RANGES[jumpPart].start));
    });

    prevBtn.addEventListener('click', () => { if (currentNum > 1) scrollToQuestionNum(currentNum - 1); });
    nextBtn.addEventListener('click', () => { if (currentNum < 40) scrollToQuestionNum(currentNum + 1); });

    // ── Audio & Triggers ──
    const statusText = $('#ielts-audio-status-text', topbar);
    const audio = new Audio(AUDIO_URL);
    audio.preload = 'auto';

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
    let dialogsResolved = false;
    let lastFiredPart = 0;

    const applyDialogTrigger = (triggerStr) => {
      if (!triggerStr) return;
      const m = String(triggerStr).match(/part_?(\d+)/i);
      if (!m) return;
      const partNum = parseInt(m[1], 10);
      if (!PART_RANGES[partNum]) return;
      console.log('[IELTS] Trigger fired:', triggerStr, 'at t=', audio.currentTime);
      revealOnlyPart(partNum);
      currentPart = partNum;
      currentNum = PART_RANGES[partNum].start;
      updateBottomBar();
    };

    const loadDialogs = fetch(DIALOG_URL)
      .then(r => r.json())
      .then(data => {
        if (data && Array.isArray(data.list)) {
          dialogs = data.list.map(d => {
            const from = parseTimestamp(d.from);
            const to = parseTimestamp(d.to);
            const pauseAfter = parseFloat(d.pause_after) || 0;
            return { ...d, _from: from, _to: to, _triggerAt: to + pauseAfter };
          });
        }
        dialogsResolved = true;
        console.log('[IELTS] Dialogs loaded:', dialogs.length,
          'triggers:', dialogs.filter(d => d.custom && d.custom.trigger)
            .map(d => ({ trigger: d.custom.trigger, at: d._triggerAt }))
        );
        return dialogs;
      })
      .catch(err => {
        console.warn('[IELTS] Failed to load dialog JSON:', err);
        dialogsResolved = true;
        return [];
      });

    const evaluateTriggers = (t) => {
      if (!dialogs.length) return;
      let chosen = null;
      for (const d of dialogs) {
        if (d.custom && d.custom.trigger && t >= d._triggerAt) chosen = d;
      }
      if (!chosen) return;
      const trig = chosen.custom.trigger;
      const m = String(trig).match(/part_?(\d+)/i);
      if (!m) return;
      const partNum = parseInt(m[1], 10);
      if (!PART_RANGES[partNum]) return;
      if (partNum <= lastFiredPart) return;
      lastFiredPart = partNum;
      applyDialogTrigger(trig);
    };

    audio.addEventListener('timeupdate', () => evaluateTriggers(audio.currentTime));
    loadDialogs.then(() => evaluateTriggers(audio.currentTime));

    const playBtn = $('#ielts-overlay-play', overlay);
    const startPlayback = () => {
      overlay.classList.add('is-hidden');
      statusText.textContent = 'Audio is Playing';
      audio.play().catch(err => {
        console.warn('[IELTS] Audio play failed:', err);
        overlay.classList.remove('is-hidden');
      });
    };

    playBtn.addEventListener('click', () => {
      if (!dialogsResolved) {
        playBtn.disabled = true;
        loadDialogs.then(() => { playBtn.disabled = false; startPlayback(); });
        return;
      }
      startPlayback();
    });

    audio.addEventListener('play', () => {
      statusText.textContent = 'Audio is Playing';
      overlay.classList.add('is-hidden');
    });
    audio.addEventListener('ended', () => {
      statusText.textContent = 'Audio finished';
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
