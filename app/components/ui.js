'use client';
/* Shared UI primitives + overlays (cursor, palette, terminal, lightbox).
   Page composition lives in app/page.js; content in app/data/portfolio.js. */
import { memo, useEffect, useRef, useState } from 'react';
import { EMAIL } from '../data/portfolio';

export function useClock() {
  const [t, setT] = useState('');
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString('en-IN', { timeZone:'Asia/Kolkata', hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:true }).toUpperCase());
    f(); const i = setInterval(f, 1000); return () => clearInterval(i);
  }, []);
  return t;
}

const fmtMetric = (m, v) =>
  (m.prefix || '') + (m.dec ? v.toFixed(m.dec) : Math.round(v).toLocaleString('en-IN')) + (m.suffix || '');

export const Counter = memo(function Counter({ m }) {
  const ref = useRef(null);
  const numRef = useRef(null);
  useEffect(() => {
    const el = ref.current, num = numRef.current;
    if (!el || !num) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; // final value already rendered
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = t => {
        const k = Math.min(1, (t - t0) / 1400);
        const ease = 1 - Math.pow(1 - k, 4);
        num.textContent = fmtMetric(m, m.v * ease); // direct DOM write, no re-render
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { rootMargin: '-60px' });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [m]);
  return <div className="metric" ref={ref}>
    <div className="num" ref={numRef}>{fmtMetric(m, m.v)}</div><p>{m.label}</p>
  </div>;
});

export function Magnetic({ children, className, href, download, onClick }) {
  const ref = useRef(null);
  let raf=0; const move = e => { if (raf || e.pointerType === 'touch') return; const {clientX,clientY}=e; raf=requestAnimationFrame(()=>{ raf=0; if(!ref.current) return; const r = ref.current.getBoundingClientRect(); ref.current.style.transform = `translate(${(clientX-r.left-r.width/2)*.12}px,${(clientY-r.top-r.height/2)*.18}px)`; }); };
  const leave = () => { ref.current.style.transform = ''; };
  const Tag = href ? 'a' : 'button';
  return <Tag ref={ref} href={href} download={download} onClick={onClick} className={className} onMouseMove={move} onMouseLeave={leave} style={{ transition:'transform .25s cubic-bezier(.2,.8,.2,1), box-shadow .3s' }}>{children}</Tag>;
}

export function Tilt({ children, className }) {
  const ref = useRef(null);
  let raf=0; const move = e => { if (raf || e.pointerType === 'touch') return; const {clientX,clientY}=e; raf=requestAnimationFrame(()=>{ raf=0; if(!ref.current) return; const r = ref.current.getBoundingClientRect(); const x=(clientX-r.left)/r.width, y=(clientY-r.top)/r.height;
    ref.current.style.transform = `perspective(1100px) rotateY(${(x-.5)*5}deg) rotateX(${(.5-y)*5}deg)`;
    ref.current.style.setProperty('--gx', x*100+'%'); ref.current.style.setProperty('--gy', y*100+'%'); }); };
  const leave = () => { ref.current.style.transform = ''; };
  return <div ref={ref} className={className} onMouseMove={move} onMouseLeave={leave} style={{ transition:'transform .35s cubic-bezier(.2,.8,.2,1)' }}>{children}<div className="glint" /></div>;
}

export function HeroCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let raf = 0, visible = true, last = 0, w = 0, h = 0, mx = 0, my = 0;
    const dpr = Math.min(devicePixelRatio || 1, 1.25);
    const N = innerWidth < 700 ? 48 : 90;
    const dots = Array.from({ length: N }, (_, i) => ({
      x: Math.random(), y: Math.random(),
      r: .8 + Math.random() * 1.7,
      vx: (Math.random() - .5) * .00022,
      vy: -(.00012 + Math.random() * .0003),
      gold: i % 3 === 0,
      a: .35 + Math.random() * .45,
      depth: .4 + Math.random() * .6,
    }));
    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    };
    resize();
    const draw = t => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (t - last >= 33) { // ~30fps is plenty for drifting dust
        last = t;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        for (const d of dots) {
          d.x += d.vx; d.y += d.vy;
          if (d.y < -.02) { d.y = 1.02; d.x = Math.random(); }
          if (d.x < -.02) d.x = 1.02; else if (d.x > 1.02) d.x = -.02;
          const px = d.x * w + mx * 18 * d.depth;
          const py = d.y * h + my * 12 * d.depth;
          ctx.beginPath();
          ctx.arc(px, py, d.r, 0, Math.PI * 2);
          ctx.fillStyle = d.gold
            ? `rgba(212,175,106,${d.a})`
            : `rgba(45,212,191,${d.a})`;
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    const kick = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(draw); };
    const onMove = e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); });
    io.observe(canvas);
    addEventListener('pointermove', onMove, { passive: true });
    addEventListener('resize', resize);
    document.addEventListener('visibilitychange', kick);
    kick();
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', onMove);
      removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', kick);
    };
  }, []);
  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}

