'use client';
/* Shared UI primitives + overlays (cursor, palette, terminal, lightbox).
   Page composition lives in app/page.js; content in app/data/portfolio.js. */
import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useInView, animate } from 'framer-motion';
import { BASE, EMAIL, GH, LI, SECTIONS } from '../data/portfolio';

export function useClock() {
  const [t, setT] = useState('');
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString('en-IN', { timeZone:'Asia/Kolkata', hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:true }).toUpperCase());
    f(); const i = setInterval(f, 1000); return () => clearInterval(i);
  }, []);
  return t;
}

export function Counter({ m }) {
  const ref = useRef(null); const inView = useInView(ref, { once:true, margin:'-60px' }); const [val, setVal] = useState(0);
  useEffect(() => { if (!inView) return; const c = animate(0, m.v, { duration:1.8, ease:[.16,1,.3,1], onUpdate:v => setVal(v) }); return () => c.stop(); }, [inView, m.v]);
  const shown = m.dec ? val.toFixed(m.dec) : Math.round(val).toLocaleString('en-IN');
  return <div className="metric" ref={ref}><div className="num">{m.prefix||''}{shown}{m.suffix||''}</div><p>{m.label}</p></div>;
}

export function Magnetic({ children, className, href, download, onClick }) {
  const ref = useRef(null);
  const move = e => { const r = ref.current.getBoundingClientRect(); ref.current.style.transform = `translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`; };
  const leave = () => { ref.current.style.transform = ''; };
  const Tag = href ? 'a' : 'button';
  return <Tag ref={ref} href={href} download={download} onClick={onClick} className={className} onMouseMove={move} onMouseLeave={leave} style={{ transition:'transform .25s cubic-bezier(.2,.8,.2,1), box-shadow .3s' }}>{children}</Tag>;
}

export function Tilt({ children, className }) {
  const ref = useRef(null);
  const move = e => { const r = ref.current.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
    ref.current.style.transform = `perspective(1100px) rotateY(${(x-.5)*9}deg) rotateX(${(.5-y)*9}deg)`;
    ref.current.style.setProperty('--gx', x*100+'%'); ref.current.style.setProperty('--gy', y*100+'%'); };
  const leave = () => { ref.current.style.transform = ''; };
  return <div ref={ref} className={className} onMouseMove={move} onMouseLeave={leave} style={{ transition:'transform .35s cubic-bezier(.2,.8,.2,1)' }}>{children}<div className="glint" /></div>;
}

export function HeroCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    let renderer, raf, disposed = false;
    (async () => {
      const THREE = await import('three');
      if (disposed || !ref.current) return;
      const canvas = ref.current;
      renderer = new THREE.WebGLRenderer({ canvas, alpha:true, antialias:true });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(58, 1, .1, 100); cam.position.z = 15;
      const N = innerWidth < 700 ? 420 : 900;
      const pos = new Float32Array(N*3);
      for (let i=0;i<N;i++){ const r=4+Math.random()*8, th=Math.random()*Math.PI*2, ph=Math.acos(2*Math.random()-1);
        pos[i*3]=r*Math.sin(ph)*Math.cos(th); pos[i*3+1]=r*Math.sin(ph)*Math.sin(th)*.62; pos[i*3+2]=r*Math.cos(ph)-2; }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos,3));
      const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color:0x2dd4bf, size:.055, transparent:true, opacity:.75 }));
      const gold = new THREE.Points(geo.clone(), new THREE.PointsMaterial({ color:0xd4af6a, size:.035, transparent:true, opacity:.5 }));
      gold.rotation.z = 2.1; scene.add(pts, gold);
      let mx=0,my=0;
      const onMove = e => { mx=(e.clientX/innerWidth-.5); my=(e.clientY/innerHeight-.5); };
      addEventListener('pointermove', onMove);
      const resize = () => { const w=canvas.clientWidth,h=canvas.clientHeight; renderer.setSize(w,h,false); cam.aspect=w/h; cam.updateProjectionMatrix(); };
      resize(); addEventListener('resize', resize);
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const tick = t => { if (disposed) return;
        pts.rotation.y = t*.000045 + mx*.5; pts.rotation.x = my*.35;
        gold.rotation.y = -t*.00003 + mx*.3;
        renderer.render(scene, cam);
        if (!reduced) raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
      canvas._cleanup = () => { removeEventListener('pointermove', onMove); removeEventListener('resize', resize); geo.dispose(); renderer.dispose(); };
    })();
    return () => { disposed = true; cancelAnimationFrame(raf); ref.current?._cleanup?.(); };
  }, []);
  return <canvas ref={ref} className="three" aria-hidden="true" />;
}

