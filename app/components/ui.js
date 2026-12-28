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

const fmtMetric = m =>
  (m.prefix || '') + (m.dec ? m.v.toFixed(m.dec) : Math.round(m.v).toLocaleString('en-IN')) + (m.suffix || '');

/* Number odometer: every digit is a 0-9 strip (twice, so it can roll a
   full turn) clipped to one line; only transform animates, staggered
   left-to-right. Final value is server-rendered and is the aria-label,
   so no-JS / reduced-motion readers just see the number. */
export const Counter = memo(function Counter({ m }) {
  const ref = useRef(null);
  const text = fmtMetric(m);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const strips = el.querySelectorAll('.odo-strip');
    strips.forEach(s => { s.style.transition = 'none'; s.style.transform = 'translateY(0)'; });
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      raf = requestAnimationFrame(() => strips.forEach((s, i) => {
        s.style.transition = `transform ${1050 + i * 110}ms cubic-bezier(.16,.84,.24,1)`;
        s.style.transform = `translateY(${-s.dataset.y}em)`;
      }));
    }, { rootMargin: '-60px' });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [m]);
  return <div className="metric" ref={ref}>
    <div className="num odo" role="img" aria-label={text}>
      <span aria-hidden="true">{[...text].map((c, i) => {
        if (!/\d/.test(c)) return <span key={i} className="odo-sep">{c}</span>;
        const y = 10 + Number(c); // one full roll, landing on the digit
        return <span key={i} className="odo-col">
          <span className="odo-strip" data-y={y} style={{ transform: `translateY(${-y}em)` }}>
            {[...'01234567890123456789'].map((d, j) => <span key={j}>{d}</span>)}
          </span>
        </span>;
      })}</span>
    </div><p>{m.label}</p>
  </div>;
});

/* Text decode: letters scramble, then resolve left-to-right into the
   headline word. Direct DOM writes only; final text is server-rendered
   and exposed via aria-label, so the scramble is purely visual. */
const DECODE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&@$';
export const DecodeText = memo(function DecodeText({ text }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0, last = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), dur = 720;
      const tick = t => {
        if (t - last >= 34) { // ~30fps scramble is plenty
          last = t;
          const k = Math.min(1, (t - t0) / dur);
          const solved = Math.floor(k * text.length);
          el.textContent = [...text].map((c, i) =>
            i < solved || c === ' ' ? c
              : DECODE_CHARS[Math.floor(Math.random() * DECODE_CHARS.length)]).join('');
          if (k >= 1) { el.textContent = text; return; }
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { rootMargin: '-60px' });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); if (el) el.textContent = text; };
  }, [text]);
  return <span ref={ref} role="img" aria-label={text}>{text}</span>;
});

/* Magnetic button: the button leans a few px toward the cursor and the
   label leans slightly further, so it feels pulled rather than pushed.
   Displacement is capped (±6px / ±4px) — tasteful, never childish —
   transform-only, rAF-throttled, pointer-fine only, and it springs
   back on leave. Reduced-motion users get a plain button. */
