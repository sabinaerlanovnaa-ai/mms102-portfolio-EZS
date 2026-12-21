/* ==========================================================================
   video.js — страница video.html

   Один нативный <video controls> + список карточек. По клику на карточку
   меняем src, описание и автора. Autoplay НЕТ — пользователь сам нажимает Play
   (требование: никакого неожиданного звука).

   Можно открыть конкретный фильм ссылкой:  video.html#promo  (id из data.js)
   ========================================================================== */
(() => {
  'use strict';

  const { h, icon, facts, placeholder } = PF;
  const items = PORTFOLIO.videos;

  const player = document.getElementById('video-player');
  const errorEl = document.getElementById('video-error');
  const list = document.getElementById('video-list');
  let current = 0;

  /* ---------- Список карточек ------------------------------------------ */
  const cards = items.map((v, i) => {
    const thumb = h('div', { class: 'video-thumb' });
    const ph = placeholder(i, '');
    ph.setAttribute('aria-hidden', 'true');
    ph.removeAttribute('role');
    thumb.append(ph);
    if (v.poster) {
      const img = h('img', { src: v.poster, alt: '', loading: 'lazy' });
      img.addEventListener('error', () => img.remove());      // нет обложки → остаётся заглушка
      thumb.append(img);
    }
    thumb.append(
      h('span', { class: 'play-badge', 'aria-hidden': 'true' }, icon('play', 22)),
      h('span', { class: 'duration', text: v.duration })
    );

    const card = h('button', {
      class: 'video-card', type: 'button', 'data-reveal': '', style: `--d:${(i % 3) * 80}ms`,
      'aria-label': `Select ${v.title}`,
      onclick: () => { select(i); player.scrollIntoView({ behavior: PF.reducedMotion() ? 'auto' : 'smooth', block: 'center' }); }
    },
      thumb,
      h('span', { class: 'video-info' },
        h('strong', { text: v.title }),
        h('span', { text: `${v.tag} · ${v.author}` }))
    );
    list.append(card);
    return card;
  });
  PF.reveal(list);

  /* ---------- Выбор фильма --------------------------------------------- */
  function select(i) {
    current = i;
    const v = items[i];

    player.pause();
    errorEl.hidden = true;
    if (v.poster) player.poster = v.poster; else player.removeAttribute('poster');
    player.src = v.src;
    player.load();                                    // подгружаем метаданные, но НЕ запускаем

    document.getElementById('player-h').textContent = v.title;
    document.getElementById('video-meta').textContent = `${v.tag} · ${v.duration}`;
    document.getElementById('video-author').textContent = v.author;
    document.getElementById('video-role').textContent = v.role;

    const tags = document.getElementById('video-tags');
    tags.replaceChildren(...v.techniques.map((t) => h('span', { class: 'tag', text: t })));

    facts(document.getElementById('video-facts'), [
      ['Concept', v.concept],
      ['Tools & techniques', v.tools],
      ['Work performed', v.work]
    ]);

    cards.forEach((c, n) => {
      if (n === i) c.setAttribute('aria-current', 'true'); else c.removeAttribute('aria-current');
    });
    history.replaceState(null, '', `#${v.id}`);      // адрес страницы отражает выбранный фильм
  }

  // Файл не найден / не поддерживается → понятное сообщение вместо пустого плеера
  player.addEventListener('error', () => {
    errorEl.hidden = false;
    errorEl.textContent = `Video file not found: ${items[current].src}. Put the file into assets/video/ and check the path in js/data.js.`;
  });

  const fromHash = items.findIndex((v) => `#${v.id}` === location.hash);
  select(fromHash >= 0 ? fromHash : 0);
})();
