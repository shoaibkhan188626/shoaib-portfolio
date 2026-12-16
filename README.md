# Shoaib Ullah Khan — Portfolio

Portfolio built with **Next.js (static export)** and React. The page is a
Server Component — static sections render to HTML at build time — with small
client islands for interactivity (nav/theme/command palette, case studies,
photography gallery, live GitHub, WallSync mockup). No animation libraries
and no Three.js: motion is CSS + IntersectionObserver, and the hero particle
field is a lightweight 2D canvas that pauses offscreen.

Design: strict black / white / red in both themes (dark: black ground,
white type, red accent; light: white ground, black type, red accent).

Features: brief non-blocking cinematic intro, light/dark theme switcher,
custom cursor, magnetic buttons, 3D tilt cards, editorial skill index
(numbered rows that invert on hover, with a skills marquee),
tabbed case studies (Problem / Process / Solution / Results), live GitHub
data from the public API (with dated snapshot fallback), résumé download,
live IST availability clock, scroll progress + section dots, Ctrl+K command
palette, terminal easter egg (type `shoaib`), WallSync phone mockup
(Discover / Details / Rotate screens), photography gallery with mood filters,
progressive rendering (12 frames at a time) and lightbox (42 of Shoaib's own
captures), subtle film grain, prefilled-email contact form. Fonts are
self-hosted via `next/font`. Fully responsive, mobile overflow-hardened,
reduced-motion aware.

Code layout: `app/page.js` server composition · `app/data/portfolio.js`
content · `app/components/` client islands (Chrome, Work, Gallery, UI
primitives, WallSync mockup, live GitHub, overlays).

Live: https://shoaibkhan188626.github.io/shoaib-portfolio/

## Develop

```bash
npm install
npm run dev
npm run build   # static export to out/ (basePath /shoaib-portfolio)
```

Note on photographs in the deployed repo: to avoid storing every original
twice, the deploy bundle keeps the exported `photography/` folder at the
repo root and only `public/photography/README.md` in the source tree. Before
building from a fresh clone of the deployed repo, copy the root
`photography/` folder into `public/photography/`.

## Deploy bundle

```bash
npm run build
python3 scripts/make-deploy.py   # writes deploy/ + portfolio-deploy.zip
```

The bundle is the full repo root: exported site (`index.html`, `_next/`,
`photography/`, `.nojekyll`) plus source (`app/`, `public/` minus duplicate
photo originals, package files, this README).
