'use client';
/* Overlays — code-split via next/dynamic, loaded only when opened. */
import { useEffect, useRef, useState, useCallback } from 'react';
import { BASE, EMAIL, GH, LI, SECTIONS } from '../data/portfolio';

export function Palette({ close, go, toggleTheme, openTerminal }) {
  const [q, setQ] = useState(''); const [sel, setSel] = useState(0);
  const actions = [
    ...SECTIONS.map(([id,label]) => ({ label:'Go to ' + label, hint:'section', run:()=>go(id) })),
    { label:'Download résumé (PDF)', hint:'file', run:()=>{ close(); location.href = BASE + '/Shoaib-Ullah-Khan-Resume.pdf'; } },
    { label:'Copy email address', hint:EMAIL, run:()=>{ navigator.clipboard?.writeText(EMAIL); close(); } },
    { label:'Open GitHub', hint:'external', run:()=>{ close(); open(GH,'_blank'); } },
    { label:'Open LinkedIn', hint:'external', run:()=>{ close(); open(LI,'_blank'); } },
    { label:'Toggle light / dark theme', hint:'theme', run:()=>{ toggleTheme(); close(); } },
    { label:'Open terminal', hint:'easter egg', run:openTerminal },
  ];
  const filtered = actions.filter(a => a.label.toLowerCase().includes(q.toLowerCase()));
  useEffect(() => setSel(0), [q]);
  const key = e => { if (e.key==='ArrowDown'){e.preventDefault();setSel(s=>Math.min(s+1,filtered.length-1));}
    if (e.key==='ArrowUp'){e.preventDefault();setSel(s=>Math.max(s-1,0));}
    if (e.key==='Enter' && filtered[sel]) filtered[sel].run(); };
  return <div className="overlay" style={{placeItems:'start center'}} onClick={close}>
    <div className="palette" onClick={e=>e.stopPropagation()} role="dialog" aria-modal="true">
      <input autoFocus value={q} onChange={e=>setQ(e.target.value)} onKeyDown={key} placeholder="Jump to a section, download the résumé…" aria-label="Command palette" />
      <div>{filtered.map((a,i) => <button key={a.label} className={'item'+(i===sel?' sel':'')} onMouseEnter={()=>setSel(i)} onClick={a.run}>
        <span>{a.label}</span><span className="kbd">{a.hint}</span></button>)}
        {!filtered.length && <p className="item">Nothing matches — try “work” or “resume”.</p>}</div>
      <div className="foot-hint"><span>↑↓ navigate</span><span>↵ select</span><span>esc close</span></div>
    </div>
  </div>;
}

export function Terminal({ close, go }) {
  const [lines, setLines] = useState(['Welcome to shoaib@portfolio — type "help" to begin.']);
  const [cmd, setCmd] = useState(''); const bodyRef = useRef(null);
  useEffect(() => { bodyRef.current?.scrollTo(0, 99999); }, [lines]);
  const run = e => { e.preventDefault(); const c = cmd.trim().toLowerCase(); setCmd('');
    const out = { help:'whoami · skills · projects · photography · contact · hire --now · clear · exit',
      whoami:'Shoaib Ullah Khan — Full Stack MERN Developer, Nanded, India. 4 years shipping healthcare, mobility and media products.',
      skills:'React · React Native · Node.js · Express · MongoDB · Redux · Jest · Docker · CI/CD',
      projects:'WallSync · SimpleChime · Shahen apps · Ever Shop · Hit Radio — scroll to Selected work.',
      photography:'My other craft — opening the gallery…',
      contact:EMAIL + ' · ' + GH,
      'hire --now':'Excellent decision. Opening contact section…',
      sudo:'Nice try. This portfolio runs on charm, not root.' }[c];
    if (c === 'clear') return setLines([]);
    if (c === 'exit') return close();
    setLines(l => [...l, '➜ ~ ' + cmd, out || `command not found: ${c} — try "help"`]);
    if (c === 'hire --now') setTimeout(() => { close(); go('contact'); }, 900);
    if (c === 'projects') setTimeout(() => { close(); go('work'); }, 900);
    if (c === 'photography') setTimeout(() => { close(); go('photography'); }, 900); };
  return <div className="overlay" onClick={close}>
    <div className="terminal" onClick={e=>e.stopPropagation()} role="dialog" aria-modal="true">
      <div className="tbar"><span>shoaib@portfolio: ~</span><button onClick={close} aria-label="Close terminal" style={{color:'#ffffff'}}>✕</button></div>
      <div className="tbody" ref={bodyRef}>{lines.join('\n')}</div>
      <form className="tinput" onSubmit={run}><span>➜ ~</span>
        <input autoFocus value={cmd} onChange={e=>setCmd(e.target.value)} aria-label="Terminal command" placeholder="whoami" /></form>
    </div>
  </div>;
}

