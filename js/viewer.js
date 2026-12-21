/* ==========================================================================
   viewer.js — страница 3d.html. Это ES-МОДУЛЬ (<script type="module">).

   Что делает:
     • строит сцену Three.js: камера, свет, окружение, сетка-«пол»
     • загружает модель .glb/.gltf через GLTFLoader (материалы и текстуры
       внутри .glb подтягиваются автоматически)
     • OrbitControls: вращение (мышь/палец), плавная инерция; колесо и щипок размер НЕ меняют
     • кнопки: Rotate/Stop, Wireframe, Full screen; лупа: размер 50–200% и сброс
     • клавиатура на канвасе: стрелки — вращение, + / − — зум
     • если файла модели нет, показывает демо-фигуру (fallback) — интерфейс жив

   Библиотека подключается через importmap из 3d.html: слово 'three' → адрес CDN.
   ========================================================================== */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';   // формат .obj (геометрия)
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js';   // формат .mtl (материалы к .obj)
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const { h, facts, hueStyle } = PF;
const models = PORTFOLIO.models;

const stage = document.getElementById('viewer');
const shell = document.getElementById('viewer-shell');
const status = document.getElementById('viewer-status');
const loupe = document.getElementById('loupe');
const loupePanel = document.getElementById('loupe-panel');
const btnLoupe = document.getElementById('btn-loupe');
const btnIn = document.getElementById('zoom-in');
const btnOut = document.getElementById('zoom-out');
const zoomValue = document.getElementById('zoom-value');
const rotateLabel = document.getElementById('rotate-label');
const btnRotate = document.getElementById('btn-rotate');
const btnWire = document.getElementById('btn-wire');
const btnReset = document.getElementById('btn-reset');
const btnFull = document.getElementById('btn-full');

const say = (msg) => { status.textContent = msg; status.hidden = !msg; };

/* ---------- Рендерер (WebGL может быть недоступен) ---------------------- */
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
} catch (e) {
  say('WebGL is not available in this browser, so the 3D viewer cannot start.');
}

if (renderer) init();

