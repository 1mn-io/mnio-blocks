console.log(`ielts_academic_mock`);
(() => {
  // http://staging.ed-eco.1mn.io/pluginfile.php/54/mod_resource/content/1/ielts_2022_11_09.mp3


  //set..
  let _var = {
    mnio_aud_start_ms: 0,
    aud: null,

  };
  const _fn = {
    pause_aud: () => {
        try {
        _var.aud.pause();
        } catch (err) {}
    },
    start_quiz: () => {
        try {

        let ui_mode = false;
        const mE = document.querySelector('.quizstartbuttondiv');
        mE.style.display = `none`;
        if (ui_mode) {
        //set..
        const submitBtn = mE.querySelector('[type="submit"]');
        submitBtn.click();            
        }
        if (mE && location.href.indexOf(`quiz/view.php`)!==-1) {
            /*
            <div class="singlebutton quizstartbuttondiv">
    <form method="post" action="http://staging.ed-eco.1mn.io/mod/quiz/startattempt.php">
            <input type="hidden" name="cmid" value="20">
            <input type="hidden" name="sesskey" value="bugv5QQne7">
        <button type="submit" class="btn btn-primary" id="single_button6b19a92aea0ab16">Continue the last preview</button>
    </form>
</div>
            */
           
            const quizStartDiv = document.querySelector('.quizstartbuttondiv');
            if (!quizStartDiv) {
                console.warn('⚠️ .quizstartbuttondiv not found');
                return;
            }

            const form = quizStartDiv.querySelector('form');
            if (!form) {
                console.warn('⚠️ form not found');
                return;
            }

            const url = form.action;
            console.log('🔗 Fetching URL:', url);

            fetch(url, {
                method: 'POST',
                body: new FormData(form),
            })
                .then(function (response) {
                console.log('✅ Fetch response status:', response.status);
                return response.text();
                })
                .then(function (html) {
                // ---- parse the HTML string ----
                const parser = new DOMParser();
                const doc = parser.parseFromString(html, 'text/html');

                // 1) Preferred: read the canonical link
                const canonical = doc.querySelector('link[rel="canonical"]');
                let attemptId = null;

                if (canonical) {
                    try {
                    const canonicalUrl = new URL(canonical.getAttribute('href'));
                    attemptId = canonicalUrl.searchParams.get('attempt');
                    } catch (e) {
                    console.warn('⚠️ Could not parse canonical URL', e);
                    }
                }

                // 2) Fallback: scan any link/script text for attempt=NNN
                if (!attemptId) {
                    const match = html.match(/attempt=(\d+)/);
                    if (match) attemptId = match[1];
                }

                console.log('🎯 Extracted attempt ID:', attemptId);

                if (attemptId) {
                    // Example: build the attempt URL yourself
                    const attemptUrl =
                    new URL('/mod/quiz/attempt.php', url).origin +
                    '/mod/quiz/attempt.php?attempt=' +
                    encodeURIComponent(attemptId) +
                    '&cmid=' +
                    encodeURIComponent(new FormData(form).get('cmid'));
                    console.log('➡️ Attempt URL:', attemptUrl);


                    //set..
                    location.href = `${attemptUrl}&mnio_aud_start_ms=${_var.mnio_aud_start_ms}&mnio_blocks=ielts_academic_mock`;
                }

                return { html, attemptId };
                })
                .catch(function (error) {
                console.error('❌ Fetch error:', error);
                });




                
            

        }

            
        } catch (err) {
            console.log(`err: _fn.start_quiz`);
            
        }

    }
  };
/*
  setTimeout(() => {
    _fn.start_quiz();
  }, 0);*/

  (function () {
    // ---- Config ----
    const AUDIO_URL = 'http://staging.ed-eco.1mn.io/pluginfile.php/54/mod_resource/content/1/ielts_2022_11_09.mp3';

    // Timed events (ms since audio start) + "done" when finished
    const _evt_dur_ms = {
     // ques 1-7 (47038)
      //39015: 
      43000: 
      () => {
        _fn.pause_aud();
       _fn.start_quiz();
      },

      219039: () => {
        location.href = `http://staging.ed-eco.1mn.io/mod/quiz/view.php?id=21`;
      },


      //end of part 1
      317016: () => {
        location.href = `http://staging.ed-eco.1mn.io/course/section.php?id=26`;

      },


      /*2000: () => console.log('2s reached'),
      5000: () => console.log('5s reached'),
      9000: () => console.log('9s reached'),*/
      done: () => console.log('audio finished'),
    };

    // ---- Helpers ----
    const qp = (name) => new URLSearchParams(location.search).get(name);

    const audio = new Audio(AUDIO_URL);
    //store..
    _var.aud = audio;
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
        let _ms = Math.round(tMs);
        console.log(`[mnio] curr ms: ${_ms} (${sec}s)`);

        //set..
        _var.mnio_aud_start_ms = _ms;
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
    const _play_aud = () => {
    audio.play().then(start).catch(err => {
      console.warn('[mnio] Autoplay blocked, waiting for user gesture:', err.message);
      const resume = () => {
        audio.play().then(start).catch(console.error);
        document.removeEventListener('click', resume, true);
      };
      document.addEventListener('click', resume, true);
    });
    };


    //check & play
    //if (location.href.indexOf(`quiz/attempt.php`)!==-1) {
        _play_aud();
    //}


  })();
})();