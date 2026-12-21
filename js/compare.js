/* ==========================================================================
   compare.js — Canvas 2D: интерактивное сравнение «до / после» (image.html)

   Это функциональный элемент на Canvas 2D API (требование задания).
   Принцип: рисуем «после» на весь холст, затем обрезаем (clip) левую часть
   по положению ползунка и поверх рисуем «до». Линия и круглая ручка — тоже canvas.

   Управление:  мышь/палец (перетаскивание по холсту)  ИЛИ  <input type="range"> (клавиатура).
   Если файлов из data.js нет, рисуется демонстрационная сцена — слайдер работает сразу.
   ========================================================================== */
(() => {
  'use strict';

  const canvas = document.getElementById('compare-canvas');
  const range = document.getElementById('compare-range');
  if (!canvas || !range) return;

  const ctx = canvas.getContext('2d');
  const cfg = PORTFOLIO.compare;
  let before = null;
  let after = null;
  let pos = 0.5;            // положение разделителя: 0 … 1
  let dragging = false;

  /* ---------- Загрузка изображений ------------------------------------- */
  const load = (src, kind) => new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(makeDemo(kind));     // нет файла → демо-сцена
    img.src = src;
  });

  /** Демо-сцена, нарисованная кодом: «before» — блёклая, «after» — насыщенная */
  function makeDemo(kind) {
    const c = document.createElement('canvas');
    c.width = 1600; c.height = 1000;
    const g = c.getContext('2d');
    const flat = kind === 'before';

    const sky = g.createLinearGradient(0, 0, 0, 1000);
    if (flat) { sky.addColorStop(0, '#6a6f75'); sky.addColorStop(1, '#34383b'); }
    else { sky.addColorStop(0, '#ff9a5a'); sky.addColorStop(0.55, '#b45ad6'); sky.addColorStop(1, '#1c1442'); }
    g.fillStyle = sky; g.fillRect(0, 0, 1600, 1000);

    g.fillStyle = flat ? '#9a9ea3' : '#ffe2a8';                    // солнце
    g.beginPath(); g.arc(1150, 380, 130, 0, Math.PI * 2); g.fill();

    const hills = (color, base, amp, seed) => {                      // горы
      g.fillStyle = color; g.beginPath(); g.moveTo(0, 1000);
      for (let x = 0; x <= 1600; x += 40) g.lineTo(x, base + Math.sin(x / 170 + seed) * amp + Math.sin(x / 63 + seed * 2) * amp * 0.3);
      g.lineTo(1600, 1000); g.closePath(); g.fill();
    };
    hills(flat ? '#52565a' : '#5a2a7a', 620, 70, 1);
    hills(flat ? '#3f4346' : '#2f1a56', 740, 60, 3);
    hills(flat ? '#2a2d2f' : '#150f33', 860, 40, 5);
    return c;
  }

  /** Рисует картинку так, чтобы она заполнила прямоугольник без искажений (как object-fit: cover) */
  function drawCover(img, x, y, w, h) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const scale = Math.max(w / iw, h / ih);
    const sw = w / scale;
    const sh = h / scale;
    ctx.drawImage(img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, x, y, w, h);
  }

  /* ---------- Отрисовка ------------------------------------------------- */
  function draw() {
    if (!before || !after) return;
    const w = canvas.width;
    const h = canvas.height;
    const dpr = window.devicePixelRatio || 1;
    const x = Math.round(w * pos);

    ctx.clearRect(0, 0, w, h);
    drawCover(after, 0, 0, w, h);                 // 1) «после» на весь холст

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, x, h);                         // 2) область слева от разделителя
    ctx.clip();
    drawCover(before, 0, 0, w, h);                //    и в ней — «до»
    ctx.restore();

    ctx.fillStyle = '#f2f3ee';                    // 3) вертикальная линия
    ctx.fillRect(x - dpr, 0, 2 * dpr, h);

    ctx.beginPath();                              // 4) круглая ручка
    ctx.arc(x, h / 2, 24 * dpr, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#07080a';                  // 5) стрелки ‹ ›
    ctx.lineWidth = 2.5 * dpr;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 6 * dpr, h / 2 - 8 * dpr); ctx.lineTo(x - 14 * dpr, h / 2); ctx.lineTo(x - 6 * dpr, h / 2 + 8 * dpr);
    ctx.moveTo(x + 6 * dpr, h / 2 - 8 * dpr); ctx.lineTo(x + 14 * dpr, h / 2); ctx.lineTo(x + 6 * dpr, h / 2 + 8 * dpr);
    ctx.stroke();
  }

  /* ---------- Размер холста под размер на экране ----------------------- */
  // Размер в CSS-пикселях × devicePixelRatio = чёткая картинка на Retina-экранах
  function resize() {
    const dpr = window.devicePixelRatio || 1;
    const r = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
    draw();
  }
  new ResizeObserver(resize).observe(canvas);     // перерисовка при любом изменении ширины (адаптив)

  /* ---------- Управление ------------------------------------------------ */
  function setFromPointer(e) {
    const r = canvas.getBoundingClientRect();
    pos = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    range.value = Math.round(pos * 100);
    draw();
  }
  canvas.addEventListener('pointerdown', (e) => { dragging = true; canvas.setPointerCapture(e.pointerId); setFromPointer(e); });
  canvas.addEventListener('pointermove', (e) => { if (dragging) setFromPointer(e); });
  const stop = () => { dragging = false; };
  canvas.addEventListener('pointerup', stop);
  canvas.addEventListener('pointercancel', stop);

  range.addEventListener('input', () => {         // клавиатура: ← → на ползунке
    pos = range.value / 100;
    range.setAttribute('aria-valuetext', `${range.value}% original visible`);
    draw();
  });

  /* ---------- Старт ----------------------------------------------------- */
  canvas.setAttribute('aria-label', `${cfg.altBefore} (left) compared with ${cfg.altAfter} (right)`);
  Promise.all([load(cfg.before, 'before'), load(cfg.after, 'after')]).then(([b, a]) => {
    before = b; after = a;
    resize();
  });
})();
