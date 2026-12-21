# CODE-GUIDE — как устроен сайт (для тебя и для защиты)

Этот файл нужен тебе, а не проверяющим. В сдачу его можно не включать.

---

## 1. Три слоя: что за что отвечает

| Слой | Файлы | Отвечает за | Простыми словами |
|---|---|---|---|
| **HTML** | `index.html`, `image.html`, `video.html`, `audio.html`, `3d.html`, `team.html` | структура и смысл | «что на странице»: заголовки, кнопки, пустые контейнеры |
| **CSS** | `css/style.css` | внешний вид и адаптивность | «как выглядит»: цвета, сетки, анимации, что меняется на телефоне |
| **JS** | `js/*.js` | поведение | «что происходит»: клики, фильтры, плееры, 3D |
| **Данные** | `js/data.js` | содержимое портфолио | «что показываем»: названия, описания, авторы, пути к файлам |

### Как они связаны (главное для защиты)

```
HTML ── <link rel="stylesheet" href="css/style.css"> ──▶ CSS красит элементы
 │                                                         по class / id / атрибутам
 │
 └── <script src="js/data.js">  ─▶  создаёт window.PORTFOLIO (данные)
     <script src="js/main.js">  ─▶  создаёт window.PF (помощники) + меню, анимации
     <script src="js/gallery.js">─▶ читает PORTFOLIO.images, находит в HTML
                                    элемент по id (#gallery-grid), создаёт карточки,
                                    а CSS уже знает, как выглядит класс .photo-card
```

Три точки соприкосновения:

1. **`class` и `id`** — HTML даёт элементам имена. CSS находит их по классу (`.photo-card {…}`), JS — по id (`document.getElementById('gallery-grid')`).
2. **Атрибуты как переключатели состояния.** JS меняет атрибут, CSS реагирует. Примеры:
   - `aria-pressed="true"` на кнопке-фильтре → CSS делает её светлой (`.chip[aria-pressed="true"]`)
   - `aria-current="page"` на ссылке меню → CSS подсвечивает текущую страницу
   - `.is-open` на меню, `.is-visible` на блоке, `hidden` на карточке
   Так JS не «красит», а только говорит *в каком состоянии* элемент. Красит всегда CSS.
3. **Данные отдельно от кода.** `data.js` хранит тексты, остальные скрипты по ним строят интерфейс. Добавил объект в массив → появилась карточка. HTML трогать не нужно.

### Порядок подключения скриптов важен

В каждой странице: `data.js` → `main.js` → скрипт страницы. Слово `defer` заставляет браузер выполнить их **по порядку после** разбора HTML. `gallery.js` использует `PORTFOLIO` и `PF`, поэтому они должны уже существовать. `viewer.js` подключён как `type="module"` (нужен для `import`), а `importmap` в `3d.html` объясняет браузеру, где лежит Three.js.

---

## 2. Карта проекта

```
index.html          Главная: hero, 4 карточки разделов, лента картинок, «О нас»
image.html          Галерея + lightbox + canvas «до/после»
video.html          Плеер + список фильмов
audio.html          Список треков + плеер + визуализатор
3d.html             3D-viewer на Three.js
team.html           Вклад участников, анимации, библиотеки
css/style.css       Весь CSS (15 пронумерованных секций)
js/data.js          ВСЕ тексты и пути к файлам
js/main.js          Общее для всех страниц
js/gallery.js       Галерея и lightbox
js/compare.js       Canvas 2D «до/после»
js/video.js         Видео
js/audio.js         Аудио и визуализатор
js/viewer.js        3D
assets/…            твои картинки, видео, аудио, модели
README.md           для проверяющих (запуск, зависимости, источники)
CONTRIBUTIONS.md    отчёт о вкладе (для группы)
.gitattributes      Git LFS для больших файлов
```

---

## 3. Как вставить свои файлы (пошагово)

1. **Положи файлы** в `assets/images`, `assets/video`, `assets/audio`, `assets/models`.
2. Открой **`js/data.js`**. Для каждой работы поправь:
   - `src` / `file` — путь к файлу (**относительный**, без `/` в начале, например `assets/images/my-photo.jpg`);
   - `title`, `alt`, `concept`, `tools`, `work`, `author`, `role` — тексты.
3. **Добавить ещё одну работу** — скопируй целый блок `{ … },` внутри нужного массива, поменяй поля. Запятая между блоками обязательна.
4. **Удалить работу** — удали блок целиком.
5. Замени плейсхолдеры в HTML. В VS Code открой поиск по проекту (`Ctrl+Shift+F`), включи regex (`.*`) и ищи `\[[A-Z][^\]]*\]` — найдёт все `[Full name]`, `[Your Name]` и т.п. Больше всего их в `index.html` (имя, о нас), `team.html` (участники, таблица), `README.md`.
6. Запусти через локальный сервер (см. раздел 8) и проверь консоль браузера (`F12`) — нет ли красных ошибок.

