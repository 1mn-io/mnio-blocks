console.log(`toefl_speaking_mock`);
//(() => {
  // https://demo-ielts.inspera.com/player/?assessmentRunId=131013741&context=exam#/section/128125100/question/128121843/scorableItem/1
  https://example.com/mod/quiz/attempt.php?attempt=92&cmid=433&mnio_blocks=toefl_speaking_mock

//})();

console.log(`toefl_speaking_mock`);
(() => {
  'use strict';

  // ===========================================================================
  // CONFIG
  // ===========================================================================
  let AUDIO_URL  = 'https://1mn-io.github.io/mnio-blocks/l/toefl_speaking_mock/sample/speaking_test.wav';
  let DIALOG_URL = 'https://1mn-io.github.io/mnio-blocks/l/toefl_speaking_mock/sample/speaking_test.json';




  try {
    let _d = JSON.parse(document.querySelector("[data-mnio]").getAttribute("data-mnio"));
    AUDIO_URL = _d[`audio_url`].replace(`brokenfile.php#/`, `draftfile.php/`);
    DIALOG_URL = _d[`audio_text`].replace(`brokenfile.php#/`, `draftfile.php/`);
  } catch (err) {
    console.error(err);
    return;
  }








  const RED    = '#c8102e';
  const NAVY   = '#1a2a5b';
  const PINKBG = '#fdf2f4';
  const GREY   = '#8a94a6';

  // ===========================================================================
  // STATE
  // ===========================================================================
  const state = {
    dialog: null,
    cues: [],
    audioEl: null,
    mediaStream: null,

    recordedByPart: { 1: [], 2: [], 3: [] },

    currentPart: 1,
    ui: null,
    avatarUrl: null,

    timerInterval: null,
    timerRemaining: 0,
    micActive: false,
    rafId: null,
    activeCue: null,
    activeMicCue: null,
    partActive: false,

    micWindowRecorder: null,
    micWindowChunks: [],
    micWindowCue: null,

    finalBlob: null,
    finalUrl: null,
  };

  // ===========================================================================
  // HELPERS
  // ===========================================================================
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const fmt = (sec) => {
    if (!isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = Math.floor(sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };
  const parseTime = (t) => {
    const [h, m, s] = t.split(':');
    return +h * 3600 + +m * 60 + parseFloat(s);
  };
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  // ===========================================================================
  // CSS
  // ===========================================================================
  function injectCSS() {
    const css = `
    #is-root, #is-root * { box-sizing: border-box; }
    #is-root {
      position: fixed; inset: 0; z-index: 99999;
      background: #fff;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: ${NAVY};
      display: flex; flex-direction: column;
    }
    #is-top {
      height: 64px; flex: 0 0 64px;
      display: grid; grid-template-columns: 1fr auto 1fr;
      align-items: center; padding: 0 28px;
      background: #fff; border-bottom: 1px solid #eef0f4;
    }
    #is-top-left { display: flex; align-items: center; gap: 14px; }
    #is-logo { font-weight: 800; font-size: 22px; letter-spacing: -0.5px; color: ${RED}; line-height: 1; }
    #is-logo small { color: ${NAVY}; font-size: 12px; font-weight: 600; display:block; letter-spacing:0; }
    #is-top-title { font-size: 15px; font-weight: 600; color: ${NAVY}; }
    #is-timer { display: inline-flex; align-items: center; gap: 6px; color: ${RED}; font-weight: 600; font-size: 15px; }
    #is-timer svg { width: 18px; height: 18px; }
    #is-top-right { display: flex; justify-content: flex-end; align-items: center; gap: 18px; color: ${NAVY}; font-size: 18px; }
    #is-top-right span { cursor: pointer; opacity: .85; }
    #is-top-right span:hover { opacity: 1; }
    #is-stage { flex: 1 1 auto; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 40px 32px; text-align: center; overflow: auto; }

    .is-h1 { font-size: 30px; font-weight: 700; color: ${NAVY}; margin: 0 0 6px; }
    .is-h1.red { color: ${RED}; }
    .is-h2 { font-size: 18px; font-weight: 600; color: ${RED}; margin: 0 0 22px; }
    .is-p { font-size: 15px; color: ${NAVY}; max-width: 640px; line-height: 1.55; }
    .is-muted { color: ${GREY}; font-size: 13px; }
    .is-red { color: ${RED}; }

    .is-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; border: none; cursor: pointer; font-weight: 600; border-radius: 999px; padding: 14px 46px; font-size: 15px; transition: transform .08s ease, box-shadow .15s ease, opacity .15s; }
    .is-btn:active { transform: scale(.98); }
    .is-btn-red    { background: ${RED};  color: #fff; }
    .is-btn-navy   { background: ${NAVY}; color: #fff; }
    .is-btn-red:hover, .is-btn-navy:hover { box-shadow: 0 6px 18px rgba(200,16,46,.25); }

    .is-instr-list { list-style: none; padding: 0; margin: 26px 0 0; max-width: 720px; text-align: left; }
    .is-instr-list li { display: flex; gap: 18px; align-items: center; margin: 18px 0; font-size: 15px; color: ${NAVY}; line-height: 1.45; }
    .is-instr-icon { flex: 0 0 42px; width: 42px; height: 42px; border-radius: 50%; background: ${RED}; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 18px; box-shadow: 0 2px 6px rgba(200,16,46,.25); }

    .is-mic-card { background: ${PINKBG}; border-radius: 14px; padding: 26px 36px; margin: 26px 0 22px; text-align: left; max-width: 560px; width: 100%; }
    .is-mic-card .row { display: flex; align-items: center; gap: 14px; margin: 12px 0; font-size: 15px; color: ${NAVY}; }
    .is-check { width: 24px; height: 24px; border-radius: 50%; background: ${RED}; color: #fff; font-size: 13px; display: inline-flex; align-items: center; justify-content: center; flex: 0 0 24px; }
    .is-mic-circle { width: 74px; height: 74px; border-radius: 50%; background: #fff; box-shadow: 0 4px 18px rgba(0,0,0,.08); display: flex; align-items: center; justify-content: center; margin: 18px auto 20px; color: ${RED}; font-size: 26px; }

    .is-q-layout { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; }
    .is-q-header { position: absolute; top: 0; left: 0; right: 0; display: flex; flex-direction: column; align-items: flex-start; padding: 6px 10px; }
    .is-q-header .part-label { font-size: 14px; font-weight: 600; color: ${NAVY}; margin-bottom: 6px; }
    .is-q-header .qnum { font-size: 15px; font-weight: 700; color: ${RED}; letter-spacing:.4px; }
    .is-q-body { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 70px 24px 90px; }
    .is-q-avatar { width: 240px; height: 320px; object-fit: cover; border-radius: 8px; margin-bottom: 18px; background: #eef1f6; }

    #is-mic-status {
      position: absolute; left: 24px; bottom: 24px;
      display: inline-flex; align-items: center; gap: 10px;
      padding: 10px 18px; border-radius: 999px;
      font-size: 13px; font-weight: 600;
      background: #f5f7fb; color: ${GREY};
      border: 1px solid #e3e7ef;
      transition: background .2s, color .2s, border-color .2s;
    }
    #is-mic-status.on { background: ${PINKBG}; color: ${RED}; border-color: #f3c6ce; }
    #is-mic-status .dot { width: 10px; height: 10px; border-radius: 50%; background: #c5cbd6; }
    #is-mic-status.on .dot { background: ${RED}; animation: is-pulse 1s infinite; }
    @keyframes is-pulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: .4; transform: scale(1.25); } }

    .is-rec-card { position: absolute; left: 24px; bottom: 74px; width: 260px; padding: 22px 16px 18px; border: 1px solid #f3c6ce; border-radius: 14px; background: #fff; text-align: center; box-shadow: 0 4px 14px rgba(200,16,46,.06); transition: opacity .25s ease; }
    .is-rec-card.hidden { opacity: 0; pointer-events: none; }
    .is-rec-card .mic { width: 54px; height: 54px; margin: -44px auto 10px; border-radius: 50%; background: #fff; border: 1px solid #f3c6ce; display: flex; align-items: center; justify-content: center; color: ${RED}; font-size: 22px; box-shadow: 0 2px 8px rgba(200,16,46,.12); position: relative; }
    .is-rec-card .mic::before, .is-rec-card .mic::after { content:""; position:absolute; top:50%; height:1.5px; width:70px; background:#f3c6ce; transform: translateY(-50%); }
    .is-rec-card .mic::before { right: 100%; margin-right: 10px; }
    .is-rec-card .mic::after  { left: 100%;  margin-left: 10px;  }
    .is-rec-card .label { color: ${GREY}; font-size: 14px; margin-top: 4px; }

    .is-next-q { position: absolute; right: 24px; bottom: 30px; background: ${RED}; color:#fff; border:none; border-radius: 999px; padding: 12px 30px; font-weight: 600; font-size: 14px; cursor: pointer; box-shadow: 0 6px 16px rgba(200,16,46,.25); }

    .is-cue-layout { position: relative; width:100%; height:100%; display:flex; flex-direction: column; align-items:center; }
    .is-cue-header { position:absolute; top: 0; left: 0; padding: 6px 10px; display:flex; flex-direction:column; align-items:flex-start; }
    .is-cue-header .part-label { font-size:14px; font-weight:600; color:${NAVY}; margin-bottom:6px; }
    .is-cue-header .qnum { font-size:15px; font-weight:700; color:${RED}; letter-spacing:.4px; }
    .is-cue-body { flex: 1; display:flex; flex-direction:column; align-items:center; justify-content:flex-end; width:100%; padding: 80px 20px 140px; max-width: 900px; }
    .is-cue-avatar { width: 260px; height: 300px; object-fit: cover; border-radius: 6px; margin-bottom: 20px; background:#eef1f6; }
    .is-cue-text-wrap { max-width: 640px; text-align:center; display:flex; flex-direction:column; gap: 14px; align-items:center; }
    .is-cue-title { font-size: 17px; color: ${NAVY}; font-weight: 500; }
    .is-cue-sub { font-size: 15px; color: ${NAVY}; line-height: 1.7; font-weight: 500; background: #f5f7fb; padding: 16px 24px; border-radius: 10px; max-width: 560px; }
    .is-cue-buttons { position: absolute; right: 24px; bottom: 90px; display:flex; flex-direction:column; gap: 10px; }
    .is-cue-buttons .is-btn { padding: 11px 28px; font-size: 13px; }

    .is-review-title { font-size: 26px; font-weight: 700; color: ${NAVY}; margin-bottom: 8px; }
    .is-review-sub { font-size: 18px; font-weight: 600; color: ${NAVY}; margin-bottom: 6px; }
    .is-review-text { font-size: 14px; color: ${RED}; margin-bottom: 18px; }
    .is-review-preview {
      display:flex; align-items:center; justify-content:center; gap: 12px;
      background: ${PINKBG}; border-radius: 10px; padding: 18px 24px;
      width: 560px; max-width: 90vw; margin: 12px 0 22px;
      color: ${NAVY}; font-size: 14px; font-weight: 600;
    }
    .is-review-preview .rec-dot { width: 10px; height: 10px; border-radius: 50%; background: ${RED}; }
    .is-review-options { font-size: 14px; color: ${NAVY}; line-height: 1.8; margin-bottom: 8px; }
    .is-review-note { font-size: 13px; color: ${RED}; margin: 10px 0 22px; }
    .is-review-actions { display:flex; gap: 16px; }
    .is-review-actions .is-btn { padding: 12px 34px; font-size: 13px; }

    .is-final-player {
      background: ${PINKBG}; border-radius: 12px; padding: 16px 20px;
      width: 620px; max-width: 92vw; margin: 14px 0 22px;
    }
    .is-final-player audio { width: 100%; }

    .is-modal-overlay { position: absolute; inset: 0; background: rgba(0,0,0,.35); display:flex; align-items:center; justify-content:center; z-index: 20; }
    .is-modal { background:#fff; border-radius: 10px; width: 520px; max-width: 92vw; padding: 34px 30px 28px; text-align:center; box-shadow: 0 20px 50px rgba(0,0,0,.2); }
    .is-modal .badge { width: 68px; height: 68px; border-radius: 50%; border: 2px solid ${RED}; margin: 0 auto 16px; display:flex; align-items:center; justify-content:center; flex-direction: column; color: ${RED}; font-weight: 700; line-height:1; }
    .is-modal .badge b { font-size: 20px; }
    .is-modal .badge span { font-size: 10px; font-weight: 600; }
    .is-modal h3 { color: ${RED}; font-size: 18px; margin: 0 0 10px; }
    .is-modal p  { color: ${NAVY}; font-size: 14px; line-height: 1.5; margin: 0 0 22px; }

    #is-bottom { flex: 0 0 54px; display: none; border-top: 1px solid #eef0f4; }
    .is-part-tab { flex:1; display:flex; align-items:center; justify-content:center; font-size: 14px; font-weight: 600; color: ${GREY}; cursor: default; position: relative; }
    .is-part-tab.active { color: ${RED}; }
    .is-part-tab.active::after { content:""; position:absolute; left: 20%; right: 20%; bottom: 0; height: 2px; background: ${RED}; border-radius: 2px; }
    `;
    const style = document.createElement('style');
    style.id = 'is-style';
    style.textContent = css;
    document.head.appendChild(style);
  }

  // ===========================================================================
  // UI SHELL
  // ===========================================================================
  function buildShell() {
    injectCSS();
    const root = document.createElement('div');
    root.id = 'is-root';
    root.innerHTML = `
      <div id="is-top">
        <div id="is-top-left">
          <div id="is-logo">alfa<small>ielts</small></div>
          <div id="is-top-title">Free Mock Test</div>
        </div>
        <div id="is-timer"></div>
        <div id="is-top-right">
          <span title="Fullscreen">⛶</span>
          <span title="Menu">⋮</span>
        </div>
      </div>
      <div id="is-stage"></div>
      <div id="is-bottom">
        <div class="is-part-tab" data-part="1">Part 1</div>
        <div class="is-part-tab" data-part="2">Part 2</div>
        <div class="is-part-tab" data-part="3">Part 3</div>
      </div>
    `;
    document.body.appendChild(root);
    state.ui = {
      root,
      title: $('#is-top-title', root),
      timer: $('#is-timer', root),
      stage: $('#is-stage', root),
      bottom: $('#is-bottom', root),
      tabs: $$('.is-part-tab', root),
    };
  }

  // ===========================================================================
  // TIMER
  // ===========================================================================
  function setTimer(sec) {
    const svg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M9 2h6"/></svg>`;
    stopTimer();
    if (sec == null) {
      state.ui.timer.innerHTML = `${svg}<span>--:--</span>`;
      return;
    }
    state.timerRemaining = sec;
    const render = () => {
      state.ui.timer.innerHTML = `${svg}<span>${fmt(Math.max(0, state.timerRemaining))}</span>`;
    };
    render();
    state.timerInterval = setInterval(() => {
      state.timerRemaining -= 1;
      render();
      if (state.timerRemaining <= 0) {
        stopTimer();
        window.dispatchEvent(new CustomEvent('is-timer-expired'));
      }
    }, 1000);
  }
  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function setTitle(t) { state.ui.title.textContent = t; }
  function setStage(html) { state.ui.stage.innerHTML = html; }
  function showBottom(show) { state.ui.bottom.style.display = show ? 'flex' : 'none'; }
  function setActivePart(part) {
    state.ui.tabs.forEach(t => t.classList.toggle('active', +t.dataset.part === part));
  }

  function avatarImg() {
    return state.avatarUrl || (
      'data:image/svg+xml;utf8,' + encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 320">
          <rect width="240" height="320" fill="#eef1f6"/>
          <circle cx="120" cy="120" r="58" fill="#1a2a5b"/>
          <rect x="52" y="170" width="136" height="150" rx="18" fill="#1a2a5b"/>
          <circle cx="120" cy="118" r="42" fill="#f2c9a8"/>
          <path d="M84 96c8-24 64-24 72 0v18c-18-10-54-10-72 0V96Z" fill="#2b2b2b"/>
          <circle cx="106" cy="122" r="4" fill="#2b2b2b"/>
          <circle cx="134" cy="122" r="4" fill="#2b2b2b"/>
          <path d="M110 140c6 6 14 6 20 0" stroke="#b85a4a" stroke-width="3" fill="none" stroke-linecap="round"/>
        </svg>
      `)
    );
  }

  // ===========================================================================
  // MIC STATUS
  // ===========================================================================
  function renderMicStatus() {
    let el = $('#is-mic-status');
    if (!el) {
      el = document.createElement('div');
      el.id = 'is-mic-status';
      el.innerHTML = `<span class="dot"></span><span class="txt">🔇 Mic muted</span>`;
      state.ui.stage.appendChild(el);
    }
    el.classList.toggle('on', state.micActive);
    $('.txt', el).textContent = state.micActive ? '🎤 Mic ON — Recording…' : '🔇 Mic muted';
  }

  async function requestMic() {
    if (state.mediaStream) return state.mediaStream;
    state.mediaStream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation:true, noiseSuppression:true, autoGainControl:true },
    });
    return state.mediaStream;
  }

  function suspendMicTracks(suspend) {
    if (!state.mediaStream) return;
    state.mediaStream.getAudioTracks().forEach(t => { t.enabled = !suspend; });
  }

  // ===========================================================================
  // PER-WINDOW MIC RECORDING
  // ===========================================================================
  function startMicWindow(cue) {
    if (!state.mediaStream || state.micWindowRecorder) return;
    const chunks = [];
    state.micWindowChunks = chunks;
    state.micWindowCue = cue;

    const mr = new MediaRecorder(state.mediaStream, { mimeType: 'audio/webm' });
    mr.ondataavailable = e => {
      if (e.data && e.data.size) chunks.push(e.data);
    };
    mr.start(100);
    state.micWindowRecorder = mr;
  }

  function stopMicWindow() {
    return new Promise(resolve => {
      const mr = state.micWindowRecorder;
      if (!mr || mr.state === 'inactive') {
        state.micWindowRecorder = null;
        return resolve();
      }
      mr.onstop = () => {
        const cue = state.micWindowCue;
        const chunks = state.micWindowChunks.slice();
        if (cue && chunks.length) {
          state.recordedByPart[cue.part].push({ cue, chunks });
        }
        state.micWindowRecorder = null;
        state.micWindowChunks = [];
        state.micWindowCue = null;
        resolve();
      };
      mr.stop();
    });
  }

  function micOn(cue) {
    if (state.micActive) return;
    if (!state.mediaStream) return;
    state.micActive = true;
    suspendMicTracks(false);
    renderMicStatus();
    toggleRecCard(true);
    if (cue) startMicWindow(cue);
  }

  function micOff() {
    if (!state.micActive) return;
    state.micActive = false;
    suspendMicTracks(true);
    renderMicStatus();
    toggleRecCard(false);
    return stopMicWindow();
  }

  function toggleRecCard(show) {
    const card = $('#is-rec-card');
    if (card) card.classList.toggle('hidden', !show);
  }

  // ===========================================================================
  // CUES
  // ===========================================================================
  function buildCues(list) {
    const out = [];
    let lastNarratorPart = 1;
    list.forEach((item, i) => {
      let p = item.custom?.part ? parseInt(item.custom.part, 10) : null;
      if (item.speaker === 'Narrator' && p) lastNarratorPart = p;
      if (!p) p = lastNarratorPart;

      const from = parseTime(item.from);
      const to   = parseTime(item.to);
      const pauseAfter = item.pause_after ? parseFloat(item.pause_after) : 0;
      const micOffAt =
        item.speaker === 'Candidate' && item.custom?.mic === true
          ? to + pauseAfter
          : to;

      out.push({ idx: i, part: p, from, to, micOffAt, item });
    });
    out.sort((a, b) => a.from - b.from);
    return out;
  }

  function cuesForPart(part) {
    return state.cues.filter(c => c.part === part);
  }

  function partEndTime(part) {
    const cues = cuesForPart(part);
    if (!cues.length) return 0;
    return Math.max(...cues.map(c => c.micOffAt || c.to));
  }

  // ===========================================================================
  // AUDIO + VTT SYNC
  // ===========================================================================
  async function startPartAudio(part) {
    state.currentPart = part;
    state.partActive = true;
    state.activeCue = null;
    state.activeMicCue = null;
    const el = state.audioEl;
    try { await el.play(); } catch (e) { console.warn('Audio play blocked', e); }
    tickSync();
  }

  function stopPartAudio() {
    state.partActive = false;
    if (state.rafId) { cancelAnimationFrame(state.rafId); state.rafId = null; }
    const el = state.audioEl;
    if (el && !el.paused) el.pause();
  }

  function tickSync() {
    if (!state.partActive) return;
    const el = state.audioEl;
    const t  = el.currentTime;
    const cues = cuesForPart(state.currentPart);

    let active = null;
    for (const c of cues) {
      if (t >= c.from && t < c.to) { active = c; break; }
      if (c.from > t) break;
    }

    if (active !== state.activeCue) {
      state.activeCue = active;
      handleCueEnter(active);
    }

    if (state.micActive && state.activeMicCue) {
      if (t >= state.activeMicCue.micOffAt) {
        micOff();
        state.activeMicCue = null;
      }
    }

    const endT = partEndTime(state.currentPart);
    if (endT && t >= endT) {
      stopPartAudio();
      micOff();
      return;
    }

    state.rafId = requestAnimationFrame(tickSync);
  }

  function handleCueEnter(cue) {
    if (!cue) return;
    const item = cue.item;
    if (item.speaker === 'Narrator') {
      if (item.custom.part === '2') screenCueCard(item);
      else if (item.custom.part === '1') screenPart1Question(item);
      else if (item.custom.part === '3') screenPart3Question(item);
    } else if (item.speaker === 'Candidate' && item.custom?.mic === true) {
      state.activeMicCue = cue;
      micOn(cue);
    }
  }

  function waitUntilAudioTime(tSec) {
    return new Promise(resolve => {
      const el = state.audioEl;
      const check = () => {
        if (el.currentTime >= tSec || el.ended) {
          el.removeEventListener('timeupdate', check);
          resolve();
        }
      };
      el.addEventListener('timeupdate', check);
      el.addEventListener('ended', resolve, { once: true });
      if (el.currentTime >= tSec || el.ended) {
        el.removeEventListener('timeupdate', check);
        resolve();
      }
    });
  }

  // ===========================================================================
  // SCREENS
  // ===========================================================================
  async function screenGeneralInstructions() {
    setTitle('General Instructions');
    setTimer(53);
    setStage(`
      <h1 class="is-h1">General Instructions</h1>
      <div class="is-h2">Speaking Part</div>
      <ul class="is-instr-list">
        <li><span class="is-instr-icon">▦</span><span>This section of the test is divided into three parts, with the name of each part displayed at the top of the page.</span></li>
        <li><span class="is-instr-icon">⏱</span><span>A timer will be active to show the remaining time.</span></li>
        <li><span class="is-instr-icon">🎤</span><span>Use a properly functioning headset with an extended microphone to read and respond to questions.</span></li>
        <li><span class="is-instr-icon">⏺</span><span>Click <b>“SUBMIT”</b> after completing the exam. Ensure you have attempted the maximum number of questions.</span></li>
        <li><span class="is-instr-icon">🔁</span><span>Before submission, you can review and re-record your responses if needed.</span></li>
      </ul>
      <button class="is-btn is-btn-red" id="is-next-1" style="margin-top:30px;">Next</button>
    `);
    await new Promise(r => $('#is-next-1').onclick = r);
  }

  async function screenHeadsetCheck() {
    setTitle('');
    setTimer(12);
    setStage(`
      <div style="width:74px;height:74px;border-radius:50%;background:#fdf2f4;display:flex;align-items:center;justify-content:center;color:${RED};font-size:30px;margin-bottom:18px;">✓</div>
      <h1 class="is-h1 red">General Instructions</h1>
      <div style="width:48px;height:2px;background:${RED};margin:10px auto 22px;"></div>
      <p class="is-p">Your Speaking section is about to begin. For the best experience and accurate assessment, please ensure you are using a proper headset with a clear microphone.</p>
      <div class="is-mic-card">
        <div class="row"><span class="is-check">✓</span> Use a noise-canceling headset for better audio quality.</div>
        <div class="row"><span class="is-check">✓</span> Make sure your microphone is working properly.</div>
        <div class="row"><span class="is-check">✓</span> Avoid using built-in laptop speakers or low-quality earphones.</div>
      </div>
      <p class="is-p" style="margin-bottom:22px;">Once you're ready, click Start Test to begin.</p>
      <button class="is-btn is-btn-red" id="is-start-test">Start Test &nbsp; ➜</button>
    `);
    await new Promise(r => $('#is-start-test').onclick = r);
  }

  async function screenMicTest() {
    setTitle('');
    setTimer(null);
    setStage(`
      <h1 class="is-h1">Test Your Microphone</h1>
      <div class="is-mic-circle">🎤</div>
      <p class="is-p" style="margin-bottom:10px;">You have 20 seconds to speak...</p>
      <p class="is-p" style="color:${GREY};font-size:13px;">To complete this activity, you must allow access to your system's microphone. Click the button below to start.</p>
      <div style="display:flex;gap:16px;margin-top:24px;">
        <button class="is-btn is-btn-red" id="is-test-mic">Test Microphone</button>
        <button class="is-btn is-btn-navy" id="is-skip-mic">Skip</button>
      </div>
    `);
    await new Promise(resolve => {
      $('#is-test-mic').onclick = async () => {
        try { await requestMic(); } catch(e) { console.warn(e); }
        resolve();
      };
      $('#is-skip-mic').onclick = resolve;
    });
  }

  async function screenPartInstructions(part, title, subtitle) {
    setTitle('Free Mock Test');
    setTimer(300);
    showBottom(true);
    setActivePart(part);
    setStage(`
      <h1 class="is-h1" style="margin-bottom:40px;">${title}</h1>
      <div class="is-h2">Instructions</div>
      <p class="is-p" style="margin-bottom:30px;">${subtitle}</p>
      <button class="is-btn is-btn-red" id="is-part-start">Start Now</button>
    `);
    await new Promise(r => $('#is-part-start').onclick = r);
  }

  function screenPart1Question(item) {
    setTitle('Free Mock Test');
    showBottom(true);
    setActivePart(1);
    setStage(`
      <div class="is-q-layout">
        <div class="is-q-header">
          <div class="part-label">Part 1: Question &amp; Answers</div>
          <div class="qnum">QUESTION ${item.custom.ques}</div>
        </div>
        <div class="is-q-body">
          <img class="is-q-avatar" src="${avatarImg()}" alt="Examiner"/>
        </div>
        <div class="is-rec-card hidden" id="is-rec-card">
          <div class="mic">🎤</div>
          <div class="label">Recording...</div>
        </div>
        <button class="is-next-q" id="is-next-q">Next Question</button>
      </div>
    `);
    renderMicStatus();
  }

  function screenCueCard(item) {
    setTitle('Free Mock Test');
    showBottom(true);
    setActivePart(2);
    setStage(`
      <div class="is-cue-layout">
        <div class="is-cue-header">
          <div class="part-label">Part 2: Cue Card</div>
          <div class="qnum">QUESTION ${item.custom.ques}</div>
        </div>
        <div class="is-cue-body">
          <img class="is-cue-avatar" src="${avatarImg()}" alt="Examiner"/>
          <div class="is-cue-text-wrap">
            <div class="is-cue-title">${item.text}</div>
            <div class="is-cue-sub">${item.custom.cue_text || ''}</div>
          </div>
        </div>
        <div class="is-rec-card hidden" id="is-rec-card">
          <div class="mic">🎤</div>
          <div class="label">Recording...</div>
        </div>
        <div class="is-cue-buttons">
          <button class="is-btn is-btn-red" id="is-hide-cue">Hide Cue Card</button>
          <button class="is-btn is-btn-red" id="is-finish-part">Finish</button>
        </div>
      </div>
    `);
    renderMicStatus();
  }

  function screenPart3Question(item) {
    setTitle('Free Mock Test');
    showBottom(true);
    setActivePart(3);
    setStage(`
      <div class="is-q-layout">
        <div class="is-q-header">
          <div class="part-label">Part 3: Q&amp;A (Cue Card)</div>
          <div class="qnum">QUESTION ${item.custom.ques}</div>
        </div>
        <div class="is-q-body">
          <img class="is-q-avatar" src="${avatarImg()}" alt="Examiner"/>
        </div>
        <div class="is-rec-card hidden" id="is-rec-card">
          <div class="mic">🎤</div>
          <div class="label">Recording...</div>
        </div>
        <button class="is-next-q" id="is-finish-btn">Finish</button>
      </div>
    `);
    renderMicStatus();
  }

  // ===========================================================================
  // END OF PART REVIEW
  // ===========================================================================
  async function screenEndOfPart(part, title, nextPartLabel) {
    setTitle(title);
    setTimer(null);
    const seconds = partEndTime(part) || 0;

    setStage(`
      <h1 class="is-review-title">${title}</h1>
      <div class="is-review-sub">It's the end of Part ${part}</div>
      <div class="is-review-text">You can review your part ${part} recording by clicking the play button below</div>

      <div class="is-review-preview">
        <span class="rec-dot"></span>
        <span>Your Part ${part} recording is ready — ${fmt(seconds)}</span>
      </div>

      <div class="is-review-options">
        You can click <b style="color:${RED};">Next Part</b> to continue ${nextPartLabel}<br>
        Or <b style="color:${RED};">Reset This Part</b> to record again
      </div>
      <div class="is-review-note">Note: Your recording will not be saved when reset</div>
      <div class="is-review-actions">
        <button class="is-btn is-btn-red"  id="is-reset-part">Reset This Part</button>
        <button class="is-btn is-btn-navy" id="is-next-part">Next Part</button>
      </div>
    `);

    await new Promise(resolve => {
      $('#is-next-part').onclick = resolve;
      $('#is-reset-part').onclick = () => resolve();
    });
  }

  // ===========================================================================
  // FINISH MODAL
  // ===========================================================================
  async function showFinishModal(kind) {
    const isEndOfPart = kind === 'part';
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div class="is-modal-overlay" id="is-modal">
        <div class="is-modal">
          <div class="badge"><b>5</b><span>Secs</span></div>
          <h3>Test finished!</h3>
          <p>
            You have answered all questions of this part.
            ${isEndOfPart ? 'Click to go to next part or it will now continue automatically within 5 seconds.' : 'Click Submit Test to finish.'}
          </p>
          <button class="is-btn is-btn-red" id="is-modal-ok">${isEndOfPart ? 'Next Part' : 'Submit Test'}</button>
        </div>
      </div>
    `;
    state.ui.root.appendChild(wrap.firstElementChild);
    await new Promise(r => $('#is-modal-ok').onclick = r);
    $('#is-modal')?.remove();
  }

  // ===========================================================================
  // PART RUNNER
  // ===========================================================================
  async function runPart(part, opts) {
    const { title, subtitle, hasIntro, startAudio } = opts;

    if (hasIntro) {
      await screenPartInstructions(part, title, subtitle);
    } else {
      setTitle('Free Mock Test');
      setTimer(300);
      showBottom(true);
      setActivePart(part);
    }

    suspendMicTracks(true);
    state.micActive = false;
    renderMicStatus();

    if (startAudio) state.audioEl.currentTime = 0;
    await startPartAudio(part);

    const endT = partEndTime(part);
    if (endT > 0) await waitUntilAudioTime(endT);

    await sleep(200);

    stopPartAudio();
    await micOff();
    suspendMicTracks(true);
  }

  // ===========================================================================
  // FINAL PREVIEW
  // ===========================================================================
  async function screenFinalPreviewAndSubmit() {
    setTitle('Free Mock Test');
    setTimer(null);
    showBottom(true);
    setActivePart(3);

    setStage(`
      <h1 class="is-review-title">IELTS Speaking Test — Final Recording</h1>
      <div class="is-review-sub">Your complete test recording is ready</div>
      <div class="is-review-text">Preview your merged audio below, then submit your attempt</div>

      <div class="is-final-player">
        <audio id="is-final-audio" controls preload="auto" src="${state.finalUrl}"></audio>
      </div>

      <div class="is-review-actions">
        <button class="is-btn is-btn-red" id="is-final-submit">Submit Test</button>
      </div>
    `);

    await new Promise(r => $('#is-final-submit').onclick = r);
  }

  // ===========================================================================
  // MERGE — overlay mic windows at cue.from
  // ===========================================================================
  async function mergeRecordingsToWav() {
    const origResp = await fetch(AUDIO_URL);
    const origBuf  = await origResp.arrayBuffer();

    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const origAudio = await ctx.decodeAudioData(origBuf);
    const sampleRate = origAudio.sampleRate;
    const numCh = Math.max(origAudio.numberOfChannels, 1);

    const windows = [];
    for (const p of [1, 2, 3]) {
      for (const entry of state.recordedByPart[p]) {
        try {
          const ab = await new Blob(entry.chunks, { type: 'audio/webm' }).arrayBuffer();
          const buf = await ctx.decodeAudioData(ab);
          windows.push({ cue: entry.cue, buffer: buf });
        } catch (e) {
          console.warn('decode fail', entry.cue.idx, e);
        }
      }
    }
    console.log('Merging mic windows:', windows.length);

    let maxEnd = origAudio.length;
    for (const w of windows) {
      const startSample = Math.round(w.cue.from * sampleRate);
      maxEnd = Math.max(maxEnd, startSample + w.buffer.length);
      maxEnd = Math.max(maxEnd, Math.round(w.cue.micOffAt * sampleRate));
    }

    const merged = ctx.createBuffer(numCh, maxEnd, sampleRate);

    for (let ch = 0; ch < numCh; ch++) {
      const src = origAudio.getChannelData(Math.min(ch, origAudio.numberOfChannels - 1));
      merged.getChannelData(ch).set(src, 0);
    }

    for (const w of windows) {
      const offsetSamples = Math.round(w.cue.from * sampleRate);
      for (let ch = 0; ch < numCh; ch++) {
        const dst = merged.getChannelData(ch);
        const src = w.buffer.getChannelData(Math.min(ch, w.buffer.numberOfChannels - 1));
        for (let i = 0; i < src.length; i++) {
          const idx = offsetSamples + i;
          if (idx >= dst.length) break;
          dst[idx] = Math.max(-1, Math.min(1, dst[idx] + src[i]));
        }
      }
    }

    const wav = audioBufferToWav(merged);
    state.finalBlob = wav;
    state.finalUrl = URL.createObjectURL(wav);
    return wav;
  }

  function audioBufferToWav(buffer) {
    const numCh = buffer.numberOfChannels;
    const len = buffer.length;
    const sr = buffer.sampleRate;
    const bps = 2, block = numCh * bps, dataSize = len * block;
    const ab = new ArrayBuffer(44 + dataSize);
    const v = new DataView(ab);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o+i, s.charCodeAt(i)); };
    w(0,'RIFF'); v.setUint32(4,36+dataSize,true); w(8,'WAVE'); w(12,'fmt ');
    v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,numCh,true);
    v.setUint32(24,sr,true); v.setUint32(28,sr*block,true);
    v.setUint16(32,block,true); v.setUint16(34,16,true); w(36,'data');
    v.setUint32(40,dataSize,true);
    let off = 44;
    for (let i = 0; i < len; i++) {
      for (let ch = 0; ch < numCh; ch++) {
        let s = Math.max(-1, Math.min(1, buffer.getChannelData(ch)[i]));
        v.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7fff, true);
        off += 2;
      }
    }
    return new Blob([ab], { type:'audio/wav' });
  }

  // ===========================================================================
  // MOODLE UPLOAD + FORM SUBMIT (verified against inspected network fields)
  //
  // Fields sent (per manual upload capture):
  //   POST repository/repository_ajax.php?action=upload
  //   repo_upload_file  : (binary wav)
  //   sesskey           : from form
  //   repo_id           : 5           (Local Filesystem repo on this site)
  //   itemid            : from form   (q115:1_attachments)
  //   author            : M.cfg.fullname || 'Admin User'
  //   savepath          : '/'
  //   title             : filename
  //   ctx_id            : parsed from noscript or M.cfg.contextid
  // ===========================================================================
  async function uploadToMoodleAndSubmit(blob, filename) {
    const form = document.getElementById('responseform') ||
                 document.querySelector('form[action*="processattempt.php"]');
    if (!form) {
      console.warn('responseform not found');
      return;
    }

    const attachInput  = form.querySelector('input[name$="_attachments"]');
    const sesskeyInput = form.querySelector('input[name="sesskey"]');
    const itemid  = attachInput ? attachInput.value : null;
    const sesskey = sesskeyInput ? sesskeyInput.value : null;

    if (!itemid || !sesskey) {
      console.warn('Missing itemid or sesskey in responseform', { itemid, sesskey });
      return;
    }

    // ctx_id: parse from noscript fallback or M.cfg
    let ctxId = null;
    const noscript = form.querySelector('noscript');
    if (noscript) {
      const m = (noscript.innerHTML || '').match(/ctx_id=(\d+)/);
      if (m) ctxId = m[1];
    }
    if (!ctxId && window.M?.cfg?.contextid) ctxId = String(window.M.cfg.contextid);

    // author: logged-in user's full name (falls back to 'Admin User')
    const author = window.M?.cfg?.fullname || 'Admin User';

    // repo_id: 5 = Local Filesystem / Upload repo on this Moodle site
    const repoId = '5';

    console.log('⬆️ Uploading to Moodle:', {
      filename,
      blobSize: blob.size,
      itemid,
      sesskey,
      ctxId,
      repoId,
      author,
    });

    const fd = new FormData();
    fd.append('repo_upload_file', blob, filename);
    fd.append('sesskey',          sesskey);
    fd.append('repo_id',          repoId);
    fd.append('itemid',           itemid);
    fd.append('author',           author);
    fd.append('savepath',         '/');
    fd.append('title',            filename);
    if (ctxId) fd.append('ctx_id', ctxId);

    const uploadUrl =
      new URL('repository/repository_ajax.php?action=upload', location.origin).href;

    try {
      const res  = await fetch(uploadUrl, { method: 'POST', body: fd, credentials: 'same-origin' });
      const text = await res.text();
      let json;
      try { json = JSON.parse(text); } catch { json = { raw: text.slice(0, 300) }; }

      console.log('📥 Moodle upload response:', res.status, json);

      if (!res.ok || json?.error) {
        console.error('❌ Upload rejected:', json);
        return;
      }

      // Some Moodle responses return the file URL under `url` or `fileurl`
      const uploadedUrl = json?.url || json?.fileurl || null;
      if (uploadedUrl) {
        // Reflect the uploaded audio in the TinyMCE answer field as well
        const answerTextarea = form.querySelector('textarea[name$="_answer"]');
        if (answerTextarea) {
          answerTextarea.value =
            `<p>Speaking test audio:</p><p><audio controls src="${uploadedUrl}"></audio></p>`;
          const tinymce = window.tinyMCE;
          if (tinymce && tinymce.get(answerTextarea.id)) {
            tinymce.get(answerTextarea.id).setContent(answerTextarea.value);
            tinymce.get(answerTextarea.id).save();
          }
        }
      }
    } catch (e) {
      console.error('❌ Moodle upload failed:', e);
      return;
    }

    // Submit the form via the native "Finish attempt ..." button so Moodle
    // persists the draft attachment into the quiz attempt.
    const finishBtn = form.querySelector('#mod_quiz-next-nav, input[name="next"]');
    if (finishBtn) {
      await sleep(400);
      console.log('🖱 Submitting attempt via:', finishBtn.id || finishBtn.name);
      finishBtn.click();
    } else {
      form.submit();
    }
  }

  // ===========================================================================
  // MAIN FLOW
  // ===========================================================================
  async function runTest() {
    await screenGeneralInstructions();
    await screenHeadsetCheck();
    await screenMicTest();
    try { await requestMic(); suspendMicTracks(true); } catch(e) { console.warn(e); }

    await runPart(1, {
      title: 'Part 1: Question & Answers',
      subtitle: 'In this first part, the examiner will ask you some questions about yourself.',
      hasIntro: true,
      startAudio: true,
    });
    await showFinishModal('part');
    await screenEndOfPart(1, 'Part 1: Question & Answers', 'Part 2');

    await runPart(2, {
      title: 'Part 2: Cue Card',
      subtitle: '',
      hasIntro: false,
      startAudio: false,
    });
    await screenEndOfPart(2, 'Part 2: Cue Card', 'Part 3');

    await runPart(3, {
      title: 'Part 3: Q&A (Cue Card)',
      subtitle: 'In this part you will be asked some more general questions based on the topic from Part 2.',
      hasIntro: true,
      startAudio: false,
    });

    await mergeRecordingsToWav();
    await screenFinalPreviewAndSubmit();
    await uploadToMoodleAndSubmit(state.finalBlob, 'ielts_speaking_response.wav');
  }

  // ===========================================================================
  // BOOT
  // ===========================================================================
  async function boot() {
    const resp = await fetch(DIALOG_URL);
    const data = await resp.json();
    state.dialog = data.list;
    state.cues = buildCues(state.dialog);

    console.log('Cues built:', state.cues.length, 'Part ends:', {
      1: partEndTime(1),
      2: partEndTime(2),
      3: partEndTime(3),
    });

    state.audioEl = new Audio(AUDIO_URL);
    state.audioEl.preload = 'auto';
    await new Promise(res => { state.audioEl.oncanplaythrough = res; state.audioEl.load(); });

    buildShell();
    await runTest();
  }

  boot().catch(e => console.error('IELTS speaking mock failed:', e));
})();



