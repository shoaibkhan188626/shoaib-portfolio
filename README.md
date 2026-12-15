# Shoaib Ullah Khan — Portfolio

State-of-the-art portfolio built with **Next.js (static export)**, React, Framer Motion,
GSAP ScrollTrigger, Lenis smooth scroll and a Three.js particle hero.

Features: cinematic preloader, light/dark theme switcher, custom cursor, magnetic buttons,
3D tilt cards, animated skill constellation, case-study modals, GitHub activity snapshot,
résumé download, live IST availability clock, scroll progress + section dots,
Ctrl+K command palette, terminal easter egg (type `shoaib`), WallSync phone demo,
photography gallery with lightbox (42 of Shoaib's own captures),
prefilled-email contact form. Fully responsive, reduced-motion aware.

Live: https://shoaibkhan188626.github.io/shoaib-portfolio/

## Develop
```bash
npm install
npm run dev
npm run build   # static export to out/ (basePath /shoaib-portfolio)
```
The repository root contains the exported site (index.html + _next/) so GitHub Pages
serves it directly from `main` / root, alongside the Next.js source.
