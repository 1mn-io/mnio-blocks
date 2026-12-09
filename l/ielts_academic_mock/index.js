console.log(`ielts_academic_mock`);
(() => {
  // http://staging.ed-eco.1mn.io/pluginfile.php/54/mod_resource/content/1/ielts_2022_11_09.mp3


  //set..
  const _fn = {
    start_quiz: () => {
        const mE = document.querySelector('.quizstartbuttondiv');
        mE.style.display = `none`;
        //set..
        const submitBtn = mE.querySelector('[type="submit"]');
        submitBtn.click();

    }
  };

  setTimeout(() => {
    _fn.start_quiz();
  }, 0);

  (function () {
    // ---- Config ----
    const AUDIO_URL = 'http://staging.ed-eco.1mn.io/pluginfile.php/54/mod_resource/content/1/ielts_2022_11_09.mp3';

    // Timed events (ms since audio start) + "done" when finished
    const _evt_dur_ms = {
     // ques 1-7 (47038)

      2000: () => console.log('2s reached'),
      5000: () => console.log('5s reached'),
      9000: () => console.log('9s reached'),
      done: () => console.log('audio finished'),
    };

    // ---- Helpers ----
    const qp = (name) => new URLSearchParams(location.search).get(name);

    const audio = new Audio(AUDIO_URL);
    audio.preload = 'auto';
    audio.loop = false;

    // Collect numeric event times, sorted
    const eventTimes = Object.keys(_evt_dur_ms)
      .filter(k => k !== 'done')
      .map(Number)
      .sort((a, b) => a - b);

    // Track which events already fired (so seek/resume doesn't double-fire)
    const fired = new Set();
    let doneFired = false;
    let rafId = null;

    // --- NEW: throttle current-ms logging ---
    let lastLoggedSec = -1;
    function logCurrentMs(tMs) {
      const sec = Math.floor(tMs / 1000);
      if (sec !== lastLoggedSec) {
        lastLoggedSec = sec;
        console.log(`[mnio] curr ms: ${Math.round(tMs)} (${sec}s)`);
      }
    }
    // ---------------------------------------

    function fireDue() {
      const t = audio.currentTime * 1000;

      logCurrentMs(t); // <-- logs once per second

      for (const ms of eventTimes) {
        if (!fired.has(ms) && t >= ms) {
          fired.add(ms);
          try { _evt_dur_ms[ms](); } catch (e) { console.error(e); }
        }
      }
      if (!doneFired && audio.ended) {
        doneFired = true;
        try { _evt_dur_ms.done && _evt_dur_ms.done(); } catch (e) { console.error(e); }
        cancelAnimationFrame(rafId);
      } else {
        rafId = requestAnimationFrame(fireDue);
      }
    }

    function start() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(fireDue);
    }

    // ---- Start-point from query ----
    audio.addEventListener('loadedmetadata', () => {
      const startMs = Number(qp('mnio_aud_start_ms')) || 0;
      if (startMs > 0 && startMs < audio.duration * 1000) {
        audio.currentTime = startMs / 1000;
        for (const ms of eventTimes) {
          if (ms <= startMs) fired.add(ms);
        }
      }
    }, { once: true });

    audio.addEventListener('ended', () => {
      if (!doneFired) {
        doneFired = true;
        try { _evt_dur_ms.done && _evt_dur_ms.done(); } catch (e) { console.error(e); }
      }
      cancelAnimationFrame(rafId);
    });

    // Kick off playback (browsers may require a user gesture)
    audio.play().then(start).catch(err => {
      console.warn('[mnio] Autoplay blocked, waiting for user gesture:', err.message);
      const resume = () => {
        audio.play().then(start).catch(console.error);
        document.removeEventListener('click', resume, true);
      };
      document.addEventListener('click', resume, true);
    });
  })();
})();