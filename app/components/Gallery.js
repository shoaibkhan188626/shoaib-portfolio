'use client';
/* Photography island: mood filters + progressive rendering.
   Only the first PAGE frames mount initially; more load as the sentinel
   approaches (or via the button). Lightbox still navigates the full
   filtered set and loads the full-size original on open. */
import { memo, useEffect, useMemo, useRef, useState } from 'react';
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

export default function Gallery() {
  const [mood, setMood] = useState('All');
  const [visible, setVisible] = useState(PAGE);
  const [photo, setPhoto] = useState(null);
  const sentinelRef = useRef(null);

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
    <div className="mood-filters reveal" role="tablist" aria-label="Filter photographs by mood">
      {MOODS.map(m => <button key={m} role="tab" aria-selected={mood === m}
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
