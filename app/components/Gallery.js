'use client';
/* Photography island: mood filters + progressive rendering.
   Only the first PAGE frames mount initially; more load as the sentinel
   approaches (or via the button). Lightbox still navigates the full
   filtered set and loads the full-size original on open. */
import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { BASE, PHOTOS } from '../data/portfolio';

const Lightbox = dynamic(() => import('./overlays').then(m => m.Lightbox), { ssr: false });

const MOODS = ['All', 'Golden hour', 'Monochrome', 'Street', 'Flora'];
const PAGE = 12;

const Frame = memo(function Frame({ ph, i, onOpen }) {
  const thumb = ph.src.replace('photography/', 'photography/thumbs/').replace(/\.jpg$/, '.webp');
  return <button className={'frame f' + (i % 6)} onClick={() => onOpen(i)}
    style={{ '--i': Math.min(i, 11) }}
    aria-label={'Open photo: ' + (ph.title || ('Frame ' + (i + 1)))}>
    <img src={BASE + '/' + thumb} alt={ph.title || 'Photograph by Shoaib Ullah Khan'}
      loading="lazy" decoding="async" fetchPriority="low" />
    <span className="frame-cap">
      <b>{ph.title || ('Frame ' + String(i + 1).padStart(2, '0'))}</b>
      {ph.meta && <span>{ph.meta}</span>}
    </span>
  </button>;
});

/* Before/after drag: one frame, flat desaturated rendering vs the
   finished edit (same photo — the "before" is a CSS-filtered flat
   version, labelled as such, not claimed as the camera RAW).
   Pointer + touch drag via pointer capture, keyboard via slider role,
   clip-path only so nothing reflows. */
const BA_PHOTO = PHOTOS.find(ph => ph.src === 'photography/03.jpg') || PHOTOS[0];
function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef(null), dragging = useRef(false);
  const setFromX = clientX => {
    const r = ref.current.getBoundingClientRect();
    setPos(Math.max(2, Math.min(98, (clientX - r.left) / r.width * 100)));
  };
  const onKey = e => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === 'ArrowLeft') { setPos(p => Math.max(2, p - step)); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { setPos(p => Math.min(98, p + step)); e.preventDefault(); }
    else if (e.key === 'Home') { setPos(2); e.preventDefault(); }
    else if (e.key === 'End') { setPos(98); e.preventDefault(); }
  };
  const src = BASE + '/' + BA_PHOTO.src;
  return <figure className="ba reveal">
    <div className="ba-frame" ref={ref} tabIndex={0} role="slider"
      aria-label={'Before and after comparison: ' + BA_PHOTO.title +
        '. Use left and right arrow keys to move the divider.'}
      aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pos)}
      aria-valuetext={Math.round(pos) + '% before'}
      onKeyDown={onKey}
      onPointerDown={e => { dragging.current = true;
        e.currentTarget.setPointerCapture(e.pointerId); setFromX(e.clientX); }}
      onPointerMove={e => { if (dragging.current) setFromX(e.clientX); }}
      onPointerUp={() => { dragging.current = false; }}
      onPointerCancel={() => { dragging.current = false; }}>
      <img className="ba-after" src={src} loading="lazy" decoding="async"
        alt={BA_PHOTO.title + ' — finished edit'} draggable={false} />
      <img className="ba-before" src={src} loading="lazy" decoding="async"
        alt="" aria-hidden="true" draggable={false}
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
      <span className="ba-tag ba-tag-before" aria-hidden="true">Before · flat</span>
      <span className="ba-tag ba-tag-after" aria-hidden="true">After · edit</span>
      <span className="ba-divider" aria-hidden="true" style={{ left: pos + '%' }}>
        <span className="ba-handle">‹ ›</span>
      </span>
    </div>
    <figcaption>Drag the divider — <b>{BA_PHOTO.title}</b>: a flat,
      desaturated rendering of the frame against the finished Lightroom
      edit. Same capture, two decisions.</figcaption>
  </figure>;
}

