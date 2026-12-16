/*
 * Restored Continuity — portfolio web player
 *
 * Each slide is a <section class="slide">. Inside it:
 *   data-at="ms"      when the element appears (no data-at: shown from the start)
 *   data-fx="…"       rise | draw | grow | wipe | count (space separated, may combine)
 *   data-dur="ms"     length of the effect (defaults below)
 *   data-dim-at="ms"  when the element recedes to opacity 0.4
 *   data-dy="px"      rise offset (default 14, negative = drops in from above)
 *   count: data-from="0" — the target is the element's own text, so its decimals match Figma
 *
 * Controls: → / space / click finish the current slide, then go to the next one.
 *           ← shows the previous slide finished. ↻ replays. Swipe = arrows. #n opens slide n.
 *           ?still shows every slide finished, without animation.
 */
(() => {
  const DEFAULT_DUR = { rise: 400, count: 900, draw: 600, grow: 300, wipe: 900 };
  const DIM_DUR = 400;
  const reducedQuery = matchMedia('(prefers-reduced-motion: reduce)');
  // ?still: every slide shows finished (for captures and PDF), like reduced motion
  const still = new URLSearchParams(location.search).has('still');
  if (still) document.documentElement.classList.add('still');
  const reduced = { get matches() { return still || reducedQuery.matches; } };

  const stage = document.getElementById('stage');
  const slides = [...stage.querySelectorAll('.slide')];
  const dotsBox = document.getElementById('dots');
  const numBox = document.getElementById('num');
  const replayBtn = document.getElementById('replay');

  // ---- prepare every slide once ----
  const decks = slides.map(slide => {
    const timed = [...slide.querySelectorAll('[data-at], [data-dim-at]')];
    let end = 0;
    for (const el of timed) {
      const fx = (el.dataset.fx || '').split(/\s+/).filter(Boolean);
      const dur = +el.dataset.dur || Math.max(0, ...fx.map(f => DEFAULT_DUR[f] || 0));
      if (el.dataset.dur) el.style.setProperty('--d', dur + 'ms');
      if (el.dataset.dy) el.style.setProperty('--dy', el.dataset.dy + 'px');
      if (fx.includes('count')) el.dataset.to = el.textContent.trim();
      if (el.dataset.at !== undefined) end = Math.max(end, +el.dataset.at + dur);
      if (el.dataset.dimAt !== undefined) end = Math.max(end, +el.dataset.dimAt + DIM_DUR);
    }
    return { slide, timed, end };
  });

  // ---- number counting ----
  const decimals = s => (s.split('.')[1] || '').length;
  const fmt = (v, d) => v.toFixed(d);
  function setCount(el, value) { el.textContent = fmt(value, decimals(el.dataset.to)); }
  function runCount(el, dur, deck) {
    const from = +(el.dataset.from || 0), to = +el.dataset.to;
    const ease = t => 1 - Math.pow(1 - t, 3);
    let t0 = null;                      // start on the first frame: frame timestamps can precede performance.now()
    const tick = now => {
      if (t0 === null) t0 = now;
      const t = Math.max(0, Math.min(1, (now - t0) / dur));
      setCount(el, from + (to - from) * ease(t));
      if (t < 1) deck.frames.push(requestAnimationFrame(tick));
      else el.textContent = el.dataset.to;
    };
    deck.frames.push(requestAnimationFrame(tick));
    // frames pause in background tabs: make sure the final figure lands anyway
    timers.push(setTimeout(() => { el.textContent = el.dataset.to; }, dur + 100));
  }

  // ---- state ----
  let cur = -1;
  let playing = false;
  let timers = [];
  const deckState = { frames: [] };

  function clearTimers() {
    timers.forEach(clearTimeout); timers = [];
    deckState.frames.forEach(cancelAnimationFrame); deckState.frames = [];
  }

  // switch a slide to a state with no transitions in between
  function instantly(slide, fn) {
    slide.classList.add('instant');
    fn();
    void slide.offsetWidth;            // commit styles before transitions come back
    slide.classList.remove('instant');
  }

  function showFinished(deck) {
    instantly(deck.slide, () => {
      for (const el of deck.timed) {
        if (el.dataset.at !== undefined) el.classList.add('on');
        if (el.dataset.dimAt !== undefined) el.classList.add('dim');
        if (el.dataset.to !== undefined) el.textContent = el.dataset.to;
      }
    });
  }

  function resetStart(deck) {
    instantly(deck.slide, () => {
      for (const el of deck.timed) {
        el.classList.remove('on', 'dim');
        if (el.dataset.to !== undefined) setCount(el, +(el.dataset.from || 0));
      }
    });
  }

  function play(deck) {
    clearTimers();
    resetStart(deck);
    playing = true;
    for (const el of deck.timed) {
      if (el.dataset.at !== undefined) {
        timers.push(setTimeout(() => {
          el.classList.add('on');
          if (el.dataset.to !== undefined) runCount(el, +el.dataset.dur || DEFAULT_DUR.count, deckState);
        }, +el.dataset.at));
      }
      if (el.dataset.dimAt !== undefined) {
        timers.push(setTimeout(() => el.classList.add('dim'), +el.dataset.dimAt));
      }
    }
    timers.push(setTimeout(() => { playing = false; }, deck.end));
  }

  function finish() {
    clearTimers();
    playing = false;
    showFinished(decks[cur]);
  }

  // mode: 'play' (run the timeline) or 'done' (show the finished slide)
  function go(n, mode = 'play') {
    n = Math.max(0, Math.min(slides.length - 1, n));
    clearTimers();
    if (cur >= 0 && cur !== n) slides[cur].classList.remove('cur');
    cur = n;
    const deck = decks[n];
    if (mode === 'done' || reduced.matches) { playing = false; showFinished(deck); }
    else play(deck);
    deck.slide.classList.add('cur');
    updateHud();
    const hash = '#' + (n + 1);
    if (location.hash !== hash) history.replaceState(null, '', hash);
  }

  const next = () => { if (playing) finish(); else if (cur < slides.length - 1) go(cur + 1); };
  const prev = () => { if (cur > 0) go(cur - 1, 'done'); else if (playing) finish(); };

  // ---- control bar ----
  const pad = n => String(n).padStart(2, '0');
  slides.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', (i + 1) + '번 슬라이드로 이동');
    b.addEventListener('click', () => go(i));
    dotsBox.appendChild(b);
  });
  function updateHud() {
    numBox.innerHTML = '<b>' + pad(cur + 1) + '</b> / ' + pad(slides.length);
    [...dotsBox.children].forEach((b, i) => {
      if (i === cur) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    slides.forEach((s, i) => s.setAttribute('aria-hidden', i === cur ? 'false' : 'true'));
  }
  replayBtn.addEventListener('click', () => go(cur));

  // ---- input ----
  addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target.closest && e.target.closest('button') && (e.key === ' ' || e.key === 'Enter')) return;
    if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(slides.length - 1, 'done');
  });
  stage.addEventListener('click', next);

  let touch = null;
  stage.addEventListener('touchstart', e => { const t = e.changedTouches[0]; touch = { x: t.clientX, y: t.clientY }; }, { passive: true });
  stage.addEventListener('touchend', e => {
    if (!touch) return;
    const t = e.changedTouches[0], dx = t.clientX - touch.x, dy = t.clientY - touch.y;
    touch = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      e.preventDefault();                         // a swipe is not also a click
      dx < 0 ? next() : prev();
    }
  });

  // ---- fit the 1920×1080 stage to the window ----
  function fit() {
    const box = stage.parentElement.getBoundingClientRect();
    const s = Math.min(box.width / 1920, box.height / 1080);
    stage.style.transform = 'translate(-50%, -50%) scale(' + s + ')';
  }
  addEventListener('resize', fit);

  // ---- #n opens slide n ----
  const fromHash = () => { const m = location.hash.match(/^#(\d+)$/); return m ? +m[1] - 1 : 0; };
  addEventListener('hashchange', () => { const n = fromHash(); if (n !== cur) go(n); });

  // ---- print: every slide finished, nothing dimmed (CSS removes the dim) ----
  addEventListener('beforeprint', () => { clearTimers(); decks.forEach(showFinished); });
  addEventListener('afterprint', () => { decks.forEach((d, i) => { if (i !== cur) resetStart(d); }); });

  fit();
  const start = () => go(fromHash());
  // start the timeline only once the fonts are in, so nothing jumps mid-animation
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);
})();
