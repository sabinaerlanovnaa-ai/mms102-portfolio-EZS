# folio — MMS102 Multimedia Portfolio

Final project for MMS102: a multi-page interactive portfolio presenting image editing, video editing, audio editing and 3D graphics work.

## Team

| EZS| GitHub username |
|---|---|
| [Sabina Erlanovna] | [@sabinaerlanovnaa-ai] |
| [Mardanova Erkezhan] | [@yerkezhanMardanova] |
| [Zhanerke Aikeshova] | [@ZhanerkeAikeshova] |

Individual contributions are documented on the website (`team.html`) and in the contribution report `CONTRIBUTIONS.md`.

## Launch instructions

The site is plain HTML, CSS and JavaScript. No build step is needed. Because the 3D viewer and the audio visualiser use browser features that need `http://` (ES modules, Web Audio), start a local server instead of double-clicking the files.

```bash
# from the project folder, any one of these:
python3 -m http.server 8000        # then open http://localhost:8000
npx serve .                        # Node.js alternative
```

Or open the folder in VS Code and use the **Live Server** extension.

Large media files are stored with Git LFS. After cloning:

```bash
git lfs install
git lfs pull
```

## Pages

| Page | Purpose |
|---|---|
| `index.html` | Home: introduction to the portfolio and team, links to all sections |
| `image.html` | Image gallery, full-window viewer, Canvas 2D before/after tool |
| `video.html` | Video player with controls and fullscreen, project list |
| `audio.html` | Labelled tracks, playback controls, Canvas 2D audio visualiser |
| `3d.html` | Interactive 3D viewer (orbit, zoom, wireframe, fullscreen) |
| `team.html` | Team contributions, animations, libraries and credits |

## Project structure

```
index.html  image.html  video.html  audio.html  3d.html  team.html
css/style.css              all styles (tokens, layout, components, animations)
js/data.js                 all portfolio content (works, descriptions, authors, file paths)
js/main.js                 shared: navigation, reveal animation, motion toggle, helpers
js/gallery.js              image gallery + lightbox
js/compare.js              Canvas 2D before/after slider
js/video.js                video list and player
js/audio.js                tracklist, player, Canvas 2D visualiser
js/viewer.js               Three.js 3D viewer
assets/images|video|audio|models|fonts
```

To add or change a work, edit `js/data.js` and put the file in `assets/`. No HTML changes are required.

## Dependencies

- [Three.js](https://threejs.org/) r160 (MIT), loaded from the jsDelivr CDN through an import map in `3d.html`. Used for the 3D viewer: `GLTFLoader`, `OrbitControls`, `RoomEnvironment`.
- Google Fonts: Inter and Instrument Serif (SIL Open Font License).
- No other libraries. Everything else is native HTML, CSS and JavaScript (Canvas 2D, Web Audio, `<dialog>`, IntersectionObserver, ResizeObserver, CSS View Transitions).

To run fully offline, download `three.module.js` and the three addon files into `js/vendor/` and change the paths in the import map.

## Interface animations

| Animation | Technology | Responsible |
|---|---|---|
| Card and button hover feedback | CSS transitions (transform, shadow), 0.25s, one shared easing | [name] |
| Content reveal on scroll, staggered | CSS transition + IntersectionObserver (`main.js`) | [name] |
| Mobile menu open / close | CSS transition + JavaScript state (`aria-expanded`) | [name] |
| Gallery filter and lightbox open | CSS keyframes + native `<dialog>` | [name] |
| Page fade on load and between pages | CSS keyframes + CSS View Transitions (pages stay separate HTML files) | [name] |
| Image marquee on the home page | CSS keyframes, pauses on hover | [name] |
| Audio visualiser | Canvas 2D + `requestAnimationFrame` | [name] |

Motion is reduced automatically with `prefers-reduced-motion`, and visitors can use the **Reduce motion** button in the footer. Nothing flashes. Animations stop when the viewer or the tab is not visible.

## Responsive design

Mobile-first CSS with breakpoints at 560, 640, 900, 960 and 1000 px. Images use `height: auto` or `object-fit`, players use `aspect-ratio`, canvases and the 3D viewer resize with `ResizeObserver`, and tables scroll inside their own container. Tested at 390, 768 and 1440 px widths.

## Accessibility

Skip link, visible focus, keyboard-operable gallery, menu, players and 3D viewer, alternative text for every image, labelled controls, 44 px touch targets, text contrast of at least 4.5:1, no autoplay.

## Source credits

- [List every image, video, sound or model that you did not create yourself, with author and licence.]
- Media created by the team is credited per work on each page.