export function Magnetic({ children, className, href, download, onClick }) {
  const ref = useRef(null), labelRef = useRef(null), raf = useRef(0), ok = useRef(null);
  const move = e => {
    if (raf.current) return;
    if (ok.current === null)
      ok.current = matchMedia('(pointer:fine)').matches &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!ok.current) return;
    const { clientX, clientY } = e;
    raf.current = requestAnimationFrame(() => {
      raf.current = 0;
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = Math.max(-1, Math.min(1, (clientX - r.left - r.width / 2) / (r.width / 2)));
      const dy = Math.max(-1, Math.min(1, (clientY - r.top - r.height / 2) / (r.height / 2)));
      el.style.transform = `translate(${(dx * 6).toFixed(1)}px,${(dy * 4).toFixed(1)}px)`;
      if (labelRef.current)
        labelRef.current.style.transform = `translate(${(dx * 3).toFixed(1)}px,${(dy * 2).toFixed(1)}px)`;
    });
  };
  const leave = () => {
    cancelAnimationFrame(raf.current); raf.current = 0;
    if (ref.current) ref.current.style.transform = '';
    if (labelRef.current) labelRef.current.style.transform = '';
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const Tag = href ? 'a' : 'button';
  return <Tag ref={ref} href={href} download={download} onClick={onClick}
    className={'magnet ' + (className || '')} onMouseMove={move} onMouseLeave={leave}>
    <span className="mag-label" ref={labelRef}>{children}</span>
  </Tag>;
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
      red: i % 3 === 0,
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
          const light = document.documentElement.dataset.theme === 'light';
          ctx.fillStyle = d.red
            ? `rgba(217,4,41,${d.a})`
            : light ? `rgba(0,0,0,${d.a*.55})` : `rgba(255,255,255,${d.a*.8})`;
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
  const dot = useRef(null), ring = useRef(null), invert = useRef(null);
  useEffect(() => {
    if (!matchMedia('(pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.body.classList.add('custom-cursor');
    let x=innerWidth/2,y=innerHeight/2,rx=x,ry=y,raf=0,hov=false,scale=1;
    /* Dot tracks the pointer instantly in the event handler (no rAF, no
       transition). Ring follows with a tight .55 lerp — settles in ~3-4
       frames — and its hover growth is a transform scale, not a
       width/height transition, so nothing lags or triggers layout. */
    const loop = () => { raf=0; rx+=(x-rx)*.55; ry+=(y-ry)*.55;
      const target = hov ? 1.65 : 1; scale += (target-scale)*.45;
      if (Math.abs(x-rx)<1.5) rx=x; if (Math.abs(y-ry)<1.5) ry=y;
      if (Math.abs(target-scale)<.02) scale=target;
      if (ring.current) ring.current.style.transform=
        `translate(${rx}px,${ry}px) translate(-50%,-50%) scale(${scale})`;
      /* Invert spotlight follows the ring's eased position, grows on hover. */
      if (invert.current) invert.current.style.transform=
        `translate(${rx}px,${ry}px) translate(-50%,-50%) scale(${0.85 + (scale - 1) * 0.9})`;
      if (rx!==x || ry!==y || scale!==target) raf=requestAnimationFrame(loop); };
    const move = e => { x=e.clientX; y=e.clientY;
      if (dot.current) dot.current.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;
      const h = !!(e.target.closest && e.target.closest('a,button,input,select,textarea,.visual'));
      if (h !== hov) { hov = h; ring.current?.classList.toggle('hovering', h); }
      if (!raf) loop(); };
    addEventListener('pointermove', move, { passive:true });
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf); document.body.classList.remove('custom-cursor'); };
  }, []);
  return <><div className="cursor-invert" ref={invert} aria-hidden="true" /><div className="cursor-dot" ref={dot} /><div className="cursor-ring" ref={ring} /></>;
}