export function Cursor() {
  const dot = useRef(null), ring = useRef(null);
  useEffect(() => {
    if (!matchMedia('(pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.body.classList.add('custom-cursor');
    let x=innerWidth/2,y=innerHeight/2,rx=x,ry=y,raf;
    const move = e => { x=e.clientX; y=e.clientY;
      if (dot.current) dot.current.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;
      const hov = e.target.closest('a,button,input,select,textarea,.visual');
      ring.current?.classList.toggle('hovering', !!hov); };
    const loop = () => { rx+=(x-rx)*.16; ry+=(y-ry)*.16;
      if (ring.current) ring.current.style.transform=`translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      raf=requestAnimationFrame(loop); };
    addEventListener('pointermove', move); raf=requestAnimationFrame(loop);
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf); document.body.classList.remove('custom-cursor'); };
  }, []);
  return <><div className="cursor-dot" ref={dot} /><div className="cursor-ring" ref={ring}><span className="tick" /></div></>;
}

export function Constellation() {
  const rings = [
    { cls:'o1', items:['React Native','Redux'] },
    { cls:'o2', items:['Node.js','JavaScript','Express.js','MongoDB'] },
    { cls:'o3', items:['Jest','REST APIs','Tailwind CSS','Docker · CI/CD','Microservices'] },
  ];
  return <div className="constellation reveal" aria-label="Skill constellation centred on React">
    {rings.map(r => <div key={r.cls} className={'orbit '+r.cls}>
      {r.items.map((s,i) => { const a=(i/r.items.length)*Math.PI*2;
        return <span key={s} className="node" style={{ left:(50+50*Math.cos(a))+'%', top:(50+50*Math.sin(a))+'%' }}>{s}</span>; })}
    </div>)}
    <span className="node core">React</span>
  </div>;
}

export function ContactForm() {
  const [f, setF] = useState({ name:'', company:'', about:'A full-time role', msg:'' });
  const set = k => e => setF({ ...f, [k]:e.target.value });
  const submit = e => { e.preventDefault();
    const subject = encodeURIComponent(f.about + ' — ' + (f.company || f.name || 'Hello Shoaib'));
    const body = encodeURIComponent(`Hi Shoaib,\n\n${f.msg}\n\n— ${f.name}${f.company ? ', ' + f.company : ''}`);
    location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`; };
  return <form className="card reveal" onSubmit={submit}>
    <div><h4>Write to me, <em className="serif" style={{color:'var(--gold)'}}>properly.</em></h4>
    <p className="muted">Tell me about the role or the product. This opens your email app with everything prefilled — review it, hit send, done.</p></div>
    <div><label htmlFor="cf-name">Your name</label><input id="cf-name" value={f.name} onChange={set('name')} required placeholder="Jane Recruiter" /></div>
    <div><label htmlFor="cf-company">Company / team</label><input id="cf-company" value={f.company} onChange={set('company')} placeholder="Acme (Remote)" /></div>
    <div><label htmlFor="cf-about">I'm reaching out about</label>
      <select id="cf-about" value={f.about} onChange={set('about')}>
        <option>A full-time role</option><option>A contract / freelance engagement</option>
        <option>Building a product together</option><option>Something else</option></select></div>
    <div><label htmlFor="cf-msg">Message</label><textarea id="cf-msg" value={f.msg} onChange={set('msg')} required placeholder="We loved WallSync. Are you open to…" /></div>
    <p className="muted" style={{fontSize:12.5}}>Opens your email app · nothing is sent from this page</p>
    <button className="btn primary" type="submit" style={{justifyContent:'center'}}>Compose email →</button>
  </form>;
}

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
  return <motion.div className="overlay" style={{placeItems:'start center'}} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={close}>
    <motion.div className="palette" initial={{y:-24,opacity:0}} animate={{y:0,opacity:1}} exit={{y:-16,opacity:0}} onClick={e=>e.stopPropagation()} role="dialog" aria-modal="true">
      <input autoFocus value={q} onChange={e=>setQ(e.target.value)} onKeyDown={key} placeholder="Jump to a section, download the résumé…" aria-label="Command palette" />
      <div>{filtered.map((a,i) => <button key={a.label} className={'item'+(i===sel?' sel':'')} onMouseEnter={()=>setSel(i)} onClick={a.run}>
        <span>{a.label}</span><span className="kbd">{a.hint}</span></button>)}
        {!filtered.length && <p className="item">Nothing matches — try “work” or “resume”.</p>}</div>
      <div className="foot-hint"><span>↑↓ navigate</span><span>↵ select</span><span>esc close</span></div>
    </motion.div>
  </motion.div>;
}

export function Terminal({ close, go }) {
  const [lines, setLines] = useState(['Welcome to shoaib@portfolio — type "help" to begin.']);
  const [cmd, setCmd] = useState(''); const bodyRef = useRef(null);
  useEffect(() => { bodyRef.current?.scrollTo(0, 99999); }, [lines]);
  const run = e => { e.preventDefault(); const c = cmd.trim().toLowerCase(); setCmd('');
    const out = { help:'whoami · skills · projects · photography · contact · hire --now · clear · exit',
      whoami:'Shoaib Ullah Khan — Full Stack MERN Developer, Nanded, India. 4 years, 20,000 users, 99.9% uptime.',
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
  return <motion.div className="overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={close}>
    <motion.div className="terminal" initial={{y:44,opacity:0,scale:.97}} animate={{y:0,opacity:1,scale:1}} exit={{y:30,opacity:0}} onClick={e=>e.stopPropagation()} role="dialog" aria-modal="true">
      <div className="tbar"><span>shoaib@portfolio: ~</span><button onClick={close} aria-label="Close terminal" style={{color:'#a7f3d0'}}>✕</button></div>
      <div className="tbody" ref={bodyRef}>{lines.join('\n')}</div>
      <form className="tinput" onSubmit={run}><span>➜ ~</span>
        <input autoFocus value={cmd} onChange={e=>setCmd(e.target.value)} aria-label="Terminal command" placeholder="whoami" /></form>
    </motion.div>
  </motion.div>;
}

export function Lightbox({ photos, index, setIndex, close }) {
  const ph = photos[index];
  const prev = useCallback(() => setIndex((index - 1 + photos.length) % photos.length), [index, photos.length, setIndex]);
  const next = useCallback(() => setIndex((index + 1) % photos.length), [index, photos.length, setIndex]);
  useEffect(() => {
    const onKey = e => { if (e.key === 'ArrowLeft') prev(); if (e.key === 'ArrowRight') next(); };
    addEventListener('keydown', onKey); return () => removeEventListener('keydown', onKey);
  }, [prev, next]);
  return <motion.div className="overlay lightbox" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={close}>
    <motion.figure className="lightbox-fig" initial={{y:36,opacity:0,scale:.98}} animate={{y:0,opacity:1,scale:1}} exit={{y:24,opacity:0}}
      transition={{type:'spring',stiffness:210,damping:26}} onClick={e=>e.stopPropagation()} role="dialog" aria-modal="true"
      aria-label={ph.title || 'Photograph by Shoaib Ullah Khan'}>
      <button className="close-x" onClick={close} aria-label="Close photo">✕</button>
      <AnimatePresence mode="wait">
        <motion.img key={ph.src} src={BASE+'/'+ph.src} alt={ph.title||'Photograph by Shoaib Ullah Khan'}
          initial={{opacity:0,scale:.985}} animate={{opacity:1,scale:1}} exit={{opacity:0}} transition={{duration:.35}} />
      </AnimatePresence>
      <figcaption>
        <div><b>{ph.title || ('Frame ' + String(index+1).padStart(2,'0'))}</b>
          {ph.caption && <p>{ph.caption}</p>}{ph.meta && <span className="mono">{ph.meta}</span>}</div>
        <div className="lightbox-nav">
          <button onClick={prev} aria-label="Previous photo">←</button>
          <span className="mono">{index+1} / {photos.length}</span>
          <button onClick={next} aria-label="Next photo">→</button>
        </div>
      </figcaption>
    </motion.figure>
  </motion.div>;
}
