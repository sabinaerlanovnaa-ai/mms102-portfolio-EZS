/* ==========================================================================
   audio.js — страница audio.html

   1. Строит список треков из PORTFOLIO.tracks
   2. Управляет ОДНИМ <audio> (значит, одновременно играет только один трек)
   3. Рисует визуализацию на Canvas 2D

   Визуализация:
     • на http(s) (локальный сервер) — реальный спектр через Web Audio AnalyserNode
     • на file:// браузер «глушит» Web Audio для локальных файлов, поэтому мы НЕ
       подключаем анализатор (иначе пропал бы звук) и рисуем мягкую анимацию.
   Звук запускается только после клика пользователя (autoplay нет).
   ========================================================================== */
(() => {
  'use strict';

  const { h, icon, facts, fmtTime } = PF;
  const items = PORTFOLIO.tracks;

  const audio = document.getElementById('audio-player');
  const listEl = document.getElementById('tracklist');
  const errorEl = document.getElementById('audio-error');
  const canvas = document.getElementById('viz');
  const ctx = canvas.getContext('2d');

  let current = -1;
  let audioCtx = null;
  let analyser = null;
  let freq = null;
  let raf = 0;

  /* ---------- Список треков -------------------------------------------- */
  const rows = items.map((t, i) => {
    const row = h('button', {
      class: 'track', type: 'button', 'data-reveal': '', style: `--d:${(i % 4) * 70}ms`,
      'aria-label': `Play ${t.title}`,
      onclick: () => {
        if (i === current) { audio.paused ? audio.play() : audio.pause(); }   // тот же трек → пауза/продолжить
        else select(i, true);
      }
    },
      h('span', { class: 'track-btn' },
        h('span', { class: 'icon-play', 'data-icon': 'play' }, icon('play')),
        h('span', { class: 'icon-pause', 'data-icon': 'pause' }, icon('pause'))),
      h('span', { class: 'track-text' },
        h('strong', { text: t.title }),
        h('span', { text: `${t.type} · ${t.author}` })),
      h('span', { class: 'track-dur', text: t.duration })
    );
    listEl.append(row);
    return row;
  });
  PF.reveal(listEl);

  /* ---------- Выбор трека ---------------------------------------------- */
  function select(i, play) {
    current = i;
    const t = items[i];
    errorEl.hidden = true;
    audio.src = t.src;
    audio.setAttribute('aria-label', `Audio player: ${t.title}`);

    document.getElementById('audio-title').textContent = t.title;
    document.getElementById('audio-type').textContent = t.type;
    document.getElementById('audio-author').textContent = t.author;
    document.getElementById('audio-role').textContent = t.role;
    facts(document.getElementById('audio-facts'), [
      ['Concept', t.concept],
      ['Tools & techniques', t.tools],
      ['Work performed', t.work]
    ]);
    rows.forEach((r, n) => {
      if (n === i) r.setAttribute('aria-current', 'true'); else r.removeAttribute('aria-current');
    });
    if (play) { ensureGraph(); audio.play().catch(() => {}); }
    syncButtons();
  }

  function syncButtons() {
    rows.forEach((r, n) => {
      const playing = n === current && !audio.paused;
      r.dataset.playing = String(playing);
      r.setAttribute('aria-label', `${playing ? 'Pause' : 'Play'} ${items[n].title}`);
    });
  }

  audio.addEventListener('play', () => { ensureGraph(); if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume(); syncButtons(); loop(); });
  audio.addEventListener('pause', () => { syncButtons(); drawIdle(); });
  audio.addEventListener('ended', () => { syncButtons(); drawIdle(); });
  audio.addEventListener('error', () => {
    if (current < 0) return;
    errorEl.hidden = false;
    errorEl.textContent = `Audio file not found: ${items[current].src}. Put the file into assets/audio/ and check the path in js/data.js.`;
    syncButtons();
  });
  // Кнопка play нативного плеера тоже должна выбирать первый трек, если ничего не выбрано
  audio.addEventListener('loadedmetadata', () => {
    if (current >= 0) rows[current].querySelector('.track-dur').textContent = fmtTime(audio.duration);
  });

  /* ---------- Web Audio (только на http/https) -------------------------- */
  function ensureGraph() {
    if (audioCtx || !location.protocol.startsWith('http')) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
      const source = audioCtx.createMediaElementSource(audio);   // можно вызвать только ОДИН раз для элемента
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 128;
      freq = new Uint8Array(analyser.frequencyBinCount);
      source.connect(analyser);
      analyser.connect(audioCtx.destination);
    } catch (e) {
      audioCtx = null; analyser = null;
    }
  }

  /* ---------- Визуализация на Canvas ----------------------------------- */
  const BARS = 40;
  function resize() {
    const dpr = window.devicePixelRatio || 1;
    const r = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
    drawIdle();
  }
  new ResizeObserver(resize).observe(canvas);

  function paint(valueAt) {
    const w = canvas.width;
    const hgt = canvas.height;
    const color = getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#7cc4ff';
    ctx.clearRect(0, 0, w, hgt);
    const gap = w / BARS;
    const bw = Math.max(2, gap * 0.55);
    const grad = ctx.createLinearGradient(0, hgt, 0, 0);
    grad.addColorStop(0, color + '33');
    grad.addColorStop(1, color);
    ctx.fillStyle = grad;
    for (let i = 0; i < BARS; i++) {
      const v = Math.max(0.04, Math.min(1, valueAt(i)));
      const bh = v * hgt * 0.9;
      const x = i * gap + (gap - bw) / 2;
      if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x, hgt - bh, bw, bh, bw / 2); ctx.fill(); }
      else ctx.fillRect(x, hgt - bh, bw, bh);   // запасной вариант для старых браузеров
    }
  }

  function drawIdle() { paint((i) => 0.06 + 0.04 * Math.sin(i * 0.6)); }

  function loop() {
    cancelAnimationFrame(raf);
    if (audio.paused || audio.ended) return;
    if (PF.reducedMotion()) { drawIdle(); return; }          // reduce motion → без анимации
    if (analyser) {
      analyser.getByteFrequencyData(freq);
      paint((i) => freq[Math.floor((i / BARS) * freq.length * 0.7)] / 255);
    } else {
      const t = performance.now() / 1000;                    // запасной вариант для file://
      paint((i) => 0.3 + 0.25 * Math.sin(t * 3 + i * 0.5) + 0.15 * Math.sin(t * 5.3 + i * 1.3));
    }
    raf = requestAnimationFrame(loop);
  }

  // Не крутим анимацию, когда вкладка скрыта
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(raf); else loop(); });

  select(0, false);
})();