export default function Gallery() {
  const [mood, setMood] = useState('All');
  const [visible, setVisible] = useState(PAGE);
  const [photo, setPhoto] = useState(null);
  const sentinelRef = useRef(null);
  const filtersRef = useRef(null), pillRef = useRef(null);
  const btnRefs = useRef({}), prevRect = useRef(null);
  const [pillReady, setPillReady] = useState(false);

  const shownPhotos = useMemo(
    () => mood === 'All' ? PHOTOS : PHOTOS.filter(ph => (ph.moods || []).includes(mood)),
    [mood]);
  const counts = useMemo(() => {
    const c = { All: PHOTOS.length };
    for (const m of MOODS.slice(1)) c[m] = PHOTOS.filter(ph => (ph.moods || []).includes(m)).length;
    return c;
  }, []);

  const pickMood = m => { setMood(m); setVisible(PAGE); setPhoto(null); };
  const hasMore = visible < shownPhotos.length;

  /* Tab pill glide: one accent pill lives behind the filter buttons and
     travels to the active tab. The front edge arrives first and the
     back edge catches up (mid-flight stretch via scaleX, transform
     only). Until JS measures, the active button keeps its own accent
     background, so no-JS looks exactly as before. */
  useLayoutEffect(() => {
    const box = filtersRef.current, pill = pillRef.current, btn = btnRefs.current[mood];
    if (!box || !pill || !btn) return;
    const place = animate => {
      const r = { x: btn.offsetLeft, y: btn.offsetTop, w: btn.offsetWidth, h: btn.offsetHeight };
      const prev = prevRect.current;
      pill.style.width = r.w + 'px'; pill.style.height = r.h + 'px';
      pill.style.transform = `translate(${r.x}px,${r.y}px)`;
      prevRect.current = r;
      if (!animate || !prev || (prev.x === r.x && prev.y === r.y && prev.w === r.w)) return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const dx = prev.x - r.x, s0 = prev.w / r.w;
      const stretch = 1 + Math.min(.6, Math.abs(dx) / r.w * .55);
      /* Moving right: right (front) edge lands first, left catches up.
         Moving left: left edge lands first, right catches up. */
      const midY = prev.y + (r.y - prev.y) * .55; // wrapped rows glide down too
      const mid = dx < 0
        ? { transform: `translate(${r.x + r.w - r.w * stretch}px,${midY}px) scaleX(${stretch})` }
        : { transform: `translate(${r.x}px,${midY}px) scaleX(${stretch})` };
      pill.animate([
        { transform: `translate(${prev.x}px,${prev.y}px) scaleX(${s0})`, transformOrigin: 'left center' },
        { ...mid, transformOrigin: 'left center', offset: .55 },
        { transform: `translate(${r.x}px,${r.y}px) scaleX(1)`, transformOrigin: 'left center' },
      ], { duration: 420, easing: 'cubic-bezier(.22,.9,.26,1)' });
    };
    place(true);
    setPillReady(true);
    const onResize = () => place(false);
    addEventListener('resize', onResize);
    return () => removeEventListener('resize', onResize);
  }, [mood]);

  /* Grow the grid as the reader approaches the end of what's mounted. */
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setVisible(v => v + PAGE);
    }, { rootMargin: '600px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, mood]);

  useEffect(() => {
    if (photo === null) return;
    const onKey = e => { if (e.key === 'Escape') setPhoto(null); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [photo]);

  return <>
    <BeforeAfter />
    <div className={'mood-filters reveal' + (pillReady ? ' pill-ready' : '')} ref={filtersRef}
      role="tablist" aria-label="Filter photographs by mood">
      <span className="mood-pill" ref={pillRef} aria-hidden="true" />
      {MOODS.map(m => <button key={m} role="tab" aria-selected={mood === m}
        ref={el => { btnRefs.current[m] = el; }}
        className={'mood-btn' + (mood === m ? ' on' : '')} onClick={() => pickMood(m)}>
        {m}<span>{counts[m]}</span>
      </button>)}
    </div>
    <div className="gallery" key={mood}>
      {shownPhotos.slice(0, visible).map((ph, i) =>
        <Frame key={ph.src} ph={ph} i={i} onOpen={setPhoto} />)}
    </div>
    {hasMore && <div className="gallery-more" ref={sentinelRef}>
      <button className="link-btn" onClick={() => setVisible(v => v + PAGE)}>
        Show more frames ({shownPhotos.length - visible} remaining) ↓
      </button>
    </div>}
    {photo !== null && shownPhotos[photo] &&
      <Lightbox photos={shownPhotos} index={photo} setIndex={setPhoto} close={() => setPhoto(null)} />}
  </>;
}