> Если картинка/видео не нашлись, сайт не ломается: вместо картинки — цветная заглушка, вместо видео и аудио — сообщение с путём, который он искал. Это удобно для отладки.

### 3D-модель
Лучший формат — `.glb` (один файл, текстуры внутри). Из Blender: *File → Export → glTF 2.0 → Format: glTF Binary (.glb)*. Включи экспорт материалов и текстур. Viewer сам подберёт размер, центр и расстояние камеры. Статистика (треугольники, материалы, текстуры) считается из реальной модели.

---

## 4. Разбор по файлам

### `css/style.css`
Секции пронумерованы в шапке файла.
- **Токены (`:root`)** — переменные `--bg`, `--accent`, `--r-lg`, `--ease`… Поменяешь цвет в одном месте — изменится везде.
- **`body[data-accent="amber"]`** — у каждой страницы свой акцентный цвет. В HTML стоит `<body data-accent="amber">`, а все компоненты используют `var(--accent)`.
- **`color-mix(in srgb, var(--accent) 40%, transparent)`** — полупрозрачный оттенок акцента без отдельных переменных.
- **Mobile first**: сначала правила для телефона, потом `@media (min-width: …)` усложняют макет.
- **`.split`** — две колонки (медиа + описание): на телефоне одна под другой, с 1000px рядом.
- **`.card-grid`** — `grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))`: браузер сам решает, сколько карточек поместится в ряд.
- **`.gallery`** — CSS-колонки (`columns: 1 → 2 → 3`) дают «кладку» для картинок разных пропорций.

### `js/main.js` (на всех страницах)
- `h(tag, attrs, ...children)` — короткая обёртка над `document.createElement`. Текст идёт через `textContent`, а не `innerHTML` — безопасно.
- `icon(name)` — создаёт SVG-иконку. В HTML достаточно написать `<span data-icon="arrow"></span>`.
- Мобильное меню: кнопка переключает `aria-expanded` и класс `.is-open`; закрывается по `Esc`, клику по ссылке и при росте окна до десктопа.
- Появление блоков: `IntersectionObserver` следит, когда элемент `[data-reveal]` попал в экран, и добавляет `.is-visible`. CSS делает плавный переход.
- `data-stagger` на контейнере — его дети появляются по очереди (задержка 0, 80, 160 мс).
- Кнопка «Reduce motion» — пишет `data-motion="reduced"` на `<html>`, CSS по нему отключает анимации. Выбор запоминается в `localStorage`.
- Лента на главной берёт превью из `PORTFOLIO.images`.
- В конце `window.PF = {…}` — набор функций для остальных скриптов.

### `js/gallery.js` (image.html)
1. Для каждого элемента `PORTFOLIO.images` создаёт кнопку-карточку с картинкой (`loading="lazy"` — грузится при приближении).
2. Строит фильтры из уникальных `category`. Клик ставит `hidden` на ненужные карточки.
3. **Lightbox** — нативный `<dialog>`; `showModal()` открывает, `close()` закрывает. Бесплатно получаем: `Esc`, затемнение фона, фокус внутри окна. Мы добавили: стрелки ←/→, свайп, клик по фону, возврат фокуса на карточку.
4. **Пропорции сохраняются** так: у `<img>` `width:auto; height:auto; max-width:100%; max-height:…; object-fit:contain`. Картинка никогда не растягивается.

### `js/compare.js` (Canvas 2D)
- `canvas.getContext('2d')` — «кисть». Рисуем «после» на весь холст; `ctx.save()` → `ctx.clip()` по положению ползунка → рисуем «до» → `ctx.restore()`. Затем линия и круглая ручка.
- Размер холста: `ширина на экране × devicePixelRatio`, иначе на Retina-экранах картинка размыта. `ResizeObserver` перерисовывает холст при изменении размера (адаптивность).
- Управление: `pointerdown/move/up` (мышь + палец) и `<input type="range">` (клавиатура).
- Нет файлов → `makeDemo()` рисует сцену кодом.

### `js/video.js`
Нативный `<video controls>` даёт воспроизведение, перемотку, громкость и полный экран без кода. Скрипт только меняет `src` и описание при выборе карточки и показывает сообщение, если файл не найден (событие `error`). `preload="metadata"` — не качаем весь файл заранее. Autoplay нет.