//https://staging.ed-eco.1mn.io/draftfile.php/5/user/draft/954322584/dialog.wav
//https://staging.ed-eco.1mn.io/draftfile.php/5/user/draft/946148447/dialog.json

console.log(`toefl_speaking_mock`);
(() => {
  'use strict';

  // ===========================================================================
  // CONFIG
  // ===========================================================================
  let AUDIO_URL  = 'https://staging.ed-eco.1mn.io/draftfile.php/5/user/draft/954322584/dialog.wav';
  let DIALOG_URL = 'https://staging.ed-eco.1mn.io/draftfile.php/5/user/draft/946148447/dialog.json';

  try {
    let _d = JSON.parse(document.querySelector("[data-mnio]").getAttribute("data-mnio"));
    AUDIO_URL = _d[`audio_url`].replace(`brokenfile.php#/`, `draftfile.php/`);
    DIALOG_URL = _d[`audio_text`].replace(`brokenfile.php#/`, `draftfile.php/`);
  } catch (err) {
    console.error(err);
    return;
  }

  // ===========================================================================
  // THEME (TOEFL iBT)
  // ===========================================================================
  const TEAL       = '#1f7a6d';
  const TEAL_DARK  = '#17615a';
  const TEAL_LIGHT = '#e6f2ef';
  const INK        = '#1a1a1a';
  const MUTED      = '#6b7280';
  const LINE       = '#d9dde3';
  const TABLE_HDR  = '#e8c6c6';
  const BG         = '#f4f5f7';

  // ===========================================================================
  // STATE
  // ===========================================================================
  const state = {
    dialog: null,
    cues: [],
    audioEl: null,
    mediaStream: null,

    recordedByPart: { 1: [], 2: [], 3: [] },
    currentPart: 1,
    ui: null,

    timerInterval: null,
    timerRemaining: 0,
    micActive: false,
    rafId: null,
    activeCue: null,
    activeMicCue: null,
    partActive: false,

    micWindowRecorder: null,
    micWindowChunks: [],
    micWindowCue: null,

    finalBlob: null,
    finalUrl: null,

    responseTimerId: null,
    lastCueEnd: 0,
    pendingBegin: null,
    zooFullImg: null,
    interviewerImg: null,
  };

  // ===========================================================================
  // HELPERS
  // ===========================================================================
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const fmtMMSS = (sec) => {
    if (!isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = Math.floor(sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };
  const parseTime = (t) => {
    const [h, m, s] = t.split(':');
    return +h * 3600 + +m * 60 + parseFloat(s);
  };
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  // ===========================================================================
  // CSS
  // ===========================================================================
  function injectCSS() {
    const css = `
    #is-root, #is-root * { box-sizing: border-box; }
    #is-root {
      position: fixed; inset: 0; z-index: 99999;
      background: ${BG};
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: ${INK};
      display: flex; flex-direction: column;
    }
    #is-top {
      height: 52px; flex: 0 0 52px;
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 28px;
      background: ${TEAL}; color: #fff;
    }
    #is-top-left { display: flex; align-items: center; gap: 10px; }
    #is-logo { font-weight: 800; font-size: 19px; letter-spacing: -0.4px; color: #fff; line-height: 1; }
    #is-top-right { display: flex; align-items: center; gap: 12px; }
    .is-top-btn {
      display: inline-flex; align-items: center; gap: 8px;
      background: #fff; color: ${TEAL_DARK};
      border: none; border-radius: 999px;
      padding: 8px 18px; font-size: 13px; font-weight: 700; cursor: pointer;
      box-shadow: 0 1px 2px rgba(0,0,0,.12);
    }
    .is-top-btn:hover { background: #f0fbf8; }
    .is-top-btn svg { width: 15px; height: 15px; }

    #is-subbar {
      height: 44px; flex: 0 0 44px;
      display: flex; align-items: center;
      padding: 0 28px;
      background: #fff;
      border-bottom: 1px solid ${LINE};
    }
    #is-subbar-left { display: flex; align-items: center; gap: 14px; }
    #is-subbar .sec { font-size: 14px; font-weight: 700; color: ${INK}; }
    #is-subbar .sep { width: 1px; height: 16px; background: ${LINE}; }
    #is-subbar .qnum { font-size: 14px; font-weight: 600; color: ${INK}; }
    #is-subbar .qnum.hidden { visibility: hidden; }

    #is-stage {
      flex: 1 1 auto; display: flex; flex-direction: column;
      align-items: center; justify-content: flex-start;
      padding: 0; text-align: center; overflow: auto;
      background: #fff;
      position: relative;
    }
    .is-content {
      width: 100%; max-width: 980px;
      padding: 34px 40px 120px;
      text-align: left;
    }
    .is-content.center { text-align: center; }

    .is-h1 { font-size: 26px; font-weight: 600; color: ${INK}; margin: 0 0 8px; }
    .is-h2 { font-size: 18px; font-weight: 600; color: ${INK}; margin: 0 0 14px; }
    .is-p { font-size: 15px; color: ${INK}; max-width: 720px; line-height: 1.6; }
    .is-divider { height: 1px; background: ${LINE}; margin: 12px 0 22px; }

    .is-table { border-collapse: collapse; margin-top: 20px; max-width: 600px; }
    .is-table th, .is-table td {
      border: 1px solid #555; padding: 8px 14px;
      font-size: 14px; text-align: left; color: ${INK};
    }
    .is-table th { background: ${TABLE_HDR}; font-weight: 700; }
    .is-table td:first-child { width: 180px; }

    .is-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      border: none; cursor: pointer; font-weight: 700;
      border-radius: 8px; padding: 12px 34px; font-size: 14px;
    }
    .is-btn:active { transform: scale(.985); }
    .is-btn-teal { background: ${TEAL}; color: #fff; }
    .is-btn-teal:hover { background: ${TEAL_DARK}; }

    .is-big-heading {
      font-size: 24px; font-weight: 800; color: ${INK};
      text-align: center; margin: 0 0 10px; line-height: 1.35;
    }
    .is-question-img {
      display: block; margin: 22px auto 0;
      width: 340px; max-width: 88vw; height: auto;
      border: 1px solid #b9bfc7; background: #fff;
    }

    .is-response-card {
      position: absolute; left: 50%; transform: translateX(-50%);
      bottom: 34px;
      width: 260px; border-radius: 12px; overflow: hidden;
      background: #fff; border: 1px solid #cfd5dc;
      box-shadow: 0 6px 20px rgba(0,0,0,.08);
    }
    .is-response-card .head {
      background: ${TEAL}; color: #fff;
      font-size: 12px; font-weight: 700; letter-spacing: .6px;
      text-align: center; padding: 9px 10px;
    }
    .is-response-card .body {
      display: flex; align-items: center; justify-content: center; gap: 10px;
      padding: 14px 10px; font-size: 22px; font-weight: 600; color: #333;
    }
    .is-response-card .body svg { width: 22px; height: 22px; color: ${TEAL}; }

    .is-modal-overlay {
      position: absolute; inset: 0; background: rgba(0,0,0,.45);
      display: flex; align-items: center; justify-content: center; z-index: 20;
    }
    .is-modal {
      background: #fff; border-radius: 14px; width: 520px; max-width: 92vw;
      padding: 30px 34px; text-align: left;
      box-shadow: 0 24px 60px rgba(0,0,0,.28);
    }
    .is-modal h3 {
      color: ${INK}; font-size: 20px; font-weight: 700;
      margin: 0 0 6px; padding-bottom: 14px;
      border-bottom: 1px solid ${LINE};
    }
    .is-modal p { color: ${INK}; font-size: 15px; line-height: 1.6; margin: 14px 0 0; }

    #is-vol-popup {
      position: fixed; top: 56px; right: 28px; z-index: 30;
      width: 268px; background: #fff; border-radius: 14px;
      box-shadow: 0 10px 30px rgba(0,0,0,.16);
      padding: 16px 16px 14px;
      border: 1px solid #e8ebef;
    }
    #is-vol-popup .close-x {
      position: absolute; top: 8px; right: 10px;
      width: 18px; height: 18px; border-radius: 50%;
      border: 1px solid #b9bfc7; color: ${TEAL};
      display: flex; align-items: center; justify-content: center;
      font-size: 11px; font-weight: 700; cursor: pointer; background: #fff;
    }
    #is-vol-popup .bars {
      display: flex; align-items: flex-end; justify-content: center; gap: 4px;
      height: 46px; margin: 2px 0 8px;
    }
    #is-vol-popup .bars i {
      display: block; width: 5px; border-radius: 3px;
      background: ${TEAL};
    }
    #is-vol-popup input[type=range] {
      width: 100%; -webkit-appearance: none; appearance: none;
      height: 4px; border-radius: 4px; background: #d9e6e3; outline: none;
    }
    #is-vol-popup input[type=range]::-webkit-slider-thumb {
      -webkit-appearance: none; width: 22px; height: 22px; border-radius: 50%;
      background: ${TEAL}; border: 3px solid #fff; box-shadow: 0 1px 4px rgba(0,0,0,.25);
      cursor: pointer;
    }

    #is-mic-status {
      position: absolute; left: 24px; bottom: 24px;
      display: inline-flex; align-items: center; gap: 10px;
      padding: 10px 18px; border-radius: 999px;
      font-size: 13px; font-weight: 600;
      background: #f5f7fb; color: ${MUTED};
      border: 1px solid #e3e7ef;
    }
    #is-mic-status.on { background: ${TEAL_LIGHT}; color: ${TEAL_DARK}; border-color: #b9d8d0; }
    #is-mic-status .dot { width: 10px; height: 10px; border-radius: 50%; background: #c5cbd6; }
    #is-mic-status.on .dot { background: ${TEAL}; animation: is-pulse 1s infinite; }
    @keyframes is-pulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: .4; transform: scale(1.25); } }

    .is-review-title { font-size: 26px; font-weight: 700; color: ${INK}; margin-bottom: 8px; }
    .is-review-sub { font-size: 18px; font-weight: 600; color: ${INK}; margin-bottom: 6px; }
    .is-review-text { font-size: 14px; color: ${TEAL_DARK}; margin-bottom: 18px; }
    .is-review-actions { display:flex; gap: 16px; justify-content: center; }
    .is-final-player {
      background: ${TEAL_LIGHT}; border-radius: 12px; padding: 16px 20px;
      width: 620px; max-width: 92vw; margin: 14px auto 22px;
    }
    .is-final-player audio { width: 100%; }
    `;
    const style = document.createElement('style');
    style.id = 'is-style';
    style.textContent = css;
    document.head.appendChild(style);
  }

  // ===========================================================================
  // UI SHELL
  // ===========================================================================
  function buildShell() {
    injectCSS();
    const root = document.createElement('div');
    root.id = 'is-root';
    root.innerHTML = `
      <div id="is-top">
        <div id="is-top-left">
          <div id="is-logo">toefl ibt</div>
        </div>
        <div id="is-top-right"></div>
      </div>
      <div id="is-subbar">
        <div id="is-subbar-left">
          <span class="sec">Speaking</span>
          <span class="sep"></span>
          <span class="qnum hidden"></span>
        </div>
      </div>
      <div id="is-stage"></div>
    `;
    document.body.appendChild(root);
    state.ui = {
      root,
      topRight: $('#is-top-right', root),
      qnum: $('.qnum', root),
      stage: $('#is-stage', root),
    };
  }

  function setTopButtons({ volume = false, begin = false, next = false, beginLabel = 'Begin', onBegin, onNext } = {}) {
    const tr = state.ui.topRight;
    tr.innerHTML = '';
    if (volume) {
      const vb = document.createElement('button');
      vb.className = 'is-top-btn';
      vb.innerHTML = `Volume <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 010 7"/><path d="M18.5 5.5a9 9 0 010 13"/></svg>`;
      vb.onclick = openVolumePopup;
      tr.appendChild(vb);
    }
    if (begin) {
      const bb = document.createElement('button');
      bb.className = 'is-top-btn';
      bb.innerHTML = `${beginLabel} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 6l6 6-6 6"/></svg>`;
      bb.onclick = onBegin;
      tr.appendChild(bb);
    }
    if (next) {
      const nb = document.createElement('button');
      nb.className = 'is-top-btn';
      nb.innerHTML = `Next <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 6l6 6-6 6"/></svg>`;
      nb.onclick = onNext;
      tr.appendChild(nb);
    }
  }

  function openVolumePopup() {
    closeVolumePopup();
    const pop = document.createElement('div');
    pop.id = 'is-vol-popup';
    const heights = [8,14,20,26,32,38,44,38,32,26,20,14,10,8,12,18,24,30,36,42,34,26,18,12];
    let barsHtml = '';
    heights.forEach(h => { barsHtml += `<i style="height:${h}px"></i>`; });
    pop.innerHTML = `
      <div class="close-x">✕</div>
      <div class="bars">${barsHtml}</div>
      <div class="slider-wrap">
        <input type="range" min="0" max="100" value="65" />
      </div>
    `;
    document.body.appendChild(pop);
    $('.close-x', pop).onclick = closeVolumePopup;
    $('input', pop).oninput = (e) => {
      if (state.audioEl) state.audioEl.volume = (+e.target.value) / 100;
    };
  }
  function closeVolumePopup() {
    const p = $('#is-vol-popup');
    if (p) p.remove();
  }

  function setQuestionNumber(label) {
    const el = state.ui.qnum;
    if (!label) { el.classList.add('hidden'); el.textContent = ''; return; }
    el.classList.remove('hidden');
    el.textContent = label;
  }
  function setStage(html) { state.ui.stage.innerHTML = html; }

  // ===========================================================================
  // RESPONSE TIME CARD
  // ===========================================================================
  function renderResponseCard(sec) {
    let card = $('#is-response-card');
    if (!card) {
      card = document.createElement('div');
      card.id = 'is-response-card';
      card.className = 'is-response-card';
      card.innerHTML = `
        <div class="head">RESPONSE TIME</div>
        <div class="body">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0"/><path d="M12 18v3"/>
          </svg>
          <span class="t">00:00:00</span>
        </div>
      `;
      state.ui.stage.appendChild(card);
    }
    const t = $('.t', card);
    if (t) t.textContent = `00:00:${String(sec).padStart(2,'0')}`;
    card.style.display = '';
  }

  function startResponseTimer(seconds) {
    stopResponseTimer();
    let remain = seconds;
    renderResponseCard(remain);
    state.responseTimerId = setInterval(() => {
      remain -= 1;
      renderResponseCard(Math.max(0, remain));
      if (remain <= 0) stopResponseTimer();
    }, 1000);
  }
  function stopResponseTimer() {
    if (state.responseTimerId) { clearInterval(state.responseTimerId); state.responseTimerId = null; }
  }
  function hideResponseCard() {
    const card = $('#is-response-card');
    if (card) card.style.display = 'none';
  }

  // ===========================================================================
  // SCREENS
  // ===========================================================================
  async function screenSpeakingSectionIntro() {
    setQuestionNumber(null);
    setStage(`
      <div class="is-content">
        <h1 class="is-h1">Speaking Section</h1>
        <div class="is-divider"></div>
        <p class="is-p">In the speaking section, you will answer 11 questions to demonstrate how well you can speak English. There are two types of tasks.</p>
        <table class="is-table">
          <tr><th>Type of Task</th><th>Description</th></tr>
          <tr><td>Listen and Repeat</td><td>Listen and repeat what you heard</td></tr>
          <tr><td>Take an Interview</td><td>Answer questions from the interviewer</td></tr>
        </table>
      </div>
    `);
    setTopButtons({ volume: true, begin: true });
  }

  async function screenListenAndRepeatIntro() {
    setQuestionNumber(null);
    setStage(`
      <div class="is-content">
        <h1 class="is-h1">Listen and Repeat</h1>
        <div class="is-divider"></div>
        <p class="is-p">You will listen as someone speaks to you. Listen carefully and then repeat what you have heard. The clock will indicate how much time you have to speak.</p>
        <p class="is-p" style="margin-top:16px;">No time for preparation will be provided.</p>
      </div>
    `);
    setTopButtons({ volume: true });
  }

  async function screenZooIntro() {
    setQuestionNumber(null);
    setStage(`
      <div class="is-content center">
        <div class="is-big-heading">You are learning to welcome visitors to the zoo. Listen to you repeat what she says. Repeat only once.</div>
        <img class="is-question-img" src="${state.zooFullImg}" alt="Zoo map" />
      </div>
    `);
    setTopButtons({ volume: true });
  }

  function screenListenRepeatQuestion(cue) {
    const item = cue.item;
    const qnum = item.custom?.qnum || '';
    setQuestionNumber(qnum ? `Question ${qnum} of 11` : null);
    hideResponseCard();
    hideStopSpeakingModal();

    const imgSrc = item.custom?.img || state.zooFullImg;
    const listenText = item.custom?.listen_text || item.text || '';
    setStage(`
      <div class="is-content center">
        <div class="is-big-heading">Listen and repeat only once.</div>
        <img class="is-question-img" src="${imgSrc}" alt="Question illustration" />
        ${listenText ? `<p class="is-p" style="margin:18px auto 0; text-align:center; max-width:640px; font-size:16px;">${listenText}</p>` : ''}
      </div>
    `);
    setTopButtons({ volume: true });
  }

  function showCandidateResponse(cue) {
    const item = cue.item;
    const respSecs = item.custom?.response_seconds || Math.max(1, Math.round(cue.micOffAt - cue.from));
    startResponseTimer(respSecs);
  }

  function showStopSpeakingModal() {
    stopResponseTimer();
    renderResponseCard(0);
    let modal = $('#is-stop-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'is-stop-modal';
      modal.className = 'is-modal-overlay';
      modal.innerHTML = `
        <div class="is-modal">
          <h3>Stop Speaking</h3>
          <p>Response time has ended.</p>
          <p>Please wait. We are currently saving your response.</p>
        </div>
      `;
      state.ui.stage.appendChild(modal);
    }
    setTopButtons({ volume: true, next: true, onNext: () => {} });
  }
  function hideStopSpeakingModal() {
    const m = $('#is-stop-modal');
    if (m) m.remove();
  }

  async function screenTakeInterviewIntro() {
    setQuestionNumber(null);
    hideResponseCard();
    hideStopSpeakingModal();
    setStage(`
      <div class="is-content">
        <h1 class="is-h1">Take an Interview</h1>
        <div class="is-divider"></div>
        <p class="is-p">An interviewer will ask you questions. Answer the questions and be sure to say as much as you can in the time allowed.</p>
        <p class="is-p" style="margin-top:16px;">No time for preparation will be provided.</p>
      </div>
    `);
    setTopButtons({ volume: true });
  }

  async function screenInterviewerIntro() {
    setQuestionNumber(null);
    hideResponseCard();
    setStage(`
      <div class="is-content center">
        <div class="is-big-heading">You have agreed to take part in a research study about urban life. You will have a short online interview with a researcher. The researcher will ask you some questions.</div>
        <img class="is-question-img" style="width:300px;" src="${state.interviewerImg}" alt="Interviewer" />
      </div>
    `);
    setTopButtons({ volume: true });
  }

  function screenInterviewQuestion(cue) {
    const item = cue.item;
    const qnum = item.custom?.qnum || '';
    setQuestionNumber(qnum ? `Question ${qnum} of 11` : null);
    hideStopSpeakingModal();
    hideResponseCard();

    const qText = item.custom?.question || item.text || '';
    setStage(`
      <div class="is-content center">
        <div class="is-big-heading">Please answer the interviewer's questions.</div>
        <img class="is-question-img" style="width:300px;" src="${state.interviewerImg}" alt="Interviewer" />
        ${qText ? `<p class="is-p" style="margin:18px auto 0; text-align:center; max-width:680px; font-size:16px;">${qText}</p>` : ''}
      </div>
    `);
    setTopButtons({ volume: true });
  }

  // ===========================================================================
  // MIC
  // ===========================================================================
  function renderMicStatus() {
    let el = $('#is-mic-status');
    if (!el) {
      el = document.createElement('div');
      el.id = 'is-mic-status';
      el.innerHTML = `<span class="dot"></span><span class="txt">🔇 Mic muted</span>`;
      state.ui.stage.appendChild(el);
    }
    el.classList.toggle('on', state.micActive);
    $('.txt', el).textContent = state.micActive ? '🎤 Mic ON — Recording…' : '🔇 Mic muted';
  }
  async function requestMic() {
    if (state.mediaStream) return state.mediaStream;
    state.mediaStream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation:true, noiseSuppression:true, autoGainControl:true },
    });
    return state.mediaStream;
  }
  function suspendMicTracks(suspend) {
    if (!state.mediaStream) return;
    state.mediaStream.getAudioTracks().forEach(t => { t.enabled = !suspend; });
  }
  function startMicWindow(cue) {
    if (!state.mediaStream || state.micWindowRecorder) return;
    const chunks = [];
    state.micWindowChunks = chunks;
    state.micWindowCue = cue;
    const mr = new MediaRecorder(state.mediaStream, { mimeType: 'audio/webm' });
    mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    mr.start(100);
    state.micWindowRecorder = mr;
  }
  function stopMicWindow() {
    return new Promise(resolve => {
      const mr = state.micWindowRecorder;
      if (!mr || mr.state === 'inactive') { state.micWindowRecorder = null; return resolve(); }
      mr.onstop = () => {
        const cue = state.micWindowCue;
        const chunks = state.micWindowChunks.slice();
        if (cue && chunks.length) state.recordedByPart[cue.part].push({ cue, chunks });
        state.micWindowRecorder = null;
        state.micWindowChunks = [];
        state.micWindowCue = null;
        resolve();
      };
      mr.stop();
    });
  }
  function micOn(cue) {
    if (state.micActive || !state.mediaStream) return;
    state.micActive = true;
    suspendMicTracks(false);
    renderMicStatus();
    if (cue) startMicWindow(cue);
  }
  function micOff() {
    if (!state.micActive) return;
    state.micActive = false;
    suspendMicTracks(true);
    renderMicStatus();
    return stopMicWindow();
  }

  // ===========================================================================
  // CUES
  // ===========================================================================
  function buildCues(list) {
    const out = [];
    list.forEach((item, i) => {
      const from = parseTime(item.from);
      const to   = parseTime(item.to);
      const pauseAfter = item.pause_after ? parseFloat(item.pause_after) : 0;
      const micOffAt =
        item.speaker === 'Candidate' && item.custom?.mic === true
          ? to + pauseAfter
          : to;
      const part = item.custom?.part ? parseInt(item.custom.part, 10) : 1;
      out.push({ idx: i, part, from, to, micOffAt, item });
    });
    out.sort((a, b) => a.from - b.from);
    return out;
  }

  // ===========================================================================
  // AUDIO SYNC
  // ===========================================================================
  async function playFromStart() {
    state.partActive = true;
    state.activeCue = null;
    state.activeMicCue = null;
    const el = state.audioEl;
    el.currentTime = 0;
    try { await el.play(); } catch (e) { console.warn('Audio play blocked', e); }
    tickSync();
  }
  function stopPartAudio() {
    state.partActive = false;
    if (state.rafId) { cancelAnimationFrame(state.rafId); state.rafId = null; }
    const el = state.audioEl;
    if (el && !el.paused) el.pause();
  }
  function tickSync() {
    if (!state.partActive) return;
    const el = state.audioEl;
    const t  = el.currentTime;

    let active = null;
    for (const c of state.cues) {
      if (t >= c.from && t < c.to) { active = c; break; }
      if (c.from > t) break;
    }
    if (active !== state.activeCue) {
      state.activeCue = active;
      handleCueEnter(active);
    }
    if (state.micActive && state.activeMicCue && t >= state.activeMicCue.micOffAt) {
      micOff();
      state.activeMicCue = null;
      showStopSpeakingModal();
    }
    if (el.ended || (state.lastCueEnd && t >= state.lastCueEnd)) {
      stopPartAudio();
      micOff();
      return;
    }
    state.rafId = requestAnimationFrame(tickSync);
  }

  function handleCueEnter(cue) {
    if (!cue) return;
    const item = cue.item;
    const kind = item.custom?.screen;

    if (item.speaker === 'Narrator') {
      if (kind === 'section_intro') screenSpeakingSectionIntro();
      else if (kind === 'listen_intro') screenListenAndRepeatIntro();
      else if (kind === 'zoo_intro') screenZooIntro();
      else if (kind === 'listen_question') screenListenRepeatQuestion(cue);
      else if (kind === 'interview_intro') screenTakeInterviewIntro();
      else if (kind === 'interviewer_intro') screenInterviewerIntro();
      else if (kind === 'interview_question') screenInterviewQuestion(cue);
      else if (kind === 'stop_modal') showStopSpeakingModal();
    } else if (item.speaker === 'Candidate' && item.custom?.mic === true) {
      state.activeMicCue = cue;
      micOn(cue);
      showCandidateResponse(cue);
    } else if (item.speaker === 'System' && kind === 'stop_modal') {
      showStopSpeakingModal();
    }
  }

  // ===========================================================================
  // MERGE + UPLOAD (unchanged)
  // ===========================================================================
  async function mergeRecordingsToWav() {
    const origResp = await fetch(AUDIO_URL);
    const origBuf  = await origResp.arrayBuffer();
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const origAudio = await ctx.decodeAudioData(origBuf);
    const sampleRate = origAudio.sampleRate;
    const numCh = Math.max(origAudio.numberOfChannels, 1);

    const windows = [];
    for (const p of [1, 2, 3]) {
      for (const entry of state.recordedByPart[p]) {
        try {
          const ab = await new Blob(entry.chunks, { type: 'audio/webm' }).arrayBuffer();
          const buf = await ctx.decodeAudioData(ab);
          windows.push({ cue: entry.cue, buffer: buf });
        } catch (e) { console.warn('decode fail', entry.cue.idx, e); }
      }
    }
    let maxEnd = origAudio.length;
    for (const w of windows) {
      const startSample = Math.round(w.cue.from * sampleRate);
      maxEnd = Math.max(maxEnd, startSample + w.buffer.length);
      maxEnd = Math.max(maxEnd, Math.round(w.cue.micOffAt * sampleRate));
    }
    const merged = ctx.createBuffer(numCh, maxEnd, sampleRate);
    for (let ch = 0; ch < numCh; ch++) {
      const src = origAudio.getChannelData(Math.min(ch, origAudio.numberOfChannels - 1));
      merged.getChannelData(ch).set(src, 0);
    }
    for (const w of windows) {
      const offsetSamples = Math.round(w.cue.from * sampleRate);
      for (let ch = 0; ch < numCh; ch++) {
        const dst = merged.getChannelData(ch);
        const src = w.buffer.getChannelData(Math.min(ch, w.buffer.numberOfChannels - 1));
        for (let i = 0; i < src.length; i++) {
          const idx = offsetSamples + i;
          if (idx >= dst.length) break;
          dst[idx] = Math.max(-1, Math.min(1, dst[idx] + src[i]));
        }
      }
    }
    const wav = audioBufferToWav(merged);
    state.finalBlob = wav;
    state.finalUrl = URL.createObjectURL(wav);
    return wav;
  }

  function audioBufferToWav(buffer) {
    const numCh = buffer.numberOfChannels;
    const len = buffer.length;
    const sr = buffer.sampleRate;
    const bps = 2, block = numCh * bps, dataSize = len * block;
    const ab = new ArrayBuffer(44 + dataSize);
    const v = new DataView(ab);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o+i, s.charCodeAt(i)); };
    w(0,'RIFF'); v.setUint32(4,36+dataSize,true); w(8,'WAVE'); w(12,'fmt ');
    v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,numCh,true);
    v.setUint32(24,sr,true); v.setUint32(28,sr*block,true);
    v.setUint16(32,block,true); v.setUint16(34,16,true); w(36,'data');
    v.setUint32(40,dataSize,true);
    let off = 44;
    for (let i = 0; i < len; i++) {
      for (let ch = 0; ch < numCh; ch++) {
        let s = Math.max(-1, Math.min(1, buffer.getChannelData(ch)[i]));
        v.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7fff, true);
        off += 2;
      }
    }
    return new Blob([ab], { type:'audio/wav' });
  }

  async function uploadToMoodleAndSubmit(blob, filename) {
    const form = document.getElementById('responseform') ||
                 document.querySelector('form[action*="processattempt.php"]');
    if (!form) { console.warn('responseform not found'); return; }
    const attachInput  = form.querySelector('input[name$="_attachments"]');
    const sesskeyInput = form.querySelector('input[name="sesskey"]');
    const itemid  = attachInput ? attachInput.value : null;
    const sesskey = sesskeyInput ? sesskeyInput.value : null;
    if (!itemid || !sesskey) { console.warn('Missing itemid or sesskey'); return; }
    let ctxId = null;
    const noscript = form.querySelector('noscript');
    if (noscript) {
      const m = (noscript.innerHTML || '').match(/ctx_id=(\d+)/);
      if (m) ctxId = m[1];
    }
    if (!ctxId && window.M?.cfg?.contextid) ctxId = String(window.M.cfg.contextid);
    const author = window.M?.cfg?.fullname || 'Admin User';
    const fd = new FormData();
    fd.append('repo_upload_file', blob, filename);
    fd.append('sesskey', sesskey);
    fd.append('repo_id', '5');
    fd.append('itemid', itemid);
    fd.append('author', author);
    fd.append('savepath', '/');
    fd.append('title', filename);
    if (ctxId) fd.append('ctx_id', ctxId);
    const uploadUrl = new URL('repository/repository_ajax.php?action=upload', location.origin).href;
    try {
      const res  = await fetch(uploadUrl, { method: 'POST', body: fd, credentials: 'same-origin' });
      const text = await res.text();
      let json; try { json = JSON.parse(text); } catch { json = { raw: text.slice(0, 300) }; }
      if (!res.ok || json?.error) { console.error('❌ Upload rejected:', json); return; }
      const uploadedUrl = json?.url || json?.fileurl || null;
      if (uploadedUrl) {
        const answerTextarea = form.querySelector('textarea[name$="_answer"]');
        if (answerTextarea) {
          answerTextarea.value = `<p>Speaking test audio:</p><p><audio controls src="${uploadedUrl}"></audio></p>`;
          const tinymce = window.tinyMCE;
          if (tinymce && tinymce.get(answerTextarea.id)) {
            tinymce.get(answerTextarea.id).setContent(answerTextarea.value);
            tinymce.get(answerTextarea.id).save();
          }
        }
      }
    } catch (e) { console.error('❌ Moodle upload failed:', e); return; }
    const finishBtn = form.querySelector('#mod_quiz-next-nav, input[name="next"]');
    if (finishBtn) { await sleep(400); finishBtn.click(); } else form.submit();
  }

  // ===========================================================================
  // MAIN FLOW
  // ===========================================================================
  async function screenFinalPreviewAndSubmit() {
    setQuestionNumber(null);
    setTopButtons({ volume: true });
    setStage(`
      <div class="is-content center">
        <h1 class="is-review-title">Speaking Test — Final Recording</h1>
        <div class="is-review-sub">Your complete test recording is ready</div>
        <div class="is-review-text">Preview your merged audio below, then submit your attempt</div>
        <div class="is-final-player">
          <audio id="is-final-audio" controls preload="auto" src="${state.finalUrl}"></audio>
        </div>
        <div class="is-review-actions">
          <button class="is-btn is-btn-teal" id="is-final-submit">Submit Test</button>
        </div>
      </div>
    `);
    await new Promise(r => $('#is-final-submit').onclick = r);
    await uploadToMoodleAndSubmit(state.finalBlob, 'toefl_speaking_response.wav');
  }

  async function runTest() {
    // 1) Section intro — wait for Begin
    await new Promise(resolve => {
      screenSpeakingSectionIntro();
      setTopButtons({ volume: true, begin: true, onBegin: resolve });
    });

    // 2) Play full audio; cues drive all screens
    state.lastCueEnd = Math.max(...state.cues.map(c => c.micOffAt || c.to));
    await playFromStart();
    await new Promise(r => {
      const check = () => {
        if (!state.partActive) return r();
        setTimeout(check, 200);
      };
      check();
    });

    // 3) Merge + preview + upload
    await mergeRecordingsToWav();
    await screenFinalPreviewAndSubmit();
  }

  // ===========================================================================
  // BOOT
  // ===========================================================================
  async function boot() {
    // Build SVG assets
    state.zooFullImg = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 320">
        <rect width="340" height="320" fill="#f4f6f8"/>
        <rect x="0" y="0" width="340" height="90" fill="#e9eef2"/>
        <path d="M20 300 C 80 250, 160 250, 220 280 C 260 300, 320 280, 330 240" fill="none" stroke="#cfd6de" stroke-width="18"/>
        <path d="M170 90 C 180 150, 160 200, 120 250" fill="none" stroke="#cfd6de" stroke-width="14"/>
        <ellipse cx="100" cy="80" rx="62" ry="34" fill="none" stroke="#8b95a3" stroke-width="3"/>
        <g transform="translate(70,30) scale(0.5)">
          <path d="M30 10 L32 60 M42 10 L42 60 M30 60 L30 90 M42 60 L42 90 M38 10 C 55 5, 65 20, 65 40 L 60 60 L 45 60 L 45 20 C 45 15, 42 12, 38 12 Z" fill="#b7c0cc" stroke="#6f7a87" stroke-width="2"/>
        </g>
        <ellipse cx="100" cy="165" rx="54" ry="30" fill="none" stroke="#8b95a3" stroke-width="3"/>
        <g transform="translate(68,140) scale(0.55)">
          <ellipse cx="40" cy="40" rx="42" ry="24" fill="#aeb8c4" stroke="#6f7a87" stroke-width="2"/>
          <circle cx="12" cy="34" r="6" fill="#6f7a87"/>
          <path d="M62 26 C 66 20, 70 20, 72 26" stroke="#6f7a87" stroke-width="2" fill="none"/>
        </g>
        <ellipse cx="245" cy="150" rx="58" ry="32" fill="none" stroke="#8b95a3" stroke-width="3"/>
        <g transform="translate(205,120) scale(0.55)">
          <ellipse cx="55" cy="42" rx="34" ry="20" fill="#aeb8c4" stroke="#6f7a87" stroke-width="2"/>
          <circle cx="88" cy="34" r="12" fill="#d8b27a" stroke="#6f7a87" stroke-width="2"/>
          <path d="M96 26 l6 -8 l2 10 z" fill="#6f7a87"/>
        </g>
        <g stroke="#5d6773" stroke-width="2" fill="none">
          <circle cx="120" cy="235" r="6"/><path d="M120 241 L120 265 M110 250 L130 250 M120 265 L112 285 M120 265 L128 285"/>
          <circle cx="250" cy="80" r="5"/><path d="M250 85 L250 105 M242 92 L258 92 M250 105 L244 122 M250 105 L256 122"/>
          <circle cx="272" cy="74" r="5"/><path d="M272 79 L272 99 M264 86 L280 86 M272 99 L266 116 M272 99 L278 116"/>
        </g>
        <g transform="translate(155,225)">
          <circle cx="22" cy="22" r="20" fill="#fff" stroke="#5d6773" stroke-width="3"/>
          <rect x="14" y="14" width="10" height="16" rx="2" fill="#6f7a87"/>
          <line x1="8" y1="8" x2="36" y2="36" stroke="#5d6773" stroke-width="3"/>
        </g>
        <g transform="translate(230,210)">
          <rect x="0" y="0" width="70" height="44" fill="#f7f9fb" stroke="#6f7a87" stroke-width="2"/>
          <rect x="0" y="-8" width="70" height="12" fill="#9aa6b4" stroke="#6f7a87" stroke-width="2"/>
          <rect x="26" y="16" width="18" height="28" fill="#d7dde5" stroke="#6f7a87" stroke-width="1.5"/>
        </g>
        <g transform="translate(130,270)">
          <path d="M0 20 Q 35 -8 70 20" fill="none" stroke="#6f7a87" stroke-width="3"/>
          <rect x="6" y="20" width="58" height="34" fill="#e8edf2" stroke="#6f7a87" stroke-width="2"/>
          <line x1="35" y1="20" x2="35" y2="54" stroke="#6f7a87" stroke-width="2"/>
        </g>
      </svg>
    `);

    state.interviewerImg = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 220">
        <rect width="300" height="220" fill="#6f8f92"/>
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#8fa9ab"/><stop offset="1" stop-color="#4f6f72"/>
          </linearGradient>
        </defs>
        <rect width="300" height="220" fill="url(#g)" opacity="0.35"/>
        <circle cx="150" cy="86" r="46" fill="#e8c4a2"/>
        <path d="M98 92 C 98 46, 202 46, 202 92 L 202 130 C 190 110, 110 110, 98 130 Z" fill="#3b2a22"/>
        <path d="M110 60 C 130 42, 170 42, 190 60 C 180 50, 120 50, 110 60 Z" fill="#3b2a22"/>
        <circle cx="134" cy="88" r="4" fill="#3a2a22"/>
        <circle cx="166" cy="88" r="4" fill="#3a2a22"/>
        <path d="M138 110 Q 150 118 162 110" stroke="#a85c4c" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M86 220 C 86 160, 214 160, 214 220 Z" fill="#f0e6e1"/>
        <path d="M118 160 C 130 150, 170 150, 182 160 L 190 220 L 110 220 Z" fill="#f7f2ef"/>
      </svg>
    `);

    const resp = await fetch(DIALOG_URL);
    const data = await resp.json();
    state.dialog = data.list;
    state.cues = buildCues(state.dialog);
    state.lastCueEnd = Math.max(...state.cues.map(c => c.micOffAt || c.to));

    state.audioEl = new Audio(AUDIO_URL);
    state.audioEl.preload = 'auto';
    await new Promise(res => { state.audioEl.oncanplaythrough = res; state.audioEl.load(); });

    buildShell();
    await runTest();
  }

  boot().catch(e => console.error('TOEFL speaking mock failed:', e));
})();





