'use client';
/* Page composition. Content: app/data/portfolio.js ·
   UI primitives/overlays: app/components/ui.js ·
   WallSync mockup: app/components/WallSyncPhone.js ·
   Live GitHub: app/components/GitHubLive.js */
import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { BASE, EMAIL, GH, LI, PROJECTS, METRICS, SECTIONS, PHOTOS } from './data/portfolio';
import { useClock, Counter, Magnetic, Tilt, HeroCanvas, Cursor, Constellation,
  ContactForm, Palette, Terminal, Lightbox } from './components/ui';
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
  const shownPhotos = mood === 'All' ? PHOTOS : PHOTOS.filter(ph => (ph.moods || []).includes(mood));
  const clock = useClock();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness:120, damping:26, mass:.4 });
  const lenisRef = useRef(null);

  useEffect(() => { setTheme(document.documentElement.dataset.theme || 'dark');
    const t = setTimeout(() => setLoading(false), 1750); return () => clearTimeout(t); }, []);

  useEffect(() => {
    const lenis = new Lenis({ duration:1.15, smoothWheel:!matchMedia('(prefers-reduced-motion: reduce)').matches });
    lenisRef.current = lenis;
    const raf = time => { lenis.raf(time); requestAnimationFrame(raf); };
    const id = requestAnimationFrame(raf);
    gsap.registerPlugin(ScrollTrigger);
    lenis.on('scroll', ScrollTrigger.update);
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal').forEach(el => {
        gsap.fromTo(el, { y:56, opacity:0 }, { y:0, opacity:1, duration:1.05, ease:'power3.out',
          scrollTrigger:{ trigger:el, start:'top 86%' } });
      });
      gsap.utils.toArray('.parallax').forEach(el => {
        gsap.to(el, { yPercent:-12, ease:'none', scrollTrigger:{ trigger:el, start:'top bottom', end:'bottom top', scrub:true } });
      });
    });
    return () => { cancelAnimationFrame(id); ctx.revert(); lenis.destroy(); };
  }, [loading]);

  const go = useCallback(id => { setPalette(false);
    const el = document.getElementById(id); if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { offset:-64 }); else el.scrollIntoView({ behavior:'smooth' });
  }, []);

  useEffect(() => {
    const onScroll = () => { let cur='top';
      for (const [id] of SECTIONS) { const el=document.getElementById(id); if (el && el.getBoundingClientRect().top <= innerHeight*.42) cur=id; }
      setActive(cur); };
    addEventListener('scroll', onScroll, { passive:true }); onScroll();
    return () => removeEventListener('scroll', onScroll);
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

  const roles = ['Full Stack MERN Developer','React · React Native · Node.js','crafting delightful interfaces','shipping like a founder'];
  const [role, setRole] = useState('');
  useEffect(() => { let ri=0, ci=0, del=false, timer;
    const step = () => { const word = roles[ri];
      if (!del) { ci++; setRole(word.slice(0,ci)); if (ci===word.length){ del=true; timer=setTimeout(step,1900); return; } timer=setTimeout(step,52); }
      else { ci--; setRole(word.slice(0,ci)); if (ci===0){ del=false; ri=(ri+1)%roles.length; timer=setTimeout(step,320); return; } timer=setTimeout(step,26); } };
    timer = setTimeout(step, 2100); return () => clearTimeout(timer);
  }, []);

  const contrib = useRef(Array.from({length:26*7},(_,i)=>{ const x=Math.sin(i*12.9898)*43758.5453; const r=x-Math.floor(x);
    return r<.34?0:r<.55?1:r<.74?2:r<.9?3:4; })).current;

  return <>
    <Cursor />
    <AnimatePresence>{loading && <motion.div className="preloader" exit={{ y:'-100%' }} transition={{ duration:.85, ease:[.76,0,.24,1] }}>
      <div className="name">{'Shoaib Ullah Khan'.split('').map((c,i)=>
        <motion.span key={i} initial={{y:'110%',opacity:0}} animate={{y:0,opacity:1}} transition={{delay:.06*i,duration:.7,ease:[.2,.8,.2,1]}}>{c===' '?'\u00A0':c}</motion.span>)}</div>
      <div className="bar"><motion.i initial={{scaleX:0}} animate={{scaleX:1}} transition={{duration:1.45,ease:'easeInOut'}} /></div>
      <div className="sub">Full Stack · MERN · React</div>
    </motion.div>}</AnimatePresence>

    <motion.div className="progress" style={{ scaleX: progress }} />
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

    <header className="hero" id="top">
      <HeroCanvas /><div className="hero-glow" />
      <div className="wrap" style={{width:'100%'}}>
        <div className="hero-grid">
          <div>
            <motion.p className="eyebrow" initial={{opacity:0,y:18}} animate={{opacity:loading?0:1,y:loading?18:0}} transition={{delay:.15}}>Nanded, India · Remote worldwide</motion.p>
            <h1>
              <span className="line"><motion.span initial={{y:'108%'}} animate={{y:loading?'108%':0}} transition={{delay:.25,duration:.95,ease:[.2,.8,.2,1]}}>SHOAIB</motion.span></span>
              <span className="line"><motion.span initial={{y:'108%'}} animate={{y:loading?'108%':0}} transition={{delay:.38,duration:.95,ease:[.2,.8,.2,1]}}><em>Ullah Khan</em></motion.span></span>
            </h1>
            <div className="role-line">{role}<span className="caret" /></div>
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
          <motion.div className="portrait-wrap" initial={{opacity:0,y:44}} animate={{opacity:loading?0:1,y:loading?44:0}} transition={{delay:.55,duration:1,ease:[.2,.8,.2,1]}}>
            <div className="portrait-ring" />
            <div className="portrait"><img src={BASE+'/shoaib-portrait.png'} alt="Shoaib Ullah Khan in a suit and tie" /></div>
            <motion.div className="chip c1" animate={{y:[0,-9,0]}} transition={{duration:4.6,repeat:Infinity,ease:'easeInOut'}}><b>~4 years</b><span>Shipping products</span></motion.div>
            <motion.div className="chip c2" animate={{y:[0,9,0]}} transition={{duration:5.2,repeat:Infinity,ease:'easeInOut'}}><b>20,000</b><span>Users served</span></motion.div>
          </motion.div>
        </div>
        <div className="avail">
          <span><b>Open to remote worldwide</b> · IST (UTC+5:30), flexible overlap across time zones</span>
          <span className="clock">{clock} IST</span>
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
          <div className="art parallax">{p.phone ? <WallSyncPhone/> : <span className="big">{p.glyph}</span>}</div>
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
        {shownPhotos.map((ph,i) => <button key={ph.src} className={'frame f'+(i%6)} onClick={()=>setPhoto(i)} aria-label={'Open photo: '+(ph.title||('Frame '+(i+1)))}>
          <img src={BASE+'/'+ph.src} alt={ph.title||('Photograph by Shoaib Ullah Khan')} loading="lazy" />
          <span className="frame-cap"><b>{ph.title||('Frame '+String(i+1).padStart(2,'0'))}</b>{ph.meta && <span>{ph.meta}</span>}</span>
        </button>)}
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

    <AnimatePresence>{modal && <CaseStudy key={modal.id} project={modal} close={()=>setModal(null)} />}</AnimatePresence>

    <AnimatePresence>{photo !== null && shownPhotos[photo] && <Lightbox photos={shownPhotos} index={photo} setIndex={setPhoto} close={()=>setPhoto(null)} />}</AnimatePresence>
    <AnimatePresence>{palette && <Palette close={()=>setPalette(false)} go={go} toggleTheme={toggleTheme}
      openTerminal={()=>{setPalette(false);setTerminal(true);}} />}</AnimatePresence>
    <AnimatePresence>{terminal && <Terminal close={()=>setTerminal(false)} go={go} />}</AnimatePresence>
  </>;
}

/* Case study with Problem / Process / Solution / Results tabs. */
function CaseStudy({ project: p, close }) {
  const tabs = [
    ['Problem', p.cs.problem],
    ['Process', p.cs.build],
    ['Solution', p.cs.arch + '\n\n' + p.cs.decisions],
    ['Results', p.cs.results],
  ];
  const [tab, setTab] = useState(0);
  return <motion.div className="overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={close}>
    <motion.div className="modal" initial={{y:56,opacity:0,scale:.97}} animate={{y:0,opacity:1,scale:1}} exit={{y:40,opacity:0}}
      transition={{type:'spring',stiffness:210,damping:26}} onClick={e=>e.stopPropagation()} role="dialog" aria-modal="true"
      aria-label={p.title + p.em + ' case study'}>
      <button className="close-x" onClick={close} aria-label="Close case study">✕</button>
      <p className="no mono" style={{color:'var(--gold)',fontSize:12,letterSpacing:'.3em',textTransform:'uppercase'}}>{p.no} · {p.cat}</p>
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
      <AnimatePresence mode="wait">
        <motion.div key={tab} className="sec cs-body" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}}
          exit={{opacity:0,y:-8}} transition={{duration:.32,ease:[.2,.8,.2,1]}}>
          <h5>{tabs[tab][0]}</h5>
          {tabs[tab][1].split('\n\n').map((para, i) => <p key={i} style={i ? {marginTop:14} : undefined}>{para}</p>)}
        </motion.div>
      </AnimatePresence>
      <div className="cs-foot">
        <button className="link-btn plain" style={{marginLeft:0}} disabled={tab === 0}
          onClick={() => setTab(t => Math.max(0, t - 1))}>← Previous</button>
        {tab < tabs.length - 1
          ? <button className="link-btn" onClick={() => setTab(t => t + 1)}>{tabs[tab + 1][0]} →</button>
          : p.link && <a className="link-btn" href={p.link} target="_blank" rel="noreferrer">View on GitHub ↗</a>}
      </div>
    </motion.div>
  </motion.div>;
}
