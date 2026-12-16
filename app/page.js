'use client';
/* Page composition. Content: app/data/portfolio.js ·
   UI primitives/overlays: app/components/ui.js ·
   WallSync mockup: app/components/WallSyncPhone.js ·
   Live GitHub: app/components/GitHubLive.js */
import { memo, useEffect, useMemo, useRef, useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { BASE, EMAIL, GH, LI, PROJECTS, METRICS, SECTIONS, PHOTOS } from './data/portfolio';
import { Clock, RoleLine, ProgressBar, Counter, Magnetic, Tilt, HeroCanvas, Cursor, Constellation,
  ContactForm } from './components/ui';
/* Overlays load on first open only — not in the initial bundle. */
const Palette = dynamic(() => import('./components/overlays').then(m => m.Palette), { ssr:false });
const Terminal = dynamic(() => import('./components/overlays').then(m => m.Terminal), { ssr:false });
const Lightbox = dynamic(() => import('./components/overlays').then(m => m.Lightbox), { ssr:false });
const CaseStudy = dynamic(() => import('./components/overlays').then(m => m.CaseStudy), { ssr:false });
import WallSyncPhone from './components/WallSyncPhone';
import GitHubCards from './components/GitHubLive';

export default function Page() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState('dark');
  const [modal, setModal] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [palette, setPalette] = useState(false);
  const [terminal, setTerminal] = useState(false);
  const [active, setActive] = useState('top');
  const [copied, setCopied] = useState(false);
  const [mood, setMood] = useState('All');
  const MOODS = ['All', 'Golden hour', 'Monochrome', 'Street', 'Flora'];
  const shownPhotos = useMemo(() => mood === 'All' ? PHOTOS : PHOTOS.filter(ph => (ph.moods || []).includes(mood)), [mood]);

  useEffect(() => { setTheme(document.documentElement.dataset.theme || 'dark');
    const t = setTimeout(() => setLoading(false), 1250); return () => clearTimeout(t); }, []);

  useEffect(() => {
    if (loading) return;
    const els = document.querySelectorAll('.reveal:not(.in)');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(el => el.classList.add('in')); return; }
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -12% 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [loading, mood]);

  const go = useCallback(id => { setPalette(false);
    const el = document.getElementById(id); if (!el) return;
    el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
    }, { rootMargin: '-40% 0px -55% 0px' });
    for (const [id] of SECTIONS) { const el = document.getElementById(id); if (el) io.observe(el); }
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    let typed = '';
    const onKey = e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPalette(p => !p); return; }
      if (e.key === 'Escape') { setPalette(false); setModal(null); setTerminal(false); setPhoto(null); return; }
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      typed = (typed + e.key.toLowerCase()).slice(-6);
      if (typed === 'shoaib') { setTerminal(true); typed=''; }
    };
    addEventListener('keydown', onKey); return () => removeEventListener('keydown', onKey);
  }, []);

  const toggleTheme = () => { const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next); document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch(e){} };


  const contrib = useRef(Array.from({length:26*7},(_,i)=>{ const x=Math.sin(i*12.9898)*43758.5453; const r=x-Math.floor(x);
    return r<.34?0:r<.55?1:r<.74?2:r<.9?3:4; })).current;

  return <>
    <Cursor />
    {loading && <div className="preloader" aria-hidden="true">
      <div className="name">{'Shoaib Ullah Khan'.split('').map((c,i)=>
        <span key={i} style={{animationDelay:(.05*i)+'s'}}>{c===' '?'\u00A0':c}</span>)}</div>
      <div className="bar"><i /></div>
      <div className="sub">Full Stack \u00b7 MERN \u00b7 React</div>
    </div>}

    <ProgressBar />
    <nav><div className="wrap nav-in">
      <a className="logo" href="#top" onClick={e=>{e.preventDefault();go('top');}}><span className="mark">S</span><span>Shoaib Ullah Khan<small>Full Stack · MERN</small></span></a>
      <div className="nav-links">{SECTIONS.slice(1,7).map(([id,label]) =>
        <a key={id} href={'#'+id} onClick={e=>{e.preventDefault();go(id);}}>{label}</a>)}</div>
      <div className="nav-actions">
        <span className="pill"><span className="dot" />Open to work · Immediate</span>
        <button className="icon-btn" onClick={()=>setPalette(true)} aria-label="Open command palette"><span className="kbd">Ctrl K</span></button>
        <button className="icon-btn" onClick={toggleTheme} aria-label={theme==='dark'?'Switch to light theme':'Switch to dark theme'} aria-pressed={theme==='light'}>{theme==='dark'?'☀':'☾'}</button>
      </div>
    </div></nav>

    <div className="dots">{SECTIONS.map(([id,label]) =>
      <button key={id} className={active===id?'active':''} onClick={()=>go(id)} aria-label={label}><span>{label}</span></button>)}</div>

    <header className={"hero"+(loading?"":" ready")} id="top">
      <HeroCanvas /><div className="hero-glow" />
      <div className="wrap" style={{width:'100%'}}>
        <div className="hero-grid">
          <div>
            <p className="eyebrow hero-anim" style={{animationDelay:".1s"}}>Nanded, India · Remote worldwide</p>
            <h1>
              <span className="line"><span className="hero-line" style={{animationDelay:".2s"}}>SHOAIB</span></span>
              <span className="line"><span className="hero-line" style={{animationDelay:".33s"}}><em>Ullah Khan</em></span></span>
            </h1>
            <RoleLine />
            <p className="intro">Four years turning ambitious ideas into production software — healthcare platforms, mobility apps and commerce systems serving <b>20,000 users</b> at <b>99.9% uptime</b>. React is my home ground; Node.js is where I make it scale.</p>
            <div className="cta-row">
              <Magnetic className="btn primary" onClick={()=>go('work')}>Explore my work ↓</Magnetic>
              <Magnetic className="btn ghost" href={BASE+'/Shoaib-Ullah-Khan-Resume.pdf'} download>Download résumé · PDF</Magnetic>
            </div>
            <div className="hero-meta">
              <span>Based · <b>Nanded, Maharashtra</b></span>
              <span>Open to · <b>Remote worldwide + relocation</b></span>
              <span>Availability · <b>Immediate joiner</b></span>
            </div>
          </div>
          <div className="portrait-wrap hero-anim" style={{animationDelay:".5s"}}>
            <div className="portrait-ring" />
            <div className="portrait"><img src={BASE+'/shoaib-portrait.webp'} fetchPriority="high" decoding="async" alt="Shoaib Ullah Khan in a suit and tie" /></div>
            <div className="chip c1 float"><b>~4 years</b><span>Shipping products</span></div>
            <div className="chip c2 float"><b>20,000</b><span>Users served</span></div>
          </div>
        </div>
        <div className="avail">
          <span><b>Open to remote worldwide</b> · IST (UTC+5:30), flexible overlap across time zones</span>
          <Clock className="clock" />
          <span><b>Immediate joiner</b> · relocation open · Nanded, India</span>
        </div>
      </div>
    </header>

    <section id="impact"><div className="wrap">
      <p className="eyebrow reveal">01 · Impact</p>
      <h2 className="title reveal">Impact,<br/>in <em>numbers</em></h2>
      <p className="lede reveal">Not vanity metrics — outcomes from production systems real people depend on every day.</p>
      <div className="metrics">{METRICS.map((m,i)=><Counter key={i} m={m} />)}</div>
    </div></section>

    <section id="work"><div className="wrap">
      <p className="eyebrow reveal">02 · Selected work</p>
      <h2 className="title reveal">Selected<br/><em>work</em></h2>
      <p className="lede reveal">Healthcare, mobility, commerce, media — and one passion project I build for the love of it.</p>
      {PROJECTS.map(p => <article className="project" key={p.id}>
        <div className="reveal">
          <p className="no">{p.no} · {p.cat}</p>
          <h3>{p.title}<em>{p.em}</em></h3>
          <p className="sub">{p.sub}</p>
          <p className="desc">{p.desc}</p>
          <div className="tags">{p.tags.map(t=><span className="tag" key={t}>{t}</span>)}</div>
          <button className="link-btn" onClick={()=>setModal(p)}>Read the case study →</button>
          {p.link && <a className="link-btn plain" href={p.link} target="_blank" rel="noreferrer">View on GitHub ↗</a>}
        </div>
        <Tilt className={'visual reveal '+p.cls}>
          <div className="art">{p.phone ? <WallSyncPhone/> : <span className="big">{p.glyph}</span>}</div>
        </Tilt>
      </article>)}
    </div></section>

    <section id="github"><div className="wrap">
      <p className="eyebrow reveal">03 · GitHub</p>
      <h2 className="title reveal">GitHub,<br/>in the <em>open</em></h2>
      <p className="lede reveal">Public work, public receipts — the contribution graph and the repositories I've touched most recently.</p>
      <GitHubCards contrib={contrib} />
      <div className="proof reveal">
        <div><h4>Proof, <em>not praise.</em></h4>
          <p className="muted" style={{color:'var(--muted)',lineHeight:1.75,marginTop:14,fontWeight:340}}>I don't publish testimonials I can't point you to. Verify the work directly instead — the code, the profile and the résumé are all one click away. References available on request.</p></div>
        <div className="links">
          <a href={GH} target="_blank" rel="noreferrer">GitHub — code &amp; activity ↗</a>
          <a href={LI} target="_blank" rel="noreferrer">LinkedIn — roles &amp; history ↗</a>
          <a href={BASE+'/Shoaib-Ullah-Khan-Resume.pdf'} download>Résumé — PDF download ↓</a>
        </div>
      </div>
    </div></section>

    <section id="experience"><div className="wrap">
      <p className="eyebrow reveal">04 · Experience</p>
      <h2 className="title reveal">The<br/><em>journey</em></h2>
      <p className="lede reveal">From first storefront to full-stack ownership — four years, three teams, one standard: ship it properly.</p>
      <div className="timeline">
        <div className="job reveal"><p className="when">Apr 2025 — May 2025 · Remote</p>
          <h4>Full Stack Developer <span>· Falkondata</span></h4><p className="where">Falkon Data Solutions</p>
          <p>Built on <b>SimpleChime</b>, a healthcare CRM and appointment platform — full-stack features across React interfaces and Node.js APIs in a domain where uptime and accuracy are non-negotiable.</p></div>
        <div className="job reveal"><p className="when">Nov 2022 — Feb 2025 · Hyderabad</p>
          <h4>Full Stack (MERN) Developer <span>· Intware Technology</span></h4><p className="where">Mobility products — Shahen</p>
          <p>The deep end: <b>React Native rider and Captain/driver apps</b> plus the MERN services behind them. Scaled platforms from <b>10,000 to 20,000 users</b>, handled <b>10,000+ daily API requests</b>, held <b>99.9% uptime</b> and cut API response times by up to <b>50%</b>.</p></div>
        <div className="job reveal"><p className="when">Sep 2021 — Nov 2022 · Nanded</p>
          <h4>Front End Developer <span>· Tekisky Pvt. Ltd.</span></h4><p className="where">E-commerce — Ever Shop</p>
          <p>Started in the browser and fell for it — crafting the <b>Ever Shop</b> e-commerce experience and learning that great front ends are equal parts engineering and empathy.</p></div>
      </div>
    </div></section>

    <section id="craft"><div className="wrap">
      <p className="eyebrow reveal">05 · Craft</p>
      <h2 className="title reveal">The<br/><em>craft</em></h2>
      <p className="lede reveal">A focused toolkit, honed in production — every tool here has shipped real features to real users.</p>
      <Constellation />
      <div className="craft-grid">
        {[['i.','Front End',['React','JavaScript','Redux','Tailwind CSS','Material UI','Bootstrap']],
          ['ii.','Mobile',['React Native','Redux','REST integration','JWT / OAuth flows']],
          ['iii.','Back End',['Node.js','Express.js','REST APIs','MongoDB','SQL','Microservices']],
          ['iv.','Delivery',['Docker','Jenkins · CI/CD','Git / GitHub','Jest testing','Agile / Scrum']]].map(([rn,h,items]) =>
          <div className="craft reveal" key={h}><span className="rn">{rn}</span><h4>{h}</h4>
            <ul>{items.map(i=><li key={i}>{i}</li>)}</ul></div>)}
      </div>
    </div></section>

    <section id="about"><div className="wrap">
      <p className="eyebrow reveal">06 · About</p>
      <h2 className="title reveal">Beyond the<br/><em>code</em></h2>
      <p className="quote reveal">“I don't just build features — I build the <em>feeling</em> that a product was made by someone who cared.”</p>
      <div className="about-cols">
        <p className="reveal">I'm a <b>perfectionist by temperament</b> and a pragmatist by experience. Four years across healthcare, mobility and commerce taught me that elegance and engineering aren't rivals — the cleanest interface usually sits on the cleanest architecture.</p>
        <p className="reveal">Today I build <b>WallSync</b> end-to-end as my own product, and I'm looking for a team where that same ownership — design sensibility, API depth, testing discipline, CI/CD rigour — compounds into something users love.</p>
      </div>
      <div className="edu reveal"><span className="mono" style={{fontSize:12,letterSpacing:'.2em'}}>2016 — 2019 · FIRST CLASS</span>
        <b>Bachelor of Computer Applications</b><span>Sabarmati University</span></div>
    </div></section>


    <section id="photography"><div className="wrap">
      <p className="eyebrow reveal">07 · Photography</p>
      <h2 className="title reveal">Through<br/>my <em>lens</em></h2>
      <p className="lede reveal">Photography is my other craft — the same obsession with light, composition and detail that shapes my interfaces, pointed at the real world. I shoot, I edit in Lightroom, and I chase the frames most people walk past. These are my own captures; click any frame to see it full-screen.</p>
      <div className="mood-filters reveal" role="tablist" aria-label="Filter photographs by mood">
        {MOODS.map(m => <button key={m} role="tab" aria-selected={mood === m}
          className={'mood-btn' + (mood === m ? ' on' : '')} onClick={() => setMood(m)}>
          {m}<span>{m === 'All' ? PHOTOS.length : PHOTOS.filter(ph => (ph.moods || []).includes(m)).length}</span>
        </button>)}
      </div>
      <div className="gallery" key={mood}>
        {shownPhotos.map((ph,i) => <Frame key={ph.src} ph={ph} i={i} onOpen={setPhoto} />)}
      </div>
    </div></section>

    <section id="contact"><div className="wrap">
      <p className="eyebrow reveal">08 · Contact</p>
      <div className="contact-grid">
        <div>
          <h2 className="title reveal">Let's build<br/>something <em>beautiful.</em></h2>
          <p className="lede reveal">Open to remote roles worldwide and relocation. Immediate joiner — my next commit could be for your team.</p>
          <div className="cta-row reveal">
            <Magnetic className="btn primary" href={'mailto:'+EMAIL+'?subject='+encodeURIComponent('Opportunity for Shoaib Ullah Khan')}>Start a conversation</Magnetic>
            <Magnetic className="btn ghost" href={BASE+'/Shoaib-Ullah-Khan-Resume.pdf'} download>Download résumé · PDF</Magnetic>
          </div>
          <div className="email-row reveal"><span className="addr">{EMAIL}</span>
            <button className="link-btn plain" style={{marginLeft:0}} onClick={()=>{navigator.clipboard?.writeText(EMAIL);setCopied(true);setTimeout(()=>setCopied(false),1800);}}>{copied?'Copied ✓':'Copy'}</button></div>
        </div>
        <ContactForm />
      </div>
    </div></section>

    <footer><div className="wrap foot">
      <span>© {new Date().getFullYear()} Shoaib Ullah Khan · Nanded, Maharashtra, India</span>
      <span>Psst — type <b className="mono">shoaib</b> anywhere, or press <span className="kbd">Ctrl K</span></span>
      <span style={{display:'flex',gap:24}}>
        <a href={GH} target="_blank" rel="noreferrer">GitHub</a>
        <a href={LI} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="#top" onClick={e=>{e.preventDefault();go('top');}}>Back to top ↑</a>
      </span>
    </div></footer>

    {modal && <CaseStudy key={modal.id} project={modal} close={()=>setModal(null)} />}

    {photo !== null && shownPhotos[photo] && <Lightbox photos={shownPhotos} index={photo} setIndex={setPhoto} close={()=>setPhoto(null)} />}
    {palette && <Palette close={()=>setPalette(false)} go={go} toggleTheme={toggleTheme}
      openTerminal={()=>{setPalette(false);setTerminal(true);}} />}
    {terminal && <Terminal close={()=>setTerminal(false)} go={go} />}
  </>;
}


const Frame = memo(function Frame({ ph, i, onOpen }) {
  const thumb = ph.src.replace('photography/', 'photography/thumbs/').replace(/\.jpg$/, '.webp');
  return <button className={'frame f'+(i%6)} onClick={()=>onOpen(i)} aria-label={'Open photo: '+(ph.title||('Frame '+(i+1)))}>
    <img src={BASE+'/'+thumb} alt={ph.title||('Photograph by Shoaib Ullah Khan')} loading="lazy" decoding="async" fetchPriority="low" />
    <span className="frame-cap"><b>{ph.title||('Frame '+String(i+1).padStart(2,'0'))}</b>{ph.meta && <span>{ph.meta}</span>}</span>
  </button>;
});