function init() {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));   // не больше 2x — экономим GPU на телефонах
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const canvas = renderer.domElement;
  canvas.setAttribute('tabindex', '0');
  canvas.setAttribute('aria-label', '3D model viewer. Drag to rotate, use the magnifier button to change the size. With the keyboard use arrow keys to rotate and plus or minus to zoom.');
  stage.prepend(canvas);

  /* ---------- Сцена, камера, свет ---------------------------------------- */
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 200);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;   // мягкие отражения без внешних HDR-файлов

  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(3, 4, 5);
  scene.add(key, new THREE.HemisphereLight(0xffffff, 0x222244, 0.4));

  const grid = new THREE.GridHelper(10, 20, 0x6b5aa8, 0x2a2540);
  grid.material.transparent = true;
  grid.material.opacity = 0.5;
  scene.add(grid);

  const holder = new THREE.Group();   // контейнер модели: его масштабируем, чтобы любая модель влезла в кадр
  scene.add(holder);

  /* ---------- Управление камерой ----------------------------------------- */
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.autoRotate = !PF.reducedMotion();
  controls.autoRotateSpeed = 1.2;
  controls.enableZoom = false;   // колесо и щипок не меняют размер, страница прокручивается как обычно
  controls.enablePan = false;    // модель нельзя случайно утащить из центра
  const syncRotate = () => { rotateLabel.textContent = controls.autoRotate ? 'Stop' : 'Rotate'; };
  syncRotate();

  const DIST = 4;                // камера всегда на одном расстоянии
  let zoom = 1;                  // размер, выбранный лупой (1 = 100%)
  const applyZoom = () => {
    camera.zoom = zoom * Math.min(1, camera.aspect);   // на узком экране модель не обрезается по бокам
    camera.updateProjectionMatrix();
    zoomValue.textContent = `${Math.round(zoom * 100)}%`;
    btnOut.disabled = zoom <= 0.5;
    btnIn.disabled = zoom >= 2;
  };
  const setZoom = (z) => { zoom = Math.min(2, Math.max(0.5, Math.round(z * 4) / 4)); applyZoom(); };

  /* ---------- Размер: следим за контейнером (адаптив) --------------------- */
  const resize = () => {
    const w = stage.clientWidth;
    const hh = stage.clientHeight;
    if (!w || !hh) return;
    renderer.setSize(w, hh, false);      // false: размер CSS задаёт style.css (100% x 100%)
    camera.aspect = w / hh;
    applyZoom();
  };
  new ResizeObserver(resize).observe(stage);
  resize();

  /* ---------- Рендер-цикл — только когда viewer виден ---------------------- */
  let onScreen = true;
  let running = false;
  const tick = () => { controls.update(); renderer.render(scene, camera); };
  const updateLoop = () => {
    const should = onScreen && !document.hidden;
    if (should && !running) { renderer.setAnimationLoop(tick); running = true; }
    else if (!should && running) { renderer.setAnimationLoop(null); running = false; }
  };
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; updateLoop(); }).observe(stage);
  document.addEventListener('visibilitychange', updateLoop);
  updateLoop();

  /* ---------- Загрузка модели -------------------------------------------- */
  const loader = new GLTFLoader();
  let wireframe = false;
  let token = 0;       // защита от гонки: игнорируем устаревшие загрузки при быстром переключении

  function clearHolder() {
    holder.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      const mats = o.material ? [].concat(o.material) : [];
      mats.forEach((m) => {
        Object.values(m).forEach((v) => { if (v && v.isTexture) v.dispose(); });
        m.dispose();
      });
    });
    holder.clear();
    holder.scale.setScalar(1);
  }

  /** Центрирует модель и вписывает её в сферу радиуса 1: при любом повороте размер один и тот же */
  function frame(object) {
    holder.add(object);
    holder.updateMatrixWorld(true);
    const center = new THREE.Box3().setFromObject(object).getCenter(new THREE.Vector3());
    const v = new THREE.Vector3();
    let radius = 0;
    let bottom = 0;
    object.traverse((o) => {
      const pos = o.geometry && o.geometry.attributes.position;
      if (!pos) return;
      for (let i = 0; i < pos.count; i++) {
        if (o.isMesh) o.getVertexPosition(i, v); else v.fromBufferAttribute(pos, i);
        v.applyMatrix4(o.matrixWorld).sub(center);
        radius = Math.max(radius, v.length());
        bottom = Math.min(bottom, v.y);
      }
    });
    const scale = 1 / (radius || 1);
    object.position.sub(center);
    holder.scale.setScalar(scale);
    grid.position.y = bottom * scale;

    camera.position.set(0.6, 0.4, 1).normalize().multiplyScalar(DIST);
    controls.target.set(0, 0, 0);
    controls.update();
    controls.saveState();               // «Reset» в лупе вернётся именно к этому положению
    setZoom(1);
    applyWireframe();
  }

  function applyWireframe() {
    holder.traverse((o) => {
      if (o.material) [].concat(o.material).forEach((m) => { m.wireframe = wireframe; });
    });
  }

  /** Считает реальную статистику из загруженной модели */
  function stats(object) {
    let tris = 0;
    const mats = new Set();
    const texs = new Set();
    object.traverse((o) => {
      if (o.isMesh) {
        const g = o.geometry;
        tris += (g.index ? g.index.count : g.attributes.position.count) / 3;
        [].concat(o.material).forEach((m) => {
          mats.add(m);
          Object.values(m).forEach((v) => { if (v && v.isTexture) texs.add(v); });
        });
      }
    });
    document.getElementById('stat-tris').textContent = tris >= 1000 ? `${(tris / 1000).toFixed(1)}k` : String(Math.round(tris));
    document.getElementById('stat-mats').textContent = String(mats.size);
    document.getElementById('stat-tex').textContent = String(texs.size);
  }

  /** Демо-фигура, если .glb не найден */
  function makeFallback(kind, hue) {
    const geos = {
      torusknot: () => new THREE.TorusKnotGeometry(0.7, 0.24, 220, 32),
      icosahedron: () => new THREE.IcosahedronGeometry(1, 1),
      sphere: () => new THREE.SphereGeometry(1, 64, 48),
      box: () => new THREE.BoxGeometry(1.4, 1.4, 1.4, 1, 1, 1)
    };
    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(`hsl(${hue}, 70%, 62%)`), metalness: 0.55, roughness: 0.28, flatShading: kind === 'icosahedron'
    });
    return new THREE.Mesh((geos[kind] || geos.torusknot)(), mat);
  }

  function loadModel(i) {
    const m = models[i];
    const my = ++token;
    clearHolder();
    say('Loading model…');
    updateInfo(m, i);

    const useFallback = (reason) => {
      if (my !== token) return;
      const obj = makeFallback(m.fallback, m.hue || 260);
      frame(obj);
      stats(obj);
      say(`${reason} Showing a demo shape. Put your .glb into assets/models/ and check the path in js/data.js.`);
    };

    const show = (object) => {
      if (my !== token) return;
      frame(object);
      stats(object);
      say('');
    };

    if (m.obj) {
      loadObj(m, show, () => useFallback(`Model file not found: ${m.obj}.`));
    } else {
      loader.load(m.file, (gltf) => show(gltf.scene), undefined, () => useFallback(`Model file not found: ${m.file}.`));
    }
  }

  /* ---------- OBJ + MTL ---------------------------------------------------- */
  // .obj хранит форму, .mtl — цвета и текстуры. MTLLoader читает .mtl и создаёт материалы,
  // OBJLoader применяет их к объекту. Картинки-текстуры из .mtl (map_Kd) ищутся
  // в той же папке, где лежит .mtl.

  /** Приводит материалы OBJ к современному виду и чинит типичные проблемы экспорта */
  function tidyObj(object, accent) {
    object.traverse((o) => {
      if (!o.isMesh) return;
      if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals();   // нет нормалей → объект был бы чёрным/плоским
      const fix = (old) => {
        // MTL даёт Phong-материал; MeshStandardMaterial лучше реагирует на свет и окружение
        const mat = new THREE.MeshStandardMaterial({
          color: old.color || accent, map: old.map || null, normalMap: old.normalMap || null,
          roughness: 0.6, metalness: 0.1, side: THREE.DoubleSide                // DoubleSide: видны обе стороны граней
        });
        if (old.map) old.map.colorSpace = THREE.SRGBColorSpace;
        mat.name = old.name;
        return mat;
      };
      o.material = Array.isArray(o.material) ? o.material.map(fix) : fix(o.material);
    });
    return object;
  }

  function loadObj(m, onDone, onFail) {
    const accent = new THREE.Color(`hsl(${m.hue || 260}, 55%, 60%)`);
    const loadGeometry = (materials) => {
      const objLoader = new OBJLoader();      // новый на каждую загрузку: материалы разных моделей не смешиваются
      if (materials) objLoader.setMaterials(materials);
      objLoader.load(m.obj, (obj) => onDone(tidyObj(obj, accent)), undefined, onFail);
    };
    if (!m.mtl) { loadGeometry(null); return; }
    const slash = m.mtl.lastIndexOf('/');
    const mtlLoader = new MTLLoader();
    mtlLoader.setPath(slash >= 0 ? m.mtl.slice(0, slash + 1) : '');           // папка с .mtl и текстурами
    mtlLoader.load(
      slash >= 0 ? m.mtl.slice(slash + 1) : m.mtl,
      (materials) => { materials.preload(); loadGeometry(materials); },
      undefined,
      () => loadGeometry(null)                                                 // .mtl не найден → всё равно показываем форму
    );
  }

  /* ---------- Информационная панель и список моделей ---------------------- */
  const list = document.getElementById('model-list');
  const cards = models.map((m, i) => {
    const card = h('button', {
      class: 'model-btn', type: 'button', 'aria-label': `View ${m.title} in the 3D viewer`,
      'data-reveal': '', style: `--d:${(i % 3) * 80}ms`,
      onclick: () => { loadModel(i); shell.scrollIntoView({ behavior: PF.reducedMotion() ? 'auto' : 'smooth', block: 'center' }); }
    },
      h('div', {
        class: 'thumb',
        style: m.cover
          ? `background-image: url("${m.cover}"); background-size: cover; background-position: center;`
          : `--h1:${m.hue || 260};--h2:${(m.hue || 260) + 40}`
      },
        !m.cover
          ? h('div', { class: i % 2 ? 'orb orb--box' : 'orb', style: `--h1:${m.hue || 260}` })
          : null
      ),
      h('span', { class: 'video-info' }, h('strong', { text: m.title }), h('span', { text: `${m.tag} · ${m.author}` }))
    );
    list.append(card);
    return card;
  });
  PF.reveal(list);

  function updateInfo(m, i) {
    document.getElementById('model-title').textContent = m.title;
    document.getElementById('model-tag').textContent = `Model ${String(i + 1).padStart(2, '0')} · ${m.tag}`;
    document.getElementById('model-author').textContent = m.author;
    document.getElementById('model-role').textContent = m.role;
    facts(document.getElementById('model-facts'), [
      ['Concept', m.concept],
      ['Tools & techniques', m.tools],
      ['Materials & textures', m.materials],
      ['Work performed', m.work]
    ]);
    cards.forEach((c, n) => { if (n === i) c.setAttribute('aria-current', 'true'); else c.removeAttribute('aria-current'); });
  }

  /* ---------- Кнопки и ползунок ------------------------------------------ */
  btnRotate.addEventListener('click', () => {
    controls.autoRotate = !controls.autoRotate;
    syncRotate();
  });
  btnWire.addEventListener('click', () => {
    wireframe = !wireframe;
    btnWire.setAttribute('aria-pressed', String(wireframe));
    applyWireframe();
  });
  btnReset.addEventListener('click', () => { controls.reset(); setZoom(1); });

  /* ---------- Лупа ------------------------------------------------------- */
  const openLoupe = (open) => {
    loupePanel.hidden = !open;
    btnLoupe.setAttribute('aria-expanded', String(open));
  };
  btnLoupe.addEventListener('click', () => openLoupe(loupePanel.hidden));
  btnIn.addEventListener('click', () => setZoom(zoom + 0.25));
  btnOut.addEventListener('click', () => setZoom(zoom - 0.25));
  document.addEventListener('pointerdown', (e) => { if (!loupe.contains(e.target)) openLoupe(false); });
  loupe.addEventListener('keydown', (e) => { if (e.key === 'Escape') { openLoupe(false); btnLoupe.focus(); } });

  if (document.fullscreenEnabled) {
    btnFull.addEventListener('click', () => {
      if (document.fullscreenElement) document.exitFullscreen(); else shell.requestFullscreen();
    });
    document.addEventListener('fullscreenchange', () => {
      btnFull.setAttribute('aria-pressed', String(!!document.fullscreenElement));
      resize();
    });
  } else {
    btnFull.hidden = true;     // например, iPhone Safari не поддерживает fullscreen для div
  }

  // Клавиатура: стрелки вращают, + / − приближают
  const sph = new THREE.Spherical();
  const offset = new THREE.Vector3();
  const orbitBy = (dTheta, dPhi) => {
    offset.copy(camera.position).sub(controls.target);
    sph.setFromVector3(offset);
    sph.theta += dTheta;
    sph.phi = Math.min(Math.PI - 0.1, Math.max(0.1, sph.phi + dPhi));
    offset.setFromSpherical(sph);
    camera.position.copy(controls.target).add(offset);
  };
  canvas.addEventListener('keydown', (e) => {
    const k = e.key;
    if (k === 'ArrowLeft') orbitBy(-0.12, 0);
    else if (k === 'ArrowRight') orbitBy(0.12, 0);
    else if (k === 'ArrowUp') orbitBy(0, -0.1);
    else if (k === 'ArrowDown') orbitBy(0, 0.1);
    else if (k === '+' || k === '=') setZoom(zoom + 0.25);
    else if (k === '-') setZoom(zoom - 0.25);
    else return;
    e.preventDefault();
  });

  loadModel(0);
}