console.log(`toefl_speaking_mock`);
(() => {
  'use strict';

  // ===========================================================================
  // CONFIG
  // ===========================================================================
 
  let AUDIO_URL  = 'https://staging.ed-eco.1mn.io/draftfile.php/5/user/draft/954322584/dialog.wav';
  let DIALOG_URL = 'https://staging.ed-eco.1mn.io/draftfile.php/5/user/draft/946148447/dialog.json';

  try {
    let _d = JSON.parse(document.querySelector("[data-mnio]").getAttribute("data-mnio"));
    AUDIO_URL = _d[`audio_url`].replace(`brokenfile.php#/`, `draftfile.php/`);
    DIALOG_URL = _d[`audio_text`].replace(`brokenfile.php#/`, `draftfile.php/`);
  } catch (err) {
    console.error(err);
    return;
  }

  // ===========================================================================
  // THEME
  // ===========================================================================
  const TEAL       = '#1f7a6d';
  const TEAL_DARK  = '#17615a';
  const TEAL_LIGHT = '#e6f2ef';
  const INK        = '#1a1a1a';
  const MUTED      = '#6b7280';
  const LINE       = '#d9dde3';
  const TABLE_HDR  = '#e8c6c6';
  const BG         = '#f4f5f7';

  // ===========================================================================
  // STATE
  // ===========================================================================
  const state = {
    dialog: null,
    cues: [],
    audioEl: null,
    mediaStream: null,

    recordedByPart: { 1: [], 2: [], 3: [] },
    currentPart: 1,
    ui: null,

    micActive: false,
    rafId: null,
    activeCue: null,
    activeMicCue: null,
    partActive: false,

    micWindowRecorder: null,
    micWindowChunks: [],
    micWindowCue: null,

    finalBlob: null,
    finalUrl: null,

    responseTimerId: null,
    lastCueEnd: 0,
    pendingBegin: null,
    zooFullImg: null,
    interviewerImg: null,
  };

  // ===========================================================================
  // HELPERS
  // ===========================================================================
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const fmtMMSS = (sec) => {
    if (!isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = Math.floor(sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };
  const parseTime = (t) => {
    const [h, m, s] = t.split(':');
    return +h * 3600 + +m * 60 + parseFloat(s);
  };
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  // ===========================================================================
  // CSS
  // ===========================================================================
  function injectCSS() {
    const css = `
    #is-root, #is-root * { box-sizing: border-box; }
    #is-root {
      position: fixed; inset: 0; z-index: 99999;
      background: ${BG};
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: ${INK};
      display: flex; flex-direction: column;
    }
    #is-top {
      height: 52px; flex: 0 0 52px;
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 28px; background: ${TEAL}; color: #fff;
    }
    #is-logo { font-weight: 800; font-size: 19px; letter-spacing: -0.4px; color: #fff; }
    #is-top-right { display: flex; align-items: center; gap: 12px; }
    .is-top-btn {
      display: inline-flex; align-items: center; gap: 8px;
      background: #fff; color: ${TEAL_DARK};
      border: none; border-radius: 999px;
      padding: 8px 18px; font-size: 13px; font-weight: 700; cursor: pointer;
      box-shadow: 0 1px 2px rgba(0,0,0,.12);
    }
    .is-top-btn:hover { background: #f0fbf8; }
    .is-top-btn svg { width: 15px; height: 15px; }

    #is-subbar {
      height: 44px; flex: 0 0 44px;
      display: flex; align-items: center;
      padding: 0 28px; background: #fff; border-bottom: 1px solid ${LINE};
    }
    #is-subbar-left { display: flex; align-items: center; gap: 14px; }
    #is-subbar .sec { font-size: 14px; font-weight: 700; color: ${INK}; }
    #is-subbar .sep { width: 1px; height: 16px; background: ${LINE}; }
    #is-subbar .qnum { font-size: 14px; font-weight: 600; color: ${INK}; }
    #is-subbar .qnum.hidden { visibility: hidden; }

    #is-stage {
      flex: 1 1 auto; display: flex; flex-direction: column;
      align-items: center; justify-content: flex-start;
      padding: 0; text-align: center; overflow: auto;
      background: #fff; position: relative;
    }
    .is-content { width: 100%; max-width: 980px; padding: 34px 40px 120px; text-align: left; }
    .is-content.center { text-align: center; }

    .is-h1 { font-size: 26px; font-weight: 600; color: ${INK}; margin: 0 0 8px; }
    .is-p { font-size: 15px; color: ${INK}; max-width: 720px; line-height: 1.6; }
    .is-divider { height: 1px; background: ${LINE}; margin: 12px 0 22px; }

    .is-table { border-collapse: collapse; margin-top: 20px; max-width: 600px; }
    .is-table th, .is-table td {
      border: 1px solid #555; padding: 8px 14px;
      font-size: 14px; text-align: left; color: ${INK};
    }
    .is-table th { background: ${TABLE_HDR}; font-weight: 700; }
    .is-table td:first-child { width: 180px; }

    .is-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      border: none; cursor: pointer; font-weight: 700;
      border-radius: 8px; padding: 12px 34px; font-size: 14px;
    }
    .is-btn-teal { background: ${TEAL}; color: #fff; }
    .is-btn-teal:hover { background: ${TEAL_DARK}; }

    .is-big-heading {
      font-size: 24px; font-weight: 800; color: ${INK};
      text-align: center; margin: 0 0 10px; line-height: 1.35;
    }
    .is-question-img {
      display: block; margin: 22px auto 0;
      width: 340px; max-width: 88vw; height: auto;
      border: 1px solid #b9bfc7; background: #fff;
    }

    .is-response-card {
      position: absolute; left: 50%; transform: translateX(-50%);
      bottom: 34px; width: 260px; border-radius: 12px; overflow: hidden;
      background: #fff; border: 1px solid #cfd5dc;
      box-shadow: 0 6px 20px rgba(0,0,0,.08);
    }
    .is-response-card .head {
      background: ${TEAL}; color: #fff;
      font-size: 12px; font-weight: 700; letter-spacing: .6px;
      text-align: center; padding: 9px 10px;
    }
    .is-response-card .body {
      display: flex; align-items: center; justify-content: center; gap: 10px;
      padding: 14px 10px; font-size: 22px; font-weight: 600; color: #333;
    }
    .is-response-card .body svg { width: 22px; height: 22px; color: ${TEAL}; }

    .is-modal-overlay {
      position: absolute; inset: 0; background: rgba(0,0,0,.45);
      display: flex; align-items: center; justify-content: center; z-index: 20;
    }
    .is-modal {
      background: #fff; border-radius: 14px; width: 520px; max-width: 92vw;
      padding: 30px 34px; text-align: left;
      box-shadow: 0 24px 60px rgba(0,0,0,.28);
    }
    .is-modal h3 {
      color: ${INK}; font-size: 20px; font-weight: 700;
      margin: 0 0 6px; padding-bottom: 14px;
      border-bottom: 1px solid ${LINE};
    }
    .is-modal p { color: ${INK}; font-size: 15px; line-height: 1.6; margin: 14px 0 0; }

    #is-vol-popup {
      position: fixed; top: 56px; right: 28px; z-index: 30;
      width: 268px; background: #fff; border-radius: 14px;
      box-shadow: 0 10px 30px rgba(0,0,0,.16);
      padding: 16px 16px 14px; border: 1px solid #e8ebef;
    }
    #is-vol-popup .close-x {
      position: absolute; top: 8px; right: 10px;
      width: 18px; height: 18px; border-radius: 50%;
      border: 1px solid #b9bfc7; color: ${TEAL};
      display: flex; align-items: center; justify-content: center;
      font-size: 11px; font-weight: 700; cursor: pointer; background: #fff;
    }
    #is-vol-popup .bars {
      display: flex; align-items: flex-end; justify-content: center; gap: 4px;
      height: 46px; margin: 2px 0 8px;
    }
    #is-vol-popup .bars i { display: block; width: 5px; border-radius: 3px; background: ${TEAL}; }
    #is-vol-popup input[type=range] {
      width: 100%; -webkit-appearance: none; appearance: none;
      height: 4px; border-radius: 4px; background: #d9e6e3; outline: none;
    }
    #is-vol-popup input[type=range]::-webkit-slider-thumb {
      -webkit-appearance: none; width: 22px; height: 22px; border-radius: 50%;
      background: ${TEAL}; border: 3px solid #fff; box-shadow: 0 1px 4px rgba(0,0,0,.25);
      cursor: pointer;
    }

    #is-mic-status {
      position: absolute; left: 24px; bottom: 24px;
      display: inline-flex; align-items: center; gap: 10px;
      padding: 10px 18px; border-radius: 999px;
      font-size: 13px; font-weight: 600;
      background: #f5f7fb; color: ${MUTED};
      border: 1px solid #e3e7ef;
    }
    #is-mic-status.on { background: ${TEAL_LIGHT}; color: ${TEAL_DARK}; border-color: #b9d8d0; }
    #is-mic-status .dot { width: 10px; height: 10px; border-radius: 50%; background: #c5cbd6; }
    #is-mic-status.on .dot { background: ${TEAL}; animation: is-pulse 1s infinite; }
    @keyframes is-pulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: .4; transform: scale(1.25); } }

    .is-review-title { font-size: 26px; font-weight: 700; color: ${INK}; margin-bottom: 8px; }
    .is-review-sub { font-size: 18px; font-weight: 600; color: ${INK}; margin-bottom: 6px; }
    .is-review-text { font-size: 14px; color: ${TEAL_DARK}; margin-bottom: 18px; }
    .is-review-actions { display:flex; gap: 16px; justify-content: center; }
    .is-final-player {
      background: ${TEAL_LIGHT}; border-radius: 12px; padding: 16px 20px;
      width: 620px; max-width: 92vw; margin: 14px auto 22px;
    }
    .is-final-player audio { width: 100%; }
    `;
    const style = document.createElement('style');
    style.id = 'is-style';
    style.textContent = css;
    document.head.appendChild(style);
  }

  // ===========================================================================
  // UI SHELL
  // ===========================================================================
  function buildShell() {
    injectCSS();
    const root = document.createElement('div');
    root.id = 'is-root';
    root.innerHTML = `
      <div id="is-top">
        <div id="is-top-left"><div id="is-logo">toefl ibt</div></div>
        <div id="is-top-right"></div>
      </div>
      <div id="is-subbar">
        <div id="is-subbar-left">
          <span class="sec">Speaking</span>
          <span class="sep"></span>
          <span class="qnum hidden"></span>
        </div>
      </div>
      <div id="is-stage"></div>
    `;
    document.body.appendChild(root);
    state.ui = {
      root,
      topRight: $('#is-top-right', root),
      qnum: $('.qnum', root),
      stage: $('#is-stage', root),
    };
  }

  function setTopButtons({ volume = false, begin = false, next = false, beginLabel = 'Begin', onBegin, onNext } = {}) {
    const tr = state.ui.topRight;
    tr.innerHTML = '';
    if (volume) {
      const vb = document.createElement('button');
      vb.className = 'is-top-btn';
      vb.innerHTML = `Volume <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 010 7"/><path d="M18.5 5.5a9 9 0 010 13"/></svg>`;
      vb.onclick = openVolumePopup;
      tr.appendChild(vb);
    }
    if (begin) {
      const bb = document.createElement('button');
      bb.className = 'is-top-btn';
      bb.innerHTML = `${beginLabel} <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 6l6 6-6 6"/></svg>`;
      bb.onclick = onBegin;
      tr.appendChild(bb);
    }
    if (next) {
      const nb = document.createElement('button');
      nb.className = 'is-top-btn';
      nb.innerHTML = `Next <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 6l6 6-6 6"/></svg>`;
      nb.onclick = onNext;
      tr.appendChild(nb);
    }
  }

  function openVolumePopup() {
    closeVolumePopup();
    const pop = document.createElement('div');
    pop.id = 'is-vol-popup';
    const heights = [8,14,20,26,32,38,44,38,32,26,20,14,10,8,12,18,24,30,36,42,34,26,18,12];
    let barsHtml = '';
    heights.forEach(h => { barsHtml += `<i style="height:${h}px"></i>`; });
    pop.innerHTML = `
      <div class="close-x">✕</div>
      <div class="bars">${barsHtml}</div>
      <div class="slider-wrap"><input type="range" min="0" max="100" value="65" /></div>
    `;
    document.body.appendChild(pop);
    $('.close-x', pop).onclick = closeVolumePopup;
    $('input', pop).oninput = (e) => {
      if (state.audioEl) state.audioEl.volume = (+e.target.value) / 100;
    };
  }
  function closeVolumePopup() { const p = $('#is-vol-popup'); if (p) p.remove(); }

  function setQuestionNumber(label) {
    const el = state.ui.qnum;
    if (!label) { el.classList.add('hidden'); el.textContent = ''; return; }
    el.classList.remove('hidden');
    el.textContent = label;
  }
  function setStage(html) { state.ui.stage.innerHTML = html; }

  // ===========================================================================
  // RESPONSE TIME CARD
  // ===========================================================================
  function renderResponseCard(sec) {
    let card = $('#is-response-card');
    if (!card) {
      card = document.createElement('div');
      card.id = 'is-response-card';
      card.className = 'is-response-card';
      card.innerHTML = `
        <div class="head">RESPONSE TIME</div>
        <div class="body">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0"/><path d="M12 18v3"/>
          </svg>
          <span class="t">00:00:00</span>
        </div>
      `;
      state.ui.stage.appendChild(card);
    }
    const t = $('.t', card);
    if (t) t.textContent = fmtMMSS(sec);
    card.style.display = '';
  }

  function startResponseTimer(seconds) {
    stopResponseTimer();
    let remain = seconds;
    renderResponseCard(remain);
    state.responseTimerId = setInterval(() => {
      remain -= 1;
      renderResponseCard(Math.max(0, remain));
      if (remain <= 0) stopResponseTimer();
    }, 1000);
  }
  function stopResponseTimer() {
    if (state.responseTimerId) { clearInterval(state.responseTimerId); state.responseTimerId = null; }
  }
  function hideResponseCard() {
    const card = $('#is-response-card');
    if (card) card.style.display = 'none';
  }

  // ===========================================================================
  // CUE CLASSIFICATION (content-driven, works with your current JSON)
  // ===========================================================================
  function classifyNarratorCue(item) {
    const text = (item.text || '').toLowerCase();
    const html = (item.custom?.html || '').toLowerCase();

    if (text.startsWith('speaking section')) return 'section_intro';
    if (text.startsWith('listen and repeat.')) return 'listen_intro';
    if (text.includes('learning to welcome visitors to the zoo')) return 'zoo_intro';
    if (/^question \d+ of 11\.\s*listen and repeat only once/.test(text)) return 'listen_question';
    if (text.startsWith('take an interview.')) return 'interview_intro';
    if (text.includes('agreed to take part in a research study')) return 'interviewer_intro';
    if (/^question \d+ of 11\.\s*please answer the interviewer/.test(text)) return 'interview_question';
    return null;
  }

  function classifySystemCue(item) {
    const text = (item.text || '').toLowerCase();
    if (text.startsWith('stop speaking')) return 'stop_modal';
    return null;
  }

  function extractQuestionNumber(text) {
    const m = /^question\s+(\d+)\s+of\s+11/i.exec(text || '');
    return m ? m[1] : null;
  }

  function extractQuestionText(text) {
    // "Question X of 11. Please answer the interviewer's questions. <question>"
    const m = /questions?\.\s*(.+)$/i.exec(text || '');
    if (m) return m[1].trim();
    return '';
  }

  function extractListenText(text) {
    // "Question X of 11. Listen and repeat only once. <content>"
    const m = /once\.\s*(.+)$/i.exec(text || '');
    if (m) return m[1].trim();
    return '';
  }

  // ===========================================================================
  // SCREENS
  // ===========================================================================
  function screenSpeakingSectionIntro() {
    setQuestionNumber(null);
    setStage(`
      <div class="is-content">
        <h1 class="is-h1">Speaking Section</h1>
        <div class="is-divider"></div>
        <p class="is-p">In the speaking section, you will answer 11 questions to demonstrate how well you can speak English. There are two types of tasks.</p>
        <table class="is-table">
          <tr><th>Type of Task</th><th>Description</th></tr>
          <tr><td>Listen and Repeat</td><td>Listen and repeat what you heard</td></tr>
          <tr><td>Take an Interview</td><td>Answer questions from the interviewer</td></tr>
        </table>
      </div>
    `);
    setTopButtons({ volume: true, begin: true });
  }

  function screenListenAndRepeatIntro() {
    setQuestionNumber(null);
    setStage(`
      <div class="is-content">
        <h1 class="is-h1">Listen and Repeat</h1>
        <div class="is-divider"></div>
        <p class="is-p">You will listen as someone speaks to you. Listen carefully and then repeat what you have heard. The clock will indicate how much time you have to speak.</p>
        <p class="is-p" style="margin-top:16px;">No time for preparation will be provided.</p>
      </div>
    `);
    setTopButtons({ volume: true });
  }

  function screenZooIntro() {
    setQuestionNumber(null);
    setStage(`
      <div class="is-content center">
        <div class="is-big-heading">You are learning to welcome visitors to the zoo. Listen to you repeat what she says. Repeat only once.</div>
        <img class="is-question-img" src="${state.zooFullImg}" alt="Zoo map" />
      </div>
    `);
    setTopButtons({ volume: true });
  }

  function screenListenRepeatQuestion(cue) {
    const item = cue.item;
    const qnum = extractQuestionNumber(item.text);
    const listenText = extractListenText(item.text);
    setQuestionNumber(qnum ? `Question ${qnum} of 11` : null);
    hideResponseCard();
    hideStopSpeakingModal();

    const imgSrc = item.custom?.img || state.zooFullImg;
    setStage(`
      <div class="is-content center">
        <div class="is-big-heading">Listen and repeat only once.</div>
        <img class="is-question-img" src="${imgSrc}" alt="Question illustration" />
        ${listenText ? `<p class="is-p" style="margin:18px auto 0; text-align:center; max-width:640px; font-size:16px;">${listenText}</p>` : ''}
      </div>
    `);
    setTopButtons({ volume: true });
  }

  function screenTakeInterviewIntro() {
    setQuestionNumber(null);
    hideResponseCard();
    hideStopSpeakingModal();
    setStage(`
      <div class="is-content">
        <h1 class="is-h1">Take an Interview</h1>
        <div class="is-divider"></div>
        <p class="is-p">An interviewer will ask you questions. Answer the questions and be sure to say as much as you can in the time allowed.</p>
        <p class="is-p" style="margin-top:16px;">No time for preparation will be provided.</p>
      </div>
    `);
    setTopButtons({ volume: true });
  }

  function screenInterviewerIntro() {
    setQuestionNumber(null);
    hideResponseCard();
    setStage(`
      <div class="is-content center">
        <div class="is-big-heading">You have agreed to take part in a research study about urban life. You will have a short online interview with a researcher. The researcher will ask you some questions.</div>
        <img class="is-question-img" style="width:300px;" src="${state.interviewerImg}" alt="Interviewer" />
      </div>
    `);
    setTopButtons({ volume: true });
  }

  function screenInterviewQuestion(cue) {
    const item = cue.item;
    const qnum = extractQuestionNumber(item.text);
    const qText = extractQuestionText(item.text);
    setQuestionNumber(qnum ? `Question ${qnum} of 11` : null);
    hideStopSpeakingModal();
    hideResponseCard();
    setStage(`
      <div class="is-content center">
        <div class="is-big-heading">Please answer the interviewer's questions.</div>
        <img class="is-question-img" style="width:300px;" src="${state.interviewerImg}" alt="Interviewer" />
        ${qText ? `<p class="is-p" style="margin:18px auto 0; text-align:center; max-width:680px; font-size:16px;">${qText}</p>` : ''}
      </div>
    `);
    setTopButtons({ volume: true });
  }

  function showStopSpeakingModal() {
    stopResponseTimer();
    renderResponseCard(0);
    let modal = $('#is-stop-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'is-stop-modal';
      modal.className = 'is-modal-overlay';
      modal.innerHTML = `
        <div class="is-modal">
          <h3>Stop Speaking</h3>
          <p>Response time has ended.</p>
          <p>Please wait. We are currently saving your response.</p>
        </div>
      `;
      state.ui.stage.appendChild(modal);
    }
    setTopButtons({ volume: true, next: true, onNext: () => {} });
  }
  function hideStopSpeakingModal() {
    const m = $('#is-stop-modal');
    if (m) m.remove();
  }

  // ===========================================================================
  // MIC
  // ===========================================================================
  function renderMicStatus() {
    let el = $('#is-mic-status');
    if (!el) {
      el = document.createElement('div');
      el.id = 'is-mic-status';
      el.innerHTML = `<span class="dot"></span><span class="txt">🔇 Mic muted</span>`;
      state.ui.stage.appendChild(el);
    }
    el.classList.toggle('on', state.micActive);
    $('.txt', el).textContent = state.micActive ? '🎤 Mic ON — Recording…' : '🔇 Mic muted';
  }
  async function requestMic() {
    if (state.mediaStream) return state.mediaStream;
    state.mediaStream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation:true, noiseSuppression:true, autoGainControl:true },
    });
    return state.mediaStream;
  }
  function suspendMicTracks(suspend) {
    if (!state.mediaStream) return;
    state.mediaStream.getAudioTracks().forEach(t => { t.enabled = !suspend; });
  }
  function startMicWindow(cue) {
    if (!state.mediaStream || state.micWindowRecorder) return;
    const chunks = [];
    state.micWindowChunks = chunks;
    state.micWindowCue = cue;
    const mr = new MediaRecorder(state.mediaStream, { mimeType: 'audio/webm' });
    mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    mr.start(100);
    state.micWindowRecorder = mr;
  }
  function stopMicWindow() {
    return new Promise(resolve => {
      const mr = state.micWindowRecorder;
      if (!mr || mr.state === 'inactive') { state.micWindowRecorder = null; return resolve(); }
      mr.onstop = () => {
        const cue = state.micWindowCue;
        const chunks = state.micWindowChunks.slice();
        if (cue && chunks.length) state.recordedByPart[cue.part].push({ cue, chunks });
        state.micWindowRecorder = null;
        state.micWindowChunks = [];
        state.micWindowCue = null;
        resolve();
      };
      mr.stop();
    });
  }
  function micOn(cue) {
    if (state.micActive || !state.mediaStream) return;
    state.micActive = true;
    suspendMicTracks(false);
    renderMicStatus();
    if (cue) startMicWindow(cue);
  }
  function micOff() {
    if (!state.micActive) return;
    state.micActive = false;
    suspendMicTracks(true);
    renderMicStatus();
    return stopMicWindow();
  }

  // ===========================================================================
  // CUES
  // ===========================================================================
  function buildCues(list) {
    const out = [];
    list.forEach((item, i) => {
      const from = parseTime(item.from);
      const to   = parseTime(item.to);
      const pauseAfter = item.pause_after ? parseFloat(item.pause_after) : 0;
      const isCandidate = item.speaker === 'Candidate' && item.custom?.mic === true;

      // For Candidate cues: duration = to + pause_after (mic stays on for that window)
      const micOffAt = isCandidate ? (to + pauseAfter) : to;

      const part = item.custom?.part ? parseInt(item.custom.part, 10) : 1;
      out.push({ idx: i, part, from, to, micOffAt, item });
    });
    out.sort((a, b) => a.from - b.from);
    return out;
  }

  // ===========================================================================
  // AUDIO SYNC
  // ===========================================================================
  async function playFromStart() {
    state.partActive = true;
    state.activeCue = null;
    state.activeMicCue = null;
    const el = state.audioEl;
    el.currentTime = 0;
    try { await el.play(); } catch (e) { console.warn('Audio play blocked', e); }
    tickSync();
  }
  function stopPartAudio() {
    state.partActive = false;
    if (state.rafId) { cancelAnimationFrame(state.rafId); state.rafId = null; }
    const el = state.audioEl;
    if (el && !el.paused) el.pause();
  }

  function tickSync() {
    if (!state.partActive) return;
    const el = state.audioEl;
    const t  = el.currentTime;

    // Find active cue (covers from → to)
    let active = null;
    for (const c of state.cues) {
      if (t >= c.from && t < c.to) { active = c; break; }
      if (c.from > t) break;
    }

    if (active !== state.activeCue) {
      state.activeCue = active;
      handleCueEnter(active);
    }

    // Auto mic-off when the candidate window expires
    if (state.micActive && state.activeMicCue && t >= state.activeMicCue.micOffAt) {
      micOff();
      state.activeMicCue = null;
      showStopSpeakingModal();
    }

    if (el.ended || (state.lastCueEnd && t >= state.lastCueEnd)) {
      stopPartAudio();
      micOff();
      return;
    }
    state.rafId = requestAnimationFrame(tickSync);
  }

  function handleCueEnter(cue) {
    if (!cue) return;
    const item = cue.item;

    // ---- Narrator ----
    if (item.speaker === 'Narrator') {
      // Always clear modal from prior "Stop Speaking" before showing a new screen
      hideStopSpeakingModal();
      hideResponseCard();

      const kind = item.custom?.screen || classifyNarratorCue(item);
      if (kind === 'section_intro')       screenSpeakingSectionIntro();
      else if (kind === 'listen_intro')   screenListenAndRepeatIntro();
      else if (kind === 'zoo_intro')      screenZooIntro();
      else if (kind === 'listen_question') screenListenRepeatQuestion(cue);
      else if (kind === 'interview_intro') screenTakeInterviewIntro();
      else if (kind === 'interviewer_intro') screenInterviewerIntro();
      else if (kind === 'interview_question') screenInterviewQuestion(cue);
      return;
    }

    // ---- Candidate (mic window) ----
    if (item.speaker === 'Candidate' && item.custom?.mic === true) {
      // Compute response time from micOffAt - from
      const respSecs = Math.max(1, Math.round(cue.micOffAt - cue.from));
      state.activeMicCue = cue;
      micOn(cue);
      startResponseTimer(respSecs);
      return;
    }

    // ---- System ----
    if (item.speaker === 'System') {
      const kind = classifySystemCue(item);
      if (kind === 'stop_modal') {
        // Only show if not already shown (idempotent)
        if (!state.micActive) {
          micOff();
          showStopSpeakingModal();
        }
      }
      return;
    }
  }

  // ===========================================================================
  // MERGE + UPLOAD
  // ===========================================================================
  async function mergeRecordingsToWav() {
    const origResp = await fetch(AUDIO_URL);
    const origBuf  = await origResp.arrayBuffer();
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const origAudio = await ctx.decodeAudioData(origBuf);
    const sampleRate = origAudio.sampleRate;
    const numCh = Math.max(origAudio.numberOfChannels, 1);

    const windows = [];
    for (const p of [1, 2, 3]) {
      for (const entry of state.recordedByPart[p]) {
        try {
          const ab = await new Blob(entry.chunks, { type: 'audio/webm' }).arrayBuffer();
          const buf = await ctx.decodeAudioData(ab);
          windows.push({ cue: entry.cue, buffer: buf });
        } catch (e) { console.warn('decode fail', entry.cue.idx, e); }
      }
    }
    let maxEnd = origAudio.length;
    for (const w of windows) {
      const startSample = Math.round(w.cue.from * sampleRate);
      maxEnd = Math.max(maxEnd, startSample + w.buffer.length);
      maxEnd = Math.max(maxEnd, Math.round(w.cue.micOffAt * sampleRate));
    }
    const merged = ctx.createBuffer(numCh, maxEnd, sampleRate);
    for (let ch = 0; ch < numCh; ch++) {
      const src = origAudio.getChannelData(Math.min(ch, origAudio.numberOfChannels - 1));
      merged.getChannelData(ch).set(src, 0);
    }
    for (const w of windows) {
      const offsetSamples = Math.round(w.cue.from * sampleRate);
      for (let ch = 0; ch < numCh; ch++) {
        const dst = merged.getChannelData(ch);
        const src = w.buffer.getChannelData(Math.min(ch, w.buffer.numberOfChannels - 1));
        for (let i = 0; i < src.length; i++) {
          const idx = offsetSamples + i;
          if (idx >= dst.length) break;
          dst[idx] = Math.max(-1, Math.min(1, dst[idx] + src[i]));
        }
      }
    }
    const wav = audioBufferToWav(merged);
    state.finalBlob = wav;
    state.finalUrl = URL.createObjectURL(wav);
    return wav;
  }

  function audioBufferToWav(buffer) {
    const numCh = buffer.numberOfChannels;
    const len = buffer.length;
    const sr = buffer.sampleRate;
    const bps = 2, block = numCh * bps, dataSize = len * block;
    const ab = new ArrayBuffer(44 + dataSize);
    const v = new DataView(ab);
    const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o+i, s.charCodeAt(i)); };
    w(0,'RIFF'); v.setUint32(4,36+dataSize,true); w(8,'WAVE'); w(12,'fmt ');
    v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,numCh,true);
    v.setUint32(24,sr,true); v.setUint32(28,sr*block,true);
    v.setUint16(32,block,true); v.setUint16(34,16,true); w(36,'data');
    v.setUint32(40,dataSize,true);
    let off = 44;
    for (let i = 0; i < len; i++) {
      for (let ch = 0; ch < numCh; ch++) {
        let s = Math.max(-1, Math.min(1, buffer.getChannelData(ch)[i]));
        v.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7fff, true);
        off += 2;
      }
    }
    return new Blob([ab], { type:'audio/wav' });
  }

  async function uploadToMoodleAndSubmit(blob, filename) {
    const form = document.getElementById('responseform') ||
                 document.querySelector('form[action*="processattempt.php"]');
    if (!form) { console.warn('responseform not found'); return; }
    const attachInput  = form.querySelector('input[name$="_attachments"]');
    const sesskeyInput = form.querySelector('input[name="sesskey"]');
    const itemid  = attachInput ? attachInput.value : null;
    const sesskey = sesskeyInput ? sesskeyInput.value : null;
    if (!itemid || !sesskey) { console.warn('Missing itemid or sesskey'); return; }
    let ctxId = null;
    const noscript = form.querySelector('noscript');
    if (noscript) {
      const m = (noscript.innerHTML || '').match(/ctx_id=(\d+)/);
      if (m) ctxId = m[1];
    }
    if (!ctxId && window.M?.cfg?.contextid) ctxId = String(window.M.cfg.contextid);
    const author = window.M?.cfg?.fullname || 'Admin User';
    const fd = new FormData();
    fd.append('repo_upload_file', blob, filename);
    fd.append('sesskey', sesskey);
    fd.append('repo_id', '5');
    fd.append('itemid', itemid);
    fd.append('author', author);
    fd.append('savepath', '/');
    fd.append('title', filename);
    if (ctxId) fd.append('ctx_id', ctxId);
    const uploadUrl = new URL('repository/repository_ajax.php?action=upload', location.origin).href;
    try {
      const res  = await fetch(uploadUrl, { method: 'POST', body: fd, credentials: 'same-origin' });
      const text = await res.text();
      let json; try { json = JSON.parse(text); } catch { json = { raw: text.slice(0, 300) }; }
      if (!res.ok || json?.error) { console.error('❌ Upload rejected:', json); return; }
      const uploadedUrl = json?.url || json?.fileurl || null;
      if (uploadedUrl) {
        const answerTextarea = form.querySelector('textarea[name$="_answer"]');
        if (answerTextarea) {
          answerTextarea.value = `<p>Speaking test audio:</p><p><audio controls src="${uploadedUrl}"></audio></p>`;
          const tinymce = window.tinyMCE;
          if (tinymce && tinymce.get(answerTextarea.id)) {
            tinymce.get(answerTextarea.id).setContent(answerTextarea.value);
            tinymce.get(answerTextarea.id).save();
          }
        }
      }
    } catch (e) { console.error('❌ Moodle upload failed:', e); return; }
    const finishBtn = form.querySelector('#mod_quiz-next-nav, input[name="next"]');
    if (finishBtn) { await sleep(400); finishBtn.click(); } else form.submit();
  }

  // ===========================================================================
  // MAIN FLOW
  // ===========================================================================
  async function screenFinalPreviewAndSubmit() {
    setQuestionNumber(null);
    hideStopSpeakingModal();
    hideResponseCard();
    setTopButtons({ volume: true });
    setStage(`
      <div class="is-content center">
        <h1 class="is-review-title">Speaking Test — Final Recording</h1>
        <div class="is-review-sub">Your complete test recording is ready</div>
        <div class="is-review-text">Preview your merged audio below, then submit your attempt</div>
        <div class="is-final-player">
          <audio id="is-final-audio" controls preload="auto" src="${state.finalUrl}"></audio>
        </div>
        <div class="is-review-actions">
          <button class="is-btn is-btn-teal" id="is-final-submit">Submit Test</button>
        </div>
      </div>
    `);
    await new Promise(r => $('#is-final-submit').onclick = r);
    await uploadToMoodleAndSubmit(state.finalBlob, 'toefl_speaking_response.wav');
  }

  async function runTest() {
    // 1) Section intro + wait for Begin
    screenSpeakingSectionIntro();
    await new Promise(resolve => {
      state.pendingBegin = resolve;
      setTopButtons({ volume: true, begin: true, onBegin: resolve });
    });

    // 2) Play full audio; cues drive all screens automatically
    state.lastCueEnd = Math.max(...state.cues.map(c => c.micOffAt || c.to));
    await playFromStart();

    // 3) Wait until audio ends
    await new Promise(r => {
      const check = () => {
        if (!state.partActive) return r();
        setTimeout(check, 200);
      };
      check();
    });

    // 4) Merge + preview + upload
    await mergeRecordingsToWav();
    await screenFinalPreviewAndSubmit();
  }

  // ===========================================================================
  // BOOT
  // ===========================================================================
  async function boot() {
    state.zooFullImg = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 320">
        <rect width="340" height="320" fill="#f4f6f8"/>
        <rect x="0" y="0" width="340" height="90" fill="#e9eef2"/>
        <path d="M20 300 C 80 250, 160 250, 220 280 C 260 300, 320 280, 330 240" fill="none" stroke="#cfd6de" stroke-width="18"/>
        <path d="M170 90 C 180 150, 160 200, 120 250" fill="none" stroke="#cfd6de" stroke-width="14"/>
        <ellipse cx="100" cy="80" rx="62" ry="34" fill="none" stroke="#8b95a3" stroke-width="3"/>
        <g transform="translate(70,30) scale(0.5)">
          <path d="M30 10 L32 60 M42 10 L42 60 M30 60 L30 90 M42 60 L42 90 M38 10 C 55 5, 65 20, 65 40 L 60 60 L 45 60 L 45 20 C 45 15, 42 12, 38 12 Z" fill="#b7c0cc" stroke="#6f7a87" stroke-width="2"/>
        </g>
        <ellipse cx="100" cy="165" rx="54" ry="30" fill="none" stroke="#8b95a3" stroke-width="3"/>
        <g transform="translate(68,140) scale(0.55)">
          <ellipse cx="40" cy="40" rx="42" ry="24" fill="#aeb8c4" stroke="#6f7a87" stroke-width="2"/>
          <circle cx="12" cy="34" r="6" fill="#6f7a87"/>
          <path d="M62 26 C 66 20, 70 20, 72 26" stroke="#6f7a87" stroke-width="2" fill="none"/>
        </g>
        <ellipse cx="245" cy="150" rx="58" ry="32" fill="none" stroke="#8b95a3" stroke-width="3"/>
        <g transform="translate(205,120) scale(0.55)">
          <ellipse cx="55" cy="42" rx="34" ry="20" fill="#aeb8c4" stroke="#6f7a87" stroke-width="2"/>
          <circle cx="88" cy="34" r="12" fill="#d8b27a" stroke="#6f7a87" stroke-width="2"/>
          <path d="M96 26 l6 -8 l2 10 z" fill="#6f7a87"/>
        </g>
        <g stroke="#5d6773" stroke-width="2" fill="none">
          <circle cx="120" cy="235" r="6"/><path d="M120 241 L120 265 M110 250 L130 250 M120 265 L112 285 M120 265 L128 285"/>
          <circle cx="250" cy="80" r="5"/><path d="M250 85 L250 105 M242 92 L258 92 M250 105 L244 122 M250 105 L256 122"/>
          <circle cx="272" cy="74" r="5"/><path d="M272 79 L272 99 M264 86 L280 86 M272 99 L266 116 M272 99 L278 116"/>
        </g>
        <g transform="translate(155,225)">
          <circle cx="22" cy="22" r="20" fill="#fff" stroke="#5d6773" stroke-width="3"/>
          <rect x="14" y="14" width="10" height="16" rx="2" fill="#6f7a87"/>
          <line x1="8" y1="8" x2="36" y2="36" stroke="#5d6773" stroke-width="3"/>
        </g>
        <g transform="translate(230,210)">
          <rect x="0" y="0" width="70" height="44" fill="#f7f9fb" stroke="#6f7a87" stroke-width="2"/>
          <rect x="0" y="-8" width="70" height="12" fill="#9aa6b4" stroke="#6f7a87" stroke-width="2"/>
          <rect x="26" y="16" width="18" height="28" fill="#d7dde5" stroke="#6f7a87" stroke-width="1.5"/>
        </g>
        <g transform="translate(130,270)">
          <path d="M0 20 Q 35 -8 70 20" fill="none" stroke="#6f7a87" stroke-width="3"/>
          <rect x="6" y="20" width="58" height="34" fill="#e8edf2" stroke="#6f7a87" stroke-width="2"/>
          <line x1="35" y1="20" x2="35" y2="54" stroke="#6f7a87" stroke-width="2"/>
        </g>
      </svg>
    `);

    state.interviewerImg = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 220">
        <rect width="300" height="220" fill="#6f8f92"/>
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#8fa9ab"/><stop offset="1" stop-color="#4f6f72"/>
          </linearGradient>
        </defs>
        <rect width="300" height="220" fill="url(#g)" opacity="0.35"/>
        <circle cx="150" cy="86" r="46" fill="#e8c4a2"/>
        <path d="M98 92 C 98 46, 202 46, 202 92 L 202 130 C 190 110, 110 110, 98 130 Z" fill="#3b2a22"/>
        <path d="M110 60 C 130 42, 170 42, 190 60 C 180 50, 120 50, 110 60 Z" fill="#3b2a22"/>
        <circle cx="134" cy="88" r="4" fill="#3a2a22"/>
        <circle cx="166" cy="88" r="4" fill="#3a2a22"/>
        <path d="M138 110 Q 150 118 162 110" stroke="#a85c4c" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M86 220 C 86 160, 214 160, 214 220 Z" fill="#f0e6e1"/>
        <path d="M118 160 C 130 150, 170 150, 182 160 L 190 220 L 110 220 Z" fill="#f7f2ef"/>
      </svg>
    `);

    const resp = await fetch(DIALOG_URL);
    const data = await resp.json();
    state.dialog = data.list;
    state.cues = buildCues(state.dialog);
    state.lastCueEnd = Math.max(...state.cues.map(c => c.micOffAt || c.to));

    state.audioEl = new Audio(AUDIO_URL);
    state.audioEl.preload = 'auto';
    await new Promise(res => { state.audioEl.oncanplaythrough = res; state.audioEl.load(); });

    buildShell();
    await runTest();
  }

  boot().catch(e => console.error('TOEFL speaking mock failed:', e));
})();