### `js/audio.js`
- Один `<audio>` на странице → играет один трек.
- Клик по треку: если он уже выбран — пауза/продолжить, иначе загрузить и запустить.
- Визуализатор: `AudioContext → createMediaElementSource → AnalyserNode.getByteFrequencyData` → столбики на canvas через `requestAnimationFrame`.
- **Нюанс**: на `file://` браузер отдаёт анализатору тишину, поэтому там анализатор не подключается (иначе пропал бы звук), а рисуется мягкая анимация. Через `http://localhost` — реальный спектр.
- При включённом Reduce motion столбики статичны, при скрытой вкладке цикл останавливается.

### `js/viewer.js` (Three.js)
Сцена = камера + свет + объекты. Порядок:
1. `WebGLRenderer` → `<canvas>` внутри `#viewer`.
2. `RoomEnvironment` — мягкое окружение для красивых отражений на металле и PBR-материалах (без внешних HDR-файлов).
3. `GLTFLoader.load(file)` → модель; `Box3` считает габариты, модель центрируется и масштабируется до ~2 единиц.
4. `OrbitControls` — вращение, зум, инерция, ограничения `minDistance/maxDistance`.
5. Цикл `setAnimationLoop(tick)` включается **только когда viewer виден** (`IntersectionObserver`) — не тратит батарею.
6. `ResizeObserver` подгоняет размер рендерера под контейнер — адаптив.
7. Нет `.glb` → демо-фигура (`makeFallback`), интерфейс работает.

### `team.html`
Статическая страница. Настоящий `<table>` (читается скринридером); на телефоне скроллится внутри рамки `.table-wrap`, а не ломает всю страницу.

---

## 5. Адаптивность — что и как

| Приём | Где | Что даёт |
|---|---|---|
| `<meta name="viewport" …>` | `<head>` каждой страницы | без него телефон показывает «уменьшенный десктоп» |
| Mobile first + `@media (min-width)` | `style.css` | простая логика: от маленького к большому |
| Брейкпоинты 560 / 640 / 900 / 960 / 1000 | `style.css` | 560: 2 колонки галереи; 640: viewer 4:3; 900: меню-«таблетка», панель lightbox сбоку, футер 2 колонки; 960: 3 колонки галереи; 1000: медиа + описание рядом |
| `clamp(min, fluid, max)` | заголовки, отступы | плавный размер текста без скачков |
| `repeat(auto-fit, minmax(…, 1fr))` | сетки карточек | число колонок подбирается само |
| `aspect-ratio` | видео, viewer, compare | блок держит пропорции при любой ширине |
| `max-width:100%; height:auto` | картинки | не вылезают и не искажаются |
| `ResizeObserver` | compare.js, audio.js, viewer.js | canvas и 3D подстраиваются под контейнер |
| `overflow-x:auto` в `.table-wrap` | team.html | широкая таблица не создаёт горизонтальный скролл страницы |
| `min-height: 44px` у кнопок | везде | удобно попадать пальцем |
| `100dvh` | lightbox | корректная высота под адресной строкой мобильного браузера |

---

## 6. Анимации интерфейса (для README и защиты)

| Что | Как | Файл |
|---|---|---|
| Hover/focus карточек и кнопок | CSS `transition` (transform + shadow), 0.25s, `cubic-bezier(.2,.7,.2,1)` | `style.css` |
| Появление блоков при скролле | `IntersectionObserver` + CSS `transition` 0.7s | `main.js`, `style.css` §15 |
| Каскад (stagger) | `data-stagger` → `--d` задержка | `main.js` |
| Мобильное меню | `opacity/transform/visibility` + `.is-open` | `style.css` §4 |
| Lightbox и фильтры | `@keyframes fadeIn` | `style.css` |
| Переход между страницами | `@view-transition { navigation: auto; }` + `pageIn` — страницы остаются отдельными файлами | `style.css` |
| Бегущая лента | `@keyframes marquee`, паузa при hover | `style.css` §7 |
| Визуализатор | Canvas 2D + `requestAnimationFrame` | `audio.js` |

Единые тайминг и easing заданы переменными `--t` и `--ease`. Анимации не мигают и не задерживают навигацию. `prefers-reduced-motion` + кнопка «Reduce motion» выключают лишнее. Важный текст не зависит от hover: zoom-иконка на карточках видна на тач-экранах всегда.

---

## 7. Доступность (быстрый список)

- «Skip to content» первой ссылкой; видимый фокус `:focus-visible`.
- Меню: `aria-expanded`, `aria-controls`, текущая страница — `aria-current="page"`.
- У каждого изображения `alt` (в `data.js`), у иконок-кнопок `aria-label`.
- Lightbox на `<dialog>` с `aria-labelledby`; фокус возвращается на карточку.
- Видео и аудио — нативные контролы, без autoplay.
- 3D-канвас: `tabindex=0`, `aria-label` с подсказкой, стрелки и +/−.
- Фильтры — кнопки с `aria-pressed`; счётчик результатов в `aria-live`.