export function ContactForm() {
  const [f, setF] = useState({ name:'', company:'', about:'A full-time role', msg:'' });
  const set = k => e => setF({ ...f, [k]:e.target.value });
  const submit = e => { e.preventDefault();
    const subject = encodeURIComponent(f.about + ' — ' + (f.company || f.name || 'Hello Shoaib'));
    const body = encodeURIComponent(`Hi Shoaib,\n\n${f.msg}\n\n— ${f.name}${f.company ? ', ' + f.company : ''}`);
    location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`; };
  return <form className="card reveal" onSubmit={submit}>
    <div><h4>Write to me, <em className="serif" style={{color:'var(--accent)'}}>properly.</em></h4>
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
/* Split-flap headline: the role word flips like an airport departure
   board. Each character cell cycles through the flap alphabet and
   settles left-to-right. Server-rendered first role is the aria-label;
   flap cells are aria-hidden. Pauses off-screen and in hidden tabs;
   reduced-motion keeps the first role static. */
const ROLES = ['Full Stack MERN Developer', 'React Developer',
  'React Native Developer', 'Node.js Developer'];
const FLAP_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·/+-';
export const RoleLine = memo(function RoleLine() {
  const [idx, setIdx] = useState(0);
  const [display, setDisplay] = useState(ROLES[0]);
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer = 0, ri = 0, visible = true, dead = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    if (ref.current) io.observe(ref.current);
    const wait = ms => new Promise(r => { timer = setTimeout(r, ms); });
    const run = async () => {
      await wait(2800);
      while (!dead) {
        if (!visible || document.hidden) { await wait(600); continue; }
        const next = ROLES[(ri + 1) % ROLES.length];
        const len = Math.max(ROLES[ri].length, next.length);
        const t0 = performance.now(), dur = 780;
        await new Promise(done => {
          const tick = () => {
            if (dead) return done();
            const k = Math.min(1, (performance.now() - t0) / dur);
            const settled = Math.floor(k * len);
            setDisplay(Array.from({ length: len }, (_, i) => {
              const target = next[i] || ' ';
              if (i < settled || target === ' ') return target;
              return FLAP_CHARS[Math.floor(Math.random() * FLAP_CHARS.length)];
            }).join(''));
            if (k >= 1) { setDisplay(next); return done(); }
            timer = setTimeout(tick, 46);
          };
          tick();
        });
        ri = (ri + 1) % ROLES.length;
        if (!dead) setIdx(ri);
        await wait(3000);
      }
    };
    run();
    return () => { dead = true; clearTimeout(timer); io.disconnect(); };
  }, []);
  return <div className="role-line flap-line" ref={ref} role="img"
    aria-label={ROLES[idx]}>
    <span aria-hidden="true">{[...display].map((c, i) =>
      <span key={i} className={'flap-cell' + (c === ' ' ? ' flap-space' : '')}>{c === ' ' ? '\u00a0' : c}</span>)}</span>
  </div>;
});

/* Magnetic type: hero name letters ease a few px away from the cursor
   and spring back. Pointer-fine only, rAF-throttled, transform-only,
   capped displacement so it reads as craft, not a toy. The inverting
   cursor and magnetic CTAs are untouched. */
export function MagneticType({ text, className, style, em }) {
  const ref = useRef(null), raf = useRef(0);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia('(pointer:fine)').matches ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const letters = [...el.querySelectorAll('.mag-letter')];
    let px = -9999, py = -9999;
    const R = 150, MAX = 7;
    const apply = () => {
      raf.current = 0;
      const box = el.getBoundingClientRect();
      if (px < box.left - R || px > box.right + R ||
          py < box.top - R || py > box.bottom + R) {
        letters.forEach(l => { l.style.transform = ''; });
        return;
      }
      const centers = letters.map(l => {
        const r = l.getBoundingClientRect();
        return [r.left + r.width / 2, r.top + r.height / 2];
      });
      letters.forEach((l, i) => {
        const dx = centers[i][0] - px, dy = centers[i][1] - py;
        const d = Math.hypot(dx, dy) || 1;
        if (d >= R) { l.style.transform = ''; return; }
        const f = (1 - d / R) ** 2 * MAX;
        l.style.transform =
          `translate(${(dx / d * f).toFixed(1)}px,${(dy / d * f).toFixed(1)}px)`;
      });
    };
    const move = e => {
      px = e.clientX; py = e.clientY;
      if (!raf.current) raf.current = requestAnimationFrame(apply);
    };
    const leave = () => {
      px = py = -9999;
      if (!raf.current) raf.current = requestAnimationFrame(apply);
    };
    addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(raf.current);
    };
  }, []);
  const inner = [...text].map((c, i) =>
    <span key={i} className="mag-letter">{c === ' ' ? '\u00a0' : c}</span>);
  return <span ref={ref} className={'mag-type ' + (className || '')} style={style}>
    {em ? <em>{inner}</em> : inner}
  </span>;
}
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

/* Checkmark draw: circle closes, then the tick strokes itself in.
   Pure stroke-dashoffset; the contact form opens a mailto (nothing is
   sent from the page), so this copy success is the honest surface. */
function CheckDraw() {
  return <svg className="check-draw" viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12.5l2.6 2.6L16 9.5" />
  </svg>;
}

/* Morphing arrow icon (CSS in globals.css): the arrow exits and a
   twin enters on parent hover/focus. dir rotates the NE base arrow:
   'ne' external, 'e' forward, 's' down, 'n' up. Decorative only. */
export function MorphArrow({ dir = 'ne', className = '' }) {
  const arrow = <path d="M5 19L19 5M9.5 5H19v9.5" />;
  return <span className={'morph-arrow morph-' + dir + (className ? ' ' + className : '')} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <g className="ma-a">{arrow}</g>
      <g className="ma-b">{arrow}</g>
    </svg>
  </span>;
}

/* Dot-field reveal (hero only): a faint dot grid fades in when the
   hero scrolls into view; a brighter accent grid is masked to a
   soft circle that follows the pointer. Pointer tracking is
   rAF-throttled, fine-pointer + no-preference only, and only sets
   two CSS variables — the mask does the rest. Reduced-motion and
   touch get the static faint grid, no tracking. */
export function DotField() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) el.classList.add('in');
    let io;
    if (!reduced && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); }
      }, { threshold: .15 });
      io.observe(el);
    }
    const hero = el.parentElement;
    if (reduced || !hero || !matchMedia('(pointer: fine)').matches) {
      return () => io && io.disconnect();
    }
    let raf = 0, x = -400, y = -400;
    const apply = () => {
      raf = 0;
      el.style.setProperty('--mx', x + 'px');
      el.style.setProperty('--my', y + 'px');
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(apply); };
    const onMove = e => {
      const r = hero.getBoundingClientRect();
      x = e.clientX - r.left; y = e.clientY - r.top; queue();
    };
    const onLeave = () => { x = -400; y = -400; queue(); };
    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave);
    return () => {
      io && io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, []);
  return <div ref={ref} className="dot-field" aria-hidden="true" />;
}

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return <button className="link-btn plain" style={{ marginLeft: 0 }} aria-live="polite"
    onClick={() => {
      navigator.clipboard?.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }}>{copied ? <><CheckDraw /> Copied</> : 'Copy'}</button>;
}