export function Cursor() {
  const dot = useRef(null), ring = useRef(null);
  useEffect(() => {
    if (!matchMedia('(pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.body.classList.add('custom-cursor');
    let x=innerWidth/2,y=innerHeight/2,rx=x,ry=y,raf=0,hov=false;
    const loop = () => { raf=0; rx+=(x-rx)*.22; ry+=(y-ry)*.22;
      if (ring.current) ring.current.style.transform=`translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      if (Math.abs(x-rx)>.4 || Math.abs(y-ry)>.4) raf=requestAnimationFrame(loop); };
    const move = e => { x=e.clientX; y=e.clientY;
      if (dot.current) dot.current.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;
      const h = !!(e.target.closest && e.target.closest('a,button,input,select,textarea,.visual'));
      if (h !== hov) { hov = h; ring.current?.classList.toggle('hovering', h); }
      if (!raf) raf=requestAnimationFrame(loop); };
    addEventListener('pointermove', move, { passive:true });
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf); document.body.classList.remove('custom-cursor'); };
  }, []);
  return <><div className="cursor-dot" ref={dot} /><div className="cursor-ring" ref={ring} /></>;
}

export const Constellation = memo(function Constellation() {
  const ref = useRef(null);
  useEffect(() => { const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('paused', !e.isIntersecting));
    io.observe(el); return () => io.disconnect(); }, []);
  const rings = [
    { cls:'o1', items:['React Native','Redux'] },
    { cls:'o2', items:['Node.js','JavaScript','Express.js','MongoDB'] },
    { cls:'o3', items:['Jest','REST APIs','Tailwind CSS','Docker · CI/CD','Microservices'] },
  ];
  return <div ref={ref} className="constellation reveal paused" aria-label="Skill constellation centred on React">
    {rings.map(r => <div key={r.cls} className={'orbit '+r.cls}>
      {r.items.map((s,i) => { const a=(i/r.items.length)*Math.PI*2;
        return <span key={s} className="node" style={{ left:(50+50*Math.cos(a))+'%', top:(50+50*Math.sin(a))+'%' }}>{s}</span>; })}
    </div>)}
    <span className="node core">React</span>
  </div>;
});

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


export const Clock = memo(function Clock({ className }) {
  const t = useClock();
  return <span className={className}>{t} IST</span>;
});
const ROLES = ['Full Stack MERN Developer','React \u00b7 React Native \u00b7 Node.js','crafting delightful interfaces','shipping like a founder'];
export const RoleLine = memo(function RoleLine() {
  const [role, setRole] = useState('');
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setRole(ROLES[0]); return; }
    let ri=0, ci=0, del=false, timer;
    const step = () => { const word = ROLES[ri];
      if (!del) { ci++; setRole(word.slice(0,ci)); if (ci===word.length){ del=true; timer=setTimeout(step,1900); return; } timer=setTimeout(step,52); }
      else { ci--; setRole(word.slice(0,ci)); if (ci===0){ del=false; ri=(ri+1)%ROLES.length; timer=setTimeout(step,320); return; } timer=setTimeout(step,26); } };
    timer = setTimeout(step, 250); return () => clearTimeout(timer);
  }, []);
  return <div className="role-line">{role}<span className="caret" /></div>;
});
export const ProgressBar = memo(function ProgressBar() {
  const ref = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => { raf = 0; const h = document.documentElement;
      const max = h.scrollHeight - innerHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`; };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update(); addEventListener('scroll', onScroll, { passive:true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);
  return <div className="progress" ref={ref} />;
});

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return <button className="link-btn plain" style={{ marginLeft: 0 }}
    onClick={() => {
      navigator.clipboard?.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }}>{copied ? 'Copied \u2713' : 'Copy'}</button>;
}