---

## 8. Запуск

Двойной клик по `index.html` покажет большую часть, но **3D и визуализатор нужен сервер** (ES-модули и Web Audio не работают с `file://`):

```bash
cd mms102-portfolio
python3 -m http.server 8000      # открой http://localhost:8000
```
или расширение **Live Server** в VS Code. Three.js и шрифты грузятся из интернета (CDN) — нужен интернет. Для офлайн-версии скачай файлы Three.js в `js/vendor/` и поправь `importmap` в `3d.html`.

---

## 9. Git: как вести историю (это оценивается)

Коммитить нужно **с самого начала и по ходу работы**, мелкими логичными шагами. Пример последовательности (сообщения на английском, конкретные):

1. `Initialize repository with folder structure and .gitattributes for Git LFS`
2. `Add design tokens, base styles and shared navigation`
3. `Add home page with hero and section cards`
4. `Add data.js content model for all media sections`
5. `Add image gallery with filters and full-window lightbox`
6. `Add Canvas 2D before/after comparison tool`
7. `Add video page with player controls and project list`
8. `Implement audio playback controls and canvas visualiser`
9. `Add Three.js viewer with orbit, zoom and wireframe controls`
10. `Add team contributions page and contribution report`
11. `Add scroll reveal animations and reduced-motion toggle`
12. `Fix navigation layout on mobile screens`
13. `Add media files for image and video sections` (через LFS)
14. `Write README with launch instructions and credits`

Правила: один коммит — одно логичное изменение; без «update» и «final»; не склеивай всё в один коммит перед сдачей; в группе каждый коммитит **со своего аккаунта** (`git config user.name`, `user.email`) и пушит регулярно.

Первый запуск:
```bash
git init
git lfs install
git add .gitattributes && git commit -m "Initialize repository with Git LFS rules"
git branch -M main
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```
Перед сдачей проверь на чистой папке: `git clone … && git lfs pull` — реальные медиафайлы на месте, сайт работает. Репозиторий должен быть **публичным**, пришли хэш последнего коммита (`git rev-parse HEAD`).

---

## 10. Вопросы, которые могут задать на защите

**Почему многостраничный сайт, а не одна страница?** По заданию. Каждый раздел — отдельный HTML-файл, навигация — обычные ссылки; плавность перехода обеспечивает CSS View Transitions, структура страниц не меняется.

**Где используется Canvas 2D?** Два места: слайдер «до/после» (`compare.js`) — `drawImage`, `clip`, линии; визуализатор звука (`audio.js`) — столбики по данным анализатора.

**Как работает связь JS и CSS?** JS меняет состояние (атрибуты `aria-*`, классы `.is-open`, `.is-visible`, `hidden`), CSS описывает, как выглядит каждое состояние.

**Как сохраняются пропорции изображения в полноэкранном режиме?** `max-width`/`max-height` + `object-fit: contain` + `width/height: auto`.

**Зачем `data.js`?** Контент отдельно от кода: чтобы добавить работу, не нужно трогать HTML и скрипты.

**Как 3D-viewer загружает модель?** `GLTFLoader` читает `.glb` (геометрия, материалы, текстуры в одном файле), `OrbitControls` двигает камеру, цикл отрисовки работает только когда viewer на экране.

**Как учтена доступность и reduced motion?** Раздел 7 и 6.

**Что делает `defer`?** Скрипт грузится параллельно и выполняется после разбора HTML, строго по порядку.

---

## 11. Чек-лист перед сдачей (по заданию)

- [ ] Все плейсхолдеры `[…]` заменены (имена, описания, alt, GitHub-ники)
- [ ] В каждом разделе есть работы; у каждой — Title, Concept, Tools, Work performed, Author
- [ ] Изображения открываются на весь экран и закрываются; пропорции не искажены
- [ ] Видео играют, есть controls и fullscreen; аудио с подписанными треками
- [ ] 3D-модель крутится и масштабируется, текстуры на месте
- [ ] Canvas 2D есть (compare / visualizer)
- [ ] Навигация работает на всех страницах, текущая страница подсвечена, есть ссылка на Home
- [ ] Проверены ширины ~390, ~768, ~1440 px: нет горизонтального скролла и перекрытий
- [ ] Клавиатура: Tab доходит до всех контролов, видно фокус
- [ ] README: название, имена, GitHub-ники, запуск, зависимости, источники
- [ ] Team Contributions на сайте + отчёт `CONTRIBUTIONS.md`
- [ ] Git: история по шагам, LFS работает, репозиторий публичный, хэш коммита записан
- [ ] Свежий `git clone` + `git lfs pull` запускается и всё грузится
