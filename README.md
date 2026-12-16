# Shoaib Ullah Khan — Portfolio

State-of-the-art portfolio built with **Next.js (static export)**, React, CSS motion (no animation libraries),
IntersectionObserver reveals and a lazy, pausing Three.js particle hero.

Features: cinematic preloader, light/dark theme switcher, custom cursor, magnetic buttons,
3D tilt cards, animated skill constellation, tabbed case studies
(Problem / Process / Solution / Results), live GitHub data from the public API
(with dated snapshot fallback), résumé download, live IST availability clock,
scroll progress + section dots, Ctrl+K command palette, terminal easter egg
(type `shoaib`), WallSync phone mockup (Discover / Details / Rotate screens),
photography gallery with mood filters + lightbox (42 of Shoaib's own captures),
subtle film grain, prefilled-email contact form. Fully responsive,
mobile overflow-hardened, reduced-motion aware.

Code layout: `app/page.js` composition · `app/data/portfolio.js` content ·
`app/components/` UI primitives, WallSync mockup, live GitHub.

Live: https://shoaibkhan188626.github.io/shoaib-portfolio/

## Develop
```bash
npm install
npm run dev
npm run build   # static export to out/ (basePath /shoaib-portfolio)
```
