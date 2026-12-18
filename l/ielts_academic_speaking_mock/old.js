console.log(`ielts_academic_speaking_mock`);
(() => {
  //code..
})();


console.log(`ielts_academic_speaking_mock`);
(() => {
  'use strict';

  // ===========================================================================
  // CONFIG
  // ===========================================================================
  const AUDIO_URL  = 'https://1mn-io.github.io/mnio-blocks/l/ielts_academic_speaking_mock/sample/speaking_test.wav';
  const DIALOG_URL = 'https://1mn-io.github.io/mnio-blocks/l/ielts_academic_speaking_mock/sample/speaking_test.json';

  const RED    = '#c8102e';
  const NAVY   = '#1a2a5b';
  const PINKBG = '#fdf2f4';
  const GREY   = '#8a94a6';

  // ===========================================================================
  // STATE
  // ===========================================================================
  const state = {
    dialog: null,
    cues: [],                       // ALL cues with absolute from/to + inferred part
    audioEl: null,
    mediaStream: null,
    partRecorder: null,
    recordedByPart: { 1: [], 2: [], 3: [] },
    currentPart: 1,
    ui: null,
    avatarUrl: null,

    timerInterval: null,
    timerRemaining: 0,
    micActive: false,
    partRecorderStarted: false,
    rafId: null,
    activeCue: null,
    activeMicCue: null,
    partActive: false,
    pausedAtPartEnd: false,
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
  // CSS (unchanged)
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
    .is-review-preview .rec-dot {
      width: 10px; height: 10px; border-radius: 50%; background: ${RED};
    }
    .is-review-options { font-size: 14px; color: ${NAVY}; line-height: 1.8; margin-bottom: 8px; }
    .is-review-note { font-size: 13px; color: ${RED}; margin: 10px 0 22px; }
    .is-review-actions { display:flex; gap: 16px; }
    .is-review-actions .is-btn { padding: 12px 34px; font-size: 13px; }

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
    const url = state.avatarUrl || (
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
    return url;
  }

  // ===========================================================================
  // MIC STATUS + RECORDING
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

  function startPartRecorder(part) {
    if (!state.mediaStream || state.partRecorderStarted) return;
    state.partRecorderStarted = true;
    state.currentRecPart = part;
    const mr = new MediaRecorder(state.mediaStream, { mimeType: 'audio/webm' });
    mr.ondataavailable = e => {
      if (e.data && e.data.size) state.recordedByPart[part].push(e.data);
    };
    mr.start(200);
    state.partRecorder = mr;
  }

  function stopPartRecorder() {
    return new Promise(resolve => {
      const mr = state.partRecorder;
      if (!mr || mr.state === 'inactive') {
        state.partRecorderStarted = false;
        return resolve();
      }
      mr.onstop = () => { state.partRecorderStarted = false; state.partRecorder = null; resolve(); };
      mr.stop();
    });
  }

  function micOn() {
    if (state.micActive) return;
    if (!state.mediaStream) return;
    if (!state.partRecorderStarted) startPartRecorder(state.currentPart);
    state.micActive = true;
    suspendMicTracks(false);
    renderMicStatus();
    toggleRecCard(true);
  }

  function micOff() {
    if (!state.micActive) return;
    state.micActive = false;
    suspendMicTracks(true);
    renderMicStatus();
    toggleRecCard(false);
  }

  function toggleRecCard(show) {
    const card = $('#is-rec-card');
    if (card) card.classList.toggle('hidden', !show);
  }

  // ===========================================================================
  // ABSOLUTE TIMELINE CUES — Candidate cues inherit part from preceding Narrator
  // ===========================================================================
  function buildCues(list) {
    const out = [];
    let lastNarratorPart = 1;

    list.forEach((item, i) => {
      let p = item.custom?.part ? parseInt(item.custom.part, 10) : null;

      if (item.speaker === 'Narrator' && p) {
        lastNarratorPart = p;
      }
      if (!p) p = lastNarratorPart;

      const from = parseTime(item.from);
      const to   = parseTime(item.to);
      const pauseAfter = item.pause_after ? parseFloat(item.pause_after) : 0;

      const micOffAt =
        item.speaker === 'Candidate' && item.custom?.mic === true
          ? to + pauseAfter
          : to;

      out.push({
        idx: i,
        part: p,
        from,
        to,
        micOffAt,
        item,
      });
    });

    out.sort((a, b) => a.from - b.from);
    return out;
  }

  function cuesForPart(part) {
    return state.cues.filter(c => c.part === part);
  }

  // Part end = max micOffAt among all cues in that part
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

    // Stop automatically when we cross part end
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
      micOn();
      state.activeMicCue = cue;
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
  // REVIEW SCREEN — simple static preview (no audio element)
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
  // PART RUNNER — uses absolute audio timeline; pauses between parts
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

    // Ensure mic is muted at the start of every part
    suspendMicTracks(true);
    state.micActive = false;
    renderMicStatus();

    // Fresh recorder segment for this part
    startPartRecorder(part);

    // Start/resume audio at the correct absolute position
    if (startAudio) {
      state.audioEl.currentTime = 0; // only for Part 1
    }
    await startPartAudio(part);

    // Wait until the part's true end (includes last Candidate micOffAt)
    const endT = partEndTime(part);
    if (endT > 0) await waitUntilAudioTime(endT);

    await sleep(200);

    // Pause audio + mic + recorder cleanly at the end of the part
    stopPartAudio();
    micOff();
    suspendMicTracks(true);
    await stopPartRecorder();
  }

  // ===========================================================================
  // MAIN FLOW
  // ===========================================================================
  async function runTest() {
    // Intro
    await screenGeneralInstructions();
    await screenHeadsetCheck();
    await screenMicTest();
    try { await requestMic(); suspendMicTracks(true); } catch(e) { console.warn(e); }

    // ---- Part 1 ----
    await runPart(1, {
      title: 'Part 1: Question & Answers',
      subtitle: 'In this first part, the examiner will ask you some questions about yourself.',
      hasIntro: true,
      startAudio: true,
    });
    await showFinishModal('part');
    await screenEndOfPart(1, 'Part 1: Question & Answers', 'Part 2');

    // ---- Part 2 (no intro; audio resumes from where Part 1 ended) ----
    await runPart(2, {
      title: 'Part 2: Cue Card',
      subtitle: '',
      hasIntro: false,
      startAudio: false,
    });
    await screenEndOfPart(2, 'Part 2: Cue Card', 'Part 3');

    // ---- Part 3 (intro; audio resumes) ----
    await runPart(3, {
      title: 'Part 3: Q&A (Cue Card)',
      subtitle: 'In this part you will be asked some more general questions based on the topic from Part 2.',
      hasIntro: true,
      startAudio: false,
    });
    await showFinishModal('test');

    // Merge + upload
    await mergeAndUpload();
  }

  // ===========================================================================
  // MERGE + UPLOAD
  // ===========================================================================
  async function mergeAndUpload() {
    const origResp = await fetch(AUDIO_URL);
    const origBuf = await origResp.arrayBuffer();

    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const origAudio = await ctx.decodeAudioData(origBuf);

    const candBuffers = [];
    for (const p of [1, 2, 3]) {
      const chunks = state.recordedByPart[p];
      if (!chunks || !chunks.length) continue;
      const ab = await new Blob(chunks, { type:'audio/webm' }).arrayBuffer();
      try { candBuffers.push(await ctx.decodeAudioData(ab)); }
      catch(e) { console.warn('decode fail part', p, e); }
    }

    const totalLen = origAudio.length + candBuffers.reduce((a, b) => a + b.length, 0);
    const chCount = Math.max(origAudio.numberOfChannels, ...candBuffers.map(b => b.numberOfChannels));
    const merged = ctx.createBuffer(chCount, totalLen, origAudio.sampleRate);

    let offset = 0;
    const copyIn = (buf) => {
      for (let ch = 0; ch < chCount; ch++) {
        const src = buf.getChannelData(Math.min(ch, buf.numberOfChannels - 1));
        merged.getChannelData(ch).set(src, offset);
      }
      offset += buf.length;
    };
    copyIn(origAudio);
    candBuffers.forEach(copyIn);

    const wav = audioBufferToWav(merged);
    await uploadToMoodleFilemanager(wav, 'ielts_speaking_response.wav');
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

  async function uploadToMoodleFilemanager(blob, filename) {
    const container = document.querySelector('.filemanager-container.card');
    if (!container) { console.warn('filemanager-container not found'); return; }
    const area = container.closest('.attachments') || container.parentElement;
    const hiddenInput = area?.querySelector('input[name$="_attachments"]');
    const itemid = hiddenInput?.value;
    const sesskey = document.querySelector('input[name="sesskey"]')?.value;
    if (!itemid || !sesskey) { console.warn('Missing itemid/sesskey'); return; }

    const fd = new FormData();
    fd.append('action','upload');
    fd.append('repo_upload_file', blob, filename);
    fd.append('itemid', itemid);
    fd.append('sesskey', sesskey);
    fd.append('author','IELTS Candidate');
    fd.append('title', filename);

    const base = document.querySelector('base')?.href || location.origin + '/';
    const url  = base + 'repository/repository_ajax.php?action=upload';

    try {
      const res = await fetch(url, { method:'POST', body: fd, credentials:'same-origin' });
      const json = await res.json();
      console.log('Upload response:', json);
      if (json?.fileid) {
        const msg = document.createElement('div');
        msg.textContent = `✅ Uploaded: ${filename}`;
        msg.style.cssText = 'padding:8px;color:#2a7;font-weight:600;';
        container.prepend(msg);
      }
    } catch(e) { console.error('Upload failed', e); }
  }

  // ===========================================================================
  // BOOT
  // ===========================================================================
  async function boot() {
    const resp = await fetch(DIALOG_URL);
    const data = await resp.json();
    state.dialog = data.list;
    state.cues = buildCues(state.dialog);

    // Console sanity check
    console.log('Cues built:', state.cues.length,
      'Part ends:', {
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



console.log(`ielts_academic_speaking_mock`);
(() => {
  'use strict';

  // ===========================================================================
  // CONFIG
  // ===========================================================================
  const AUDIO_URL  = 'https://1mn-io.github.io/mnio-blocks/l/ielts_academic_speaking_mock/sample/speaking_test.wav';
  const DIALOG_URL = 'https://1mn-io.github.io/mnio-blocks/l/ielts_academic_speaking_mock/sample/speaking_test.json';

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
    partRecorder: null,
    recordedByPart: { 1: [], 2: [], 3: [] },
    currentPart: 1,
    ui: null,
    avatarUrl: null,

    timerInterval: null,
    timerRemaining: 0,
    micActive: false,
    partRecorderStarted: false,
    rafId: null,
    activeCue: null,
    activeMicCue: null,
    partActive: false,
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
  // MIC STATUS + RECORDING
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

  function startPartRecorder(part) {
    if (!state.mediaStream || state.partRecorderStarted) return;
    state.partRecorderStarted = true;
    state.currentRecPart = part;
    const mr = new MediaRecorder(state.mediaStream, { mimeType: 'audio/webm' });
    mr.ondataavailable = e => {
      if (e.data && e.data.size) state.recordedByPart[part].push(e.data);
    };
    mr.start(200);
    state.partRecorder = mr;
  }

  function stopPartRecorder() {
    return new Promise(resolve => {
      const mr = state.partRecorder;
      if (!mr || mr.state === 'inactive') {
        state.partRecorderStarted = false;
        return resolve();
      }
      mr.onstop = () => { state.partRecorderStarted = false; state.partRecorder = null; resolve(); };
      mr.stop();
    });
  }

  function micOn() {
    if (state.micActive) return;
    if (!state.mediaStream) return;
    if (!state.partRecorderStarted) startPartRecorder(state.currentPart);
    state.micActive = true;
    suspendMicTracks(false);
    renderMicStatus();
    toggleRecCard(true);
  }

  function micOff() {
    if (!state.micActive) return;
    state.micActive = false;
    suspendMicTracks(true);
    renderMicStatus();
    toggleRecCard(false);
  }

  function toggleRecCard(show) {
    const card = $('#is-rec-card');
    if (card) card.classList.toggle('hidden', !show);
  }

  // ===========================================================================
  // ABSOLUTE TIMELINE CUES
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
      micOn();
      state.activeMicCue = cue;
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
  // END OF PART REVIEW (simple static preview)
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

    startPartRecorder(part);

    if (startAudio) state.audioEl.currentTime = 0;
    await startPartAudio(part);

    const endT = partEndTime(part);
    if (endT > 0) await waitUntilAudioTime(endT);

    await sleep(200);

    stopPartAudio();
    micOff();
    suspendMicTracks(true);
    await stopPartRecorder();
  }

  // ===========================================================================
  // FINAL AUDIO PREVIEW + MERGE + UPLOAD + FORM SUBMIT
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

  async function mergeRecordingsToWav() {
    const origResp = await fetch(AUDIO_URL);
    const origBuf = await origResp.arrayBuffer();

    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const origAudio = await ctx.decodeAudioData(origBuf);

    const candBuffers = [];
    for (const p of [1, 2, 3]) {
      const chunks = state.recordedByPart[p];
      if (!chunks || !chunks.length) continue;
      const ab = await new Blob(chunks, { type:'audio/webm' }).arrayBuffer();
      try { candBuffers.push(await ctx.decodeAudioData(ab)); }
      catch(e) { console.warn('decode fail part', p, e); }
    }

    const totalLen = origAudio.length + candBuffers.reduce((a, b) => a + b.length, 0);
    const chCount = Math.max(origAudio.numberOfChannels, ...candBuffers.map(b => b.numberOfChannels));
    const merged = ctx.createBuffer(chCount, totalLen, origAudio.sampleRate);

    let offset = 0;
    const copyIn = (buf) => {
      for (let ch = 0; ch < chCount; ch++) {
        const src = buf.getChannelData(Math.min(ch, buf.numberOfChannels - 1));
        merged.getChannelData(ch).set(src, offset);
      }
      offset += buf.length;
    };
    copyIn(origAudio);
    candBuffers.forEach(copyIn);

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
  // MOODLE UPLOAD + FORM SUBMIT (uses your responseform HTML)
  // ===========================================================================
  async function uploadToMoodleAndSubmit(blob, filename) {
    const form = document.getElementById('responseform') || document.querySelector('form[action*="processattempt.php"]');
    if (!form) {
      console.warn('responseform not found');
      return;
    }

    // Locate hidden fields from your form HTML:
    // <input type="hidden" name="q115:1_attachments" value="488075990">
    // <input type="hidden" name="sesskey" value="m1pMJ88oVa">
    const attachInput = form.querySelector('input[name$="_attachments"]');
    const sesskeyInput = form.querySelector('input[name="sesskey"]');
    const itemid = attachInput ? attachInput.value : null;
    const sesskey = sesskeyInput ? sesskeyInput.value : null;

    if (!itemid || !sesskey) {
      console.warn('Missing itemid or sesskey in responseform', { itemid, sesskey });
      return;
    }

    // 1) Upload the merged WAV into the Moodle draft file area via repository_ajax.php
    const fd = new FormData();
    fd.append('action', 'upload');
    fd.append('repo_upload_file', blob, filename);
    fd.append('itemid', itemid);
    fd.append('sesskey', sesskey);
    fd.append('env', 'filemanager');
    fd.append('author', 'IELTS Candidate');
    fd.append('title', filename);

    const uploadUrl = (new URL('repository/repository_ajax.php?action=upload', location.origin)).href;

    let uploaded = null;
    try {
      const res = await fetch(uploadUrl, { method: 'POST', body: fd, credentials: 'same-origin' });
      uploaded = await res.json();
      console.log('Moodle upload response:', uploaded);
    } catch (e) {
      console.error('Moodle upload failed:', e);
    }

    // 2) Also put a small HTML snippet into the TinyMCE answer textarea
    //    so the audio is referenced in the essay response (Moodle draft area).
    const answerTextarea = form.querySelector('textarea[name$="_answer"]');
    if (answerTextarea && uploaded?.url) {
      answerTextarea.value = `<p>Speaking test audio:</p><p><audio controls src="${uploaded.url}"></audio></p>`;
      // If TinyMCE is present, trigger save to sync the textarea
      const tinymce = window.tinyMCE;
      if (tinymce && tinymce.get(answerTextarea.id)) {
        tinymce.get(answerTextarea.id).setContent(answerTextarea.value);
        tinymce.get(answerTextarea.id).save();
      }
    }

    // 3) Optionally trigger the form submit button "Finish attempt ..."
    const finishBtn = form.querySelector('#mod_quiz-next-nav, input[name="next"]');
    if (finishBtn) {
      // Small delay to ensure the draft upload is committed
      await sleep(400);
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

    // Part 1
    await runPart(1, {
      title: 'Part 1: Question & Answers',
      subtitle: 'In this first part, the examiner will ask you some questions about yourself.',
      hasIntro: true,
      startAudio: true,
    });
    await showFinishModal('part');
    await screenEndOfPart(1, 'Part 1: Question & Answers', 'Part 2');

    // Part 2
    await runPart(2, {
      title: 'Part 2: Cue Card',
      subtitle: '',
      hasIntro: false,
      startAudio: false,
    });
    await screenEndOfPart(2, 'Part 2: Cue Card', 'Part 3');

    // Part 3
    await runPart(3, {
      title: 'Part 3: Q&A (Cue Card)',
      subtitle: 'In this part you will be asked some more general questions based on the topic from Part 2.',
      hasIntro: true,
      startAudio: false,
    });

    // Merge all audio into final WAV
    await mergeRecordingsToWav();

    // Final preview screen with audio player + Submit Test button
    await screenFinalPreviewAndSubmit();

    // Upload merged WAV to Moodle draft area and submit the attempt form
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




console.log(`ielts_academic_speaking_mock`);
(() => {
  'use strict';

  // ===========================================================================
  // CONFIG
  // ===========================================================================
  const AUDIO_URL  = 'https://1mn-io.github.io/mnio-blocks/l/ielts_academic_speaking_mock/sample/speaking_test.wav';
  const DIALOG_URL = 'https://1mn-io.github.io/mnio-blocks/l/ielts_academic_speaking_mock/sample/speaking_test.json';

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

    // Per-part storage now holds array of { cue, chunks } per mic window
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

    // Current mic window recorder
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
  // Each "mic": true Candidate cue starts a fresh MediaRecorder.
  // The recording is stopped at micOffAt and stored with its cue.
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
  // END OF PART REVIEW (simple static preview)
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
  // FINAL PREVIEW + MERGE (OVERLAY) + UPLOAD + SUBMIT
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
  // MERGE — overlay each recorded mic window at its cue.from on the
  // original timeline. Candidate voice will appear exactly when spoken.
  // ===========================================================================
  async function mergeRecordingsToWav() {
    const origResp = await fetch(AUDIO_URL);
    const origBuf  = await origResp.arrayBuffer();

    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const origAudio = await ctx.decodeAudioData(origBuf);
    const sampleRate = origAudio.sampleRate;
    const numCh = Math.max(origAudio.numberOfChannels, 1);

    // Decode every mic-window recording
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

    // Compute total length
    let maxEnd = origAudio.length;
    for (const w of windows) {
      const startSample = Math.round(w.cue.from * sampleRate);
      maxEnd = Math.max(maxEnd, startSample + w.buffer.length);
      maxEnd = Math.max(maxEnd, Math.round(w.cue.micOffAt * sampleRate));
    }

    const merged = ctx.createBuffer(numCh, maxEnd, sampleRate);

    // 1) Copy original audio from 0
    for (let ch = 0; ch < numCh; ch++) {
      const src = origAudio.getChannelData(Math.min(ch, origAudio.numberOfChannels - 1));
      merged.getChannelData(ch).set(src, 0);
    }

    // 2) Overlay each mic window at cue.from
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
  // MOODLE UPLOAD + FORM SUBMIT
  // ===========================================================================
  async function uploadToMoodleAndSubmit(blob, filename) {
    const form = document.getElementById('responseform') || document.querySelector('form[action*="processattempt.php"]');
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

    const fd = new FormData();
    fd.append('action', 'upload');
    fd.append('repo_upload_file', blob, filename);
    fd.append('itemid', itemid);
    fd.append('sesskey', sesskey);
    fd.append('env', 'filemanager');
    fd.append('author', 'IELTS Candidate');
    fd.append('title', filename);

    const uploadUrl = (new URL('repository/repository_ajax.php?action=upload', location.origin)).href;

    let uploaded = null;
    try {
      const res = await fetch(uploadUrl, { method: 'POST', body: fd, credentials: 'same-origin' });
      uploaded = await res.json();
      console.log('Moodle upload response:', uploaded);
    } catch (e) {
      console.error('Moodle upload failed:', e);
    }

    const answerTextarea = form.querySelector('textarea[name$="_answer"]');
    if (answerTextarea && uploaded?.url) {
      answerTextarea.value = `<p>Speaking test audio:</p><p><audio controls src="${uploaded.url}"></audio></p>`;
      const tinymce = window.tinyMCE;
      if (tinymce && tinymce.get(answerTextarea.id)) {
        tinymce.get(answerTextarea.id).setContent(answerTextarea.value);
        tinymce.get(answerTextarea.id).save();
      }
    }

    const finishBtn = form.querySelector('#mod_quiz-next-nav, input[name="next"]');
    if (finishBtn) {
      await sleep(400);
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




console.log(`ielts_academic_speaking_mock`);
(() => {
  'use strict';

  // ===========================================================================
  // CONFIG
  // ===========================================================================
  const AUDIO_URL  = 'https://1mn-io.github.io/mnio-blocks/l/ielts_academic_speaking_mock/sample/speaking_test.wav';
  const DIALOG_URL = 'https://1mn-io.github.io/mnio-blocks/l/ielts_academic_speaking_mock/sample/speaking_test.json';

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

    // Per-part storage now holds array of { cue, chunks } per mic window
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

    // Current mic window recorder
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
  // Each "mic": true Candidate cue starts a fresh MediaRecorder.
  // The recording is stopped at micOffAt and stored with its cue.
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
  // END OF PART REVIEW (simple static preview)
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
  // FINAL PREVIEW + MERGE (OVERLAY) + UPLOAD + SUBMIT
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
  // MERGE — overlay each recorded mic window at its cue.from on the
  // original timeline. Candidate voice will appear exactly when spoken.
  // ===========================================================================
  async function mergeRecordingsToWav() {
    const origResp = await fetch(AUDIO_URL);
    const origBuf  = await origResp.arrayBuffer();

    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const origAudio = await ctx.decodeAudioData(origBuf);
    const sampleRate = origAudio.sampleRate;
    const numCh = Math.max(origAudio.numberOfChannels, 1);

    // Decode every mic-window recording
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

    // Compute total length
    let maxEnd = origAudio.length;
    for (const w of windows) {
      const startSample = Math.round(w.cue.from * sampleRate);
      maxEnd = Math.max(maxEnd, startSample + w.buffer.length);
      maxEnd = Math.max(maxEnd, Math.round(w.cue.micOffAt * sampleRate));
    }

    const merged = ctx.createBuffer(numCh, maxEnd, sampleRate);

    // 1) Copy original audio from 0
    for (let ch = 0; ch < numCh; ch++) {
      const src = origAudio.getChannelData(Math.min(ch, origAudio.numberOfChannels - 1));
      merged.getChannelData(ch).set(src, 0);
    }

    // 2) Overlay each mic window at cue.from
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
  // MOODLE UPLOAD + FORM SUBMIT
  // ===========================================================================
  async function uploadToMoodleAndSubmit(blob, filename) {
    const form = document.getElementById('responseform') || document.querySelector('form[action*="processattempt.php"]');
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

    const fd = new FormData();
    fd.append('action', 'upload');
    fd.append('repo_upload_file', blob, filename);
    fd.append('itemid', itemid);
    fd.append('sesskey', sesskey);
    fd.append('env', 'filemanager');
    fd.append('author', 'IELTS Candidate');
    fd.append('title', filename);

    const uploadUrl = (new URL('repository/repository_ajax.php?action=upload', location.origin)).href;

    let uploaded = null;
    try {
      const res = await fetch(uploadUrl, { method: 'POST', body: fd, credentials: 'same-origin' });
      uploaded = await res.json();
      console.log('Moodle upload response:', uploaded);
    } catch (e) {
      console.error('Moodle upload failed:', e);
    }

    const answerTextarea = form.querySelector('textarea[name$="_answer"]');
    if (answerTextarea && uploaded?.url) {
      answerTextarea.value = `<p>Speaking test audio:</p><p><audio controls src="${uploaded.url}"></audio></p>`;
      const tinymce = window.tinyMCE;
      if (tinymce && tinymce.get(answerTextarea.id)) {
        tinymce.get(answerTextarea.id).setContent(answerTextarea.value);
        tinymce.get(answerTextarea.id).save();
      }
    }

    const finishBtn = form.querySelector('#mod_quiz-next-nav, input[name="next"]');
    if (finishBtn) {
      await sleep(400);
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

