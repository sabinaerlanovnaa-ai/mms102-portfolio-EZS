/* ==========================================================================
   gallery.js — страница image.html

   Задачи:
     1. Построить кнопки-фильтры и карточки из PORTFOLIO.images
     2. Открывать выбранное изображение в lightbox (<dialog>) в исходных пропорциях
     3. Листать стрелками на экране / клавиатурой / свайпом; закрывать крестиком,
        клавишей Esc или кликом по затемнённому фону

   Данные берутся из data.js, DOM-помощники (h, icon, facts…) — из main.js (PF).
   ========================================================================== */
(() => {
  'use strict';

  const { h, icon, facts, placeholder, reveal } = PF;
  const items = PORTFOLIO.images;

  const grid = document.getElementById('gallery-grid');
  const filterBar = document.getElementById('gallery-filters');
  const countEl = document.getElementById('gallery-count');

  const dlg = document.getElementById('lightbox');
  const stage = document.getElementById('lb-stage');
  const lbImg = document.getElementById('lb-img');
  const lbPh = document.getElementById('lb-ph');
  const lbCount = document.getElementById('lb-count');

  let visible = items.map((_, i) => i);   // индексы карточек, прошедших фильтр
  let current = 0;                        // индекс открытого изображения
  let lastCard = null;                    // карточка, на которую вернём фокус после закрытия

  /* ---------- 1. Карточки ---------------------------------------------- */
  const cards = items.map((item, i) => {
    const img = h('img', { src: item.thumb || item.src, alt: item.alt, loading: 'lazy', decoding: 'async' });
    // Если файла нет — вместо битой картинки показываем цветную заглушку
    img.addEventListener('error', () => img.replaceWith(placeholder(i, item.alt)));

    const media = h('div', { class: 'photo-media' }, img,
      h('span', { class: 'zoom-badge', 'aria-hidden': 'true' }, icon('expand', 16)));

    const card = h('button', {
      class: 'photo-card', type: 'button',
      'aria-label': `Open ${item.title} full window`,
      'data-reveal': '', style: `--d:${(i % 3) * 80}ms`,
      onclick: () => { lastCard = card; openAt(i); }
    },
      media,
      h('span', { class: 'photo-caption' },
        h('strong', { text: item.title }),
        h('span', { text: `${item.category} · ${item.author}` }))
    );
    grid.append(card);
    return card;
  });
  reveal(grid);   // подключаем анимацию появления к новым карточкам

  /* ---------- Фильтры по категориям ------------------------------------ */
  const categories = ['All', ...new Set(items.map((it) => it.category))];
  const updateCount = () => {
    countEl.textContent = `${visible.length} of ${items.length} images`;
  };
  categories.forEach((cat, n) => {
    const btn = h('button', {
      class: 'chip', type: 'button', 'aria-pressed': String(n === 0), text: cat,
      onclick: () => {
        filterBar.querySelectorAll('.chip').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        visible = [];
        items.forEach((item, i) => {
          const show = cat === 'All' || item.category === cat;
          cards[i].hidden = !show;     // атрибут hidden + CSS .photo-card[hidden]{display:none}
          if (show) visible.push(i);
        });
        updateCount();
      }
    });
    filterBar.append(btn);
  });
  updateCount();

  /* ---------- 2. Lightbox ---------------------------------------------- */
  function render() {
    const item = items[current];
    const pos = visible.indexOf(current);

    // Картинка: если файл не найден — показываем заглушку
    lbPh.hidden = true;
    lbImg.hidden = false;
    lbImg.alt = item.alt;
    lbImg.onerror = () => {
      lbImg.hidden = true;
      lbPh.hidden = false;
      lbPh.setAttribute('aria-label', item.alt);
      lbPh.setAttribute('style', placeholder(current).getAttribute('style'));
    };
    lbImg.src = item.src;

    lbCount.textContent = `${pos + 1} / ${visible.length}`;
    document.getElementById('lb-category').textContent = item.category;
    document.getElementById('lb-title').textContent = item.title;
    document.getElementById('lb-author').textContent = item.author;
    document.getElementById('lb-role').textContent = item.role;
    facts(document.getElementById('lb-facts'), [
      ['Concept', item.concept],
      ['Tools & techniques', item.tools],
      ['Work performed', item.work]
    ]);

    const single = visible.length < 2;
    document.getElementById('lb-prev').hidden = single;
    document.getElementById('lb-next').hidden = single;
  }

  function openAt(i) {
    current = i;
    render();
    dlg.showModal();                              // нативный модальный режим
    document.body.classList.add('no-scroll');     // страница под диалогом не скроллится
  }

  function step(dir) {
    const pos = visible.indexOf(current);
    current = visible[(pos + dir + visible.length) % visible.length];   // по кругу
    render();
  }

  document.getElementById('lb-close').addEventListener('click', () => dlg.close());
  document.getElementById('lb-prev').addEventListener('click', () => step(-1));
  document.getElementById('lb-next').addEventListener('click', () => step(1));

  // Клик по затемнённому фону (вне картинки и кнопок) закрывает окно
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target === stage) dlg.close();
  });

  // Стрелки на клавиатуре (Esc обрабатывает сам <dialog>)
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  });

  // Свайп пальцем на телефоне
  let startX = null;
  stage.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') startX = e.clientX; });
  stage.addEventListener('pointerup', (e) => {
    if (startX == null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 50) step(dx > 0 ? -1 : 1);
  });

  // Событие close срабатывает при любом способе закрытия (Esc, крестик, клик по фону)
  dlg.addEventListener('close', () => {
    document.body.classList.remove('no-scroll');
    if (lastCard) lastCard.focus();               // возвращаем фокус — важно для клавиатуры
  });
})();
