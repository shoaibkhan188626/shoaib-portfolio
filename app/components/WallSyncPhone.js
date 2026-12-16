'use client';
/* WallSync device mockup — a faithful miniature of the real app:
   Discover (masonry feed) → Details (HD apply sheet) → Rotate (schedule).
   Wallpapers shown are Shoaib's own photography captures. */
import { memo, useEffect, useRef, useState } from 'react';
import { BASE } from '../data/portfolio';
import { useClock } from './ui';

const img = n => `${BASE}/photography/thumbs/${n}.webp`;
const FEED = [
  { src: img('03'), h: 'tall' }, { src: img('09'), h: '' },
  { src: img('41'), h: '' }, { src: img('17'), h: 'tall' },
  { src: img('07'), h: '' }, { src: img('15'), h: 'tall' },
];
const SCREENS = ['Discover', 'Details', 'Rotate'];

function Discover() {
  return <div className="ws-screen">
    <div className="ws-head"><b>Wall<em>Sync</em></b><span className="ws-avatar">S</span></div>
    <div className="ws-search">Search wallpapers…</div>
    <div className="ws-chips"><span className="on">For you</span><span>Nature</span><span>AMOLED</span><span>Street</span></div>
    <div className="ws-grid">
      {FEED.map((f, i) => <div key={i} className={'ws-tile ' + f.h}><img src={f.src} alt="" loading="lazy" decoding="async" /></div>)}
    </div>
    <div className="ws-tabbar"><span className="on">Discover</span><span>Search</span><span>Favourites</span><span>Settings</span></div>
  </div>;
}

function Details() {
  return <div className="ws-screen ws-details">
    <img className="ws-hero-img" src={img('03')} alt="The Bridge at Dusk wallpaper" loading="lazy" decoding="async" />
    <span className="ws-hd">HD · 3648 × 5472</span>
    <span className="ws-count">3 / 20</span>
    <div className="ws-sheet">
      <b>The Bridge at Dusk</b>
      <span className="ws-by">by Shoaib Ullah Khan ›</span>
      <div className="ws-actions">
        <span className="ws-apply">Apply</span><span>Download</span><span aria-hidden="true">♥</span><span aria-hidden="true">ⓘ</span>
      </div>
      <div className="ws-similar">
        {[img('31'), img('01'), img('11'), img('04')].map((s, i) =>
          <img key={i} src={s} alt="" loading="lazy" decoding="async" />)}
      </div>
    </div>
  </div>;
}

function Rotate() {
  const clock = useClock();
  return <div className="ws-screen ws-rotate">
    <img className="ws-hero-img" src={img('41')} alt="Moon Through Branches wallpaper" loading="lazy" decoding="async" />
    <div className="ws-lock"><span className="ws-lock-time">{clock}</span><span>WallSync is keeping this fresh</span></div>
    <div className="ws-sheet">
      <b>Auto-rotate</b>
      <div className="ws-row"><span>Every</span><b>6 hours</b></div>
      <div className="ws-row"><span>Apply to</span><b>Home + Lock</b></div>
      <div className="ws-row"><span>Source</span><b>Favourites</b></div>
      <div className="ws-row"><span>Mode</span><b>Shuffle</b></div>
      <span className="ws-apply wide">Rotate now</span>
    </div>
  </div>;
}

export default memo(function WallSyncPhone() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const wrapRef = useRef(null);
  useEffect(() => { const el = wrapRef.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin:'120px' });
    io.observe(el); return () => io.disconnect(); }, []);
  useEffect(() => {
    if (paused || !inView || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI(v => (v + 1) % SCREENS.length), 3400);
    return () => clearInterval(t);
  }, [paused, inView]);
  const Screen = [Discover, Details, Rotate][i];
  return <div ref={wrapRef} className="ws-wrap" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
    <div className="phone ws-phone" aria-label={`WallSync app — ${SCREENS[i]} screen`}>
      <div key={i} className="ws-stage ws-anim"><Screen /></div>
      <div className="notch" />
    </div>
    <div className="ws-dots" role="tablist" aria-label="WallSync screens">
      {SCREENS.map((s, idx) =>
        <button key={s} role="tab" aria-selected={idx === i} className={idx === i ? 'on' : ''}
          onClick={() => setI(idx)}>{s}</button>)}
    </div>
  </div>;
});
