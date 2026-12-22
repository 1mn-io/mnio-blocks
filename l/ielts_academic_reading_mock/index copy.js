console.log(`ielts_academic_reading_mock`);
//(() => {
  // https://demo-ielts.inspera.com/player/?assessmentRunId=131013741&context=exam#/section/128125100/question/128121843/scorableItem/1
  https://example.com/mod/quiz/attempt.php?attempt=92&cmid=433&mnio_blocks=ielts_academic_reading_mock

//})();


console.log(`ielts_academic_reading_mock`);
(() => {
  'use strict';

  const form = document.getElementById('responseform');
  if (!form) return;
  document.getElementById('ielts-cd')?.remove();
  document.getElementById('ielts-cd-css')?.remove();

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const mk = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k === 'text') n.textContent = v;
      else n.setAttribute(k, v);
    }
    kids.flat().forEach(k => k && n.append(k));
    return n;
  };

  // ── 1. CSS ──
  document.head.append(mk('style', { id: 'ielts-cd-css', html: `
    html, body {
      margin: 0 !important; padding: 0 !important;
      height: 100% !important; overflow: hidden !important; background: #fff !important;
    }
    body > *:not(#ielts-cd) { display: none !important; }

    #ielts-cd {
      position: fixed; inset: 0; z-index: 99999;
      display: flex; flex-direction: column;
      background: #fff; color: #111;
      font-family: Arial, Helvetica, sans-serif;
    }

    .cd-top {
      height: 46px; flex: 0 0 46px; display: flex; align-items: center;
      justify-content: space-between; padding: 0 16px;
      border-bottom: 1px solid #e5e5e5; background: #fff;
    }
    .cd-brand { display: flex; align-items: baseline; gap: 12px; }
    .cd-logo { color: #e4002b; font-weight: 900; font-size: 22px; letter-spacing: .5px; }
    .cd-taker { font-size: 13px; color: #111; }
    .cd-icons { display: flex; align-items: center; gap: 16px; color: #222; }
    .cd-ic { display: inline-flex; }

    .cd-rubric {
      flex: 0 0 auto; margin: 10px 16px 8px; padding: 10px 14px;
      background: #eef1ee; border: 1px solid #dfe3df; border-radius: 4px;
      font-size: 13px; line-height: 1.35;
    }
    .cd-rubric strong { display: block; font-size: 14px; margin-bottom: 2px; }

    .cd-main {
      flex: 1 1 auto; position: relative; display: flex;
      overflow: hidden; padding: 0 16px 8px; min-height: 0;
    }
    .cd-part {
      display: none; width: 100%; height: 100%; overflow: hidden; min-height: 0;
    }
    .cd-part.is-active {
      display: flex !important; flex-direction: row; align-items: stretch; min-height: 0;
    }

    .cd-pane-passage {
      flex: 0 0 50%; width: 50%; height: 100%; overflow-y: auto; overflow-x: hidden;
      padding: 8px 20px 24px 8px; box-sizing: border-box;
      font-size: 14px; line-height: 1.55; min-height: 0;
    }
    .cd-pane-passage h2, .cd-pane-passage h3 {
      font-size: 18px; font-weight: 700; margin: 0 0 12px;
    }
    .cd-pane-passage p { margin: 0 0 12px; }

    .cd-divider {
      flex: 0 0 16px; width: 16px; height: 100%; position: relative;
      cursor: col-resize; display: flex; align-items: center; justify-content: center;
      user-select: none;
    }
    .cd-divider::before {
      content: ''; width: 5px; height: 100%; background: #bdbdbd;
    }
    .cd-divider-handle {
      position: absolute; width: 22px; height: 22px; background: #fff;
      border: 1px solid #888; border-radius: 2px;
      display: grid; place-items: center; font-size: 12px; color: #333;
      box-shadow: 0 1px 3px rgba(0,0,0,.18);
    }

    .cd-pane-questions {
      flex: 1 1 auto; width: 50%; height: 100%; overflow-y: auto; overflow-x: hidden;
      padding: 8px 8px 24px 20px; box-sizing: border-box;
      font-size: 14px; line-height: 1.5; min-height: 0;
    }

    #ielts-cd .que > .info,
    #ielts-cd .editquestion,
    #ielts-cd .que .info .badge,
    #ielts-cd .submitbtns,
    #ielts-cd .validationerror,
    #ielts-cd .questionflag,
    #ielts-cd h4.accesshide,
    #ielts-cd .DisplayTypeContainer__divider___hmq8O,
    #ielts-cd .DisplayTypeContainer__resizeBar___QW44l {
      display: none !important;
    }

    /* Hide original #question-47-2 offscreen for Moodle form/autosave */
    #question-47-2 {
      position: absolute !important;
      left: -9999px !important; top: -9999px !important;
      width: 1px !important; height: 1px !important;
      overflow: hidden !important; opacity: 0 !important;
      pointer-events: none !important;
    }

    /* Fake IELTS Part 2 UI */
    .cd-p2-rubric-title { font-size: 15px; font-weight: 700; margin: 0 0 8px; }
    .cd-p2-rubric-desc { font-size: 14px; margin: 0 0 16px; line-height: 1.5; }
    .cd-p2-listhead { font-size: 14px; font-weight: 700; margin: 0 0 10px; }
    .cd-p2-headings {
      display: flex; flex-direction: column; gap: 10px; margin-bottom: 26px;
    }
    .cd-p2-pill {
      display: inline-flex; align-items: center;
      padding: 6px 12px; border: 1px solid #222; border-radius: 3px;
      background: #fff; font-size: 13px; font-weight: 700; color: #111;
      cursor: grab; user-select: none; width: fit-content; max-width: 100%;
      transition: box-shadow .15s, border-color .15s;
    }
    .cd-p2-pill:hover { border-color: #2d7ff9; }
    .cd-p2-pill.is-dragging { opacity: .5; }
    .cd-p2-pill.is-selected {
      border-color: #2d7ff9; background: #eaf2ff;
      box-shadow: 0 2px 6px rgba(45, 127, 249, .25);
    }
    .cd-p2-pill.is-used { display: none; }

    /* Inline drop zones inside essay (for 14-17) */
    .cd-drop-zone {
      display: inline-flex !important;
      align-items: center; justify-content: center;
      min-width: 190px; height: 26px; padding: 2px 10px;
      margin: 2px 4px; vertical-align: middle;
      border: 1px dashed #2d7ff9; border-radius: 3px;
      background: #fff; color: #2d7ff9;
      font-size: 13px; font-weight: 700; cursor: pointer;
      box-sizing: border-box;
      transition: background .15s, border-color .15s;
    }
    .cd-drop-zone.is-over { background: #eaf2ff; border-style: solid; }
    .cd-drop-zone.is-filled {
      border-style: solid; border-color: #333;
      background: #fff; color: #111;
      min-width: 260px; padding: 4px 10px;
    }
    .cd-drop-zone.is-filled:hover { border-color: #e4002b; color: #e4002b; }

    #ielts-cd input.form-control.d-inline {
      width: 6em !important; height: 26px !important; padding: 0 6px !important;
      border: 1px dashed #2d7ff9 !important; border-radius: 3px !important;
      background: #fff !important; text-align: center;
      font-size: 13px; color: #111; display: inline-block !important;
    }

    .cd-pane-questions h5, .cd-pane-questions h4 {
      font-size: 14px; font-weight: 700; margin: 14px 0 8px;
    }
    .cd-pane-questions h5:first-child { margin-top: 0; }
    .cd-pane-questions p { margin: 0 0 10px; }
    .cd-pane-questions fieldset.answer { border: 0; padding: 0; margin: 0 0 14px; }
    .cd-pane-questions .form-check { margin-bottom: 4px; display: flex; align-items: center; gap: 6px; }

    #ielts-cd .que,
    #ielts-cd .que > .content,
    #ielts-cd .que .formulation,
    #ielts-cd .DisplayTypeContainer__sectionContent___jz-Md {
      margin: 0 !important; padding: 0 !important;
      border: 0 !important; background: transparent !important;
      max-width: none !important; height: auto !important; overflow: visible !important;
      display: block !important;
    }

    .cd-foot {
      height: 52px; flex: 0 0 52px;
      display: grid; grid-template-columns: 1fr auto 1fr;
      align-items: center; padding: 0 16px;
      border-top: 1px solid #e5e5e5; background: #fff;
      font-size: 13px;
    }
    .cd-foot-part { display: flex; align-items: baseline; gap: 10px; cursor: pointer; color: #555; }
    .cd-foot-part.is-active { color: #111; font-weight: 700; }
    .cd-foot-count { font-weight: 400; color: #777; }
    .cd-foot-mid { display: flex; align-items: center; gap: 20px; }
    .cd-foot-chips { display: flex; align-items: center; gap: 6px; }
    .cd-chip {
      border: 1px solid transparent; background: transparent;
      font: 600 13px/1 Arial, sans-serif; padding: 4px 6px;
      border-radius: 3px; cursor: pointer; color: #333;
    }
    .cd-chip.is-current { border-color: #2d7ff9; color: #111; }
    .cd-chip.is-answered { color: #0b6670; }
    .cd-foot-right { display: flex; align-items: center; justify-content: flex-end; gap: 14px; }
    .cd-submit {
      width: 46px; height: 36px; border: 0; border-radius: 3px;
      background: #b9b9b9; color: #fff; display: grid; place-items: center; cursor: pointer;
    }
    .cd-submit:hover { background: #999; }

    .cd-pager {
      position: fixed; right: 28px; bottom: 84px;
      display: flex; gap: 6px; z-index: 200000;
    }
    .cd-pager-btn {
      width: 40px; height: 40px; border: 0; border-radius: 3px;
      background: #2b2b2b; color: #fff; display: grid; place-items: center; cursor: pointer;
    }
    .cd-pager-btn:hover { background: #000; }
  `}));

  // ── 2. Split Part 1 & Part 3 ──
  const isPartHeader = (n) => /^(Part\s+\d+|Read\s+the\s+text)/i.test((n.textContent || '').trim());

  const splitQue = (que) => {
    const passagePane = mk('div', { class: 'cd-pane-passage' });
    const qPane = mk('div', { class: 'cd-pane-questions' });

    const formulation = que.querySelector('.formulation');
    if (!formulation) return { passagePane, qPane };

    const children = Array.from(formulation.children);
    let questionsStarted = false;

    for (const ch of children) {
      if (ch.tagName === 'H4' && ch.classList.contains('accesshide')) continue;
      if (ch.tagName === 'INPUT') continue;

      if (
        ch.classList.contains('question-rubric') ||
        ch.classList.contains('QTIAssessmentItem__QTIAssessmentItemWrapper___gZJ1b') ||
        ch.querySelector('.question-rubric, fieldset.answer, input[type="radio"], input[type="text"], input[type="checkbox"]') ||
        ch.classList.contains('DisplayTypeContainer__sectionContent___jz-Md') ||
        (ch.querySelector && ch.querySelector('#sectionContent'))
      ) {
        questionsStarted = true;
      }

      if (!questionsStarted) {
        if (isPartHeader(ch)) continue;
        if ((ch.textContent || '').trim() !== '' || ch.tagName === 'H2' || ch.tagName === 'H3') {
          passagePane.append(ch);
        }
      } else {
        qPane.append(ch);
      }
    }
    return { passagePane, qPane };
  };

  // ── 3. Build Fake IELTS Part 2 with 4 inline drop zones in exact essay positions ──
  const buildFakePart2 = () => {
    const leftPane = mk('div', { class: 'cd-pane-passage' });
    const rightPane = mk('div', { class: 'cd-pane-questions' });

    const q2 = $('#question-47-2', form);
    const qtext = q2?.querySelector('.qtext');
    const hiddenInputs = [
      $('input[name="q47:2_p1"]', form),
      $('input[name="q47:2_p2"]', form),
      $('input[name="q47:2_p3"]', form),
      $('input[name="q47:2_p4"]', form)
    ];

    // Extract unique headings choice1..choice7
    const headingTexts = [];
    const seenChoice = new Set();
    $$('.draghome', q2).forEach(dh => {
      const cls = [...dh.classList].find(c => /^choice\d+$/.test(c));
      if (!cls) return;
      const val = cls.replace('choice', '');
      if (seenChoice.has(val)) return;
      seenChoice.add(val);
      headingTexts.push({ value: val, text: dh.textContent.trim() });
    });
    headingTexts.sort((a, b) => Number(a.value) - Number(b.value));

    // Build 4 drop zones (14..17)
    const dropEls = [0, 1, 2, 3].map(idx =>
      mk('span', {
        class: 'cd-drop-zone',
        'data-idx': String(idx),
        'data-q': String(14 + idx),
        text: String(14 + idx)
      })
    );

    // Build 7 heading pills
    const pillEls = headingTexts.map(item =>
      mk('div', {
        class: 'cd-p2-pill',
        'data-val': item.value,
        draggable: 'true',
        text: item.text
      })
    );

    const syncFromHidden = () => {
      const usedVals = new Set();
      hiddenInputs.forEach((inp, idx) => {
        const val = (inp?.value || '0').trim();
        const zone = dropEls[idx];
        if (!zone) return;
        if (val && val !== '0') {
          usedVals.add(val);
          const item = headingTexts.find(h => String(h.value) === String(val));
          zone.textContent = item ? item.text : `Choice ${val}`;
          zone.classList.add('is-filled');
        } else {
          zone.textContent = String(14 + idx);
          zone.classList.remove('is-filled');
        }
      });
      pillEls.forEach(pill => {
        pill.classList.toggle('is-used', usedVals.has(pill.dataset.val));
      });
    };

    const assignPill = (idx, val) => {
      const inp = hiddenInputs[idx];
      if (!inp) return;
      inp.value = String(val || '0');
      inp.dispatchEvent(new Event('change', { bubbles: true }));
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      syncFromHidden();
      refreshChips();
    };

    // Interaction: click-to-select or drag-to-drop
    let selectedPill = null;
    pillEls.forEach(pill => {
      pill.addEventListener('click', () => {
        if (pill.classList.contains('is-used')) return;
        if (selectedPill === pill) {
          pill.classList.remove('is-selected');
          selectedPill = null;
        } else {
          pillEls.forEach(p => p.classList.remove('is-selected'));
          pill.classList.add('is-selected');
          selectedPill = pill;
        }
      });

      pill.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', pill.dataset.val);
        pill.classList.add('is-dragging');
      });
      pill.addEventListener('dragend', () => {
        pill.classList.remove('is-dragging');
      });
    });

    dropEls.forEach((zone, idx) => {
      zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('is-over');
      });
      zone.addEventListener('dragleave', () => {
        zone.classList.remove('is-over');
      });
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('is-over');
        const val = e.dataTransfer.getData('text/plain');
        if (val) assignPill(idx, val);
      });
      zone.addEventListener('click', () => {
        if (selectedPill) {
          assignPill(idx, selectedPill.dataset.val);
          selectedPill.classList.remove('is-selected');
          selectedPill = null;
        } else if (zone.classList.contains('is-filled')) {
          assignPill(idx, 0);
        }
      });
    });

    // ── Populate Left Pane: Passage + inline drop zones ──
    if (qtext) {
      const children = Array.from(qtext.children);
      let zoneIdx = 0;

      for (const ch of children) {
        const txt = (ch.textContent || '').trim();

        // Skip duplicate rubric title/instructions and empty titles
        if (/^(Part\s+2|Read\s+the\s+text)/i.test(txt)) continue;
        if (ch.tagName === 'H3' && !txt) continue;

        const clone = ch.cloneNode(true);

        // Find ANY drop span inside (place1..place4 or place drop)
        const placeSpans = $$('span.drop', clone);
        if (placeSpans.length) {
          placeSpans.forEach(sp => {
            const z = dropEls[zoneIdx++];
            if (z) sp.replaceWith(z);
          });
          // If the paragraph still has just nbsp or &nbsp; + space, clean it
          leftPane.append(clone);
          continue;
        }

        // Remove leftover empty <p> or <p>&nbsp;</p> immediately before a drop zone
        if (!txt && clone.tagName === 'P') continue;

        leftPane.append(clone);
      }

      // Fallback: if any of 4 zones weren't placed, insert before each corresponding paragraph
      while (zoneIdx < 4) {
        const z = dropEls[zoneIdx++];
        leftPane.append(mk('p', {}, z));
      }
    }

    // ── Populate Right Pane: Questions 14–17 + List of Headings ──
    const rubricBlock = mk('div', { class: 'cd-p2-rubric' },
      mk('h5', { class: 'cd-p2-rubric-title', text: 'Questions 14–17' }),
      mk('p', { class: 'cd-p2-rubric-desc', text: 'The text has four sections. Choose the correct heading for each section and move it into the gap.' }),
      mk('div', { class: 'cd-p2-listhead', text: 'List of Headings' }),
      mk('div', { class: 'cd-p2-headings' }, ...pillEls)
    );
    rightPane.append(rubricBlock);

    const q3 = $('#question-47-3', form);
    const q4 = $('#question-47-4', form);
    if (q3) rightPane.append(q3);
    if (q4) rightPane.append(q4);

    syncFromHidden();

    return { leftPane, rightPane };
  };

  // ── 4. Build Shell ──
  const root = mk('div', { id: 'ielts-cd' });

  const top = mk('header', { class: 'cd-top' },
    mk('div', { class: 'cd-brand' },
      mk('span', { class: 'cd-logo', text: 'IELTS' }),
      mk('span', { class: 'cd-taker', text: 'Test taker ID' })
    ),
    mk('div', { class: 'cd-icons', html: `
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M2 8a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/></svg></span>
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 21h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 20h4L19 9l-4-4L4 16z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m13.5 6.5 4 4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></span>
    `})
  );

  const rubric = mk('div', { class: 'cd-rubric' },
    mk('strong', { id: 'cd-part-title', text: 'Part 2' }),
    mk('span', { id: 'cd-part-desc', text: 'Read the text and answer questions 14–26.' })
  );

  const main = mk('main', { class: 'cd-main' });

  const p1 = splitQue($('#question-47-1', form));
  const p1Wrap = mk('div', { class: 'cd-part', 'data-part': '1' });
  const p1Div = mk('div', { class: 'cd-divider' }, mk('div', { class: 'cd-divider-handle', text: '↔' }));
  p1Wrap.append(p1.passagePane, p1Div, p1.qPane);

  const p2 = buildFakePart2();
  const p2Wrap = mk('div', { class: 'cd-part', 'data-part': '2' });
  const p2Div = mk('div', { class: 'cd-divider' }, mk('div', { class: 'cd-divider-handle', text: '↔' }));
  p2Wrap.append(p2.leftPane, p2Div, p2.rightPane);

  const p3 = splitQue($('#question-47-5', form));
  const p3Wrap = mk('div', { class: 'cd-part', 'data-part': '3' });
  const p3Div = mk('div', { class: 'cd-divider' }, mk('div', { class: 'cd-divider-handle', text: '↔' }));
  p3Wrap.append(p3.passagePane, p3Div, p3.qPane);

  const makeResizable = (divider, leftEl, container) => {
    let dragging = false;
    divider.addEventListener('mousedown', (e) => {
      dragging = true;
      document.body.style.cursor = 'col-resize';
      e.preventDefault();
    });
    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      const rect = container.getBoundingClientRect();
      const pct = Math.max(20, Math.min(80, ((e.clientX - rect.left) / rect.width) * 100));
      leftEl.style.flex = `0 0 ${pct}%`;
      leftEl.style.width = `${pct}%`;
    });
    window.addEventListener('mouseup', () => {
      dragging = false;
      document.body.style.cursor = '';
    });
  };
  makeResizable(p1Div, p1.passagePane, p1Wrap);
  makeResizable(p2Div, p2.leftPane, p2Wrap);
  makeResizable(p3Div, p3.passagePane, p3Wrap);

  main.append(p1Wrap, p2Wrap, p3Wrap);

  // Footer
  const foot = mk('footer', { class: 'cd-foot' });
  const f1 = mk('div', { class: 'cd-foot-part', 'data-part': '1' },
    mk('span', { class: 'cd-foot-label', text: 'Part 1' }),
    mk('span', { class: 'cd-foot-count', text: '0 of 13' })
  );

  const part2Chips = mk('div', { class: 'cd-foot-chips' });
  const CHIPS = [
    { n: 14, label: '14' }, { n: 15, label: '15' }, { n: 16, label: '16' }, { n: 17, label: '17' },
    { n: 18, label: '18–19' }, { n: 20, label: '20–21' }, { n: 22, label: '22–23' },
    { n: 24, label: '24' }, { n: 25, label: '25' }, { n: 26, label: '26' }
  ];
  CHIPS.forEach(c => {
    part2Chips.append(mk('button', { type: 'button', class: 'cd-chip', 'data-n': c.n, text: c.label }));
  });

  const f2 = mk('div', { class: 'cd-foot-mid' },
    mk('div', { class: 'cd-foot-part is-active', 'data-part': '2' },
      mk('span', { class: 'cd-foot-label', text: 'Part 2' })
    ),
    part2Chips
  );

  const f3 = mk('div', { class: 'cd-foot-part', 'data-part': '3' },
    mk('span', { class: 'cd-foot-label', text: 'Part 3' }),
    mk('span', { class: 'cd-foot-count', text: '0 of 14' })
  );

  const submit = mk('button', { type: 'button', class: 'cd-submit', 'aria-label': 'Submit',
    html: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' });
  submit.addEventListener('click', () => {
    const real = document.getElementById('mod_quiz-next-nav');
    if (real) real.click(); else form.submit();
  });
  foot.append(f1, f2, mk('div', { class: 'cd-foot-right' }, f3, submit));

  const pager = mk('div', { class: 'cd-pager' },
    mk('button', { type: 'button', class: 'cd-pager-btn', 'aria-label': 'Previous',
      html: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' }),
    mk('button', { type: 'button', class: 'cd-pager-btn', 'aria-label': 'Next',
      html: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' })
  );

  root.append(top, rubric, main, foot, pager);
  document.body.append(root);

  const partsMeta = {
    1: { name: 'Part 1', desc: 'Read the text and answer questions 1–13.' },
    2: { name: 'Part 2', desc: 'Read the text and answer questions 14–26.' },
    3: { name: 'Part 3', desc: 'Read the text and answer questions 27–40.' }
  };
  const setPart = (n) => {
    $$('.cd-part', main).forEach(p => p.classList.toggle('is-active', p.dataset.part === String(n)));
    $$('.cd-foot-part', foot).forEach(p => p.classList.toggle('is-active', p.dataset.part === String(n)));
    $('#cd-part-title').textContent = partsMeta[n].name;
    $('#cd-part-desc').textContent = partsMeta[n].desc;
    part2Chips.style.display = (n === 2) ? '' : 'none';
    refreshChips();
  };

  f1.addEventListener('click', () => setPart(1));
  f2.querySelector('.cd-foot-part').addEventListener('click', () => setPart(2));
  f3.addEventListener('click', () => setPart(3));

  const findInput = (n) => {
    if (n >= 14 && n <= 17) return $(`[name="q47:2_p${n - 13}"]`, form);
    if (n >= 18 && n <= 23) {
      const sub = Math.floor((n - 18) / 2) + 1;
      return $(`input[name^="q47:3_sub${sub}_choice"]`, form);
    }
    if (n >= 24 && n <= 26) return $(`[name="q47:4_sub${n - 23}_answer"]`, form);
    return null;
  };
  const isAnswered = (n) => {
    const inp = findInput(n);
    if (!inp) return false;
    if (inp.type === 'checkbox') {
      const base = inp.name.replace(/_choice\d+$/, '');
      return $$(`input[type="checkbox"][name^="${base}_choice"]`, form).some(c => c.checked);
    }
    return (inp.value || '').trim() !== '' && inp.value !== '0';
  };
  const scrollToN = (n) => {
    const inp = findInput(n);
    if (!inp) return;
    const target = inp.closest('.place, p, fieldset, .form-check') || inp;
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  const refreshChips = () => {
    $$('.cd-chip', part2Chips).forEach(c => c.classList.toggle('is-answered', isAnswered(+c.dataset.n)));
  };
  $$('.cd-chip', part2Chips).forEach(c => {
    c.addEventListener('click', () => {
      const n = +c.dataset.n;
      $$('.cd-chip', part2Chips).forEach(x => x.classList.remove('is-current'));
      c.classList.add('is-current');
      scrollToN(n);
    });
  });
  form.addEventListener('change', refreshChips, true);
  form.addEventListener('input', refreshChips, true);

  const order = CHIPS.map(c => c.n);
  let curIdx = 0;
  const setCur = (i) => {
    curIdx = Math.max(0, Math.min(order.length - 1, i));
    const n = order[curIdx];
    $$('.cd-chip', part2Chips).forEach(x => x.classList.toggle('is-current', +x.dataset.n === n));
    scrollToN(n);
  };
  pager.children[0].addEventListener('click', () => setCur(curIdx - 1));
  pager.children[1].addEventListener('click', () => setCur(curIdx + 1));

  setPart(2);
  setCur(0);
})();



//set..
console.log(`ielts_academic_reading_mock`);
(() => {
  'use strict';

  const form = document.getElementById('responseform');
  if (!form) return;
  document.getElementById('ielts-cd')?.remove();
  document.getElementById('ielts-cd-css')?.remove();

  const $  = (s, r = document) => (r && r.querySelector ? r.querySelector(s) : null);
  const $$ = (s, r = document) => (r && r.querySelectorAll ? Array.from(r.querySelectorAll(s)) : []);
  const mk = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k === 'text') n.textContent = v;
      else n.setAttribute(k, v);
    }
    kids.flat().forEach(k => k && n.append(k));
    return n;
  };

  // ── 1. CSS ──
  document.head.append(mk('style', { id: 'ielts-cd-css', html: `
    html, body {
      margin: 0 !important; padding: 0 !important;
      height: 100% !important; overflow: hidden !important; background: #fff !important;
    }
    body > *:not(#ielts-cd) { display: none !important; }

    #ielts-cd {
      position: fixed; inset: 0; z-index: 99999;
      display: flex; flex-direction: column;
      background: #fff; color: #111;
      font-family: Arial, Helvetica, sans-serif;
    }

    .cd-top {
      height: 46px; flex: 0 0 46px; display: flex; align-items: center;
      justify-content: space-between; padding: 0 16px;
      border-bottom: 1px solid #e5e5e5; background: #fff;
    }
    .cd-brand { display: flex; align-items: baseline; gap: 12px; }
    .cd-logo { color: #e4002b; font-weight: 900; font-size: 22px; letter-spacing: .5px; }
    .cd-taker { font-size: 13px; color: #111; }
    .cd-icons { display: flex; align-items: center; gap: 16px; color: #222; }
    .cd-ic { display: inline-flex; }

    .cd-rubric {
      flex: 0 0 auto; margin: 10px 16px 8px; padding: 10px 14px;
      background: #eef1ee; border: 1px solid #dfe3df; border-radius: 4px;
      font-size: 13px; line-height: 1.35;
    }
    .cd-rubric strong { display: block; font-size: 14px; margin-bottom: 2px; }

    .cd-main {
      flex: 1 1 auto; position: relative; display: flex;
      overflow: hidden; padding: 0 16px 8px; min-height: 0;
    }
    .cd-part {
      display: none; width: 100%; height: 100%; overflow: hidden; min-height: 0;
    }
    .cd-part.is-active {
      display: flex !important; flex-direction: row; align-items: stretch; min-height: 0;
    }

    .cd-pane-passage {
      flex: 0 0 50%; width: 50%; height: 100%; overflow-y: auto; overflow-x: hidden;
      padding: 8px 20px 24px 8px; box-sizing: border-box;
      font-size: 14px; line-height: 1.55; min-height: 0;
    }
    .cd-pane-passage h2, .cd-pane-passage h3 {
      font-size: 18px; font-weight: 700; margin: 0 0 12px;
    }
    .cd-pane-passage p { margin: 0 0 12px; }

    .cd-divider {
      flex: 0 0 16px; width: 16px; height: 100%; position: relative;
      cursor: col-resize; display: flex; align-items: center; justify-content: center;
      user-select: none;
    }
    .cd-divider::before { content: ''; width: 5px; height: 100%; background: #bdbdbd; }
    .cd-divider-handle {
      position: absolute; width: 22px; height: 22px; background: #fff;
      border: 1px solid #888; border-radius: 2px;
      display: grid; place-items: center; font-size: 12px; color: #333;
      box-shadow: 0 1px 3px rgba(0,0,0,.18);
    }

    .cd-pane-questions {
      flex: 1 1 auto; width: 50%; height: 100%; overflow-y: auto; overflow-x: hidden;
      padding: 8px 8px 24px 20px; box-sizing: border-box;
      font-size: 14px; line-height: 1.5; min-height: 0;
    }

    #ielts-cd .que > .info,
    #ielts-cd .editquestion,
    #ielts-cd .que .info .badge,
    #ielts-cd .submitbtns,
    #ielts-cd .validationerror,
    #ielts-cd .questionflag,
    #ielts-cd h4.accesshide,
    #ielts-cd .DisplayTypeContainer__divider___hmq8O,
    #ielts-cd .DisplayTypeContainer__resizeBar___QW44l {
      display: none !important;
    }

    #question-47-2 {
      position: absolute !important;
      left: -9999px !important; top: -9999px !important;
      width: 1px !important; height: 1px !important;
      overflow: hidden !important; opacity: 0 !important;
      pointer-events: none !important;
    }

    /* Fake IELTS Part 2 UI */
    .cd-p2-rubric-title { font-size: 15px; font-weight: 700; margin: 0 0 8px; }
    .cd-p2-rubric-desc { font-size: 14px; margin: 0 0 16px; line-height: 1.5; }
    .cd-p2-listhead { font-size: 14px; font-weight: 700; margin: 0 0 10px; }
    .cd-p2-headings { display: flex; flex-direction: column; gap: 10px; margin-bottom: 26px; }
    .cd-p2-pill {
      display: inline-flex; align-items: center;
      padding: 6px 12px; border: 1px solid #222; border-radius: 3px;
      background: #fff; font-size: 13px; font-weight: 700; color: #111;
      cursor: grab; user-select: none; width: fit-content; max-width: 100%;
      transition: box-shadow .15s, border-color .15s;
    }
    .cd-p2-pill:hover { border-color: #2d7ff9; }
    .cd-p2-pill.is-dragging { opacity: .5; }
    .cd-p2-pill.is-selected {
      border-color: #2d7ff9; background: #eaf2ff;
      box-shadow: 0 2px 6px rgba(45, 127, 249, .25);
    }
    .cd-p2-pill.is-used { display: none; }

    /* Inline drop zones inside essay */
    .cd-drop-zone {
      display: inline-flex !important;
      align-items: center; justify-content: center;
      min-width: 190px; height: 26px; padding: 2px 10px;
      margin: 2px 4px; vertical-align: middle;
      border: 1px dashed #2d7ff9; border-radius: 3px;
      background: #fff; color: #2d7ff9;
      font-size: 13px; font-weight: 700; cursor: pointer;
      box-sizing: border-box;
      transition: background .15s, border-color .15s, box-shadow .15s;
    }
    .cd-drop-zone.is-over { background: #eaf2ff; border-style: solid; }
    .cd-drop-zone.is-filled {
      border-style: solid; border-color: #333;
      background: #fff; color: #111;
      min-width: 260px; padding: 4px 10px;
    }
    .cd-drop-zone.is-filled:hover { border-color: #e4002b; color: #e4002b; }
    .cd-drop-zone.is-highlight {
      box-shadow: 0 0 0 2px #2d7ff9;
      background: #eaf2ff;
    }

    /* Prompt highlight + numbered badge for Part 1 & Part 3 */
    .ielts-prompt {
      position: relative;
      scroll-margin-top: 12px;
      border-radius: 3px;
      transition: background .25s;
    }
    .ielts-prompt.is-highlight {
      background: #eaf2ff;
      outline: 2px solid #2d7ff9;
      padding-left: 32px;
    }
    .ielts-prompt.is-highlight > .ielts-prompt-num {
      display: inline-flex;
    }
    .ielts-prompt-num {
      display: none;
      position: absolute; left: 4px; top: 2px;
      width: 22px; height: 22px;
      align-items: center; justify-content: center;
      border: 1px solid #2d7ff9; border-radius: 3px;
      background: #fff; color: #111;
      font-size: 12px; font-weight: 700;
    }

    #ielts-cd input.form-control.d-inline {
      width: 6em !important; height: 26px !important; padding: 0 6px !important;
      border: 1px dashed #2d7ff9 !important; border-radius: 3px !important;
      background: #fff !important; text-align: center;
      font-size: 13px; color: #111; display: inline-block !important;
    }

    .cd-pane-questions h5, .cd-pane-questions h4 {
      font-size: 14px; font-weight: 700; margin: 14px 0 8px;
    }
    .cd-pane-questions h5:first-child { margin-top: 0; }
    .cd-pane-questions p { margin: 0 0 10px; }
    .cd-pane-questions fieldset.answer { border: 0; padding: 0; margin: 0 0 14px; }
    .cd-pane-questions .form-check { margin-bottom: 4px; display: flex; align-items: center; gap: 6px; }

    #ielts-cd .que,
    #ielts-cd .que > .content,
    #ielts-cd .que .formulation,
    #ielts-cd .DisplayTypeContainer__sectionContent___jz-Md {
      margin: 0 !important; padding: 0 !important;
      border: 0 !important; background: transparent !important;
      max-width: none !important; height: auto !important; overflow: visible !important;
      display: block !important;
    }

    /* Bottom bar */
    .cd-foot {
      height: 52px; flex: 0 0 52px;
      display: grid; grid-template-columns: 1fr auto 1fr;
      align-items: center; padding: 0 16px;
      border-top: 1px solid #e5e5e5; background: #fff;
      font-size: 13px;
    }
    .cd-foot-part {
      display: flex; align-items: center; gap: 10px; cursor: pointer; color: #555;
      white-space: nowrap;
    }
    .cd-foot-part.is-active { color: #111; font-weight: 700; }
    .cd-foot-count { font-weight: 400; color: #777; }
    .cd-foot-mid { display: flex; align-items: center; gap: 18px; }
    .cd-foot-chips { display: flex; align-items: center; gap: 4px; flex-wrap: nowrap; }
    .cd-foot-right { display: flex; align-items: center; justify-content: flex-end; gap: 14px; }

    .cd-chip {
      border: 1px solid transparent; background: transparent;
      font: 600 13px/1 Arial, sans-serif; padding: 4px 6px;
      border-radius: 3px; cursor: pointer; color: #333;
      white-space: nowrap;
    }
    .cd-chip:hover { border-color: #cbd5e1; }
    .cd-chip.is-current { border-color: #2d7ff9; color: #111; }
    .cd-chip.is-answered { color: #0b6670; font-weight: 700; }

    .cd-submit {
      width: 46px; height: 36px; border: 0; border-radius: 3px;
      background: #b9b9b9; color: #fff; display: grid; place-items: center; cursor: pointer;
    }
    .cd-submit:hover { background: #999; }

    .cd-pager {
      position: fixed; right: 28px; bottom: 84px;
      display: flex; gap: 6px; z-index: 200000;
    }
    .cd-pager-btn {
      width: 40px; height: 40px; border: 0; border-radius: 3px;
      background: #2b2b2b; color: #fff; display: grid; place-items: center; cursor: pointer;
    }
    .cd-pager-btn:hover { background: #000; }
  `}));

  // ── 2. Split Part 1 & Part 3 ──
  const isPartHeader = (n) => /^(Part\s+\d+|Read\s+the\s+text)/i.test((n.textContent || '').trim());

  const splitQue = (que) => {
    const passagePane = mk('div', { class: 'cd-pane-passage' });
    const qPane = mk('div', { class: 'cd-pane-questions' });
    if (!que) return { passagePane, qPane };

    const formulation = que.querySelector('.formulation');
    if (!formulation) return { passagePane, qPane };

    const children = Array.from(formulation.children);
    let questionsStarted = false;

    for (const ch of children) {
      if (ch.tagName === 'H4' && ch.classList.contains('accesshide')) continue;
      if (ch.tagName === 'INPUT') continue;

      if (
        ch.classList.contains('question-rubric') ||
        ch.classList.contains('QTIAssessmentItem__QTIAssessmentItemWrapper___gZJ1b') ||
        (ch.querySelector && ch.querySelector('.question-rubric, fieldset.answer, input[type="radio"], input[type="text"], input[type="checkbox"]')) ||
        ch.classList.contains('DisplayTypeContainer__sectionContent___jz-Md') ||
        (ch.querySelector && ch.querySelector('#sectionContent'))
      ) {
        questionsStarted = true;
      }

      if (!questionsStarted) {
        if (isPartHeader(ch)) continue;
        if ((ch.textContent || '').trim() !== '' || ch.tagName === 'H2' || ch.tagName === 'H3') {
          passagePane.append(ch);
        }
      } else {
        qPane.append(ch);
      }
    }
    return { passagePane, qPane };
  };

  // ── 3. Build Fake IELTS Part 2 ──
  const buildFakePart2 = () => {
    const leftPane = mk('div', { class: 'cd-pane-passage' });
    const rightPane = mk('div', { class: 'cd-pane-questions' });

    const q2 = $('#question-47-2', form);
    const qtext = q2?.querySelector('.qtext');
    const hiddenInputs = [
      $('input[name="q47:2_p1"]', form),
      $('input[name="q47:2_p2"]', form),
      $('input[name="q47:2_p3"]', form),
      $('input[name="q47:2_p4"]', form)
    ];

    const headingTexts = [];
    const seenChoice = new Set();
    $$('.draghome', q2).forEach(dh => {
      const cls = [...dh.classList].find(c => /^choice\d+$/.test(c));
      if (!cls) return;
      const val = cls.replace('choice', '');
      if (seenChoice.has(val)) return;
      seenChoice.add(val);
      headingTexts.push({ value: val, text: dh.textContent.trim() });
    });
    headingTexts.sort((a, b) => Number(a.value) - Number(b.value));

    const dropEls = [0, 1, 2, 3].map(idx =>
      mk('span', {
        class: 'cd-drop-zone',
        'data-idx': String(idx),
        'data-q': String(14 + idx),
        id: `ielts-q-${14 + idx}`,
        text: String(14 + idx)
      })
    );

    const pillEls = headingTexts.map(item =>
      mk('div', {
        class: 'cd-p2-pill',
        'data-val': item.value,
        draggable: 'true',
        text: item.text
      })
    );

    const syncFromHidden = () => {
      const usedVals = new Set();
      hiddenInputs.forEach((inp, idx) => {
        const val = (inp?.value || '0').trim();
        const zone = dropEls[idx];
        if (!zone) return;
        if (val && val !== '0') {
          usedVals.add(val);
          const item = headingTexts.find(h => String(h.value) === String(val));
          zone.textContent = item ? item.text : `Choice ${val}`;
          zone.classList.add('is-filled');
        } else {
          zone.textContent = String(14 + idx);
          zone.classList.remove('is-filled');
        }
      });
      pillEls.forEach(pill => {
        pill.classList.toggle('is-used', usedVals.has(pill.dataset.val));
      });
    };

    const assignPill = (idx, val) => {
      const inp = hiddenInputs[idx];
      if (!inp) return;
      inp.value = String(val || '0');
      inp.dispatchEvent(new Event('change', { bubbles: true }));
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      syncFromHidden();
      refreshAll();
    };

    let selectedPill = null;
    pillEls.forEach(pill => {
      pill.addEventListener('click', () => {
        if (pill.classList.contains('is-used')) return;
        if (selectedPill === pill) {
          pill.classList.remove('is-selected');
          selectedPill = null;
        } else {
          pillEls.forEach(p => p.classList.remove('is-selected'));
          pill.classList.add('is-selected');
          selectedPill = pill;
        }
      });
      pill.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', pill.dataset.val);
        pill.classList.add('is-dragging');
      });
      pill.addEventListener('dragend', () => pill.classList.remove('is-dragging'));
    });

    dropEls.forEach((zone, idx) => {
      zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('is-over');
      });
      zone.addEventListener('dragleave', () => zone.classList.remove('is-over'));
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('is-over');
        const val = e.dataTransfer.getData('text/plain');
        if (val) assignPill(idx, val);
      });
      zone.addEventListener('click', () => {
        if (selectedPill) {
          assignPill(idx, selectedPill.dataset.val);
          selectedPill.classList.remove('is-selected');
          selectedPill = null;
        } else if (zone.classList.contains('is-filled')) {
          assignPill(idx, 0);
        }
      });
    });

    if (qtext) {
      const children = Array.from(qtext.children);
      let zoneIdx = 0;

      for (const ch of children) {
        const txt = (ch.textContent || '').trim();
        if (/^(Part\s+2|Read\s+the\s+text)/i.test(txt)) continue;
        if (ch.tagName === 'H3' && !txt) continue;

        const clone = ch.cloneNode(true);
        const placeSpans = $$('span.drop', clone);
        if (placeSpans.length) {
          placeSpans.forEach(sp => {
            const z = dropEls[zoneIdx++];
            if (z) sp.replaceWith(z);
          });
          leftPane.append(clone);
          continue;
        }
        if (!txt && clone.tagName === 'P') continue;
        leftPane.append(clone);
      }
      while (zoneIdx < 4) {
        leftPane.append(mk('p', {}, dropEls[zoneIdx++]));
      }
    }

    const rubricBlock = mk('div', { class: 'cd-p2-rubric' },
      mk('h5', { class: 'cd-p2-rubric-title', text: 'Questions 14–17' }),
      mk('p', { class: 'cd-p2-rubric-desc', text: 'The text has four sections. Choose the correct heading for each section and move it into the gap.' }),
      mk('div', { class: 'cd-p2-listhead', text: 'List of Headings' }),
      mk('div', { class: 'cd-p2-headings' }, ...pillEls)
    );
    rightPane.append(rubricBlock);

    const q3 = $('#question-47-3', form);
    const q4 = $('#question-47-4', form);
    if (q3) rightPane.append(q3);
    if (q4) rightPane.append(q4);

    syncFromHidden();

    return { leftPane, rightPane, dropEls };
  };

  // ── 4. Build Shell ──
  const root = mk('div', { id: 'ielts-cd' });

  const top = mk('header', { class: 'cd-top' },
    mk('div', { class: 'cd-brand' },
      mk('span', { class: 'cd-logo', text: 'IELTS' }),
      mk('span', { class: 'cd-taker', text: 'Test taker ID' })
    ),
    mk('div', { class: 'cd-icons', html: `
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M2 8a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/></svg></span>
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 21h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 20h4L19 9l-4-4L4 16z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m13.5 6.5 4 4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></span>
    `})
  );

  const rubric = mk('div', { class: 'cd-rubric' },
    mk('strong', { id: 'cd-part-title', text: 'Part 1' }),
    mk('span', { id: 'cd-part-desc', text: 'Read the text and answer questions 1–13.' })
  );

  const main = mk('main', { class: 'cd-main' });

  const p1 = splitQue($('#question-47-1', form));
  const p1Wrap = mk('div', { class: 'cd-part', 'data-part': '1' });
  const p1Div = mk('div', { class: 'cd-divider' }, mk('div', { class: 'cd-divider-handle', text: '↔' }));
  p1Wrap.append(p1.passagePane, p1Div, p1.qPane);

  const p2 = buildFakePart2();
  const p2Wrap = mk('div', { class: 'cd-part', 'data-part': '2' });
  const p2Div = mk('div', { class: 'cd-divider' }, mk('div', { class: 'cd-divider-handle', text: '↔' }));
  p2Wrap.append(p2.leftPane, p2Div, p2.rightPane);

  const p3 = splitQue($('#question-47-5', form));
  const p3Wrap = mk('div', { class: 'cd-part', 'data-part': '3' });
  const p3Div = mk('div', { class: 'cd-divider' }, mk('div', { class: 'cd-divider-handle', text: '↔' }));
  p3Wrap.append(p3.passagePane, p3Div, p3.qPane);

  const makeResizable = (divider, leftEl, container) => {
    let dragging = false;
    divider.addEventListener('mousedown', (e) => {
      dragging = true;
      document.body.style.cursor = 'col-resize';
      e.preventDefault();
    });
    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      const rect = container.getBoundingClientRect();
      const pct = Math.max(20, Math.min(80, ((e.clientX - rect.left) / rect.width) * 100));
      leftEl.style.flex = `0 0 ${pct}%`;
      leftEl.style.width = `${pct}%`;
    });
    window.addEventListener('mouseup', () => {
      dragging = false;
      document.body.style.cursor = '';
    });
  };
  makeResizable(p1Div, p1.passagePane, p1Wrap);
  makeResizable(p2Div, p2.leftPane, p2Wrap);
  makeResizable(p3Div, p3.passagePane, p3Wrap);

  main.append(p1Wrap, p2Wrap, p3Wrap);

  // ── 5. Safe Question Anchor Mapping ──
  const anchors = new Map(); // n -> { el, pane, isDrop }

  const bindPromptAnchor = (n, el, pane, isDrop = false) => {
    if (!el || !n || n < 1) return;
    el.id = `ielts-q-${n}`;
    el.classList.add('ielts-prompt');
    if (!el.querySelector('.ielts-prompt-num')) {
      el.prepend(mk('span', { class: 'ielts-prompt-num', text: String(n) }));
    }
    anchors.set(n, { el, pane, isDrop });
  };

  const scanPrompts = (rangeStart, rangeEnd, pane, rootNode) => {
    if (!pane) return;
    // 1) Scan paragraphs starting with "1. ..." / "18–19. ..."
    $$('p', pane).forEach(p => {
      const txt = (p.textContent || '').trim();
      const m = txt.match(/^(\d+)(?:[–-](\d+))?\s*\./);
      if (!m) return;
      const start = Number(m[1]);
      const end = m[2] ? Number(m[2]) : start;
      if (start < rangeStart || start > rangeEnd) return;
      bindPromptAnchor(start, p, pane);
      if (end !== start && end <= rangeEnd) bindPromptAnchor(end, p, pane);
    });

    // 2) Scan text inputs inside QTI / multianswer blocks
    if (rootNode) {
      $$('input[type="text"][name^="q47:"]', rootNode).forEach(inp => {
        const p = inp.closest('p');
        if (!p) return;

        // First try direct leading number inside <p> like "7. When uranium..."
        const txt = (p.textContent || '').trim();
        const pm = txt.match(/^(\d+)\s*\./);
        if (pm) {
          const n = Number(pm[1]);
          if (n >= rangeStart && n <= rangeEnd) {
            bindPromptAnchor(n, p, pane);
            return;
          }
        }

        // Otherwise map by input name index
        const m = inp.name.match(/_sub(\d+)_answer/);
        if (!m) return;
        const subIdx = Number(m[1]);

        // Try nearest preceding rubric heading "Questions X–Y"
        let node = p.parentElement;
        let overall = null;
        while (node && node !== pane) {
          const h = node.querySelector && node.querySelector('h5, h4');
          if (h) {
            const hm = (h.textContent || '').match(/(\d+)\s*[–-]\s*(\d+)/);
            if (hm) {
              const hStart = Number(hm[1]);
              overall = hStart + (subIdx - 1);
              break;
            }
          }
          node = node.parentElement;
        }
        if (!overall) {
          // Direct mapping fallback for Q5 sub8..13 -> Q34..39 (or 40)
          if (rangeStart === 27) overall = 26 + subIdx;
        }
        if (overall && overall >= rangeStart && overall <= rangeEnd) {
          bindPromptAnchor(overall, p, pane);
        }
      });
    }
  };

  scanPrompts(1, 13, p1.qPane, $('#question-47-1', form));
  scanPrompts(27, 40, p3.qPane, $('#question-47-5', form));

  // Part 2 drop zones 14–17
  p2.dropEls.forEach((z, idx) => {
    const n = 14 + idx;
    z.id = `ielts-q-${n}`;
    anchors.set(n, { el: z, pane: p2.leftPane, isDrop: true });
  });

  // Part 2: Q18–26 in rightPane
  scanPrompts(18, 26, p2.rightPane, $('#question-47-3', form));
  scanPrompts(18, 26, p2.rightPane, $('#question-47-4', form));

  // ── 6. Bottom bar with per-part navigators ──
  const foot = mk('footer', { class: 'cd-foot' });

  const PART_CHIPS = {
    1: [
      { n: 1, label: '1' }, { n: 2, label: '2' }, { n: 3, label: '3' }, { n: 4, label: '4' },
      { n: 5, label: '5' }, { n: 6, label: '6' }, { n: 7, label: '7' }, { n: 8, label: '8' },
      { n: 9, label: '9' }, { n: 10, label: '10' }, { n: 11, label: '11' },
      { n: 12, label: '12' }, { n: 13, label: '13' }
    ],
    2: [
      { n: 14, label: '14' }, { n: 15, label: '15' }, { n: 16, label: '16' }, { n: 17, label: '17' },
      { n: 18, label: '18–19', anchor: 18 }, { n: 20, label: '20–21', anchor: 20 },
      { n: 22, label: '22–23', anchor: 22 }, { n: 24, label: '24' },
      { n: 25, label: '25' }, { n: 26, label: '26' }
    ],
    3: [
      { n: 27, label: '27' }, { n: 28, label: '28' }, { n: 29, label: '29' }, { n: 30, label: '30' },
      { n: 31, label: '31' }, { n: 32, label: '32' }, { n: 33, label: '33' },
      { n: 34, label: '34' }, { n: 35, label: '35' }, { n: 36, label: '36' },
      { n: 37, label: '37' }, { n: 38, label: '38' }, { n: 39, label: '39' }, { n: 40, label: '40' }
    ]
  };

  const partChipsEls = { 1: [], 2: [], 3: [] };
  const partChipContainers = {};
  let currentPart = 1;

  const setCurrentChip = (n) => {
    const container = partChipContainers[currentPart];
    if (!container) return;
    const chips = $$('.cd-chip', container);
    chips.forEach(c => c.classList.remove('is-current'));
    const match = chips.find(c => Number(c.dataset.anchor || c.dataset.n) === n);
    if (match) match.classList.add('is-current');
  };

  const scrollToQuestion = (n) => {
    const a = anchors.get(n);
    if (!a) return;
    $$('.ielts-prompt.is-highlight, .cd-drop-zone.is-highlight').forEach(el => el.classList.remove('is-highlight'));
    a.el.classList.add('is-highlight');
    a.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setCurrentChip(n);
  };

  const buildChipBar = (partNum, chips) => {
    const container = mk('div', { class: 'cd-foot-chips', 'data-part': String(partNum) });
    chips.forEach(c => {
      const anchorN = c.anchor ?? c.n;
      const btn = mk('button', {
        type: 'button',
        class: 'cd-chip',
        'data-n': String(c.n),
        'data-anchor': String(anchorN),
        text: c.label
      });
      btn.addEventListener('click', () => scrollToQuestion(anchorN));
      container.append(btn);
      partChipsEls[partNum].push(btn);
    });
    partChipContainers[partNum] = container;
    return container;
  };

  const f1 = mk('div', { class: 'cd-foot-part', 'data-part': '1' },
    mk('span', { class: 'cd-foot-label', text: 'Part 1' }),
    mk('span', { class: 'cd-foot-count', id: 'cd-count-1', text: '0 of 13' })
  );
  const chips1 = buildChipBar(1, PART_CHIPS[1]);

  const f2 = mk('div', { class: 'cd-foot-part', 'data-part': '2' },
    mk('span', { class: 'cd-foot-label', text: 'Part 2' }),
    mk('span', { class: 'cd-foot-count', id: 'cd-count-2', text: '0 of 13' })
  );
  const chips2 = buildChipBar(2, PART_CHIPS[2]);

  const f3 = mk('div', { class: 'cd-foot-part', 'data-part': '3' },
    mk('span', { class: 'cd-foot-label', text: 'Part 3' }),
    mk('span', { class: 'cd-foot-count', id: 'cd-count-3', text: '0 of 14' })
  );
  const chips3 = buildChipBar(3, PART_CHIPS[3]);

  const fLeft = mk('div', { style: 'display:flex;align-items:center;gap:14px;' }, f1, chips1);
  const fMid  = mk('div', { style: 'display:flex;align-items:center;gap:14px;' }, f2, chips2);
  const fRightNav = mk('div', { style: 'display:flex;align-items:center;gap:14px;' }, f3, chips3);

  const submit = mk('button', { type: 'button', class: 'cd-submit', 'aria-label': 'Submit',
    html: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' });
  submit.addEventListener('click', () => {
    const real = document.getElementById('mod_quiz-next-nav');
    if (real) real.click(); else form.submit();
  });

  foot.append(
    fLeft,
    fMid,
    mk('div', { class: 'cd-foot-right' }, fRightNav, submit)
  );

  const pager = mk('div', { class: 'cd-pager' },
    mk('button', { type: 'button', class: 'cd-pager-btn', 'aria-label': 'Previous',
      html: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' }),
    mk('button', { type: 'button', class: 'cd-pager-btn', 'aria-label': 'Next',
      html: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' })
  );

  root.append(top, rubric, main, foot, pager);
  document.body.append(root);

  // ── 7. Part switching ──
  const partsMeta = {
    1: { name: 'Part 1', desc: 'Read the text and answer questions 1–13.' },
    2: { name: 'Part 2', desc: 'Read the text and answer questions 14–26.' },
    3: { name: 'Part 3', desc: 'Read the text and answer questions 27–40.' }
  };

  const setPart = (n) => {
    currentPart = n;
    $$('.cd-part', main).forEach(p => p.classList.toggle('is-active', p.dataset.part === String(n)));
    $$('.cd-foot-part', foot).forEach(p => p.classList.toggle('is-active', p.dataset.part === String(n)));
    $('#cd-part-title').textContent = partsMeta[n].name;
    $('#cd-part-desc').textContent = partsMeta[n].desc;
    refreshAll();
    const container = partChipContainers[n];
    const firstChip = container ? $('.cd-chip', container) : null;
    if (firstChip) {
      $$('.cd-chip').forEach(c => c.classList.remove('is-current'));
      firstChip.classList.add('is-current');
    }
  };

  f1.addEventListener('click', () => setPart(1));
  f2.addEventListener('click', () => setPart(2));
  f3.addEventListener('click', () => setPart(3));

  // ── 8. Answered state & progress counts ──
  const isAnswered = (n) => {
    if (n >= 1 && n <= 6) {
      return !!$(`input[type="radio"][name="q47:1_sub${n}_answer"]:checked`, form);
    }
    if (n >= 7 && n <= 13) {
      const inp = $(`input[type="text"][name="q47:1_sub${n}_answer"]`, form);
      return !!(inp && inp.value.trim() !== '');
    }
    if (n >= 14 && n <= 17) {
      const inp = $(`input[name="q47:2_p${n - 13}"]`, form);
      return !!(inp && inp.value && inp.value !== '0');
    }
    if (n >= 18 && n <= 23) {
      const sub = Math.floor((n - 18) / 2) + 1;
      return $$(`input[type="checkbox"][name^="q47:3_sub${sub}_choice"]`, form).some(c => c.checked);
    }
    if (n >= 24 && n <= 26) {
      const inp = $(`input[type="text"][name="q47:4_sub${n - 23}_answer"]`, form);
      return !!(inp && inp.value.trim() !== '');
    }
    if (n >= 27 && n <= 33) {
      return !!$(`input[type="radio"][name="q47:5_sub${n - 26}_answer"]:checked`, form);
    }
    if (n >= 34 && n <= 40) {
      const sub = n - 26; // 8..14
      const inp = $(`input[type="text"][name="q47:5_sub${sub}_answer"]`, form);
      return !!(inp && inp.value.trim() !== '');
    }
    return false;
  };

  const refreshAll = () => {
    for (const partNum of [1, 2, 3]) {
      partChipsEls[partNum].forEach(btn => {
        const n = Number(btn.dataset.anchor || btn.dataset.n);
        btn.classList.toggle('is-answered', isAnswered(n));
      });
    }
    const count1 = Array.from({length: 13}, (_, i) => i + 1).filter(isAnswered).length;
    const count2 = [14, 15, 16, 17].filter(isAnswered).length
      + [18, 20, 22].filter(isAnswered).length
      + [24, 25, 26].filter(isAnswered).length;
    const count3 = Array.from({length: 14}, (_, i) => i + 27).filter(isAnswered).length;
    const c1 = $('#cd-count-1'); if (c1) c1.textContent = `${count1} of 13`;
    const c2 = $('#cd-count-2'); if (c2) c2.textContent = `${count2} of 13`;
    const c3 = $('#cd-count-3'); if (c3) c3.textContent = `${count3} of 14`;
  };

  form.addEventListener('change', refreshAll, true);
  form.addEventListener('input', refreshAll, true);

  const stepChip = (dir) => {
    const container = partChipContainers[currentPart];
    if (!container) return;
    const chips = $$('.cd-chip', container);
    if (!chips.length) return;
    let idx = chips.findIndex(c => c.classList.contains('is-current'));
    if (idx < 0) idx = 0;
    idx = Math.max(0, Math.min(chips.length - 1, idx + dir));
    const chip = chips[idx];
    scrollToQuestion(Number(chip.dataset.anchor || chip.dataset.n));
  };
  pager.children[0].addEventListener('click', () => stepChip(-1));
  pager.children[1].addEventListener('click', () => stepChip(+1));

  // Boot
  setPart(1);
  refreshAll();
  setTimeout(() => {
    const firstAnchor = anchors.get(1);
    if (firstAnchor) firstAnchor.el.classList.add('is-highlight');
  }, 50);
})();




//set..
console.log(`ielts_academic_reading_mock`);
(() => {
  'use strict';

  const form = document.getElementById('responseform');
  if (!form) return;
  document.getElementById('ielts-cd')?.remove();
  document.getElementById('ielts-cd-css')?.remove();

  const $  = (s, r = document) => (r && r.querySelector ? r.querySelector(s) : null);
  const $$ = (s, r = document) => (r && r.querySelectorAll ? Array.from(r.querySelectorAll(s)) : []);
  const mk = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k === 'text') n.textContent = v;
      else n.setAttribute(k, v);
    }
    kids.flat().forEach(k => k && n.append(k));
    return n;
  };

  // ── 1. CSS ──
  document.head.append(mk('style', { id: 'ielts-cd-css', html: `
    html, body {
      margin: 0 !important; padding: 0 !important;
      height: 100% !important; overflow: hidden !important; background: #fff !important;
    }
    body > *:not(#ielts-cd) { display: none !important; }

    #ielts-cd {
      position: fixed; inset: 0; z-index: 99999;
      display: flex; flex-direction: column;
      background: #fff; color: #111;
      font-family: Arial, Helvetica, sans-serif;
    }

    .cd-top {
      height: 46px; flex: 0 0 46px; display: flex; align-items: center;
      justify-content: space-between; padding: 0 16px;
      border-bottom: 1px solid #e5e5e5; background: #fff;
    }
    .cd-brand { display: flex; align-items: baseline; gap: 12px; }
    .cd-logo { color: #e4002b; font-weight: 900; font-size: 22px; letter-spacing: .5px; }
    .cd-taker { font-size: 13px; color: #111; }
    .cd-icons { display: flex; align-items: center; gap: 16px; color: #222; }
    .cd-ic { display: inline-flex; }

    .cd-rubric {
      flex: 0 0 auto; margin: 10px 16px 8px; padding: 10px 14px;
      background: #eef1ee; border: 1px solid #dfe3df; border-radius: 4px;
      font-size: 13px; line-height: 1.35;
    }
    .cd-rubric strong { display: block; font-size: 14px; margin-bottom: 2px; }

    .cd-main {
      flex: 1 1 auto; position: relative; display: flex;
      overflow: hidden; padding: 0 16px 8px; min-height: 0;
    }
    .cd-part {
      display: none; width: 100%; height: 100%; overflow: hidden; min-height: 0;
    }
    .cd-part.is-active {
      display: flex !important; flex-direction: row; align-items: stretch; min-height: 0;
    }

    .cd-pane-passage {
      flex: 0 0 50%; width: 50%; height: 100%; overflow-y: auto; overflow-x: hidden;
      padding: 8px 20px 24px 8px; box-sizing: border-box;
      font-size: 14px; line-height: 1.55; min-height: 0;
    }
    .cd-pane-passage h2, .cd-pane-passage h3 {
      font-size: 18px; font-weight: 700; margin: 0 0 12px;
    }
    .cd-pane-passage p { margin: 0 0 12px; }

    .cd-divider {
      flex: 0 0 16px; width: 16px; height: 100%; position: relative;
      cursor: col-resize; display: flex; align-items: center; justify-content: center;
      user-select: none;
    }
    .cd-divider::before { content: ''; width: 5px; height: 100%; background: #bdbdbd; }
    .cd-divider-handle {
      position: absolute; width: 22px; height: 22px; background: #fff;
      border: 1px solid #888; border-radius: 2px;
      display: grid; place-items: center; font-size: 12px; color: #333;
      box-shadow: 0 1px 3px rgba(0,0,0,.18);
    }

    .cd-pane-questions {
      flex: 1 1 auto; width: 50%; height: 100%; overflow-y: auto; overflow-x: hidden;
      padding: 8px 8px 24px 20px; box-sizing: border-box;
      font-size: 14px; line-height: 1.5; min-height: 0;
    }

    #ielts-cd .que > .info,
    #ielts-cd .editquestion,
    #ielts-cd .que .info .badge,
    #ielts-cd .submitbtns,
    #ielts-cd .validationerror,
    #ielts-cd .questionflag,
    #ielts-cd h4.accesshide,
    #ielts-cd .DisplayTypeContainer__divider___hmq8O,
    #ielts-cd .DisplayTypeContainer__resizeBar___QW44l {
      display: none !important;
    }

    #question-47-2 {
      position: absolute !important;
      left: -9999px !important; top: -9999px !important;
      width: 1px !important; height: 1px !important;
      overflow: hidden !important; opacity: 0 !important;
      pointer-events: none !important;
    }

    /* Fake IELTS Part 2 UI */
    .cd-p2-rubric-title { font-size: 15px; font-weight: 700; margin: 0 0 8px; }
    .cd-p2-rubric-desc { font-size: 14px; margin: 0 0 16px; line-height: 1.5; }
    .cd-p2-listhead { font-size: 14px; font-weight: 700; margin: 0 0 10px; }
    .cd-p2-headings { display: flex; flex-direction: column; gap: 10px; margin-bottom: 26px; }
    .cd-p2-pill {
      display: inline-flex; align-items: center;
      padding: 6px 12px; border: 1px solid #222; border-radius: 3px;
      background: #fff; font-size: 13px; font-weight: 700; color: #111;
      cursor: grab; user-select: none; width: fit-content; max-width: 100%;
      transition: box-shadow .15s, border-color .15s;
    }
    .cd-p2-pill:hover { border-color: #2d7ff9; }
    .cd-p2-pill.is-dragging { opacity: .5; }
    .cd-p2-pill.is-selected {
      border-color: #2d7ff9; background: #eaf2ff;
      box-shadow: 0 2px 6px rgba(45, 127, 249, .25);
    }
    .cd-p2-pill.is-used { display: none; }

    /* Inline drop zones inside essay */
    .cd-drop-zone {
      display: inline-flex !important;
      align-items: center; justify-content: center;
      min-width: 190px; height: 26px; padding: 2px 10px;
      margin: 2px 4px; vertical-align: middle;
      border: 1px dashed #2d7ff9; border-radius: 3px;
      background: #fff; color: #2d7ff9;
      font-size: 13px; font-weight: 700; cursor: pointer;
      box-sizing: border-box;
      transition: background .15s, border-color .15s, box-shadow .15s;
    }
    .cd-drop-zone.is-over { background: #eaf2ff; border-style: solid; }
    .cd-drop-zone.is-filled {
      border-style: solid; border-color: #333;
      background: #fff; color: #111;
      min-width: 260px; padding: 4px 10px;
    }
    .cd-drop-zone.is-filled:hover { border-color: #e4002b; color: #e4002b; }
    .cd-drop-zone.is-highlight {
      box-shadow: 0 0 0 2px #2d7ff9;
      background: #eaf2ff;
    }

    /* Prompt highlight + numbered badge for Part 1 & Part 3 */
    .ielts-prompt {
      position: relative;
      scroll-margin-top: 12px;
      border-radius: 3px;
      transition: background .25s;
    }
    .ielts-prompt.is-highlight {
      background: #eaf2ff;
      outline: 2px solid #2d7ff9;
      padding-left: 32px;
    }
    .ielts-prompt.is-highlight > .ielts-prompt-num {
      display: inline-flex;
    }
    .ielts-prompt-num {
      display: none;
      position: absolute; left: 4px; top: 2px;
      width: 22px; height: 22px;
      align-items: center; justify-content: center;
      border: 1px solid #2d7ff9; border-radius: 3px;
      background: #fff; color: #111;
      font-size: 12px; font-weight: 700;
    }

    #ielts-cd input.form-control.d-inline {
      width: 6em !important; height: 26px !important; padding: 0 6px !important;
      border: 1px dashed #2d7ff9 !important; border-radius: 3px !important;
      background: #fff !important; text-align: center;
      font-size: 13px; color: #111; display: inline-block !important;
    }

    .cd-pane-questions h5, .cd-pane-questions h4 {
      font-size: 14px; font-weight: 700; margin: 14px 0 8px;
    }
    .cd-pane-questions h5:first-child { margin-top: 0; }
    .cd-pane-questions p { margin: 0 0 10px; }
    .cd-pane-questions fieldset.answer { border: 0; padding: 0; margin: 0 0 14px; }
    .cd-pane-questions .form-check { margin-bottom: 4px; display: flex; align-items: center; gap: 6px; }

    #ielts-cd .que,
    #ielts-cd .que > .content,
    #ielts-cd .que .formulation,
    #ielts-cd .DisplayTypeContainer__sectionContent___jz-Md {
      margin: 0 !important; padding: 0 !important;
      border: 0 !important; background: transparent !important;
      max-width: none !important; height: auto !important; overflow: visible !important;
      display: block !important;
    }

    /* Bottom bar */
    .cd-foot {
      height: 52px; flex: 0 0 52px;
      display: grid; grid-template-columns: auto 1fr auto;
      align-items: center; padding: 0 16px;
      border-top: 1px solid #e5e5e5; background: #fff;
      font-size: 13px;
      gap: 14px;
    }
    .cd-foot-parts {
      display: flex; align-items: center; gap: 14px;
      white-space: nowrap;
    }
    .cd-foot-part {
      display: flex; align-items: center; gap: 10px; cursor: pointer; color: #555;
      white-space: nowrap;
    }
    .cd-foot-part.is-active { color: #111; font-weight: 700; }
    .cd-foot-count { font-weight: 400; color: #777; }

    .cd-foot-chips-wrap {
      display: flex; align-items: center; justify-content: center;
      min-width: 0; overflow: hidden;
    }
    .cd-foot-chips { display: none; align-items: center; gap: 4px; flex-wrap: nowrap; }
    .cd-foot-chips.is-active { display: flex; }
    .cd-foot-right { display: flex; align-items: center; justify-content: flex-end; gap: 14px; }

    .cd-chip {
      border: 1px solid transparent; background: transparent;
      font: 600 13px/1 Arial, sans-serif; padding: 4px 6px;
      border-radius: 3px; cursor: pointer; color: #333;
      white-space: nowrap;
    }
    .cd-chip:hover { border-color: #cbd5e1; }
    .cd-chip.is-current { border-color: #2d7ff9; color: #111; }
    .cd-chip.is-answered { color: #0b6670; font-weight: 700; }

    .cd-submit {
      width: 46px; height: 36px; border: 0; border-radius: 3px;
      background: #b9b9b9; color: #fff; display: grid; place-items: center; cursor: pointer;
    }
    .cd-submit:hover { background: #999; }

    .cd-pager {
      position: fixed; right: 28px; bottom: 84px;
      display: flex; gap: 6px; z-index: 200000;
    }
    .cd-pager-btn {
      width: 40px; height: 40px; border: 0; border-radius: 3px;
      background: #2b2b2b; color: #fff; display: grid; place-items: center; cursor: pointer;
    }
    .cd-pager-btn:hover { background: #000; }
    .cd-pager-btn:disabled { background: #ccc; cursor: default; }
  `}));

  // ── 2. Split Part 1 & Part 3 ──
  const isPartHeader = (n) => /^(Part\s+\d+|Read\s+the\s+text)/i.test((n.textContent || '').trim());

  const splitQue = (que) => {
    const passagePane = mk('div', { class: 'cd-pane-passage' });
    const qPane = mk('div', { class: 'cd-pane-questions' });
    if (!que) return { passagePane, qPane };

    const formulation = que.querySelector('.formulation');
    if (!formulation) return { passagePane, qPane };

    const children = Array.from(formulation.children);
    let questionsStarted = false;

    for (const ch of children) {
      if (ch.tagName === 'H4' && ch.classList.contains('accesshide')) continue;
      if (ch.tagName === 'INPUT') continue;

      if (
        ch.classList.contains('question-rubric') ||
        ch.classList.contains('QTIAssessmentItem__QTIAssessmentItemWrapper___gZJ1b') ||
        (ch.querySelector && ch.querySelector('.question-rubric, fieldset.answer, input[type="radio"], input[type="text"], input[type="checkbox"]')) ||
        ch.classList.contains('DisplayTypeContainer__sectionContent___jz-Md') ||
        (ch.querySelector && ch.querySelector('#sectionContent'))
      ) {
        questionsStarted = true;
      }

      if (!questionsStarted) {
        if (isPartHeader(ch)) continue;
        if ((ch.textContent || '').trim() !== '' || ch.tagName === 'H2' || ch.tagName === 'H3') {
          passagePane.append(ch);
        }
      } else {
        qPane.append(ch);
      }
    }
    return { passagePane, qPane };
  };

  // ── 3. Build Fake IELTS Part 2 ──
  const buildFakePart2 = () => {
    const leftPane = mk('div', { class: 'cd-pane-passage' });
    const rightPane = mk('div', { class: 'cd-pane-questions' });

    const q2 = $('#question-47-2', form);
    const qtext = q2?.querySelector('.qtext');
    const hiddenInputs = [
      $('input[name="q47:2_p1"]', form),
      $('input[name="q47:2_p2"]', form),
      $('input[name="q47:2_p3"]', form),
      $('input[name="q47:2_p4"]', form)
    ];

    const headingTexts = [];
    const seenChoice = new Set();
    $$('.draghome', q2).forEach(dh => {
      const cls = [...dh.classList].find(c => /^choice\d+$/.test(c));
      if (!cls) return;
      const val = cls.replace('choice', '');
      if (seenChoice.has(val)) return;
      seenChoice.add(val);
      headingTexts.push({ value: val, text: dh.textContent.trim() });
    });
    headingTexts.sort((a, b) => Number(a.value) - Number(b.value));

    const dropEls = [0, 1, 2, 3].map(idx =>
      mk('span', {
        class: 'cd-drop-zone',
        'data-idx': String(idx),
        'data-q': String(14 + idx),
        id: `ielts-q-${14 + idx}`,
        text: String(14 + idx)
      })
    );

    const pillEls = headingTexts.map(item =>
      mk('div', {
        class: 'cd-p2-pill',
        'data-val': item.value,
        draggable: 'true',
        text: item.text
      })
    );

    const syncFromHidden = () => {
      const usedVals = new Set();
      hiddenInputs.forEach((inp, idx) => {
        const val = (inp?.value || '0').trim();
        const zone = dropEls[idx];
        if (!zone) return;
        if (val && val !== '0') {
          usedVals.add(val);
          const item = headingTexts.find(h => String(h.value) === String(val));
          zone.textContent = item ? item.text : `Choice ${val}`;
          zone.classList.add('is-filled');
        } else {
          zone.textContent = String(14 + idx);
          zone.classList.remove('is-filled');
        }
      });
      pillEls.forEach(pill => {
        pill.classList.toggle('is-used', usedVals.has(pill.dataset.val));
      });
    };

    const assignPill = (idx, val) => {
      const inp = hiddenInputs[idx];
      if (!inp) return;
      inp.value = String(val || '0');
      inp.dispatchEvent(new Event('change', { bubbles: true }));
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      syncFromHidden();
      refreshAll();
    };

    let selectedPill = null;
    pillEls.forEach(pill => {
      pill.addEventListener('click', () => {
        if (pill.classList.contains('is-used')) return;
        if (selectedPill === pill) {
          pill.classList.remove('is-selected');
          selectedPill = null;
        } else {
          pillEls.forEach(p => p.classList.remove('is-selected'));
          pill.classList.add('is-selected');
          selectedPill = pill;
        }
      });
      pill.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', pill.dataset.val);
        pill.classList.add('is-dragging');
      });
      pill.addEventListener('dragend', () => pill.classList.remove('is-dragging'));
    });

    dropEls.forEach((zone, idx) => {
      zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('is-over');
      });
      zone.addEventListener('dragleave', () => zone.classList.remove('is-over'));
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('is-over');
        const val = e.dataTransfer.getData('text/plain');
        if (val) assignPill(idx, val);
      });
      zone.addEventListener('click', () => {
        if (selectedPill) {
          assignPill(idx, selectedPill.dataset.val);
          selectedPill.classList.remove('is-selected');
          selectedPill = null;
        } else if (zone.classList.contains('is-filled')) {
          assignPill(idx, 0);
        }
      });
    });

    if (qtext) {
      const children = Array.from(qtext.children);
      let zoneIdx = 0;

      for (const ch of children) {
        const txt = (ch.textContent || '').trim();
        if (/^(Part\s+2|Read\s+the\s+text)/i.test(txt)) continue;
        if (ch.tagName === 'H3' && !txt) continue;

        const clone = ch.cloneNode(true);
        const placeSpans = $$('span.drop', clone);
        if (placeSpans.length) {
          placeSpans.forEach(sp => {
            const z = dropEls[zoneIdx++];
            if (z) sp.replaceWith(z);
          });
          leftPane.append(clone);
          continue;
        }
        if (!txt && clone.tagName === 'P') continue;
        leftPane.append(clone);
      }
      while (zoneIdx < 4) {
        leftPane.append(mk('p', {}, dropEls[zoneIdx++]));
      }
    }

    const rubricBlock = mk('div', { class: 'cd-p2-rubric' },
      mk('h5', { class: 'cd-p2-rubric-title', text: 'Questions 14–17' }),
      mk('p', { class: 'cd-p2-rubric-desc', text: 'The text has four sections. Choose the correct heading for each section and move it into the gap.' }),
      mk('div', { class: 'cd-p2-listhead', text: 'List of Headings' }),
      mk('div', { class: 'cd-p2-headings' }, ...pillEls)
    );
    rightPane.append(rubricBlock);

    const q3 = $('#question-47-3', form);
    const q4 = $('#question-47-4', form);
    if (q3) rightPane.append(q3);
    if (q4) rightPane.append(q4);

    syncFromHidden();

    return { leftPane, rightPane, dropEls };
  };

  // ── 4. Build Shell ──
  const root = mk('div', { id: 'ielts-cd' });

  const top = mk('header', { class: 'cd-top' },
    mk('div', { class: 'cd-brand' },
      mk('span', { class: 'cd-logo', text: 'IELTS' }),
      mk('span', { class: 'cd-taker', text: 'Test taker ID' })
    ),
    mk('div', { class: 'cd-icons', html: `
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M2 8a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/></svg></span>
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 21h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 20h4L19 9l-4-4L4 16z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m13.5 6.5 4 4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></span>
    `})
  );

  const rubric = mk('div', { class: 'cd-rubric' },
    mk('strong', { id: 'cd-part-title', text: 'Part 1' }),
    mk('span', { id: 'cd-part-desc', text: 'Read the text and answer questions 1–13.' })
  );

  const main = mk('main', { class: 'cd-main' });

  const p1 = splitQue($('#question-47-1', form));
  const p1Wrap = mk('div', { class: 'cd-part', 'data-part': '1' });
  const p1Div = mk('div', { class: 'cd-divider' }, mk('div', { class: 'cd-divider-handle', text: '↔' }));
  p1Wrap.append(p1.passagePane, p1Div, p1.qPane);

  const p2 = buildFakePart2();
  const p2Wrap = mk('div', { class: 'cd-part', 'data-part': '2' });
  const p2Div = mk('div', { class: 'cd-divider' }, mk('div', { class: 'cd-divider-handle', text: '↔' }));
  p2Wrap.append(p2.leftPane, p2Div, p2.rightPane);

  const p3 = splitQue($('#question-47-5', form));
  const p3Wrap = mk('div', { class: 'cd-part', 'data-part': '3' });
  const p3Div = mk('div', { class: 'cd-divider' }, mk('div', { class: 'cd-divider-handle', text: '↔' }));
  p3Wrap.append(p3.passagePane, p3Div, p3.qPane);

  const makeResizable = (divider, leftEl, container) => {
    let dragging = false;
    divider.addEventListener('mousedown', (e) => {
      dragging = true;
      document.body.style.cursor = 'col-resize';
      e.preventDefault();
    });
    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      const rect = container.getBoundingClientRect();
      const pct = Math.max(20, Math.min(80, ((e.clientX - rect.left) / rect.width) * 100));
      leftEl.style.flex = `0 0 ${pct}%`;
      leftEl.style.width = `${pct}%`;
    });
    window.addEventListener('mouseup', () => {
      dragging = false;
      document.body.style.cursor = '';
    });
  };
  makeResizable(p1Div, p1.passagePane, p1Wrap);
  makeResizable(p2Div, p2.leftPane, p2Wrap);
  makeResizable(p3Div, p3.passagePane, p3Wrap);

  main.append(p1Wrap, p2Wrap, p3Wrap);

  // ── 5. Safe Question Anchor Mapping ──
  const anchors = new Map(); // n -> { el, pane, isDrop }

  const bindPromptAnchor = (n, el, pane, isDrop = false) => {
    if (!el || !n || n < 1) return;
    el.id = `ielts-q-${n}`;
    el.classList.add('ielts-prompt');
    if (!el.querySelector('.ielts-prompt-num')) {
      el.prepend(mk('span', { class: 'ielts-prompt-num', text: String(n) }));
    }
    anchors.set(n, { el, pane, isDrop });
  };

  const scanPrompts = (rangeStart, rangeEnd, pane, rootNode) => {
    if (!pane) return;
    // 1) Scan paragraphs starting with "1. ..." / "18–19. ..."
    $$('p', pane).forEach(p => {
      const txt = (p.textContent || '').trim();
      const m = txt.match(/^(\d+)(?:[–-](\d+))?\s*\./);
      if (!m) return;
      const start = Number(m[1]);
      const end = m[2] ? Number(m[2]) : start;
      if (start < rangeStart || start > rangeEnd) return;
      bindPromptAnchor(start, p, pane);
      if (end !== start && end <= rangeEnd) bindPromptAnchor(end, p, pane);
    });

    // 2) Scan text inputs inside QTI / multianswer blocks
    if (rootNode) {
      $$('input[type="text"][name^="q47:"]', rootNode).forEach(inp => {
        const p = inp.closest('p');
        if (!p) return;

        // First try direct leading number inside <p> like "7. When uranium..."
        const txt = (p.textContent || '').trim();
        const pm = txt.match(/^(\d+)\s*\./);
        if (pm) {
          const n = Number(pm[1]);
          if (n >= rangeStart && n <= rangeEnd) {
            bindPromptAnchor(n, p, pane);
            return;
          }
        }

        // Otherwise map by input name index
        const m = inp.name.match(/_sub(\d+)_answer/);
        if (!m) return;
        const subIdx = Number(m[1]);

        // Try nearest preceding rubric heading "Questions X–Y"
        let node = p.parentElement;
        let overall = null;
        while (node && node !== pane) {
          const h = node.querySelector && node.querySelector('h5, h4');
          if (h) {
            const hm = (h.textContent || '').match(/(\d+)\s*[–-]\s*(\d+)/);
            if (hm) {
              const hStart = Number(hm[1]);
              overall = hStart + (subIdx - 1);
              break;
            }
          }
          node = node.parentElement;
        }
        if (!overall) {
          // Direct mapping fallback for Q5 sub8..14 -> Q34..40
          if (rangeStart === 27) overall = 26 + subIdx;
        }
        if (overall && overall >= rangeStart && overall <= rangeEnd) {
          bindPromptAnchor(overall, p, pane);
        }
      });
    }
  };

  scanPrompts(1, 13, p1.qPane, $('#question-47-1', form));
  scanPrompts(27, 40, p3.qPane, $('#question-47-5', form));

  // Part 2 drop zones 14–17
  p2.dropEls.forEach((z, idx) => {
    const n = 14 + idx;
    z.id = `ielts-q-${n}`;
    anchors.set(n, { el: z, pane: p2.leftPane, isDrop: true });
  });

  // Part 2: Q18–26 in rightPane
  scanPrompts(18, 26, p2.rightPane, $('#question-47-3', form));
  scanPrompts(18, 26, p2.rightPane, $('#question-47-4', form));

  // ── 6. Bottom bar with per-part navigators ──
  const foot = mk('footer', { class: 'cd-foot' });

  const PART_CHIPS = {
    1: [
      { n: 1, label: '1' }, { n: 2, label: '2' }, { n: 3, label: '3' }, { n: 4, label: '4' },
      { n: 5, label: '5' }, { n: 6, label: '6' }, { n: 7, label: '7' }, { n: 8, label: '8' },
      { n: 9, label: '9' }, { n: 10, label: '10' }, { n: 11, label: '11' },
      { n: 12, label: '12' }, { n: 13, label: '13' }
    ],
    2: [
      { n: 14, label: '14' }, { n: 15, label: '15' }, { n: 16, label: '16' }, { n: 17, label: '17' },
      { n: 18, label: '18–19', anchor: 18 }, { n: 20, label: '20–21', anchor: 20 },
      { n: 22, label: '22–23', anchor: 22 }, { n: 24, label: '24' },
      { n: 25, label: '25' }, { n: 26, label: '26' }
    ],
    3: [
      { n: 27, label: '27' }, { n: 28, label: '28' }, { n: 29, label: '29' }, { n: 30, label: '30' },
      { n: 31, label: '31' }, { n: 32, label: '32' }, { n: 33, label: '33' },
      { n: 34, label: '34' }, { n: 35, label: '35' }, { n: 36, label: '36' },
      { n: 37, label: '37' }, { n: 38, label: '38' }, { n: 39, label: '39' }, { n: 40, label: '40' }
    ]
  };

  const partChipsEls = { 1: [], 2: [], 3: [] };
  const partChipContainers = {};
  let currentPart = 1;
  let currentAnchorN = 1;

  const setCurrentChip = (n) => {
    const container = partChipContainers[currentPart];
    if (!container) return;
    const chips = $$('.cd-chip', container);
    chips.forEach(c => c.classList.remove('is-current'));
    const match = chips.find(c => Number(c.dataset.anchor || c.dataset.n) === n);
    if (match) match.classList.add('is-current');
  };

  const scrollToQuestion = (n) => {
    if (n < 1 || n > 40) return;
    const partNum = n <= 13 ? 1 : (n <= 26 ? 2 : 3);
    if (partNum !== currentPart) {
      setPart(partNum, false);
    }
    currentAnchorN = n;

    const a = anchors.get(n);
    if (!a) return;
    $$('.ielts-prompt.is-highlight, .cd-drop-zone.is-highlight').forEach(el => el.classList.remove('is-highlight'));
    a.el.classList.add('is-highlight');
    a.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setCurrentChip(n);
    updatePagerDisabled();
  };

  const buildChipBar = (partNum, chips) => {
    const container = mk('div', { class: 'cd-foot-chips', 'data-part': String(partNum) });
    chips.forEach(c => {
      const anchorN = c.anchor ?? c.n;
      const btn = mk('button', {
        type: 'button',
        class: 'cd-chip',
        'data-n': String(c.n),
        'data-anchor': String(anchorN),
        text: c.label
      });
      btn.addEventListener('click', () => scrollToQuestion(anchorN));
      container.append(btn);
      partChipsEls[partNum].push(btn);
    });
    partChipContainers[partNum] = container;
    return container;
  };

  const f1 = mk('div', { class: 'cd-foot-part', 'data-part': '1' },
    mk('span', { class: 'cd-foot-label', text: 'Part 1' }),
    mk('span', { class: 'cd-foot-count', id: 'cd-count-1', text: '0 of 13' })
  );
  const f2 = mk('div', { class: 'cd-foot-part', 'data-part': '2' },
    mk('span', { class: 'cd-foot-label', text: 'Part 2' }),
    mk('span', { class: 'cd-foot-count', id: 'cd-count-2', text: '0 of 13' })
  );
  const f3 = mk('div', { class: 'cd-foot-part', 'data-part': '3' },
    mk('span', { class: 'cd-foot-label', text: 'Part 3' }),
    mk('span', { class: 'cd-foot-count', id: 'cd-count-3', text: '0 of 14' })
  );

  const chips1 = buildChipBar(1, PART_CHIPS[1]);
  const chips2 = buildChipBar(2, PART_CHIPS[2]);
  const chips3 = buildChipBar(3, PART_CHIPS[3]);

  const footParts = mk('div', { class: 'cd-foot-parts' }, f1, f2, f3);
  const footChipsWrap = mk('div', { class: 'cd-foot-chips-wrap' }, chips1, chips2, chips3);

  const submit = mk('button', { type: 'button', class: 'cd-submit', 'aria-label': 'Submit',
    html: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' });
  submit.addEventListener('click', () => {
    const real = document.getElementById('mod_quiz-next-nav');
    if (real) real.click(); else form.submit();
  });

  const prevBtn = mk('button', { type: 'button', class: 'cd-pager-btn', 'aria-label': 'Previous',
    html: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' });
  const nextBtn = mk('button', { type: 'button', class: 'cd-pager-btn', 'aria-label': 'Next',
    html: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' });

  foot.append(
    footParts,
    footChipsWrap,
    mk('div', { class: 'cd-foot-right' }, submit)
  );

  const pager = mk('div', { class: 'cd-pager' }, prevBtn, nextBtn);

  root.append(top, rubric, main, foot, pager);
  document.body.append(root);

  // ── 7. Part switching ──
  const partsMeta = {
    1: { name: 'Part 1', desc: 'Read the text and answer questions 1–13.' },
    2: { name: 'Part 2', desc: 'Read the text and answer questions 14–26.' },
    3: { name: 'Part 3', desc: 'Read the text and answer questions 27–40.' }
  };

  const updatePagerDisabled = () => {
    prevBtn.disabled = currentAnchorN <= 1;
    nextBtn.disabled = currentAnchorN >= 40;
  };

  const setPart = (n, jumpFirst = true) => {
    currentPart = n;
    $$('.cd-part', main).forEach(p => p.classList.toggle('is-active', p.dataset.part === String(n)));
    $$('.cd-foot-part', foot).forEach(p => p.classList.toggle('is-active', p.dataset.part === String(n)));
    $$('.cd-foot-chips', foot).forEach(c => c.classList.toggle('is-active', c.dataset.part === String(n)));
    $('#cd-part-title').textContent = partsMeta[n].name;
    $('#cd-part-desc').textContent = partsMeta[n].desc;
    refreshAll();

    const container = partChipContainers[n];
    const chips = container ? $$('.cd-chip', container) : [];
    chips.forEach(c => c.classList.remove('is-current'));

    if (jumpFirst && chips.length) {
      const first = chips[0];
      const anchor = Number(first.dataset.anchor || first.dataset.n);
      currentAnchorN = anchor;
      setCurrentChip(anchor);
      const a = anchors.get(anchor);
      if (a) {
        $$('.ielts-prompt.is-highlight, .cd-drop-zone.is-highlight').forEach(el => el.classList.remove('is-highlight'));
        a.el.classList.add('is-highlight');
      }
    } else {
      setCurrentChip(currentAnchorN);
    }
    updatePagerDisabled();
  };

  f1.addEventListener('click', () => { setPart(1); scrollToQuestion(1); });
  f2.addEventListener('click', () => { setPart(2); scrollToQuestion(14); });
  f3.addEventListener('click', () => { setPart(3); scrollToQuestion(27); });

  // ── 8. Answered state & progress counts ──
  const isAnswered = (n) => {
    if (n >= 1 && n <= 6) {
      return !!$(`input[type="radio"][name="q47:1_sub${n}_answer"]:checked`, form);
    }
    if (n >= 7 && n <= 13) {
      const inp = $(`input[type="text"][name="q47:1_sub${n}_answer"]`, form);
      return !!(inp && inp.value.trim() !== '');
    }
    if (n >= 14 && n <= 17) {
      const inp = $(`input[name="q47:2_p${n - 13}"]`, form);
      return !!(inp && inp.value && inp.value !== '0');
    }
    if (n >= 18 && n <= 23) {
      const sub = Math.floor((n - 18) / 2) + 1;
      return $$(`input[type="checkbox"][name^="q47:3_sub${sub}_choice"]`, form).some(c => c.checked);
    }
    if (n >= 24 && n <= 26) {
      const inp = $(`input[type="text"][name="q47:4_sub${n - 23}_answer"]`, form);
      return !!(inp && inp.value.trim() !== '');
    }
    if (n >= 27 && n <= 33) {
      return !!$(`input[type="radio"][name="q47:5_sub${n - 26}_answer"]:checked`, form);
    }
    if (n >= 34 && n <= 40) {
      const sub = n - 26; // 8..14
      const inp = $(`input[type="text"][name="q47:5_sub${sub}_answer"]`, form);
      return !!(inp && inp.value.trim() !== '');
    }
    return false;
  };

  const refreshAll = () => {
    for (const partNum of [1, 2, 3]) {
      partChipsEls[partNum].forEach(btn => {
        const n = Number(btn.dataset.anchor || btn.dataset.n);
        btn.classList.toggle('is-answered', isAnswered(n));
      });
    }
    const count1 = Array.from({length: 13}, (_, i) => i + 1).filter(isAnswered).length;
    const count2 = [14, 15, 16, 17].filter(isAnswered).length
      + [18, 20, 22].filter(isAnswered).length
      + [24, 25, 26].filter(isAnswered).length;
    const count3 = Array.from({length: 14}, (_, i) => i + 27).filter(isAnswered).length;
    const c1 = $('#cd-count-1'); if (c1) c1.textContent = `${count1} of 13`;
    const c2 = $('#cd-count-2'); if (c2) c2.textContent = `${count2} of 13`;
    const c3 = $('#cd-count-3'); if (c3) c3.textContent = `${count3} of 14`;
  };

  form.addEventListener('change', refreshAll, true);
  form.addEventListener('input', refreshAll, true);

  // ── 9. Continuous Previous/Next across all 40 questions ──
  const FLAT_SEQUENCE = (() => {
    const seq = [];
    for (let i = 1; i <= 40; i++) {
      // skip redundant numbers in grouped Part 2 questions
      if (i === 19 || i === 21 || i === 23) continue;
      seq.push(i);
    }
    return seq;
  })();

  const stepGlobal = (dir) => {
    let idx = FLAT_SEQUENCE.indexOf(currentAnchorN);
    if (idx < 0) idx = 0;
    idx = Math.max(0, Math.min(FLAT_SEQUENCE.length - 1, idx + dir));
    scrollToQuestion(FLAT_SEQUENCE[idx]);
  };

  prevBtn.addEventListener('click', () => stepGlobal(-1));
  nextBtn.addEventListener('click', () => stepGlobal(+1));

  // Boot
  setPart(1, false);
  refreshAll();
  setTimeout(() => {
    scrollToQuestion(1);
  }, 50);
})();





//set..
console.log(`ielts_academic_reading_mock`);
(() => {
  'use strict';

  const form = document.getElementById('responseform');
  if (!form) return;
  document.getElementById('ielts-cd')?.remove();
  document.getElementById('ielts-cd-css')?.remove();

  const $  = (s, r = document) => (r && r.querySelector ? r.querySelector(s) : null);
  const $$ = (s, r = document) => (r && r.querySelectorAll ? Array.from(r.querySelectorAll(s)) : []);
  const mk = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k === 'text') n.textContent = v;
      else n.setAttribute(k, v);
    }
    kids.flat().forEach(k => k && n.append(k));
    return n;
  };

  // ── 1. CSS ──
  document.head.append(mk('style', { id: 'ielts-cd-css', html: `
    html, body {
      margin: 0 !important; padding: 0 !important;
      height: 100% !important; overflow: hidden !important; background: #fff !important;
    }

    /* Hide Moodle page off-screen instead of display:none so QTI inputs remain active */
    body > *:not(#ielts-cd) {
      position: absolute !important;
      left: -10000px !important;
      top: -10000px !important;
      width: 1px !important;
      height: 1px !important;
      overflow: hidden !important;
      opacity: 0 !important;
      pointer-events: none !important;
      display: block !important;
    }

    #ielts-cd {
      position: fixed; inset: 0; z-index: 99999;
      display: flex; flex-direction: column;
      background: #fff; color: #111;
      font-family: Arial, Helvetica, sans-serif;
    }

    .cd-top {
      height: 46px; flex: 0 0 46px; display: flex; align-items: center;
      justify-content: space-between; padding: 0 16px;
      border-bottom: 1px solid #e5e5e5; background: #fff;
    }
    .cd-brand { display: flex; align-items: baseline; gap: 12px; }
    .cd-logo { color: #e4002b; font-weight: 900; font-size: 22px; letter-spacing: .5px; }
    .cd-taker { font-size: 13px; color: #111; }
    .cd-icons { display: flex; align-items: center; gap: 16px; color: #222; }
    .cd-ic { display: inline-flex; }

    .cd-rubric {
      flex: 0 0 auto; margin: 10px 16px 8px; padding: 10px 14px;
      background: #eef1ee; border: 1px solid #dfe3df; border-radius: 4px;
      font-size: 13px; line-height: 1.35;
    }
    .cd-rubric strong { display: block; font-size: 14px; margin-bottom: 2px; }

    .cd-main {
      flex: 1 1 auto; position: relative; display: flex;
      overflow: hidden; padding: 0 16px 8px; min-height: 0;
    }
    .cd-part {
      display: none; width: 100%; height: 100%; overflow: hidden; min-height: 0;
    }
    .cd-part.is-active {
      display: flex !important; flex-direction: row; align-items: stretch; min-height: 0;
    }

    .cd-pane-passage {
      flex: 0 0 50%; width: 50%; height: 100%; overflow-y: auto; overflow-x: hidden;
      padding: 8px 20px 24px 8px; box-sizing: border-box;
      font-size: 14px; line-height: 1.55; min-height: 0;
    }
    .cd-pane-passage h2, .cd-pane-passage h3 {
      font-size: 18px; font-weight: 700; margin: 0 0 12px;
    }
    .cd-pane-passage p { margin: 0 0 12px; }

    .cd-divider {
      flex: 0 0 16px; width: 16px; height: 100%; position: relative;
      cursor: col-resize; display: flex; align-items: center; justify-content: center;
      user-select: none;
    }
    .cd-divider::before { content: ''; width: 5px; height: 100%; background: #bdbdbd; }
    .cd-divider-handle {
      position: absolute; width: 22px; height: 22px; background: #fff;
      border: 1px solid #888; border-radius: 2px;
      display: grid; place-items: center; font-size: 12px; color: #333;
      box-shadow: 0 1px 3px rgba(0,0,0,.18);
    }

    .cd-pane-questions {
      flex: 1 1 auto; width: 50%; height: 100%; overflow-y: auto; overflow-x: hidden;
      padding: 8px 8px 24px 20px; box-sizing: border-box;
      font-size: 14px; line-height: 1.5; min-height: 0;
    }

    #ielts-cd .que > .info,
    #ielts-cd .editquestion,
    #ielts-cd .que .info .badge,
    #ielts-cd .submitbtns,
    #ielts-cd .validationerror,
    #ielts-cd .questionflag,
    #ielts-cd h4.accesshide,
    #ielts-cd .DisplayTypeContainer__divider___hmq8O,
    #ielts-cd .DisplayTypeContainer__resizeBar___QW44l {
      display: none !important;
    }

    #question-47-2 {
      position: absolute !important;
      left: -9999px !important;
      top: -9999px !important;
      width: 1px !important;
      height: 1px !important;
      overflow: visible !important;
      opacity: 0 !important;
      pointer-events: none !important;
      display: block !important;
    }

    /* Fake IELTS Part 2 UI */
    .cd-p2-rubric-title { font-size: 15px; font-weight: 700; margin: 0 0 8px; }
    .cd-p2-rubric-desc { font-size: 14px; margin: 0 0 16px; line-height: 1.5; }
    .cd-p2-listhead { font-size: 14px; font-weight: 700; margin: 0 0 10px; }
    .cd-p2-headings { display: flex; flex-direction: column; gap: 10px; margin-bottom: 26px; }
    .cd-p2-pill {
      display: inline-flex; align-items: center;
      padding: 6px 12px; border: 1px solid #222; border-radius: 3px;
      background: #fff; font-size: 13px; font-weight: 700; color: #111;
      cursor: grab; user-select: none; width: fit-content; max-width: 100%;
      transition: box-shadow .15s, border-color .15s;
    }
    .cd-p2-pill:hover { border-color: #2d7ff9; }
    .cd-p2-pill.is-dragging { opacity: .5; }
    .cd-p2-pill.is-selected {
      border-color: #2d7ff9; background: #eaf2ff;
      box-shadow: 0 2px 6px rgba(45, 127, 249, .25);
    }
    .cd-p2-pill.is-used { display: none; }

    /* Inline drop zones inside essay */
    .cd-drop-zone {
      display: inline-flex !important;
      align-items: center; justify-content: center;
      min-width: 190px; height: 26px; padding: 2px 10px;
      margin: 2px 4px; vertical-align: middle;
      border: 1px dashed #2d7ff9; border-radius: 3px;
      background: #fff; color: #2d7ff9;
      font-size: 13px; font-weight: 700; cursor: pointer;
      box-sizing: border-box;
      transition: background .15s, border-color .15s, box-shadow .15s;
    }
    .cd-drop-zone.is-over { background: #eaf2ff; border-style: solid; }
    .cd-drop-zone.is-filled {
      border-style: solid; border-color: #333;
      background: #fff; color: #111;
      min-width: 260px; padding: 4px 10px;
    }
    .cd-drop-zone.is-filled:hover { border-color: #e4002b; color: #e4002b; }
    .cd-drop-zone.is-highlight {
      box-shadow: 0 0 0 2px #2d7ff9;
      background: #eaf2ff;
    }

    /* Prompt highlight + numbered badge for Part 1 & Part 3 */
    .ielts-prompt {
      position: relative;
      scroll-margin-top: 12px;
      border-radius: 3px;
      transition: background .25s;
    }
    .ielts-prompt.is-highlight {
      background: #eaf2ff;
      outline: 2px solid #2d7ff9;
      padding-left: 32px;
    }
    .ielts-prompt.is-highlight > .ielts-prompt-num {
      display: inline-flex;
    }
    .ielts-prompt-num {
      display: none;
      position: absolute; left: 4px; top: 2px;
      width: 22px; height: 22px;
      align-items: center; justify-content: center;
      border: 1px solid #2d7ff9; border-radius: 3px;
      background: #fff; color: #111;
      font-size: 12px; font-weight: 700;
    }

    #ielts-cd input.form-control.d-inline {
      width: 6em !important; height: 26px !important; padding: 0 6px !important;
      border: 1px dashed #2d7ff9 !important; border-radius: 3px !important;
      background: #fff !important; text-align: center;
      font-size: 13px; color: #111; display: inline-block !important;
    }

    .cd-pane-questions h5, .cd-pane-questions h4 {
      font-size: 14px; font-weight: 700; margin: 14px 0 8px;
    }
    .cd-pane-questions h5:first-child { margin-top: 0; }
    .cd-pane-questions p { margin: 0 0 10px; }
    .cd-pane-questions fieldset.answer { border: 0; padding: 0; margin: 0 0 14px; }
    .cd-pane-questions .form-check { margin-bottom: 4px; display: flex; align-items: center; gap: 6px; }

    #ielts-cd .que,
    #ielts-cd .que > .content,
    #ielts-cd .que .formulation,
    #ielts-cd .DisplayTypeContainer__sectionContent___jz-Md {
      margin: 0 !important; padding: 0 !important;
      border: 0 !important; background: transparent !important;
      max-width: none !important; height: auto !important; overflow: visible !important;
      display: block !important;
    }

    /* Bottom bar */
    .cd-foot {
      height: 52px; flex: 0 0 52px;
      display: grid; grid-template-columns: auto 1fr auto;
      align-items: center; padding: 0 16px;
      border-top: 1px solid #e5e5e5; background: #fff;
      font-size: 13px;
      gap: 14px;
    }
    .cd-foot-parts {
      display: flex; align-items: center; gap: 14px;
      white-space: nowrap;
    }
    .cd-foot-part {
      display: flex; align-items: center; gap: 10px; cursor: pointer; color: #555;
      white-space: nowrap;
    }
    .cd-foot-part.is-active { color: #111; font-weight: 700; }
    .cd-foot-count { font-weight: 400; color: #777; }

    .cd-foot-chips-wrap {
      display: flex; align-items: center; justify-content: center;
      min-width: 0; overflow: hidden;
    }
    .cd-foot-chips { display: none; align-items: center; gap: 4px; flex-wrap: nowrap; }
    .cd-foot-chips.is-active { display: flex; }
    .cd-foot-right { display: flex; align-items: center; justify-content: flex-end; gap: 14px; }

    .cd-chip {
      border: 1px solid transparent; background: transparent;
      font: 600 13px/1 Arial, sans-serif; padding: 4px 6px;
      border-radius: 3px; cursor: pointer; color: #333;
      white-space: nowrap;
    }
    .cd-chip:hover { border-color: #cbd5e1; }
    .cd-chip.is-current { border-color: #2d7ff9; color: #111; }
    .cd-chip.is-answered { color: #0b6670; font-weight: 700; }

    .cd-submit {
      width: 46px; height: 36px; border: 0; border-radius: 3px;
      background: #b9b9b9; color: #fff; display: grid; place-items: center; cursor: pointer;
    }
    .cd-submit:hover { background: #999; }

    .cd-pager {
      position: fixed; right: 28px; bottom: 84px;
      display: flex; gap: 6px; z-index: 200000;
    }
    .cd-pager-btn {
      width: 40px; height: 40px; border: 0; border-radius: 3px;
      background: #2b2b2b; color: #fff; display: grid; place-items: center; cursor: pointer;
    }
    .cd-pager-btn:hover { background: #000; }
    .cd-pager-btn:disabled { background: #ccc; cursor: default; }
  `}));

  // ── 2. Split Part 1 & Part 3 ──
  const isPartHeader = (n) => /^(Part\s+\d+|Read\s+the\s+text)/i.test((n.textContent || '').trim());

  const splitQue = (que) => {
    const passagePane = mk('div', { class: 'cd-pane-passage' });
    const qPane = mk('div', { class: 'cd-pane-questions' });
    if (!que) return { passagePane, qPane };

    const formulation = que.querySelector('.formulation');
    if (!formulation) return { passagePane, qPane };

    const children = Array.from(formulation.children);
    let questionsStarted = false;

    for (const ch of children) {
      if (ch.tagName === 'H4' && ch.classList.contains('accesshide')) continue;
      if (ch.tagName === 'INPUT') continue;

      if (
        ch.classList.contains('question-rubric') ||
        ch.classList.contains('QTIAssessmentItem__QTIAssessmentItemWrapper___gZJ1b') ||
        (ch.querySelector && ch.querySelector('.question-rubric, fieldset.answer, input[type="radio"], input[type="text"], input[type="checkbox"]')) ||
        ch.classList.contains('DisplayTypeContainer__sectionContent___jz-Md') ||
        (ch.querySelector && ch.querySelector('#sectionContent'))
      ) {
        questionsStarted = true;
      }

      if (!questionsStarted) {
        if (isPartHeader(ch)) continue;
        if ((ch.textContent || '').trim() !== '' || ch.tagName === 'H2' || ch.tagName === 'H3') {
          passagePane.append(ch);
        }
      } else {
        qPane.append(ch);
      }
    }
    return { passagePane, qPane };
  };

  // ── 3. Build Fake IELTS Part 2 ──
  const buildFakePart2 = () => {
    const leftPane = mk('div', { class: 'cd-pane-passage' });
    const rightPane = mk('div', { class: 'cd-pane-questions' });

    const q2 = $('#question-47-2', form);
    const qtext = q2?.querySelector('.qtext');
    const hiddenInputs = [
      $('input[name="q47:2_p1"]', form),
      $('input[name="q47:2_p2"]', form),
      $('input[name="q47:2_p3"]', form),
      $('input[name="q47:2_p4"]', form)
    ];

    const headingTexts = [];
    const seenChoice = new Set();
    $$('.draghome', q2).forEach(dh => {
      const cls = [...dh.classList].find(c => /^choice\d+$/.test(c));
      if (!cls) return;
      const val = cls.replace('choice', '');
      if (seenChoice.has(val)) return;
      seenChoice.add(val);
      headingTexts.push({ value: val, text: dh.textContent.trim() });
    });
    headingTexts.sort((a, b) => Number(a.value) - Number(b.value));

    const dropEls = [0, 1, 2, 3].map(idx =>
      mk('span', {
        class: 'cd-drop-zone',
        'data-idx': String(idx),
        'data-q': String(14 + idx),
        id: `ielts-q-${14 + idx}`,
        text: String(14 + idx)
      })
    );

    const pillEls = headingTexts.map(item =>
      mk('div', {
        class: 'cd-p2-pill',
        'data-val': item.value,
        draggable: 'true',
        text: item.text
      })
    );

    const syncFromHidden = () => {
      const usedVals = new Set();
      hiddenInputs.forEach((inp, idx) => {
        const val = (inp?.value || '0').trim();
        const zone = dropEls[idx];
        if (!zone) return;
        if (val && val !== '0') {
          usedVals.add(val);
          const item = headingTexts.find(h => String(h.value) === String(val));
          zone.textContent = item ? item.text : `Choice ${val}`;
          zone.classList.add('is-filled');
        } else {
          zone.textContent = String(14 + idx);
          zone.classList.remove('is-filled');
        }
      });
      pillEls.forEach(pill => {
        pill.classList.toggle('is-used', usedVals.has(pill.dataset.val));
      });
    };

    const assignPill = (idx, val) => {
      const inp = hiddenInputs[idx];
      if (!inp) return;
      inp.removeAttribute('disabled');
      inp.value = String(val || '0');
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      inp.dispatchEvent(new Event('change', { bubbles: true }));
      syncFromHidden();
      refreshAll();
    };

    let selectedPill = null;
    pillEls.forEach(pill => {
      pill.addEventListener('click', () => {
        if (pill.classList.contains('is-used')) return;
        if (selectedPill === pill) {
          pill.classList.remove('is-selected');
          selectedPill = null;
        } else {
          pillEls.forEach(p => p.classList.remove('is-selected'));
          pill.classList.add('is-selected');
          selectedPill = pill;
        }
      });
      pill.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', pill.dataset.val);
        pill.classList.add('is-dragging');
      });
      pill.addEventListener('dragend', () => pill.classList.remove('is-dragging'));
    });

    dropEls.forEach((zone, idx) => {
      zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('is-over');
      });
      zone.addEventListener('dragleave', () => zone.classList.remove('is-over'));
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('is-over');
        const val = e.dataTransfer.getData('text/plain');
        if (val) assignPill(idx, val);
      });
      zone.addEventListener('click', () => {
        if (selectedPill) {
          assignPill(idx, selectedPill.dataset.val);
          selectedPill.classList.remove('is-selected');
          selectedPill = null;
        } else if (zone.classList.contains('is-filled')) {
          assignPill(idx, 0);
        }
      });
    });

    if (qtext) {
      const children = Array.from(qtext.children);
      let zoneIdx = 0;

      for (const ch of children) {
        const txt = (ch.textContent || '').trim();
        if (/^(Part\s+2|Read\s+the\s+text)/i.test(txt)) continue;
        if (ch.tagName === 'H3' && !txt) continue;

        const clone = ch.cloneNode(true);
        const placeSpans = $$('span.drop', clone);
        if (placeSpans.length) {
          placeSpans.forEach(sp => {
            const z = dropEls[zoneIdx++];
            if (z) sp.replaceWith(z);
          });
          leftPane.append(clone);
          continue;
        }
        if (!txt && clone.tagName === 'P') continue;
        leftPane.append(clone);
      }
      while (zoneIdx < 4) {
        leftPane.append(mk('p', {}, dropEls[zoneIdx++]));
      }
    }

    const rubricBlock = mk('div', { class: 'cd-p2-rubric' },
      mk('h5', { class: 'cd-p2-rubric-title', text: 'Questions 14–17' }),
      mk('p', { class: 'cd-p2-rubric-desc', text: 'The text has four sections. Choose the correct heading for each section and move it into the gap.' }),
      mk('div', { class: 'cd-p2-listhead', text: 'List of Headings' }),
      mk('div', { class: 'cd-p2-headings' }, ...pillEls)
    );
    rightPane.append(rubricBlock);

    const q3 = $('#question-47-3', form);
    const q4 = $('#question-47-4', form);
    if (q3) rightPane.append(q3);
    if (q4) rightPane.append(q4);

    syncFromHidden();

    return { leftPane, rightPane, dropEls, syncFromHidden };
  };

  // ── 4. Build Shell ──
  const root = mk('div', { id: 'ielts-cd' });

  const top = mk('header', { class: 'cd-top' },
    mk('div', { class: 'cd-brand' },
      mk('span', { class: 'cd-logo', text: 'IELTS' }),
      mk('span', { class: 'cd-taker', text: 'Test taker ID' })
    ),
    mk('div', { class: 'cd-icons', html: `
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M2 8a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/></svg></span>
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 21h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 20h4L19 9l-4-4L4 16z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m13.5 6.5 4 4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></span>
    `})
  );

  const rubric = mk('div', { class: 'cd-rubric' },
    mk('strong', { id: 'cd-part-title', text: 'Part 1' }),
    mk('span', { id: 'cd-part-desc', text: 'Read the text and answer questions 1–13.' })
  );

  const main = mk('main', { class: 'cd-main' });

  const p1 = splitQue($('#question-47-1', form));
  const p1Wrap = mk('div', { class: 'cd-part', 'data-part': '1' });
  const p1Div = mk('div', { class: 'cd-divider' }, mk('div', { class: 'cd-divider-handle', text: '↔' }));
  p1Wrap.append(p1.passagePane, p1Div, p1.qPane);

  const p2 = buildFakePart2();
  const p2Wrap = mk('div', { class: 'cd-part', 'data-part': '2' });
  const p2Div = mk('div', { class: 'cd-divider' }, mk('div', { class: 'cd-divider-handle', text: '↔' }));
  p2Wrap.append(p2.leftPane, p2Div, p2.rightPane);

  const p3 = splitQue($('#question-47-5', form));
  const p3Wrap = mk('div', { class: 'cd-part', 'data-part': '3' });
  const p3Div = mk('div', { class: 'cd-divider' }, mk('div', { class: 'cd-divider-handle', text: '↔' }));
  p3Wrap.append(p3.passagePane, p3Div, p3.qPane);

  const makeResizable = (divider, leftEl, container) => {
    let dragging = false;
    divider.addEventListener('mousedown', (e) => {
      dragging = true;
      document.body.style.cursor = 'col-resize';
      e.preventDefault();
    });
    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      const rect = container.getBoundingClientRect();
      const pct = Math.max(20, Math.min(80, ((e.clientX - rect.left) / rect.width) * 100));
      leftEl.style.flex = `0 0 ${pct}%`;
      leftEl.style.width = `${pct}%`;
    });
    window.addEventListener('mouseup', () => {
      dragging = false;
      document.body.style.cursor = '';
    });
  };
  makeResizable(p1Div, p1.passagePane, p1Wrap);
  makeResizable(p2Div, p2.leftPane, p2Wrap);
  makeResizable(p3Div, p3.passagePane, p3Wrap);

  main.append(p1Wrap, p2Wrap, p3Wrap);

  // ── 5. Safe Question Anchor Mapping ──
  const anchors = new Map(); // n -> { el, pane, isDrop }

  const bindPromptAnchor = (n, el, pane, isDrop = false) => {
    if (!el || !n || n < 1) return;
    el.id = `ielts-q-${n}`;
    el.classList.add('ielts-prompt');
    if (!el.querySelector('.ielts-prompt-num')) {
      el.prepend(mk('span', { class: 'ielts-prompt-num', text: String(n) }));
    }
    anchors.set(n, { el, pane, isDrop });
  };

  const scanPrompts = (rangeStart, rangeEnd, pane, rootNode) => {
    if (!pane) return;
    // 1) Scan paragraphs starting with "1. ..." / "18–19. ..."
    $$('p', pane).forEach(p => {
      const txt = (p.textContent || '').trim();
      const m = txt.match(/^(\d+)(?:[–-](\d+))?\s*\./);
      if (!m) return;
      const start = Number(m[1]);
      const end = m[2] ? Number(m[2]) : start;
      if (start < rangeStart || start > rangeEnd) return;
      bindPromptAnchor(start, p, pane);
      if (end !== start && end <= rangeEnd) bindPromptAnchor(end, p, pane);
    });

    // 2) Scan text inputs inside QTI / multianswer blocks
    if (rootNode) {
      $$('input[type="text"][name^="q47:"]', rootNode).forEach(inp => {
        const p = inp.closest('p');
        if (!p) return;

        // First try direct leading number inside <p> like "7. When uranium..."
        const txt = (p.textContent || '').trim();
        const pm = txt.match(/^(\d+)\s*\./);
        if (pm) {
          const n = Number(pm[1]);
          if (n >= rangeStart && n <= rangeEnd) {
            bindPromptAnchor(n, p, pane);
            return;
          }
        }

        // Otherwise map by input name index
        const m = inp.name.match(/_sub(\d+)_answer/);
        if (!m) return;
        const subIdx = Number(m[1]);

        // Try nearest preceding rubric heading "Questions X–Y"
        let node = p.parentElement;
        let overall = null;
        while (node && node !== pane) {
          const h = node.querySelector && node.querySelector('h5, h4');
          if (h) {
            const hm = (h.textContent || '').match(/(\d+)\s*[–-]\s*(\d+)/);
            if (hm) {
              const hStart = Number(hm[1]);
              overall = hStart + (subIdx - 1);
              break;
            }
          }
          node = node.parentElement;
        }
        if (!overall) {
          // Direct mapping fallback for Q5 sub8..14 -> Q34..40
          if (rangeStart === 27) overall = 26 + subIdx;
        }
        if (overall && overall >= rangeStart && overall <= rangeEnd) {
          bindPromptAnchor(overall, p, pane);
        }
      });
    }
  };

  scanPrompts(1, 13, p1.qPane, $('#question-47-1', form));
  scanPrompts(27, 40, p3.qPane, $('#question-47-5', form));

  // Part 2 drop zones 14–17
  p2.dropEls.forEach((z, idx) => {
    const n = 14 + idx;
    z.id = `ielts-q-${n}`;
    anchors.set(n, { el: z, pane: p2.leftPane, isDrop: true });
  });

  // Part 2: Q18–26 in rightPane
  scanPrompts(18, 26, p2.rightPane, $('#question-47-3', form));
  scanPrompts(18, 26, p2.rightPane, $('#question-47-4', form));

  // ── 6. Bottom bar with per-part navigators ──
  const foot = mk('footer', { class: 'cd-foot' });

  const PART_CHIPS = {
    1: [
      { n: 1, label: '1' }, { n: 2, label: '2' }, { n: 3, label: '3' }, { n: 4, label: '4' },
      { n: 5, label: '5' }, { n: 6, label: '6' }, { n: 7, label: '7' }, { n: 8, label: '8' },
      { n: 9, label: '9' }, { n: 10, label: '10' }, { n: 11, label: '11' },
      { n: 12, label: '12' }, { n: 13, label: '13' }
    ],
    2: [
      { n: 14, label: '14' }, { n: 15, label: '15' }, { n: 16, label: '16' }, { n: 17, label: '17' },
      { n: 18, label: '18–19', anchor: 18 }, { n: 20, label: '20–21', anchor: 20 },
      { n: 22, label: '22–23', anchor: 22 }, { n: 24, label: '24' },
      { n: 25, label: '25' }, { n: 26, label: '26' }
    ],
    3: [
      { n: 27, label: '27' }, { n: 28, label: '28' }, { n: 29, label: '29' }, { n: 30, label: '30' },
      { n: 31, label: '31' }, { n: 32, label: '32' }, { n: 33, label: '33' },
      { n: 34, label: '34' }, { n: 35, label: '35' }, { n: 36, label: '36' },
      { n: 37, label: '37' }, { n: 38, label: '38' }, { n: 39, label: '39' }, { n: 40, label: '40' }
    ]
  };

  const partChipsEls = { 1: [], 2: [], 3: [] };
  const partChipContainers = {};
  let currentPart = 1;
  let currentAnchorN = 1;

  const setCurrentChip = (n) => {
    const container = partChipContainers[currentPart];
    if (!container) return;
    const chips = $$('.cd-chip', container);
    chips.forEach(c => c.classList.remove('is-current'));
    const match = chips.find(c => Number(c.dataset.anchor || c.dataset.n) === n);
    if (match) match.classList.add('is-current');
  };

  const scrollToQuestion = (n) => {
    if (n < 1 || n > 40) return;
    const partNum = n <= 13 ? 1 : (n <= 26 ? 2 : 3);
    if (partNum !== currentPart) {
      setPart(partNum, false);
    }
    currentAnchorN = n;

    const a = anchors.get(n);
    if (!a) return;
    $$('.ielts-prompt.is-highlight, .cd-drop-zone.is-highlight').forEach(el => el.classList.remove('is-highlight'));
    a.el.classList.add('is-highlight');
    a.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setCurrentChip(n);
    updatePagerDisabled();
  };

  const buildChipBar = (partNum, chips) => {
    const container = mk('div', { class: 'cd-foot-chips', 'data-part': String(partNum) });
    chips.forEach(c => {
      const anchorN = c.anchor ?? c.n;
      const btn = mk('button', {
        type: 'button',
        class: 'cd-chip',
        'data-n': String(c.n),
        'data-anchor': String(anchorN),
        text: c.label
      });
      btn.addEventListener('click', () => scrollToQuestion(anchorN));
      container.append(btn);
      partChipsEls[partNum].push(btn);
    });
    partChipContainers[partNum] = container;
    return container;
  };

  const f1 = mk('div', { class: 'cd-foot-part', 'data-part': '1' },
    mk('span', { class: 'cd-foot-label', text: 'Part 1' }),
    mk('span', { class: 'cd-foot-count', id: 'cd-count-1', text: '0 of 13' })
  );
  const f2 = mk('div', { class: 'cd-foot-part', 'data-part': '2' },
    mk('span', { class: 'cd-foot-label', text: 'Part 2' }),
    mk('span', { class: 'cd-foot-count', id: 'cd-count-2', text: '0 of 13' })
  );
  const f3 = mk('div', { class: 'cd-foot-part', 'data-part': '3' },
    mk('span', { class: 'cd-foot-label', text: 'Part 3' }),
    mk('span', { class: 'cd-foot-count', id: 'cd-count-3', text: '0 of 14' })
  );

  const chips1 = buildChipBar(1, PART_CHIPS[1]);
  const chips2 = buildChipBar(2, PART_CHIPS[2]);
  const chips3 = buildChipBar(3, PART_CHIPS[3]);

  const footParts = mk('div', { class: 'cd-foot-parts' }, f1, f2, f3);
  const footChipsWrap = mk('div', { class: 'cd-foot-chips-wrap' }, chips1, chips2, chips3);

  const submit = mk('button', { type: 'button', class: 'cd-submit', 'aria-label': 'Submit',
    html: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' });

  // ── Sync all real inputs before submit ──
  const syncAllFakeInputs = () => {
    // Ensure all real q47 inputs are inside the form and enabled
    document.querySelectorAll('input[name^="q47:"]').forEach(inp => {
      if (!form.contains(inp)) {
        form.appendChild(inp);
      }
      inp.removeAttribute('disabled');

      if (inp.type === 'radio' || inp.type === 'checkbox') {
        if (inp.checked) {
          inp.dispatchEvent(new Event('input', { bubbles: true }));
          inp.dispatchEvent(new Event('change', { bubbles: true }));
        }
      } else if ((inp.value || '').trim() !== '') {
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        inp.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });

    // Sync Part 2 drop zone values from hidden inputs explicitly
    [1, 2, 3, 4].forEach(i => {
      const inp = form.querySelector(`input[name="q47:2_p${i}"]`);
      if (inp) {
        inp.removeAttribute('disabled');
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        inp.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  };

  submit.addEventListener('click', () => {
    syncAllFakeInputs();
    const real = document.getElementById('mod_quiz-next-nav');
    if (real) real.click();
    else form.submit();
  });

  const prevBtn = mk('button', { type: 'button', class: 'cd-pager-btn', 'aria-label': 'Previous',
    html: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' });
  const nextBtn = mk('button', { type: 'button', class: 'cd-pager-btn', 'aria-label': 'Next',
    html: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' });

  foot.append(
    footParts,
    footChipsWrap,
    mk('div', { class: 'cd-foot-right' }, submit)
  );

  const pager = mk('div', { class: 'cd-pager' }, prevBtn, nextBtn);

  root.append(top, rubric, main, foot, pager);
  document.body.append(root);

  // ── 7. Part switching ──
  const partsMeta = {
    1: { name: 'Part 1', desc: 'Read the text and answer questions 1–13.' },
    2: { name: 'Part 2', desc: 'Read the text and answer questions 14–26.' },
    3: { name: 'Part 3', desc: 'Read the text and answer questions 27–40.' }
  };

  const updatePagerDisabled = () => {
    prevBtn.disabled = currentAnchorN <= 1;
    nextBtn.disabled = currentAnchorN >= 40;
  };

  const setPart = (n, jumpFirst = true) => {
    currentPart = n;
    $$('.cd-part', main).forEach(p => p.classList.toggle('is-active', p.dataset.part === String(n)));
    $$('.cd-foot-part', foot).forEach(p => p.classList.toggle('is-active', p.dataset.part === String(n)));
    $$('.cd-foot-chips', foot).forEach(c => c.classList.toggle('is-active', c.dataset.part === String(n)));
    $('#cd-part-title').textContent = partsMeta[n].name;
    $('#cd-part-desc').textContent = partsMeta[n].desc;
    refreshAll();

    const container = partChipContainers[n];
    const chips = container ? $$('.cd-chip', container) : [];
    chips.forEach(c => c.classList.remove('is-current'));

    if (jumpFirst && chips.length) {
      const first = chips[0];
      const anchor = Number(first.dataset.anchor || first.dataset.n);
      currentAnchorN = anchor;
      setCurrentChip(anchor);
      const a = anchors.get(anchor);
      if (a) {
        $$('.ielts-prompt.is-highlight, .cd-drop-zone.is-highlight').forEach(el => el.classList.remove('is-highlight'));
        a.el.classList.add('is-highlight');
      }
    } else {
      setCurrentChip(currentAnchorN);
    }
    updatePagerDisabled();
  };

  f1.addEventListener('click', () => { setPart(1); scrollToQuestion(1); });
  f2.addEventListener('click', () => { setPart(2); scrollToQuestion(14); });
  f3.addEventListener('click', () => { setPart(3); scrollToQuestion(27); });

  // ── 8. Answered state & progress counts ──
  const isAnswered = (n) => {
    if (n >= 1 && n <= 6) {
      return !!$(`input[type="radio"][name="q47:1_sub${n}_answer"]:checked`, form);
    }
    if (n >= 7 && n <= 13) {
      const inp = $(`input[type="text"][name="q47:1_sub${n}_answer"]`, form);
      return !!(inp && inp.value.trim() !== '');
    }
    if (n >= 14 && n <= 17) {
      const inp = $(`input[name="q47:2_p${n - 13}"]`, form);
      return !!(inp && inp.value && inp.value !== '0');
    }
    if (n >= 18 && n <= 23) {
      const sub = Math.floor((n - 18) / 2) + 1;
      return $$(`input[type="checkbox"][name^="q47:3_sub${sub}_choice"]`, form).some(c => c.checked);
    }
    if (n >= 24 && n <= 26) {
      const inp = $(`input[type="text"][name="q47:4_sub${n - 23}_answer"]`, form);
      return !!(inp && inp.value.trim() !== '');
    }
    if (n >= 27 && n <= 33) {
      return !!$(`input[type="radio"][name="q47:5_sub${n - 26}_answer"]:checked`, form);
    }
    if (n >= 34 && n <= 40) {
      const sub = n - 26; // 8..14
      const inp = $(`input[type="text"][name="q47:5_sub${sub}_answer"]`, form);
      return !!(inp && inp.value.trim() !== '');
    }
    return false;
  };

  const refreshAll = () => {
    for (const partNum of [1, 2, 3]) {
      partChipsEls[partNum].forEach(btn => {
        const n = Number(btn.dataset.anchor || btn.dataset.n);
        btn.classList.toggle('is-answered', isAnswered(n));
      });
    }
    const count1 = Array.from({length: 13}, (_, i) => i + 1).filter(isAnswered).length;
    const count2 = [14, 15, 16, 17].filter(isAnswered).length
      + [18, 20, 22].filter(isAnswered).length
      + [24, 25, 26].filter(isAnswered).length;
    const count3 = Array.from({length: 14}, (_, i) => i + 27).filter(isAnswered).length;
    const c1 = $('#cd-count-1'); if (c1) c1.textContent = `${count1} of 13`;
    const c2 = $('#cd-count-2'); if (c2) c2.textContent = `${count2} of 13`;
    const c3 = $('#cd-count-3'); if (c3) c3.textContent = `${count3} of 14`;
  };

  form.addEventListener('change', refreshAll, true);
  form.addEventListener('input', refreshAll, true);

  // ── 9. Continuous Previous/Next across all 40 questions ──
  const FLAT_SEQUENCE = (() => {
    const seq = [];
    for (let i = 1; i <= 40; i++) {
      // skip redundant numbers in grouped Part 2 questions
      if (i === 19 || i === 21 || i === 23) continue;
      seq.push(i);
    }
    return seq;
  })();

  const stepGlobal = (dir) => {
    let idx = FLAT_SEQUENCE.indexOf(currentAnchorN);
    if (idx < 0) idx = 0;
    idx = Math.max(0, Math.min(FLAT_SEQUENCE.length - 1, idx + dir));
    scrollToQuestion(FLAT_SEQUENCE[idx]);
  };

  prevBtn.addEventListener('click', () => stepGlobal(-1));
  nextBtn.addEventListener('click', () => stepGlobal(+1));

  // Boot
  setPart(1, false);
  refreshAll();
  setTimeout(() => {
    scrollToQuestion(1);
  }, 50);
})();





//set..
console.log(`ielts_academic_reading_mock`);
(() => {
  'use strict';

  const form = document.getElementById('responseform');
  if (!form) return;
  document.getElementById('ielts-cd')?.remove();
  document.getElementById('ielts-cd-css')?.remove();

  const $  = (s, r = document) => (r && r.querySelector ? r.querySelector(s) : null);
  const $$ = (s, r = document) => (r && r.querySelectorAll ? Array.from(r.querySelectorAll(s)) : []);
  const mk = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k === 'text') n.textContent = v;
      else n.setAttribute(k, v);
    }
    kids.flat().forEach(k => k && n.append(k));
    return n;
  };

  // ── 0. Auto-detect prefix & all question blocks ──
  const detectPrefix = () => {
    const inp = form.querySelector('input[name^="q"]');
    if (inp) {
      const m = inp.name.match(/^(q\d+):/);
      if (m) return m[1] + ':';
    }
    const que = form.querySelector('[id^="question-"]');
    if (que) {
      const m = que.id.match(/^question-(\d+)-\d+$/);
      if (m) return `q${m[1]}:`;
    }
    return 'q110:';
  };

  const PREFIX = detectPrefix();
  const QNUM   = PREFIX.replace(/^q/, '').replace(/:$/, '');

  const allQues = $$('.que', form).filter(q => !q.classList.contains('description'));

  if (!allQues.length) {
    console.warn('[IELTS mock] No .que blocks found');
    return;
  }

  // ── 1. CSS ──
  document.head.append(mk('style', { id: 'ielts-cd-css', html: `
    html, body {
      margin: 0 !important; padding: 0 !important;
      height: 100% !important; overflow: hidden !important; background: #fff !important;
    }

    body > *:not(#ielts-cd) {
      position: absolute !important;
      left: -10000px !important;
      top: -10000px !important;
      width: 1px !important;
      height: 1px !important;
      overflow: hidden !important;
      opacity: 0 !important;
      pointer-events: none !important;
      display: block !important;
    }

    #ielts-cd {
      position: fixed; inset: 0; z-index: 99999;
      display: flex; flex-direction: column;
      background: #fff; color: #111;
      font-family: Arial, Helvetica, sans-serif;
    }

    .cd-top {
      height: 46px; flex: 0 0 46px; display: flex; align-items: center;
      justify-content: space-between; padding: 0 16px;
      border-bottom: 1px solid #e5e5e5; background: #fff;
    }
    .cd-brand { display: flex; align-items: baseline; gap: 12px; }
    .cd-logo { color: #e4002b; font-weight: 900; font-size: 22px; letter-spacing: .5px; }
    .cd-taker { font-size: 13px; color: #111; }
    .cd-icons { display: flex; align-items: center; gap: 16px; color: #222; }
    .cd-ic { display: inline-flex; }

    .cd-rubric {
      flex: 0 0 auto; margin: 10px 16px 8px; padding: 10px 14px;
      background: #eef1ee; border: 1px solid #dfe3df; border-radius: 4px;
      font-size: 13px; line-height: 1.35;
    }
    .cd-rubric strong { display: block; font-size: 14px; margin-bottom: 2px; }

    .cd-main {
      flex: 1 1 auto; position: relative; display: flex;
      overflow: hidden; padding: 0 16px 8px; min-height: 0;
    }
    .cd-part {
      display: none; width: 100%; height: 100%; overflow: hidden; min-height: 0;
    }
    .cd-part.is-active {
      display: flex !important; flex-direction: row; align-items: stretch; min-height: 0;
    }

    /* Uniform pane sizing: always 50/50 unless resized */
    .cd-pane-passage,
    .cd-pane-questions {
      flex: 1 1 50% !important;
      width: auto !important;
      min-width: 0 !important;
      height: 100%;
      overflow-y: auto;
      overflow-x: hidden;
      box-sizing: border-box;
      min-height: 0;
      font-size: 14px;
    }
    .cd-pane-passage {
      padding: 8px 20px 24px 8px;
      line-height: 1.55;
      border-right: 1px solid #f0f0f0;
    }
    .cd-pane-questions {
      padding: 8px 8px 24px 20px;
      line-height: 1.5;
    }
    .cd-pane-passage h2, .cd-pane-passage h3 {
      font-size: 18px; font-weight: 700; margin: 0 0 12px;
    }
    .cd-pane-passage p { margin: 0 0 12px; }

    /* Hide nested fake panes if any got created inside real panes */
    .cd-pane-passage .cd-pane-passage,
    .cd-pane-passage .cd-pane-questions,
    .cd-pane-questions .cd-pane-passage,
    .cd-pane-questions .cd-pane-questions {
      all: unset;
      display: block !important;
      width: auto !important;
      height: auto !important;
      padding: 0 !important;
      margin: 0 !important;
      overflow: visible !important;
    }

    .cd-divider {
      flex: 0 0 16px; width: 16px; height: 100%; position: relative;
      cursor: col-resize; display: flex; align-items: center; justify-content: center;
      user-select: none;
    }
    .cd-divider::before { content: ''; width: 5px; height: 100%; background: #bdbdbd; }
    .cd-divider-handle {
      position: absolute; width: 22px; height: 22px; background: #fff;
      border: 1px solid #888; border-radius: 2px;
      display: grid; place-items: center; font-size: 12px; color: #333;
      box-shadow: 0 1px 3px rgba(0,0,0,.18);
    }

    #ielts-cd .que > .info,
    #ielts-cd .editquestion,
    #ielts-cd .que .info .badge,
    #ielts-cd .submitbtns,
    #ielts-cd .validationerror,
    #ielts-cd .questionflag,
    #ielts-cd h4.accesshide,
    #ielts-cd .DisplayTypeContainer__divider___hmq8O,
    #ielts-cd .DisplayTypeContainer__resizeBar___QW44l {
      display: none !important;
    }

    #ielts-cd .que.ddwtos {
      position: absolute !important;
      left: -9999px !important;
      top: -9999px !important;
      width: 1px !important;
      height: 1px !important;
      overflow: visible !important;
      opacity: 0 !important;
      pointer-events: none !important;
      display: block !important;
    }

    /* Fake drag-drop UI */
    .cd-p2-rubric-title { font-size: 15px; font-weight: 700; margin: 0 0 8px; }
    .cd-p2-rubric-desc { font-size: 14px; margin: 0 0 16px; line-height: 1.5; }
    .cd-p2-listhead { font-size: 14px; font-weight: 700; margin: 0 0 10px; }
    .cd-p2-headings { display: flex; flex-direction: column; gap: 10px; margin-bottom: 26px; }
    .cd-p2-pill {
      display: inline-flex; align-items: center;
      padding: 6px 12px; border: 1px solid #222; border-radius: 3px;
      background: #fff; font-size: 13px; font-weight: 700; color: #111;
      cursor: grab; user-select: none; width: fit-content; max-width: 100%;
      transition: box-shadow .15s, border-color .15s;
    }
    .cd-p2-pill:hover { border-color: #2d7ff9; }
    .cd-p2-pill.is-dragging { opacity: .5; }
    .cd-p2-pill.is-selected {
      border-color: #2d7ff9; background: #eaf2ff;
      box-shadow: 0 2px 6px rgba(45, 127, 249, .25);
    }
    .cd-p2-pill.is-used { display: none; }

    .cd-drop-zone {
      display: inline-flex !important;
      align-items: center; justify-content: center;
      min-width: 190px; height: 26px; padding: 2px 10px;
      margin: 2px 4px; vertical-align: middle;
      border: 1px dashed #2d7ff9; border-radius: 3px;
      background: #fff; color: #2d7ff9;
      font-size: 13px; font-weight: 700; cursor: pointer;
      box-sizing: border-box;
      transition: background .15s, border-color .15s, box-shadow .15s;
    }
    .cd-drop-zone.is-over { background: #eaf2ff; border-style: solid; }
    .cd-drop-zone.is-filled {
      border-style: solid; border-color: #333;
      background: #fff; color: #111;
      min-width: 260px; padding: 4px 10px;
    }
    .cd-drop-zone.is-filled:hover { border-color: #e4002b; color: #e4002b; }
    .cd-drop-zone.is-highlight {
      box-shadow: 0 0 0 2px #2d7ff9;
      background: #eaf2ff;
    }

    .ielts-prompt {
      position: relative;
      scroll-margin-top: 12px;
      border-radius: 3px;
      transition: background .25s;
    }
    .ielts-prompt.is-highlight {
      background: #eaf2ff;
      outline: 2px solid #2d7ff9;
      padding-left: 32px;
    }
    .ielts-prompt.is-highlight > .ielts-prompt-num {
      display: inline-flex;
    }
    .ielts-prompt-num {
      display: none;
      position: absolute; left: 4px; top: 2px;
      width: 22px; height: 22px;
      align-items: center; justify-content: center;
      border: 1px solid #2d7ff9; border-radius: 3px;
      background: #fff; color: #111;
      font-size: 12px; font-weight: 700;
    }

    #ielts-cd input.form-control.d-inline {
      width: 6em !important; height: 26px !important; padding: 0 6px !important;
      border: 1px dashed #2d7ff9 !important; border-radius: 3px !important;
      background: #fff !important; text-align: center;
      font-size: 13px; color: #111; display: inline-block !important;
    }

    .cd-pane-questions h5, .cd-pane-questions h4 {
      font-size: 14px; font-weight: 700; margin: 14px 0 8px;
    }
    .cd-pane-questions h5:first-child { margin-top: 0; }
    .cd-pane-questions p { margin: 0 0 10px; }
    .cd-pane-questions fieldset.answer { border: 0; padding: 0; margin: 0 0 14px; }
    .cd-pane-questions .form-check { margin-bottom: 4px; display: flex; align-items: center; gap: 6px; }

    #ielts-cd .que,
    #ielts-cd .que > .content,
    #ielts-cd .que .formulation,
    #ielts-cd .DisplayTypeContainer__sectionContent___jz-Md {
      margin: 0 !important; padding: 0 !important;
      border: 0 !important; background: transparent !important;
      max-width: none !important; height: auto !important; overflow: visible !important;
      display: block !important;
    }

    /* Bottom bar */
    .cd-foot {
      height: 52px; flex: 0 0 52px;
      display: grid; grid-template-columns: auto 1fr auto;
      align-items: center; padding: 0 16px;
      border-top: 1px solid #e5e5e5; background: #fff;
      font-size: 13px;
      gap: 14px;
    }
    .cd-foot-parts {
      display: flex; align-items: center; gap: 14px;
      white-space: nowrap;
    }
    .cd-foot-part {
      display: flex; align-items: center; gap: 10px; cursor: pointer; color: #555;
      white-space: nowrap;
    }
    .cd-foot-part.is-active { color: #111; font-weight: 700; }
    .cd-foot-count { font-weight: 400; color: #777; }

    .cd-foot-chips-wrap {
      display: flex; align-items: center; justify-content: center;
      min-width: 0; overflow: hidden;
    }
    .cd-foot-chips { display: none; align-items: center; gap: 4px; flex-wrap: nowrap; }
    .cd-foot-chips.is-active { display: flex; }
    .cd-foot-right { display: flex; align-items: center; justify-content: flex-end; gap: 14px; }

    .cd-chip {
      border: 1px solid transparent; background: transparent;
      font: 600 13px/1 Arial, sans-serif; padding: 4px 6px;
      border-radius: 3px; cursor: pointer; color: #333;
      white-space: nowrap;
    }
    .cd-chip:hover { border-color: #cbd5e1; }
    .cd-chip.is-current { border-color: #2d7ff9; color: #111; }
    .cd-chip.is-answered { color: #0b6670; font-weight: 700; }

    .cd-submit {
      width: 46px; height: 36px; border: 0; border-radius: 3px;
      background: #b9b9b9; color: #fff; display: grid; place-items: center; cursor: pointer;
    }
    .cd-submit:hover { background: #999; }

    .cd-pager {
      position: fixed; right: 28px; bottom: 84px;
      display: flex; gap: 6px; z-index: 200000;
    }
    .cd-pager-btn {
      width: 40px; height: 40px; border: 0; border-radius: 3px;
      background: #2b2b2b; color: #fff; display: grid; place-items: center; cursor: pointer;
    }
    .cd-pager-btn:hover { background: #000; }
    .cd-pager-btn:disabled { background: #ccc; cursor: default; }
  `}));

  // ── 2. Structural helpers ──
  const isQuestionHeading = (el) => {
    const txt = (el.textContent || '').trim();
    return (el.tagName === 'H5' || el.tagName === 'H4') &&
           /^Questions?\s+\d+/i.test(txt) &&
           !/^Part\s+\d+/i.test(txt);
  };

  const isQuestionRubric = (el) =>
    el.classList &&
    (el.classList.contains('question-rubric') ||
     el.classList.contains('QTIAssessmentItem__QTIAssessmentItemWrapper___gZJ1b') ||
     el.classList.contains('DisplayTypeContainer__sectionContent___jz-Md') ||
     el.id === 'sectionContent');

  const splitFormulation = (formulation) => {
    const passageFrag = document.createDocumentFragment();
    const questionsFrag = document.createDocumentFragment();
    if (!formulation) return { passageFrag, questionsFrag };

    const children = Array.from(formulation.children);
    let inQuestions = false;

    for (const ch of children) {
      if (ch.tagName === 'H4' && ch.classList.contains('accesshide')) continue;
      if (ch.tagName === 'INPUT' && ch.type === 'hidden') continue;

      if (isQuestionHeading(ch)) {
        inQuestions = true;
        questionsFrag.append(ch.cloneNode(true));
        continue;
      }

      if (isQuestionRubric(ch)) {
        inQuestions = true;
        questionsFrag.append(ch.cloneNode(true));
        continue;
      }

      if (ch.classList && ch.classList.contains('qtext')) {
        const qtextChildren = Array.from(ch.children);
        let splitIdx = -1;
        for (let i = 0; i < qtextChildren.length; i++) {
          if (isQuestionHeading(qtextChildren[i]) || isQuestionRubric(qtextChildren[i])) {
            splitIdx = i;
            break;
          }
        }
        if (splitIdx >= 0) {
          if (splitIdx > 0) {
            const passClone = ch.cloneNode(false);
            for (let i = 0; i < splitIdx; i++) passClone.append(qtextChildren[i].cloneNode(true));
            passageFrag.append(passClone);
          }
          const qClone = ch.cloneNode(false);
          for (let i = splitIdx; i < qtextChildren.length; i++) qClone.append(qtextChildren[i].cloneNode(true));
          questionsFrag.append(qClone);
          inQuestions = true;
        } else {
          passageFrag.append(ch.cloneNode(true));
        }
        continue;
      }

      if (!inQuestions) {
        passageFrag.append(ch.cloneNode(true));
      } else {
        questionsFrag.append(ch.cloneNode(true));
      }
    }

    return { passageFrag, questionsFrag };
  };

  // ── 3. Generic drag-drop builder (returns fragments, not panes) ──
  const buildFakeDragDrop = (que, qStart, qCount, rubricTitle, rubricDesc) => {
    const leftFrag = document.createDocumentFragment();
    const rightFrag = document.createDocumentFragment();

    const qtext = que?.querySelector('.qtext');
    const qIdx = que?.id?.match(/-(\d+)$/)?.[1] || '1';
    const hiddenInputs = [];
    for (let i = 1; i <= qCount; i++) {
      hiddenInputs.push(form.querySelector(`input[name="${PREFIX}${qIdx}_p${i}"]`));
    }

    const headingTexts = [];
    const seenChoice = new Set();
    $$('.draghome', que).forEach(dh => {
      const cls = [...dh.classList].find(c => /^choice\d+$/.test(c));
      if (!cls) return;
      const val = cls.replace('choice', '');
      if (seenChoice.has(val)) return;
      seenChoice.add(val);
      headingTexts.push({ value: val, text: dh.textContent.trim() });
    });
    headingTexts.sort((a, b) => Number(a.value) - Number(b.value));

    const dropEls = Array.from({ length: qCount }, (_, idx) =>
      mk('span', {
        class: 'cd-drop-zone',
        'data-idx': String(idx),
        'data-q': String(qStart + idx),
        id: `ielts-q-${qStart + idx}`,
        text: String(qStart + idx)
      })
    );

    const pillEls = headingTexts.map(item =>
      mk('div', {
        class: 'cd-p2-pill',
        'data-val': item.value,
        draggable: 'true',
        text: item.text
      })
    );

    const syncFromHidden = () => {
      const usedVals = new Set();
      hiddenInputs.forEach((inp, idx) => {
        const val = (inp?.value || '0').trim();
        const zone = dropEls[idx];
        if (!zone) return;
        if (val && val !== '0') {
          usedVals.add(val);
          const item = headingTexts.find(h => String(h.value) === String(val));
          zone.textContent = item ? item.text : `Choice ${val}`;
          zone.classList.add('is-filled');
        } else {
          zone.textContent = String(qStart + idx);
          zone.classList.remove('is-filled');
        }
      });
      pillEls.forEach(pill => {
        pill.classList.toggle('is-used', usedVals.has(pill.dataset.val));
      });
    };

    const assignPill = (idx, val) => {
      const inp = hiddenInputs[idx];
      if (!inp) return;
      inp.removeAttribute('disabled');
      inp.value = String(val || '0');
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      inp.dispatchEvent(new Event('change', { bubbles: true }));
      syncFromHidden();
      refreshAll();
    };

    let selectedPill = null;
    pillEls.forEach(pill => {
      pill.addEventListener('click', () => {
        if (pill.classList.contains('is-used')) return;
        if (selectedPill === pill) {
          pill.classList.remove('is-selected');
          selectedPill = null;
        } else {
          pillEls.forEach(p => p.classList.remove('is-selected'));
          pill.classList.add('is-selected');
          selectedPill = pill;
        }
      });
      pill.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', pill.dataset.val);
        pill.classList.add('is-dragging');
      });
      pill.addEventListener('dragend', () => pill.classList.remove('is-dragging'));
    });

    dropEls.forEach((zone, idx) => {
      zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('is-over');
      });
      zone.addEventListener('dragleave', () => zone.classList.remove('is-over'));
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('is-over');
        const val = e.dataTransfer.getData('text/plain');
        if (val) assignPill(idx, val);
      });
      zone.addEventListener('click', () => {
        if (selectedPill) {
          assignPill(idx, selectedPill.dataset.val);
          selectedPill.classList.remove('is-selected');
          selectedPill = null;
        } else if (zone.classList.contains('is-filled')) {
          assignPill(idx, 0);
        }
      });
    });

    if (qtext) {
      const children = Array.from(qtext.children);
      let zoneIdx = 0;

      for (const ch of children) {
        const txt = (ch.textContent || '').trim();
        if (/^(Part\s+2|Read\s+the\s+text)/i.test(txt)) continue;
        if (ch.tagName === 'H3' && !txt) continue;
        if (isQuestionHeading(ch)) break;

        const clone = ch.cloneNode(true);
        const placeSpans = $$('span.drop', clone);
        if (placeSpans.length) {
          placeSpans.forEach(sp => {
            const z = dropEls[zoneIdx++];
            if (z) sp.replaceWith(z);
          });
          leftFrag.append(clone);
          continue;
        }
        if (!txt && clone.tagName === 'P') continue;
        leftFrag.append(clone);
      }
    }

    if (rubricTitle || rubricDesc || pillEls.length) {
      const rubricBlock = mk('div', { class: 'cd-p2-rubric' },
        rubricTitle ? mk('h5', { class: 'cd-p2-rubric-title', text: rubricTitle }) : null,
        rubricDesc ? mk('p', { class: 'cd-p2-rubric-desc', text: rubricDesc }) : null,
        pillEls.length ? mk('div', { class: 'cd-p2-listhead', text: 'List of Headings' }) : null,
        pillEls.length ? mk('div', { class: 'cd-p2-headings' }, ...pillEls) : null
      );
      rightFrag.append(rubricBlock);
    }

    syncFromHidden();
    return { leftFrag, rightFrag, dropEls, syncFromHidden };
  };

  // ── 4. Robust part detection ──
  const detectPartForQue = (que, fallbackIdx) => {
    const txt = (que.textContent || '');

    const pMatch = txt.match(/Part\s+([123])\b/i);
    if (pMatch) return Number(pMatch[1]);

    const rpMatch = txt.match(/READING\s+PASSAGE\s+([123])\b/i);
    if (rpMatch) return Number(rpMatch[1]);

    const qh = $$('h5, h4', que)
      .map(h => (h.textContent || '').trim())
      .find(t => /^Questions?\s+\d+/i.test(t));
    if (qh) {
      const m = qh.match(/(\d+)\s*[–-]\s*(\d+)/);
      if (m) {
        const start = Number(m[1]);
        if (start >= 1 && start <= 13) return 1;
        if (start >= 14 && start <= 26) return 2;
        if (start >= 27 && start <= 40) return 3;
      }
      const single = qh.match(/Questions?\s+(\d+)/i);
      if (single) {
        const n = Number(single[1]);
        if (n >= 1 && n <= 13) return 1;
        if (n >= 14 && n <= 26) return 2;
        if (n >= 27 && n <= 40) return 3;
      }
    }

    if (allQues.length >= 5) {
      if (fallbackIdx === 0) return 1;
      if (fallbackIdx === allQues.length - 1) return 3;
      return fallbackIdx <= Math.floor(allQues.length / 2) ? 1 : 2;
    }
    return 1;
  };

  const partBlocks = { 1: [], 2: [], 3: [] };
  allQues.forEach((que, idx) => {
    const pn = detectPartForQue(que, idx);
    partBlocks[pn].push(que);
  });

  if (!partBlocks[1].length && allQues[0]) partBlocks[1].push(allQues[0]);
  if (!partBlocks[2].length && allQues[1]) partBlocks[2].push(allQues[1]);
  if (!partBlocks[3].length && allQues[allQues.length - 1]) partBlocks[3].push(allQues[allQues.length - 1]);

  // ── 5. Build Shell ──
  const root = mk('div', { id: 'ielts-cd' });

  const top = mk('header', { class: 'cd-top' },
    mk('div', { class: 'cd-brand' },
      mk('span', { class: 'cd-logo', text: 'IELTS' }),
      mk('span', { class: 'cd-taker', text: 'Test taker ID' })
    ),
    mk('div', { class: 'cd-icons', html: `
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M2 8a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/></svg></span>
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 21h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 20h4L19 9l-4-4L4 16z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m13.5 6.5 4 4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></span>
    `})
  );

  const rubric = mk('div', { class: 'cd-rubric' },
    mk('strong', { id: 'cd-part-title', text: 'Part 1' }),
    mk('span', { id: 'cd-part-desc', text: 'Read the text and answer questions 1–13.' })
  );

  const main = mk('main', { class: 'cd-main' });

  const partWraps = {};
  const partPassages = {};
  const partQs = {};
  const partDropBuilders = [];

  for (const pn of [1, 2, 3]) {
    const passagePane = mk('div', { class: 'cd-pane-passage' });
    const qPane = mk('div', { class: 'cd-pane-questions' });

    partBlocks[pn].forEach(que => {
      const isDragDrop = que.classList.contains('ddwtos');
      if (isDragDrop) {
        const firstHidden = que.querySelector('input[name*="_p1"]');
        let qStart = 1, qCount = 5;
        if (firstHidden) {
          const headings = $$('h5, h4', que).map(h => (h.textContent || '').trim());
          const qh = headings.find(t => /Questions?\s+\d+/i.test(t));
          const hm = qh && qh.match(/(\d+)\s*[–-]\s*(\d+)/);
          if (hm) {
            qStart = Number(hm[1]);
            qCount = Number(hm[2]) - qStart + 1;
          } else {
            const hiddenCount = $$('input[name*="_p"]', que).length;
            qCount = hiddenCount || 5;
            if (pn === 1) qStart = 1;
            else if (pn === 2) qStart = 14;
            else qStart = 27;
          }
        }
        const drag = buildFakeDragDrop(que, qStart, qCount, `Questions ${qStart}–${qStart + qCount - 1}`, '');
        passagePane.append(drag.leftFrag);
        qPane.append(drag.rightFrag);
        partDropBuilders.push({ pn, drag, qStart, qCount });
        return;
      }

      const formulation = que.querySelector('.formulation');
      const split = splitFormulation(formulation);
      passagePane.append(split.passageFrag);
      qPane.append(split.questionsFrag);
    });

    const wrap = mk('div', { class: 'cd-part', 'data-part': String(pn) });
    const div = mk('div', { class: 'cd-divider' }, mk('div', { class: 'cd-divider-handle', text: '↔' }));
    wrap.append(passagePane, div, qPane);
    makeResizable(div, passagePane, qPane, wrap);

    partWraps[pn] = wrap;
    partPassages[pn] = passagePane;
    partQs[pn] = qPane;
    main.append(wrap);
  }

  function makeResizable(divider, leftEl, rightEl, container) {
    let dragging = false;
    divider.addEventListener('mousedown', (e) => {
      dragging = true;
      document.body.style.cursor = 'col-resize';
      e.preventDefault();
    });
    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      const rect = container.getBoundingClientRect();
      const pct = Math.max(20, Math.min(80, ((e.clientX - rect.left) / rect.width) * 100));
      leftEl.style.flex = `0 0 ${pct}%`;
      leftEl.style.width = `${pct}%`;
      rightEl.style.flex = `1 1 auto`;
      rightEl.style.width = 'auto';
    });
    window.addEventListener('mouseup', () => {
      dragging = false;
      document.body.style.cursor = '';
    });
  }

  // ── 6. Anchor mapping ──
  const anchors = new Map();

  const bindPromptAnchor = (n, el, pane, isDrop = false) => {
    if (!el || !n || n < 1) return;
    el.id = `ielts-q-${n}`;
    el.classList.add('ielts-prompt');
    if (!el.querySelector('.ielts-prompt-num')) {
      el.prepend(mk('span', { class: 'ielts-prompt-num', text: String(n) }));
    }
    anchors.set(n, { el, pane, isDrop });
  };

  const scanPrompts = (pane) => {
    if (!pane) return;
    $$('p', pane).forEach(p => {
      const txt = (p.textContent || '').trim();
      const m = txt.match(/^(\d+)(?:[–-](\d+))?\s*\./);
      if (!m) return;
      const start = Number(m[1]);
      const end = m[2] ? Number(m[2]) : start;
      bindPromptAnchor(start, p, pane);
      if (end !== start) bindPromptAnchor(end, p, pane);
    });

    $$('input[type="text"][name^="q"]', pane).forEach(inp => {
      const p = inp.closest('p');
      if (!p) return;
      const txt = (p.textContent || '').trim();
      const pm = txt.match(/^(\d+)\s*\./);
      if (pm) {
        bindPromptAnchor(Number(pm[1]), p, pane);
        return;
      }
      const m = inp.name.match(/_sub(\d+)_answer/);
      if (!m) return;
      const subIdx = Number(m[1]);
      let node = p.parentElement;
      let overall = null;
      while (node && node !== pane) {
        const h = node.querySelector && node.querySelector('h5, h4');
        if (h) {
          const hm = (h.textContent || '').match(/(\d+)\s*[–-]\s*(\d+)/);
          if (hm) {
            const hStart = Number(hm[1]);
            overall = hStart + (subIdx - 1);
            break;
          }
        }
        node = node.parentElement;
      }
      if (overall) bindPromptAnchor(overall, p, pane);
    });
  };

  [1, 2, 3].forEach(pn => {
    scanPrompts(partPassages[pn]);
    scanPrompts(partQs[pn]);
  });

  partDropBuilders.forEach(({ drag, qStart, qCount, pn }) => {
    drag.dropEls.forEach((z, idx) => {
      const n = qStart + idx;
      z.id = `ielts-q-${n}`;
      anchors.set(n, { el: z, pane: partPassages[pn], isDrop: true });
    });
  });

  // ── 7. Bottom bar ──
  const foot = mk('footer', { class: 'cd-foot' });

  const PART_CHIPS = {
    1: Array.from({ length: 13 }, (_, i) => ({ n: i + 1, label: String(i + 1) })),
    2: Array.from({ length: 13 }, (_, i) => ({ n: i + 14, label: String(i + 14) })),
    3: Array.from({ length: 14 }, (_, i) => ({ n: i + 27, label: String(i + 27) }))
  };

  const partChipsEls = { 1: [], 2: [], 3: [] };
  const partChipContainers = {};
  let currentPart = 1;
  let currentAnchorN = 1;

  const setCurrentChip = (n) => {
    const container = partChipContainers[currentPart];
    if (!container) return;
    const chips = $$('.cd-chip', container);
    chips.forEach(c => c.classList.remove('is-current'));
    const match = chips.find(c => Number(c.dataset.anchor || c.dataset.n) === n);
    if (match) match.classList.add('is-current');
  };

  const scrollToQuestion = (n) => {
    if (n < 1 || n > 40) return;
    const partNum = n <= 13 ? 1 : (n <= 26 ? 2 : 3);
    if (partNum !== currentPart) setPart(partNum, false);
    currentAnchorN = n;

    const a = anchors.get(n);
    if (!a) return;
    $$('.ielts-prompt.is-highlight, .cd-drop-zone.is-highlight').forEach(el => el.classList.remove('is-highlight'));
    a.el.classList.add('is-highlight');
    a.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setCurrentChip(n);
    updatePagerDisabled();
  };

  const buildChipBar = (partNum, chips) => {
    const container = mk('div', { class: 'cd-foot-chips', 'data-part': String(partNum) });
    chips.forEach(c => {
      const anchorN = c.anchor ?? c.n;
      const btn = mk('button', {
        type: 'button',
        class: 'cd-chip',
        'data-n': String(c.n),
        'data-anchor': String(anchorN),
        text: c.label
      });
      btn.addEventListener('click', () => scrollToQuestion(anchorN));
      container.append(btn);
      partChipsEls[partNum].push(btn);
    });
    partChipContainers[partNum] = container;
    return container;
  };

  const f1 = mk('div', { class: 'cd-foot-part', 'data-part': '1' },
    mk('span', { class: 'cd-foot-label', text: 'Part 1' }),
    mk('span', { class: 'cd-foot-count', id: 'cd-count-1', text: '0 of 13' })
  );
  const f2 = mk('div', { class: 'cd-foot-part', 'data-part': '2' },
    mk('span', { class: 'cd-foot-label', text: 'Part 2' }),
    mk('span', { class: 'cd-foot-count', id: 'cd-count-2', text: '0 of 13' })
  );
  const f3 = mk('div', { class: 'cd-foot-part', 'data-part': '3' },
    mk('span', { class: 'cd-foot-label', text: 'Part 3' }),
    mk('span', { class: 'cd-foot-count', id: 'cd-count-3', text: '0 of 14' })
  );

  const chips1 = buildChipBar(1, PART_CHIPS[1]);
  const chips2 = buildChipBar(2, PART_CHIPS[2]);
  const chips3 = buildChipBar(3, PART_CHIPS[3]);

  const footParts = mk('div', { class: 'cd-foot-parts' }, f1, f2, f3);
  const footChipsWrap = mk('div', { class: 'cd-foot-chips-wrap' }, chips1, chips2, chips3);

  const submit = mk('button', { type: 'button', class: 'cd-submit', 'aria-label': 'Submit',
    html: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' });

  const syncAllFakeInputs = () => {
    document.querySelectorAll('input[name^="q"]').forEach(inp => {
      if (!form.contains(inp)) form.appendChild(inp);
      inp.removeAttribute('disabled');
      if (inp.type === 'radio' || inp.type === 'checkbox') {
        if (inp.checked) {
          inp.dispatchEvent(new Event('input', { bubbles: true }));
          inp.dispatchEvent(new Event('change', { bubbles: true }));
        }
      } else if ((inp.value || '').trim() !== '') {
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        inp.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  };

  submit.addEventListener('click', () => {
    syncAllFakeInputs();
    const real = document.getElementById('mod_quiz-next-nav');
    if (real) real.click();
    else form.submit();
  });

  const prevBtn = mk('button', { type: 'button', class: 'cd-pager-btn', 'aria-label': 'Previous',
    html: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' });
  const nextBtn = mk('button', { type: 'button', class: 'cd-pager-btn', 'aria-label': 'Next',
    html: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' });

  foot.append(footParts, footChipsWrap, mk('div', { class: 'cd-foot-right' }, submit));
  const pager = mk('div', { class: 'cd-pager' }, prevBtn, nextBtn);

  root.append(top, rubric, main, foot, pager);
  document.body.append(root);

  // ── 8. Part switching ──
  const partsMeta = {
    1: { name: 'Part 1', desc: 'Read the text and answer questions 1–13.' },
    2: { name: 'Part 2', desc: 'Read the text and answer questions 14–26.' },
    3: { name: 'Part 3', desc: 'Read the text and answer questions 27–40.' }
  };

  const updatePagerDisabled = () => {
    prevBtn.disabled = currentAnchorN <= 1;
    nextBtn.disabled = currentAnchorN >= 40;
  };

  const setPart = (n, jumpFirst = true) => {
    currentPart = n;
    $$('.cd-part', main).forEach(p => p.classList.toggle('is-active', p.dataset.part === String(n)));
    $$('.cd-foot-part', foot).forEach(p => p.classList.toggle('is-active', p.dataset.part === String(n)));
    $$('.cd-foot-chips', foot).forEach(c => c.classList.toggle('is-active', c.dataset.part === String(n)));
    $('#cd-part-title').textContent = partsMeta[n].name;
    $('#cd-part-desc').textContent = partsMeta[n].desc;
    refreshAll();

    const container = partChipContainers[n];
    const chips = container ? $$('.cd-chip', container) : [];
    chips.forEach(c => c.classList.remove('is-current'));

    if (jumpFirst && chips.length) {
      const first = chips[0];
      const anchor = Number(first.dataset.anchor || first.dataset.n);
      currentAnchorN = anchor;
      setCurrentChip(anchor);
      const a = anchors.get(anchor);
      if (a) {
        $$('.ielts-prompt.is-highlight, .cd-drop-zone.is-highlight').forEach(el => el.classList.remove('is-highlight'));
        a.el.classList.add('is-highlight');
      }
    } else {
      setCurrentChip(currentAnchorN);
    }
    updatePagerDisabled();
  };

  f1.addEventListener('click', () => { setPart(1); scrollToQuestion(1); });
  f2.addEventListener('click', () => { setPart(2); scrollToQuestion(14); });
  f3.addEventListener('click', () => { setPart(3); scrollToQuestion(27); });

  // ── 9. Generic answered check ──
  const isAnswered = (n) => {
    const el = anchors.get(n)?.el;
    if (!el) return false;

    if (anchors.get(n).isDrop) {
      const qIdx = n <= 5 ? 1 : (n <= 17 ? 2 : 4);
      const offset = n <= 5 ? n : (n <= 17 ? n - 13 : n - 26);
      const inp = form.querySelector(`input[name="${PREFIX}${qIdx}_p${offset}"]`);
      return !!(inp && inp.value && inp.value !== '0');
    }

    const radio = el.querySelector('input[type="radio"]:checked') ||
                  el.parentElement?.querySelector('input[type="radio"]:checked');
    if (radio) return true;

    const checked = el.querySelector('input[type="checkbox"]:checked') ||
                    el.parentElement?.querySelector('input[type="checkbox"]:checked');
    if (checked) return true;

    const txt = el.querySelector('input[type="text"]');
    if (txt && txt.value.trim() !== '') return true;

    if (n >= 11 && n <= 13) {
      return !!form.querySelector(`input[type="radio"][name="${PREFIX}2_sub${n - 5}_answer"]:checked`);
    }
    if (n >= 18 && n <= 23) {
      const sub = Math.floor((n - 18) / 2) + 1;
      return $$(`input[type="checkbox"][name^="${PREFIX}3_sub${sub}_choice"]`, form).some(c => c.checked);
    }
    if (n >= 24 && n <= 26) {
      const inp = form.querySelector(`input[type="text"][name="${PREFIX}4_sub${n - 23}_answer"]`);
      return !!(inp && inp.value.trim() !== '');
    }
    if (n >= 27 && n <= 33) {
      return !!form.querySelector(`input[type="radio"][name="${PREFIX}5_sub${n - 26}_answer"]:checked`);
    }
    if (n >= 34 && n <= 40) {
      const inp = form.querySelector(`input[type="text"][name="${PREFIX}5_sub${n - 26}_answer"]`);
      return !!(inp && inp.value.trim() !== '');
    }
    return false;
  };

  const refreshAll = () => {
    for (const partNum of [1, 2, 3]) {
      partChipsEls[partNum].forEach(btn => {
        const n = Number(btn.dataset.anchor || btn.dataset.n);
        btn.classList.toggle('is-answered', isAnswered(n));
      });
    }
    const count1 = Array.from({ length: 13 }, (_, i) => i + 1).filter(isAnswered).length;
    const count2 = Array.from({ length: 13 }, (_, i) => i + 14).filter(isAnswered).length;
    const count3 = Array.from({ length: 14 }, (_, i) => i + 27).filter(isAnswered).length;
    const c1 = $('#cd-count-1'); if (c1) c1.textContent = `${count1} of 13`;
    const c2 = $('#cd-count-2'); if (c2) c2.textContent = `${count2} of 13`;
    const c3 = $('#cd-count-3'); if (c3) c3.textContent = `${count3} of 14`;
  };

  form.addEventListener('change', refreshAll, true);
  form.addEventListener('input', refreshAll, true);

  // ── 10. Continuous pager ──
  const FLAT_SEQUENCE = Array.from({ length: 40 }, (_, i) => i + 1);

  const stepGlobal = (dir) => {
    let idx = FLAT_SEQUENCE.indexOf(currentAnchorN);
    if (idx < 0) idx = 0;
    idx = Math.max(0, Math.min(FLAT_SEQUENCE.length - 1, idx + dir));
    scrollToQuestion(FLAT_SEQUENCE[idx]);
  };

  prevBtn.addEventListener('click', () => stepGlobal(-1));
  nextBtn.addEventListener('click', () => stepGlobal(+1));

  // Boot
  setPart(1, false);
  refreshAll();
  setTimeout(() => scrollToQuestion(1), 50);
})();




//set..

console.log(`ielts_academic_reading_mock`);
(() => {
  'use strict';

  const form = document.getElementById('responseform');
  if (!form) return;
  document.getElementById('ielts-cd')?.remove();
  document.getElementById('ielts-cd-css')?.remove();

  const $  = (s, r = document) => (r && r.querySelector ? r.querySelector(s) : null);
  const $$ = (s, r = document) => (r && r.querySelectorAll ? Array.from(r.querySelectorAll(s)) : []);
  const mk = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k === 'text') n.textContent = v;
      else n.setAttribute(k, v);
    }
    kids.flat().forEach(k => k && n.append(k));
    return n;
  };

  // ── 0. Auto-detect prefix & all question blocks ──
  const detectPrefix = () => {
    const inp = form.querySelector('input[name^="q"]');
    if (inp) {
      const m = inp.name.match(/^(q\d+):/);
      if (m) return m[1] + ':';
    }
    const que = form.querySelector('[id^="question-"]');
    if (que) {
      const m = que.id.match(/^question-(\d+)-\d+$/);
      if (m) return `q${m[1]}:`;
    }
    return 'q110:';
  };

  const PREFIX = detectPrefix();
  const QNUM   = PREFIX.replace(/^q/, '').replace(/:$/, '');

  const allQues = $$('.que', form).filter(q => !q.classList.contains('description'));

  if (!allQues.length) {
    console.warn('[IELTS mock] No .que blocks found');
    return;
  }

  // ── 1. CSS ──
  document.head.append(mk('style', { id: 'ielts-cd-css', html: `
    html, body {
      margin: 0 !important; padding: 0 !important;
      height: 100% !important; overflow: hidden !important; background: #fff !important;
    }

    body > *:not(#ielts-cd) {
      position: absolute !important;
      left: -10000px !important;
      top: -10000px !important;
      width: 1px !important;
      height: 1px !important;
      overflow: hidden !important;
      opacity: 0 !important;
      pointer-events: none !important;
      display: block !important;
    }

    #ielts-cd {
      position: fixed; inset: 0; z-index: 99999;
      display: flex; flex-direction: column;
      background: #fff; color: #111;
      font-family: Arial, Helvetica, sans-serif;
    }

    .cd-top {
      height: 46px; flex: 0 0 46px; display: flex; align-items: center;
      justify-content: space-between; padding: 0 16px;
      border-bottom: 1px solid #e5e5e5; background: #fff;
    }
    .cd-brand { display: flex; align-items: baseline; gap: 12px; }
    .cd-logo { color: #e4002b; font-weight: 900; font-size: 22px; letter-spacing: .5px; }
    .cd-taker { font-size: 13px; color: #111; }
    .cd-icons { display: flex; align-items: center; gap: 16px; color: #222; }
    .cd-ic { display: inline-flex; }

    .cd-rubric {
      flex: 0 0 auto; margin: 10px 16px 8px; padding: 10px 14px;
      background: #eef1ee; border: 1px solid #dfe3df; border-radius: 4px;
      font-size: 13px; line-height: 1.35;
    }
    .cd-rubric strong { display: block; font-size: 14px; margin-bottom: 2px; }

    .cd-main {
      flex: 1 1 auto; position: relative; display: flex;
      overflow: hidden; padding: 0 16px 8px; min-height: 0;
    }
    .cd-part {
      display: none; width: 100%; height: 100%; overflow: hidden; min-height: 0;
    }
    .cd-part.is-active {
      display: flex !important; flex-direction: row; align-items: stretch; min-height: 0;
    }

    /* Uniform pane sizing: always 50/50 unless resized */
    .cd-pane-passage,
    .cd-pane-questions {
      flex: 1 1 50% !important;
      width: auto !important;
      min-width: 0 !important;
      height: 100%;
      overflow-y: auto;
      overflow-x: hidden;
      box-sizing: border-box;
      min-height: 0;
      font-size: 14px;
    }
    .cd-pane-passage {
      padding: 8px 20px 24px 8px;
      line-height: 1.55;
      border-right: 1px solid #f0f0f0;
    }
    .cd-pane-questions {
      padding: 8px 8px 24px 20px;
      line-height: 1.5;
    }
    .cd-pane-passage h2, .cd-pane-passage h3 {
      font-size: 18px; font-weight: 700; margin: 0 0 12px;
    }
    .cd-pane-passage p { margin: 0 0 12px; }

    /* Hide nested fake panes if any got created inside real panes */
    .cd-pane-passage .cd-pane-passage,
    .cd-pane-passage .cd-pane-questions,
    .cd-pane-questions .cd-pane-passage,
    .cd-pane-questions .cd-pane-questions {
      all: unset;
      display: block !important;
      width: auto !important;
      height: auto !important;
      padding: 0 !important;
      margin: 0 !important;
      overflow: visible !important;
    }

    .cd-divider {
      flex: 0 0 16px; width: 16px; height: 100%; position: relative;
      cursor: col-resize; display: flex; align-items: center; justify-content: center;
      user-select: none;
    }
    .cd-divider::before { content: ''; width: 5px; height: 100%; background: #bdbdbd; }
    .cd-divider-handle {
      position: absolute; width: 22px; height: 22px; background: #fff;
      border: 1px solid #888; border-radius: 2px;
      display: grid; place-items: center; font-size: 12px; color: #333;
      box-shadow: 0 1px 3px rgba(0,0,0,.18);
    }

    #ielts-cd .que > .info,
    #ielts-cd .editquestion,
    #ielts-cd .que .info .badge,
    #ielts-cd .submitbtns,
    #ielts-cd .validationerror,
    #ielts-cd .questionflag,
    #ielts-cd h4.accesshide,
    #ielts-cd .DisplayTypeContainer__divider___hmq8O,
    #ielts-cd .DisplayTypeContainer__resizeBar___QW44l {
      display: none !important;
    }

    #ielts-cd .que.ddwtos {
      position: absolute !important;
      left: -9999px !important;
      top: -9999px !important;
      width: 1px !important;
      height: 1px !important;
      overflow: visible !important;
      opacity: 0 !important;
      pointer-events: none !important;
      display: block !important;
    }

    /* Fake drag-drop UI */
    .cd-p2-rubric-title { font-size: 15px; font-weight: 700; margin: 0 0 8px; }
    .cd-p2-rubric-desc { font-size: 14px; margin: 0 0 16px; line-height: 1.5; }
    .cd-p2-listhead { font-size: 14px; font-weight: 700; margin: 0 0 10px; }
    .cd-p2-headings { display: flex; flex-direction: column; gap: 10px; margin-bottom: 26px; }
    .cd-p2-pill {
      display: inline-flex; align-items: center;
      padding: 6px 12px; border: 1px solid #222; border-radius: 3px;
      background: #fff; font-size: 13px; font-weight: 700; color: #111;
      cursor: grab; user-select: none; width: fit-content; max-width: 100%;
      transition: box-shadow .15s, border-color .15s;
    }
    .cd-p2-pill:hover { border-color: #2d7ff9; }
    .cd-p2-pill.is-dragging { opacity: .5; }
    .cd-p2-pill.is-selected {
      border-color: #2d7ff9; background: #eaf2ff;
      box-shadow: 0 2px 6px rgba(45, 127, 249, .25);
    }
    .cd-p2-pill.is-used { display: none; }

    .cd-drop-zone {
      display: inline-flex !important;
      align-items: center; justify-content: center;
      min-width: 190px; height: 26px; padding: 2px 10px;
      margin: 2px 4px; vertical-align: middle;
      border: 1px dashed #2d7ff9; border-radius: 3px;
      background: #fff; color: #2d7ff9;
      font-size: 13px; font-weight: 700; cursor: pointer;
      box-sizing: border-box;
      transition: background .15s, border-color .15s, box-shadow .15s;
    }
    .cd-drop-zone.is-over { background: #eaf2ff; border-style: solid; }
    .cd-drop-zone.is-filled {
      border-style: solid; border-color: #333;
      background: #fff; color: #111;
      min-width: 260px; padding: 4px 10px;
    }
    .cd-drop-zone.is-filled:hover { border-color: #e4002b; color: #e4002b; }
    .cd-drop-zone.is-highlight {
      box-shadow: 0 0 0 2px #2d7ff9;
      background: #eaf2ff;
    }

    .ielts-prompt {
      position: relative;
      scroll-margin-top: 12px;
      border-radius: 3px;
      transition: background .25s;
    }
    .ielts-prompt.is-highlight {
      background: #eaf2ff;
      outline: 2px solid #2d7ff9;
      padding-left: 32px;
    }
    .ielts-prompt.is-highlight > .ielts-prompt-num {
      display: inline-flex;
    }
    .ielts-prompt-num {
      display: none;
      position: absolute; left: 4px; top: 2px;
      width: 22px; height: 22px;
      align-items: center; justify-content: center;
      border: 1px solid #2d7ff9; border-radius: 3px;
      background: #fff; color: #111;
      font-size: 12px; font-weight: 700;
    }

    #ielts-cd input.form-control.d-inline {
      width: 6em !important; height: 26px !important; padding: 0 6px !important;
      border: 1px dashed #2d7ff9 !important; border-radius: 3px !important;
      background: #fff !important; text-align: center;
      font-size: 13px; color: #111; display: inline-block !important;
    }

    .cd-pane-questions h5, .cd-pane-questions h4 {
      font-size: 14px; font-weight: 700; margin: 14px 0 8px;
    }
    .cd-pane-questions h5:first-child { margin-top: 0; }
    .cd-pane-questions p { margin: 0 0 10px; }
    .cd-pane-questions fieldset.answer { border: 0; padding: 0; margin: 0 0 14px; }
    .cd-pane-questions .form-check { margin-bottom: 4px; display: flex; align-items: center; gap: 6px; }

    #ielts-cd .que,
    #ielts-cd .que > .content,
    #ielts-cd .que .formulation,
    #ielts-cd .DisplayTypeContainer__sectionContent___jz-Md {
      margin: 0 !important; padding: 0 !important;
      border: 0 !important; background: transparent !important;
      max-width: none !important; height: auto !important; overflow: visible !important;
      display: block !important;
    }

    /* Bottom bar */
    .cd-foot {
      height: 52px; flex: 0 0 52px;
      display: grid; grid-template-columns: auto 1fr auto;
      align-items: center; padding: 0 16px;
      border-top: 1px solid #e5e5e5; background: #fff;
      font-size: 13px;
      gap: 14px;
    }
    .cd-foot-parts {
      display: flex; align-items: center; gap: 14px;
      white-space: nowrap;
    }
    .cd-foot-part {
      display: flex; align-items: center; gap: 10px; cursor: pointer; color: #555;
      white-space: nowrap;
    }
    .cd-foot-part.is-active { color: #111; font-weight: 700; }
    .cd-foot-count { font-weight: 400; color: #777; }

    .cd-foot-chips-wrap {
      display: flex; align-items: center; justify-content: center;
      min-width: 0; overflow: hidden;
    }
    .cd-foot-chips { display: none; align-items: center; gap: 4px; flex-wrap: nowrap; }
    .cd-foot-chips.is-active { display: flex; }
    .cd-foot-right { display: flex; align-items: center; justify-content: flex-end; gap: 14px; }

    .cd-chip {
      border: 1px solid transparent; background: transparent;
      font: 600 13px/1 Arial, sans-serif; padding: 4px 6px;
      border-radius: 3px; cursor: pointer; color: #333;
      white-space: nowrap;
    }
    .cd-chip:hover { border-color: #cbd5e1; }
    .cd-chip.is-current { border-color: #2d7ff9; color: #111; }
    .cd-chip.is-answered { color: #0b6670; font-weight: 700; }

    .cd-submit {
      width: 46px; height: 36px; border: 0; border-radius: 3px;
      background: #b9b9b9; color: #fff; display: grid; place-items: center; cursor: pointer;
    }
    .cd-submit:hover { background: #999; }

    .cd-pager {
      position: fixed; right: 28px; bottom: 84px;
      display: flex; gap: 6px; z-index: 200000;
    }
    .cd-pager-btn {
      width: 40px; height: 40px; border: 0; border-radius: 3px;
      background: #2b2b2b; color: #fff; display: grid; place-items: center; cursor: pointer;
    }
    .cd-pager-btn:hover { background: #000; }
    .cd-pager-btn:disabled { background: #ccc; cursor: default; }
  `}));

  // ── 2. Structural helpers ──
  const isQuestionHeading = (el) => {
    const txt = (el.textContent || '').trim();
    return (el.tagName === 'H5' || el.tagName === 'H4') &&
           /^Questions?\s+\d+/i.test(txt) &&
           !/^Part\s+\d+/i.test(txt);
  };

  const isQuestionRubric = (el) =>
    el.classList &&
    (el.classList.contains('question-rubric') ||
     el.classList.contains('QTIAssessmentItem__QTIAssessmentItemWrapper___gZJ1b') ||
     el.classList.contains('DisplayTypeContainer__sectionContent___jz-Md') ||
     el.id === 'sectionContent');

  const splitFormulation = (formulation) => {
    const passageFrag = document.createDocumentFragment();
    const questionsFrag = document.createDocumentFragment();
    if (!formulation) return { passageFrag, questionsFrag };

    const children = Array.from(formulation.children);
    let inQuestions = false;

    for (const ch of children) {
      if (ch.tagName === 'H4' && ch.classList.contains('accesshide')) continue;
      if (ch.tagName === 'INPUT' && ch.type === 'hidden') continue;

      if (isQuestionHeading(ch)) {
        inQuestions = true;
        questionsFrag.append(ch.cloneNode(true));
        continue;
      }

      if (isQuestionRubric(ch)) {
        inQuestions = true;
        questionsFrag.append(ch.cloneNode(true));
        continue;
      }

      if (ch.classList && ch.classList.contains('qtext')) {
        const qtextChildren = Array.from(ch.children);
        let splitIdx = -1;
        for (let i = 0; i < qtextChildren.length; i++) {
          if (isQuestionHeading(qtextChildren[i]) || isQuestionRubric(qtextChildren[i])) {
            splitIdx = i;
            break;
          }
        }
        if (splitIdx >= 0) {
          if (splitIdx > 0) {
            const passClone = ch.cloneNode(false);
            for (let i = 0; i < splitIdx; i++) passClone.append(qtextChildren[i].cloneNode(true));
            passageFrag.append(passClone);
          }
          const qClone = ch.cloneNode(false);
          for (let i = splitIdx; i < qtextChildren.length; i++) qClone.append(qtextChildren[i].cloneNode(true));
          questionsFrag.append(qClone);
          inQuestions = true;
        } else {
          passageFrag.append(ch.cloneNode(true));
        }
        continue;
      }

      if (!inQuestions) {
        passageFrag.append(ch.cloneNode(true));
      } else {
        questionsFrag.append(ch.cloneNode(true));
      }
    }

    return { passageFrag, questionsFrag };
  };

  // ── 3. Generic drag-drop builder (returns fragments, not panes) ──
  const buildFakeDragDrop = (que, qStart, qCount, rubricTitle, rubricDesc) => {
    const leftFrag = document.createDocumentFragment();
    const rightFrag = document.createDocumentFragment();

    const qtext = que?.querySelector('.qtext');
    const qIdx = que?.id?.match(/-(\d+)$/)?.[1] || '1';
    const hiddenInputs = [];
    for (let i = 1; i <= qCount; i++) {
      hiddenInputs.push(form.querySelector(`input[name="${PREFIX}${qIdx}_p${i}"]`));
    }

    const headingTexts = [];
    const seenChoice = new Set();
    $$('.draghome', que).forEach(dh => {
      const cls = [...dh.classList].find(c => /^choice\d+$/.test(c));
      if (!cls) return;
      const val = cls.replace('choice', '');
      if (seenChoice.has(val)) return;
      seenChoice.add(val);
      headingTexts.push({ value: val, text: dh.textContent.trim() });
    });
    headingTexts.sort((a, b) => Number(a.value) - Number(b.value));

    const dropEls = Array.from({ length: qCount }, (_, idx) =>
      mk('span', {
        class: 'cd-drop-zone',
        'data-idx': String(idx),
        'data-q': String(qStart + idx),
        id: `ielts-q-${qStart + idx}`,
        text: String(qStart + idx)
      })
    );

    const pillEls = headingTexts.map(item =>
      mk('div', {
        class: 'cd-p2-pill',
        'data-val': item.value,
        draggable: 'true',
        text: item.text
      })
    );

    const syncFromHidden = () => {
      const usedVals = new Set();
      hiddenInputs.forEach((inp, idx) => {
        const val = (inp?.value || '0').trim();
        const zone = dropEls[idx];
        if (!zone) return;
        if (val && val !== '0') {
          usedVals.add(val);
          const item = headingTexts.find(h => String(h.value) === String(val));
          zone.textContent = item ? item.text : `Choice ${val}`;
          zone.classList.add('is-filled');
        } else {
          zone.textContent = String(qStart + idx);
          zone.classList.remove('is-filled');
        }
      });
      pillEls.forEach(pill => {
        pill.classList.toggle('is-used', usedVals.has(pill.dataset.val));
      });
    };

    const assignPill = (idx, val) => {
      const inp = hiddenInputs[idx];
      if (!inp) return;
      inp.removeAttribute('disabled');
      inp.value = String(val || '0');
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      inp.dispatchEvent(new Event('change', { bubbles: true }));
      syncFromHidden();
      refreshAll();
    };

    let selectedPill = null;
    pillEls.forEach(pill => {
      pill.addEventListener('click', () => {
        if (pill.classList.contains('is-used')) return;
        if (selectedPill === pill) {
          pill.classList.remove('is-selected');
          selectedPill = null;
        } else {
          pillEls.forEach(p => p.classList.remove('is-selected'));
          pill.classList.add('is-selected');
          selectedPill = pill;
        }
      });
      pill.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', pill.dataset.val);
        pill.classList.add('is-dragging');
      });
      pill.addEventListener('dragend', () => pill.classList.remove('is-dragging'));
    });

    dropEls.forEach((zone, idx) => {
      zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('is-over');
      });
      zone.addEventListener('dragleave', () => zone.classList.remove('is-over'));
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('is-over');
        const val = e.dataTransfer.getData('text/plain');
        if (val) assignPill(idx, val);
      });
      zone.addEventListener('click', () => {
        if (selectedPill) {
          assignPill(idx, selectedPill.dataset.val);
          selectedPill.classList.remove('is-selected');
          selectedPill = null;
        } else if (zone.classList.contains('is-filled')) {
          assignPill(idx, 0);
        }
      });
    });

    if (qtext) {
      const children = Array.from(qtext.children);
      let zoneIdx = 0;

      for (const ch of children) {
        const txt = (ch.textContent || '').trim();
        if (/^(Part\s+2|Read\s+the\s+text)/i.test(txt)) continue;
        if (ch.tagName === 'H3' && !txt) continue;
        if (isQuestionHeading(ch)) break;

        const clone = ch.cloneNode(true);
        const placeSpans = $$('span.drop', clone);
        if (placeSpans.length) {
          placeSpans.forEach(sp => {
            const z = dropEls[zoneIdx++];
            if (z) sp.replaceWith(z);
          });
          leftFrag.append(clone);
          continue;
        }
        if (!txt && clone.tagName === 'P') continue;
        leftFrag.append(clone);
      }
    }

    if (rubricTitle || rubricDesc || pillEls.length) {
      const rubricBlock = mk('div', { class: 'cd-p2-rubric' },
        rubricTitle ? mk('h5', { class: 'cd-p2-rubric-title', text: rubricTitle }) : null,
        rubricDesc ? mk('p', { class: 'cd-p2-rubric-desc', text: rubricDesc }) : null,
        pillEls.length ? mk('div', { class: 'cd-p2-listhead', text: 'List of Headings' }) : null,
        pillEls.length ? mk('div', { class: 'cd-p2-headings' }, ...pillEls) : null
      );
      rightFrag.append(rubricBlock);
    }

    syncFromHidden();
    return { leftFrag, rightFrag, dropEls, syncFromHidden };
  };

  // ── 4. Robust part detection ──
  const detectPartForQue = (que, fallbackIdx) => {
    const txt = (que.textContent || '');

    const pMatch = txt.match(/Part\s+([123])\b/i);
    if (pMatch) return Number(pMatch[1]);

    const rpMatch = txt.match(/READING\s+PASSAGE\s+([123])\b/i);
    if (rpMatch) return Number(rpMatch[1]);

    const qh = $$('h5, h4', que)
      .map(h => (h.textContent || '').trim())
      .find(t => /^Questions?\s+\d+/i.test(t));
    if (qh) {
      const m = qh.match(/(\d+)\s*[–-]\s*(\d+)/);
      if (m) {
        const start = Number(m[1]);
        if (start >= 1 && start <= 13) return 1;
        if (start >= 14 && start <= 26) return 2;
        if (start >= 27 && start <= 40) return 3;
      }
      const single = qh.match(/Questions?\s+(\d+)/i);
      if (single) {
        const n = Number(single[1]);
        if (n >= 1 && n <= 13) return 1;
        if (n >= 14 && n <= 26) return 2;
        if (n >= 27 && n <= 40) return 3;
      }
    }

    if (allQues.length >= 5) {
      if (fallbackIdx === 0) return 1;
      if (fallbackIdx === allQues.length - 1) return 3;
      return fallbackIdx <= Math.floor(allQues.length / 2) ? 1 : 2;
    }
    return 1;
  };

  const partBlocks = { 1: [], 2: [], 3: [] };
  allQues.forEach((que, idx) => {
    const pn = detectPartForQue(que, idx);
    partBlocks[pn].push(que);
  });

  if (!partBlocks[1].length && allQues[0]) partBlocks[1].push(allQues[0]);
  if (!partBlocks[2].length && allQues[1]) partBlocks[2].push(allQues[1]);
  if (!partBlocks[3].length && allQues[allQues.length - 1]) partBlocks[3].push(allQues[allQues.length - 1]);

  // ── 5. Build Shell ──
  const root = mk('div', { id: 'ielts-cd' });

  const top = mk('header', { class: 'cd-top' },
    mk('div', { class: 'cd-brand' },
      mk('span', { class: 'cd-logo', text: 'IELTS' }),
      mk('span', { class: 'cd-taker', text: 'Test taker ID' })
    ),
    mk('div', { class: 'cd-icons', html: `
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M2 8a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="19" r="1.2" fill="currentColor"/></svg></span>
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 21h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>
      <span class="cd-ic"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 20h4L19 9l-4-4L4 16z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m13.5 6.5 4 4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></span>
    `})
  );

  const rubric = mk('div', { class: 'cd-rubric' },
    mk('strong', { id: 'cd-part-title', text: 'Part 1' }),
    mk('span', { id: 'cd-part-desc', text: 'Read the text and answer questions 1–13.' })
  );

  const main = mk('main', { class: 'cd-main' });

  const partWraps = {};
  const partPassages = {};
  const partQs = {};
  const partDropBuilders = [];

  for (const pn of [1, 2, 3]) {
    const passagePane = mk('div', { class: 'cd-pane-passage' });
    const qPane = mk('div', { class: 'cd-pane-questions' });

    partBlocks[pn].forEach(que => {
      const isDragDrop = que.classList.contains('ddwtos');
      if (isDragDrop) {
        const firstHidden = que.querySelector('input[name*="_p1"]');
        let qStart = 1, qCount = 5;
        if (firstHidden) {
          const headings = $$('h5, h4', que).map(h => (h.textContent || '').trim());
          const qh = headings.find(t => /Questions?\s+\d+/i.test(t));
          const hm = qh && qh.match(/(\d+)\s*[–-]\s*(\d+)/);
          if (hm) {
            qStart = Number(hm[1]);
            qCount = Number(hm[2]) - qStart + 1;
          } else {
            const hiddenCount = $$('input[name*="_p"]', que).length;
            qCount = hiddenCount || 5;
            if (pn === 1) qStart = 1;
            else if (pn === 2) qStart = 14;
            else qStart = 27;
          }
        }
        const drag = buildFakeDragDrop(que, qStart, qCount, `Questions ${qStart}–${qStart + qCount - 1}`, '');
        passagePane.append(drag.leftFrag);
        qPane.append(drag.rightFrag);
        partDropBuilders.push({ pn, drag, qStart, qCount });
        return;
      }

      const formulation = que.querySelector('.formulation');
      const split = splitFormulation(formulation);
      passagePane.append(split.passageFrag);
      qPane.append(split.questionsFrag);
    });

    const wrap = mk('div', { class: 'cd-part', 'data-part': String(pn) });
    const div = mk('div', { class: 'cd-divider' }, mk('div', { class: 'cd-divider-handle', text: '↔' }));
    wrap.append(passagePane, div, qPane);
    makeResizable(div, passagePane, qPane, wrap);

    partWraps[pn] = wrap;
    partPassages[pn] = passagePane;
    partQs[pn] = qPane;
    main.append(wrap);
  }

  function makeResizable(divider, leftEl, rightEl, container) {
    let dragging = false;
    divider.addEventListener('mousedown', (e) => {
      dragging = true;
      document.body.style.cursor = 'col-resize';
      e.preventDefault();
    });
    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      const rect = container.getBoundingClientRect();
      const pct = Math.max(20, Math.min(80, ((e.clientX - rect.left) / rect.width) * 100));
      leftEl.style.flex = `0 0 ${pct}%`;
      leftEl.style.width = `${pct}%`;
      rightEl.style.flex = `1 1 auto`;
      rightEl.style.width = 'auto';
    });
    window.addEventListener('mouseup', () => {
      dragging = false;
      document.body.style.cursor = '';
    });
  }

  // ── 6. Anchor mapping ──
  const anchors = new Map();

  const bindPromptAnchor = (n, el, pane, isDrop = false) => {
    if (!el || !n || n < 1) return;
    el.id = `ielts-q-${n}`;
    el.classList.add('ielts-prompt');
    if (!el.querySelector('.ielts-prompt-num')) {
      el.prepend(mk('span', { class: 'ielts-prompt-num', text: String(n) }));
    }
    anchors.set(n, { el, pane, isDrop });
  };

  const scanPrompts = (pane) => {
    if (!pane) return;
    $$('p', pane).forEach(p => {
      const txt = (p.textContent || '').trim();
      const m = txt.match(/^(\d+)(?:[–-](\d+))?\s*\./);
      if (!m) return;
      const start = Number(m[1]);
      const end = m[2] ? Number(m[2]) : start;
      bindPromptAnchor(start, p, pane);
      if (end !== start) bindPromptAnchor(end, p, pane);
    });

    $$('input[type="text"][name^="q"]', pane).forEach(inp => {
      const p = inp.closest('p');
      if (!p) return;
      const txt = (p.textContent || '').trim();
      const pm = txt.match(/^(\d+)\s*\./);
      if (pm) {
        bindPromptAnchor(Number(pm[1]), p, pane);
        return;
      }
      const m = inp.name.match(/_sub(\d+)_answer/);
      if (!m) return;
      const subIdx = Number(m[1]);
      let node = p.parentElement;
      let overall = null;
      while (node && node !== pane) {
        const h = node.querySelector && node.querySelector('h5, h4');
        if (h) {
          const hm = (h.textContent || '').match(/(\d+)\s*[–-]\s*(\d+)/);
          if (hm) {
            const hStart = Number(hm[1]);
            overall = hStart + (subIdx - 1);
            break;
          }
        }
        node = node.parentElement;
      }
      if (overall) bindPromptAnchor(overall, p, pane);
    });
  };

  [1, 2, 3].forEach(pn => {
    scanPrompts(partPassages[pn]);
    scanPrompts(partQs[pn]);
  });

  partDropBuilders.forEach(({ drag, qStart, qCount, pn }) => {
    drag.dropEls.forEach((z, idx) => {
      const n = qStart + idx;
      z.id = `ielts-q-${n}`;
      anchors.set(n, { el: z, pane: partPassages[pn], isDrop: true });
    });
  });

  // ── 7. Bottom bar ──
  const foot = mk('footer', { class: 'cd-foot' });

  const PART_CHIPS = {
    1: Array.from({ length: 13 }, (_, i) => ({ n: i + 1, label: String(i + 1) })),
    2: Array.from({ length: 13 }, (_, i) => ({ n: i + 14, label: String(i + 14) })),
    3: Array.from({ length: 14 }, (_, i) => ({ n: i + 27, label: String(i + 27) }))
  };

  const partChipsEls = { 1: [], 2: [], 3: [] };
  const partChipContainers = {};
  let currentPart = 1;
  let currentAnchorN = 1;

  const setCurrentChip = (n) => {
    const container = partChipContainers[currentPart];
    if (!container) return;
    const chips = $$('.cd-chip', container);
    chips.forEach(c => c.classList.remove('is-current'));
    const match = chips.find(c => Number(c.dataset.anchor || c.dataset.n) === n);
    if (match) match.classList.add('is-current');
  };

  const scrollToQuestion = (n) => {
    if (n < 1 || n > 40) return;
    const partNum = n <= 13 ? 1 : (n <= 26 ? 2 : 3);
    if (partNum !== currentPart) setPart(partNum, false);
    currentAnchorN = n;

    const a = anchors.get(n);
    if (!a) return;
    $$('.ielts-prompt.is-highlight, .cd-drop-zone.is-highlight').forEach(el => el.classList.remove('is-highlight'));
    a.el.classList.add('is-highlight');
    a.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setCurrentChip(n);
    updatePagerDisabled();
  };

  const buildChipBar = (partNum, chips) => {
    const container = mk('div', { class: 'cd-foot-chips', 'data-part': String(partNum) });
    chips.forEach(c => {
      const anchorN = c.anchor ?? c.n;
      const btn = mk('button', {
        type: 'button',
        class: 'cd-chip',
        'data-n': String(c.n),
        'data-anchor': String(anchorN),
        text: c.label
      });
      btn.addEventListener('click', () => scrollToQuestion(anchorN));
      container.append(btn);
      partChipsEls[partNum].push(btn);
    });
    partChipContainers[partNum] = container;
    return container;
  };

  const f1 = mk('div', { class: 'cd-foot-part', 'data-part': '1' },
    mk('span', { class: 'cd-foot-label', text: 'Part 1' }),
    mk('span', { class: 'cd-foot-count', id: 'cd-count-1', text: '0 of 13' })
  );
  const f2 = mk('div', { class: 'cd-foot-part', 'data-part': '2' },
    mk('span', { class: 'cd-foot-label', text: 'Part 2' }),
    mk('span', { class: 'cd-foot-count', id: 'cd-count-2', text: '0 of 13' })
  );
  const f3 = mk('div', { class: 'cd-foot-part', 'data-part': '3' },
    mk('span', { class: 'cd-foot-label', text: 'Part 3' }),
    mk('span', { class: 'cd-foot-count', id: 'cd-count-3', text: '0 of 14' })
  );

  const chips1 = buildChipBar(1, PART_CHIPS[1]);
  const chips2 = buildChipBar(2, PART_CHIPS[2]);
  const chips3 = buildChipBar(3, PART_CHIPS[3]);

  const footParts = mk('div', { class: 'cd-foot-parts' }, f1, f2, f3);
  const footChipsWrap = mk('div', { class: 'cd-foot-chips-wrap' }, chips1, chips2, chips3);

  const submit = mk('button', { type: 'button', class: 'cd-submit', 'aria-label': 'Submit',
    html: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' });

  const syncAllFakeInputs = () => {
    document.querySelectorAll('input[name^="q"]').forEach(inp => {
      if (!form.contains(inp)) form.appendChild(inp);
      inp.removeAttribute('disabled');
      if (inp.type === 'radio' || inp.type === 'checkbox') {
        if (inp.checked) {
          inp.dispatchEvent(new Event('input', { bubbles: true }));
          inp.dispatchEvent(new Event('change', { bubbles: true }));
        }
      } else if ((inp.value || '').trim() !== '') {
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        inp.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  };

  submit.addEventListener('click', () => {
    syncAllFakeInputs();
    const real = document.getElementById('mod_quiz-next-nav');
    if (real) real.click();
    else form.submit();
  });

  const prevBtn = mk('button', { type: 'button', class: 'cd-pager-btn', 'aria-label': 'Previous',
    html: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' });
  const nextBtn = mk('button', { type: 'button', class: 'cd-pager-btn', 'aria-label': 'Next',
    html: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' });

  foot.append(footParts, footChipsWrap, mk('div', { class: 'cd-foot-right' }, submit));
  const pager = mk('div', { class: 'cd-pager' }, prevBtn, nextBtn);

  root.append(top, rubric, main, foot, pager);
  document.body.append(root);

  // ── 8. Part switching ──
  const partsMeta = {
    1: { name: 'Part 1', desc: 'Read the text and answer questions 1–13.' },
    2: { name: 'Part 2', desc: 'Read the text and answer questions 14–26.' },
    3: { name: 'Part 3', desc: 'Read the text and answer questions 27–40.' }
  };

  const updatePagerDisabled = () => {
    prevBtn.disabled = currentAnchorN <= 1;
    nextBtn.disabled = currentAnchorN >= 40;
  };

  const setPart = (n, jumpFirst = true) => {
    currentPart = n;
    $$('.cd-part', main).forEach(p => p.classList.toggle('is-active', p.dataset.part === String(n)));
    $$('.cd-foot-part', foot).forEach(p => p.classList.toggle('is-active', p.dataset.part === String(n)));
    $$('.cd-foot-chips', foot).forEach(c => c.classList.toggle('is-active', c.dataset.part === String(n)));
    $('#cd-part-title').textContent = partsMeta[n].name;
    $('#cd-part-desc').textContent = partsMeta[n].desc;
    refreshAll();

    const container = partChipContainers[n];
    const chips = container ? $$('.cd-chip', container) : [];
    chips.forEach(c => c.classList.remove('is-current'));

    if (jumpFirst && chips.length) {
      const first = chips[0];
      const anchor = Number(first.dataset.anchor || first.dataset.n);
      currentAnchorN = anchor;
      setCurrentChip(anchor);
      const a = anchors.get(anchor);
      if (a) {
        $$('.ielts-prompt.is-highlight, .cd-drop-zone.is-highlight').forEach(el => el.classList.remove('is-highlight'));
        a.el.classList.add('is-highlight');
      }
    } else {
      setCurrentChip(currentAnchorN);
    }
    updatePagerDisabled();
  };

  f1.addEventListener('click', () => { setPart(1); scrollToQuestion(1); });
  f2.addEventListener('click', () => { setPart(2); scrollToQuestion(14); });
  f3.addEventListener('click', () => { setPart(3); scrollToQuestion(27); });

  // ── 9. Generic answered check ──
  const isAnswered = (n) => {
    const el = anchors.get(n)?.el;
    if (!el) return false;

    if (anchors.get(n).isDrop) {
      const qIdx = n <= 5 ? 1 : (n <= 17 ? 2 : 4);
      const offset = n <= 5 ? n : (n <= 17 ? n - 13 : n - 26);
      const inp = form.querySelector(`input[name="${PREFIX}${qIdx}_p${offset}"]`);
      return !!(inp && inp.value && inp.value !== '0');
    }

    const radio = el.querySelector('input[type="radio"]:checked') ||
                  el.parentElement?.querySelector('input[type="radio"]:checked');
    if (radio) return true;

    const checked = el.querySelector('input[type="checkbox"]:checked') ||
                    el.parentElement?.querySelector('input[type="checkbox"]:checked');
    if (checked) return true;

    const txt = el.querySelector('input[type="text"]');
    if (txt && txt.value.trim() !== '') return true;

    if (n >= 11 && n <= 13) {
      return !!form.querySelector(`input[type="radio"][name="${PREFIX}2_sub${n - 5}_answer"]:checked`);
    }
    if (n >= 18 && n <= 23) {
      const sub = Math.floor((n - 18) / 2) + 1;
      return $$(`input[type="checkbox"][name^="${PREFIX}3_sub${sub}_choice"]`, form).some(c => c.checked);
    }
    if (n >= 24 && n <= 26) {
      const inp = form.querySelector(`input[type="text"][name="${PREFIX}4_sub${n - 23}_answer"]`);
      return !!(inp && inp.value.trim() !== '');
    }
    if (n >= 27 && n <= 33) {
      return !!form.querySelector(`input[type="radio"][name="${PREFIX}5_sub${n - 26}_answer"]:checked`);
    }
    if (n >= 34 && n <= 40) {
      const inp = form.querySelector(`input[type="text"][name="${PREFIX}5_sub${n - 26}_answer"]`);
      return !!(inp && inp.value.trim() !== '');
    }
    return false;
  };

  const refreshAll = () => {
    for (const partNum of [1, 2, 3]) {
      partChipsEls[partNum].forEach(btn => {
        const n = Number(btn.dataset.anchor || btn.dataset.n);
        btn.classList.toggle('is-answered', isAnswered(n));
      });
    }
    const count1 = Array.from({ length: 13 }, (_, i) => i + 1).filter(isAnswered).length;
    const count2 = Array.from({ length: 13 }, (_, i) => i + 14).filter(isAnswered).length;
    const count3 = Array.from({ length: 14 }, (_, i) => i + 27).filter(isAnswered).length;
    const c1 = $('#cd-count-1'); if (c1) c1.textContent = `${count1} of 13`;
    const c2 = $('#cd-count-2'); if (c2) c2.textContent = `${count2} of 13`;
    const c3 = $('#cd-count-3'); if (c3) c3.textContent = `${count3} of 14`;
  };

  form.addEventListener('change', refreshAll, true);
  form.addEventListener('input', refreshAll, true);

  // ── 10. Continuous pager ──
  const FLAT_SEQUENCE = Array.from({ length: 40 }, (_, i) => i + 1);

  const stepGlobal = (dir) => {
    let idx = FLAT_SEQUENCE.indexOf(currentAnchorN);
    if (idx < 0) idx = 0;
    idx = Math.max(0, Math.min(FLAT_SEQUENCE.length - 1, idx + dir));
    scrollToQuestion(FLAT_SEQUENCE[idx]);
  };

  prevBtn.addEventListener('click', () => stepGlobal(-1));
  nextBtn.addEventListener('click', () => stepGlobal(+1));

  // Boot
  setPart(1, false);
  refreshAll();
  setTimeout(() => scrollToQuestion(1), 50);
})();