export function Lightbox({ photos, index, setIndex, close }) {
  const ph = photos[index];
  const [loadedSrc, setLoadedSrc] = useState(null);
  const loaded = loadedSrc === ph.src;
  const prev = useCallback(() => setIndex((index - 1 + photos.length) % photos.length), [index, photos.length, setIndex]);
  const next = useCallback(() => setIndex((index + 1) % photos.length), [index, photos.length, setIndex]);
  useEffect(() => {
    const onKey = e => { if (e.key === 'ArrowLeft') prev(); if (e.key === 'ArrowRight') next(); };
    addEventListener('keydown', onKey); return () => removeEventListener('keydown', onKey);
  }, [prev, next]);
  /* Warm the neighbours once this frame is in, so stepping through the
     gallery rarely waits on the network (and rarely sees the spinner). */
  useEffect(() => {
    if (!loaded || photos.length < 2) return;
    const warm = [photos[(index + 1) % photos.length], photos[(index - 1 + photos.length) % photos.length]]
      .map(p => { const im = new Image(); im.src = BASE + '/' + p.src; return im; });
    return () => warm.forEach(im => { im.src = ''; });
  }, [loaded, index, photos]);
  const ratio = ph.w && ph.h ? ph.w / ph.h : 4 / 3;
  const thumb = ph.src.replace('photography/', 'photography/thumbs/').replace(/\.jpg$/, '.webp');
  return <div className="overlay lightbox" onClick={close}>
    <figure className={'lightbox-fig' + (ratio < 0.85 ? ' is-tall' : '')} onClick={e=>e.stopPropagation()} role="dialog" aria-modal="true"
      aria-label={ph.title || 'Photograph by Shoaib Ullah Khan'}
      style={{ '--lb-ratio': ratio, '--lb-reserve': ratio < 0.85 ? '272px' : '196px' }}>
      <button className="close-x lightbox-close" onClick={close} aria-label="Close photo">✕</button>
      <div className={'lightbox-media ' + (loaded ? 'is-loaded' : 'is-loading')} style={{ aspectRatio: `${ph.w || 4} / ${ph.h || 3}` }}>
        <img className="lightbox-thumb" src={BASE+'/'+thumb} alt="" aria-hidden="true" />
        <img key={ph.src} className={'lightbox-img' + (loaded ? ' is-loaded' : '')}
          src={BASE+'/'+ph.src} alt={ph.title||'Photograph by Shoaib Ullah Khan'}
          width={ph.w} height={ph.h} decoding="async" fetchPriority="high"
          onLoad={() => setLoadedSrc(ph.src)} onError={() => setLoadedSrc(ph.src)} />
        {!loaded && <span className="lightbox-loader" role="status" aria-label="Loading photo" />}
      </div>

      <figcaption>
        <div><b>{ph.title || ('Frame ' + String(index+1).padStart(2,'0'))}</b>
          {ph.caption && <p>{ph.caption}</p>}{ph.meta && <span className="mono">{ph.meta}</span>}</div>
        <div className="lightbox-nav">
          <button onClick={prev} aria-label="Previous photo">←</button>
          <span className="mono">{index+1} / {photos.length}</span>
          <button onClick={next} aria-label="Next photo">→</button>
        </div>
      </figcaption>
    </figure>
  </div>;
}

/* Case study with Problem / Process / Solution / Results tabs. */
export function CaseStudy({ project: p, close }) {
  const tabs = [
    ['Problem', p.cs.problem],
    ['Process', p.cs.build],
    ['Solution', p.cs.arch + '\n\n' + p.cs.decisions],
    ['Results', p.cs.results],
  ];
  const [tab, setTab] = useState(0);
  return <div className="overlay" onClick={close}>
    <div className="modal" onClick={e=>e.stopPropagation()} role="dialog" aria-modal="true"
      aria-label={p.title + p.em + ' case study'}>
      <button className="close-x" onClick={close} aria-label="Close case study">✕</button>
      <p className="no mono" style={{color:'var(--accent)',fontSize:12,letterSpacing:'.3em',textTransform:'uppercase'}}>{p.no} · {p.cat}</p>
      <h3>{p.title}<em>{p.em}</em></h3>
      <p style={{color:'var(--muted)',marginTop:8}}>{p.sub}</p>
      <div className="tags">{p.tags.map(t=><span className="tag" key={t}>{t}</span>)}</div>
      <div className="cs-tabs" role="tablist" aria-label="Case study sections">
        {tabs.map(([label], i) =>
          <button key={label} role="tab" aria-selected={tab === i}
            className={'cs-tab' + (tab === i ? ' on' : '')} onClick={() => setTab(i)}>
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>{label}
          </button>)}
      </div>
      
        <div key={tab} className="sec cs-body cs-anim">
          <h5>{tabs[tab][0]}</h5>
          {tabs[tab][1].split('\n\n').map((para, i) => <p key={i} style={i ? {marginTop:14} : undefined}>{para}</p>)}
        </div>
      
      <div className="cs-foot">
        <button className="link-btn plain" style={{marginLeft:0}} disabled={tab === 0}
          onClick={() => setTab(t => Math.max(0, t - 1))}>← Previous</button>
        {tab < tabs.length - 1
          ? <button className="link-btn" onClick={() => setTab(t => t + 1)}>{tabs[tab + 1][0]} →</button>
          : p.link && <a className="link-btn" href={p.link} target="_blank" rel="noreferrer">View on GitHub ↗</a>}
      </div>
    </div>
  </div>;
}
