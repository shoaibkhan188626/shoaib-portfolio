'use client';
/* Selected-work island: project cards + tabbed case-study overlay.
   The section heading around it is server-rendered in app/page.js. */
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { BASE, PROJECTS } from '../data/portfolio';
import { Tilt, MorphArrow } from './ui';
import WallSyncPhone from './WallSyncPhone';

const CaseStudy = dynamic(() => import('./overlays').then(m => m.CaseStudy), { ssr: false });

export default function Work() {
  const [modal, setModal] = useState(null);

  useEffect(() => {
    if (!modal) return;
    const onKey = e => { if (e.key === 'Escape') setModal(null); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [modal]);

  return <>
    {PROJECTS.map(p => <article className="project" key={p.id}>
      <div className="reveal">
        <p className="no">{p.no} · {p.cat}</p>
        <h3>{p.title}<em>{p.em}</em></h3>
        <p className="sub">{p.sub}</p>
        <p className="desc">{p.desc}</p>
        <div className="tags">{p.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div>
        {p.stats && <p className="play-stats">{p.stats}</p>}
        <button className="link-btn" onClick={() => setModal(p)}>Read the case study <MorphArrow dir="e" /></button>
        {p.link && <a className="link-btn plain" href={p.link} target="_blank" rel="noreferrer">View on GitHub <MorphArrow /></a>}
        {p.play && <a className="link-btn plain" href={p.play} target="_blank" rel="noreferrer">View on Google Play <MorphArrow /></a>}
        {p.site && <a className="link-btn plain" href={p.site} target="_blank" rel="noreferrer">Visit live product <MorphArrow /></a>}
      </div>
      <Tilt className={'visual reveal ' + p.cls}>
        <div className="art">{p.phone ? <WallSyncPhone /> : p.shots
          ? <div className="shots">{p.shots.map((src, i) =>
              <img key={src} src={BASE + src} alt={p.shotAlt + ' — screenshot ' + (i + 1)}
                loading="lazy" decoding="async" />)}</div>
          : <span className="big">{p.glyph}</span>}</div>
      </Tilt>
    </article>)}
    {modal && <CaseStudy key={modal.id} project={modal} close={() => setModal(null)} />}
  </>;
}
