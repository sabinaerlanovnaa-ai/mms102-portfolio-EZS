/* ==========================================================================
   main.js — ОБЩИЙ скрипт. Подключается на КАЖДОЙ странице.

   Что делает:
     1. Помечает <html class="js"> (CSS по этому классу включает анимации появления)
     2. Мобильное меню (бургер)
     3. Тень шапки при скролле
     4. Анимация появления блоков при скролле (IntersectionObserver)
     5. Кнопка «Reduce motion»
     6. Бегущая лента картинок на главной
     7. Вставляет SVG-иконки в элементы с data-icon="..."
     8. Экспортирует набор помощников в window.PF — их используют остальные
        скрипты (gallery.js, video.js, audio.js, viewer.js)

   ВАЖНО: порядок подключения в HTML:  data.js → main.js → скрипт страницы.
   ========================================================================== */
(() => {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js');

  /* ---------- Помощники (PF = PortFolio) ------------------------------- */

  /** h('div', {class:'x', text:'Привет'}, child1, child2) — короткая обёртка над createElement.
   *  Текст вставляется через textContent/append, а не innerHTML — это безопасно. */
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [key, val] of Object.entries(attrs)) {
      if (val === false || val == null) continue;
      if (key === 'class') el.className = val;
      else if (key === 'text') el.textContent = val;
      else if (key === 'style') el.style.cssText = val;
      else if (key.startsWith('on') && typeof val === 'function') el.addEventListener(key.slice(2), val);
      else el.setAttribute(key, val === true ? '' : val);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid);
    return el;
  };

  /* Иконки (viewBox 24x24, линия currentColor — красятся цветом текста) */
  const ICONS = {
    play:  '<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" stroke="none"/>',
    loupe: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>',
    expand:'<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    prev:  '<path d="M15 6l-6 6 6 6"/>',
    next:  '<path d="M9 6l6 6-6 6"/>',
    menu:  '<path d="M4 8h16M4 16h16"/>',
    rotate:'<path d="M21 12a9 9 0 1 1-3-6.7M21 4v5h-5"/>',
    wire:  '<path d="M12 3l9 5v8l-9 5-9-5V8zM12 12l9-4M12 12v9M12 12L3 8"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>'
  };
  const icon = (name, size = 18) => {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = ICONS[name] || '';
    return svg;
  };

  /* Оттенки для цветных заглушек: i-я заглушка получает свою пару цветов */
  const HUES = [[145, 200], [30, 350], [200, 260], [260, 300], [95, 170], [330, 20]];
  const hueStyle = (i) => {
    const [a, b] = HUES[i % HUES.length];
    return `--h1:${a};--h2:${b}`;
  };

  /** Заглушка вместо отсутствующей картинки (сохраняет место в сетке и alt-текст) */
  const placeholder = (i, alt = '') => {
    const ratios = ['4 / 5', '1 / 1', '3 / 2', '3 / 4', '16 / 10'];
    return h('div', {
      class: 'ph', role: 'img', 'aria-label': alt,
      style: `${hueStyle(i)};--ratio:${ratios[i % ratios.length]}`
    });
  };

  /** Заполняет <dl> парами «Название → текст». Пустые значения пропускаются. */
  const facts = (dl, rows) => {
    dl.replaceChildren();
    for (const [label, value] of rows) {
      if (!value) continue;
      dl.append(h('div', {}, h('dt', { text: label }), h('dd', { text: value })));
    }
  };

  const fmtTime = (s) => {
    if (!Number.isFinite(s)) return '0:00';
    const m = Math.floor(s / 60);
    return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  };

  /* ---------- Мобильное меню ------------------------------------------- */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      nav.classList.toggle('is-open', open);
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
    // Если окно растянули до десктопа — закрываем мобильное состояние
    matchMedia('(min-width: 900px)').addEventListener('change', () => setOpen(false));
  }

  /* ---------- Тень шапки при скролле ----------------------------------- */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Появление блоков при скролле ----------------------------- */
  // Контейнеру с data-stagger дети получают задержку 0, 80, 160… мс — «каскад»
  document.querySelectorAll('[data-stagger]').forEach((group) => {
    [...group.children].forEach((child, i) => {
      child.setAttribute('data-reveal', '');
      child.style.setProperty('--d', `${Math.min(i, 8) * 80}ms`);
    });
  });
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    : null;
  /** Подключает наблюдатель к элементам [data-reveal]; вызывается и из других скриптов для новых карточек */
  const reveal = (scope = document) => {
    scope.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => {
      if (io) io.observe(el); else el.classList.add('is-visible');
    });
  };
  reveal();

  /* ---------- Кнопка «Reduce motion» ----------------------------------- */
  const motionBtn = document.getElementById('motion-toggle');
  const systemReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let savedMotion = null;
  try { savedMotion = localStorage.getItem('pf-motion'); } catch (_) { /* localStorage может быть недоступен */ }
  const applyMotion = (reduced) => {
    root.dataset.motion = reduced ? 'reduced' : 'full';
    if (motionBtn) motionBtn.setAttribute('aria-pressed', String(reduced));
  };
  applyMotion(savedMotion ? savedMotion === 'reduced' : systemReduced);
  if (motionBtn) {
    motionBtn.addEventListener('click', () => {
      const next = root.dataset.motion !== 'reduced';
      applyMotion(next);
      try { localStorage.setItem('pf-motion', next ? 'reduced' : 'full'); } catch (_) { /* ignore */ }
    });
  }
  const reducedMotion = () => root.dataset.motion === 'reduced';

  /* ---------- Иконки: <span data-icon="play"> → <svg> ------------------ */
  document.querySelectorAll('[data-icon]').forEach((el) => {
    el.prepend(icon(el.dataset.icon, Number(el.dataset.size) || 18));
  });

  /* ---------- Бегущая лента на главной --------------------------------- */
  // Берёт превью из data.js; если файлов нет — остаются цветные плитки.
  document.querySelectorAll('[data-marquee]').forEach((row, r) => {
    const list = (window.PORTFOLIO && window.PORTFOLIO.images) || [];
    const makeSet = () => {
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 10; i++) {
        const tile = h('div', { class: 'tile', style: hueStyle(i + r * 2) });
        const item = list.length ? list[(i + r * 3) % list.length] : null;
        if (item) {
          const img = h('img', { src: item.thumb || item.src, alt: '', loading: 'lazy', decoding: 'async' });
          img.addEventListener('error', () => img.remove());   // нет файла → видна градиентная плитка
          tile.append(img);
        }
        frag.append(tile);
      }
      return frag;
    };
    row.append(makeSet(), makeSet());   // два одинаковых набора = бесшовная петля (сдвиг на -50%)
  });

  /* ---------- Экспорт ---------------------------------------------------- */
  window.PF = { h, icon, hueStyle, placeholder, facts, fmtTime, reveal, reducedMotion };
})();