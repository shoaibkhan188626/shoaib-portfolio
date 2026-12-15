'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useInView, animate } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const BASE = '/shoaib-portfolio';
const EMAIL = 'shoaibullakhan15@gmail.com';
const GH = 'https://github.com/shoaibkhan188626';
const LI = 'https://www.linkedin.com/in/shoaib-ulla-khan-80302033a';

const PROJECTS = [
  { id:'wallsync', no:'№ 01 — Current build', cat:'Mobile · Product', title:'Wall', em:'Sync', sub:'React Native wallpaper app + backend · Personal product',
    desc:'A wallpaper experience built end-to-end — a polished React Native app backed by its own API service, with curated discovery, favourites and scheduled rotation. My playground for craft: performance, detail, and shipping like a founder.',
    tags:['React Native','Node.js','Express.js','REST APIs'], cls:'v-wallsync', glyph:'W', phone:true, link:GH+'/WallSync',
    cs:{ problem:'Wallpaper apps are either ad-riddled galleries of stolen images or beautiful shells with no engineering underneath. I wanted a product that treats curation, licensing and performance as first-class citizens.',
      build:'A React Native Android app with masonry discovery, photographer profiles, favourites, collections, a customisation studio and scheduled rotation — backed by my own Node.js/Express API aggregating seven licence-clean image providers.',
      arch:'The backend normalises every provider behind one adapter factory, fails closed on licensing, gates quality (portrait, minimum resolution, blocked keywords), extracts real dominant colours, and caches with honest partial-result semantics under a hard deadline. The app keeps favourites, history and an offline vault locally, rotating wallpapers via WorkManager.',
      decisions:'No Redux — Context for client state, disciplined local state for UI. Curated quality gate over "restriction-free" volume. Three external code reviews (Claude, ChatGPT, Grok) processed claim-by-claim; every valid finding shipped. Founder approval before every merge — even when the founder is me.',
      results:'288 automated tests green across app and backend. Seven providers, sub-second cached feeds, and a product I use on my own phone every day.' } },
  { id:'simplechime', no:'№ 02', cat:'Healthcare', title:'Simple', em:'Chime', sub:'Falkondata · Healthcare CRM & appointment platform',
    desc:'Full-stack work on a healthcare CRM and appointment platform — where reliability isn\'t a feature, it\'s the product. Built and refined the interfaces and APIs clinics rely on daily.',
    tags:['React','Node.js','MongoDB','REST APIs'], cls:'v-health', glyph:'✚',
    cs:{ problem:'Clinics run on appointments, reminders and records that cannot silently fail. A missed slot is a patient turned away.',
      build:'Full-stack features across React interfaces and Node.js APIs for a healthcare CRM and appointment platform at Falkon Data Solutions, plus Playwright QA automation to guard the flows that matter.',
      arch:'REST APIs over MongoDB with careful validation at the edges; interfaces designed for front-desk speed — few clicks, clear states, no ambiguity about what is booked.',
      decisions:'Reliability over novelty: predictable data flow, tested critical paths, and honest error states instead of silent failures.',
      results:'Production healthcare software shipped in a domain where uptime and accuracy are non-negotiable — and the seed of my own healthcare ecosystem work.' } },
  { id:'shahen', no:'№ 03', cat:'Mobility', title:'Shahen', em:'apps', sub:'Intware Technology · Rider + Captain/driver apps',
    desc:'Two-sided mobility, built for both ends of the trip: the Shahen user app and the Captain driver app in React Native, powered by Node.js services handling real daily demand.',
    tags:['React Native','Redux','Node.js','Express.js','JWT / OAuth'], cls:'v-mobility', glyph:'➤',
    cs:{ problem:'A ride platform lives or dies on both sides of the trip — riders need certainty, drivers need clarity, and the backend needs to keep up with real daily demand.',
      build:'React Native rider and Captain/driver apps plus the MERN services behind them, across two years at Intware Technology.',
      arch:'Redux for predictable cross-screen state, JWT/OAuth-secured APIs, Node.js/Express services with MongoDB, optimised until API response times dropped by up to 50%.',
      decisions:'Optimise the hot paths first, measure before and after, and never let a pretty screen hide a slow request.',
      results:'Platforms scaled from 10,000 to 20,000 users, 10,000+ daily API requests, 99.9% uptime maintained.' } },
  { id:'evershop', no:'№ 04', cat:'E-commerce', title:'Ever', em:'Shop', sub:'Tekisky Pvt. Ltd. · E-commerce storefront',
    desc:'Where it began — a complete e-commerce front end, obsessing over the details shoppers feel: speed, clarity, and a checkout flow that never gets in the way.',
    tags:['React','JavaScript','Tailwind CSS','Bootstrap'], cls:'v-shop', glyph:'✦',
    cs:{ problem:'Shoppers abandon slow, confusing storefronts in seconds. The front end is the business.',
      build:'A complete e-commerce front end at Tekisky — catalogue, product and checkout experiences in React.',
      arch:'Component-driven React with Tailwind CSS and Bootstrap, tuned for fast first paint and clear hierarchy.',
      decisions:'Every pixel earns its place: speed, clarity, and a checkout that never gets in the way.',
      results:'The foundation of four years of front-end craft — and proof that great interfaces are equal parts engineering and empathy.' } },
  { id:'hitradio', no:'№ 05', cat:'Media · Streaming', title:'Hit', em:'Radio', sub:'Live streaming platform + CMS',
    desc:'A live radio streaming experience with a content management system behind it — letting a station publish, schedule and broadcast without touching code.',
    tags:['React','Node.js','MongoDB','REST APIs'], cls:'v-radio', glyph:'♪',
    cs:{ problem:'A radio station should publish and broadcast on its own schedule — not wait on a developer for every change.',
      build:'A live streaming front end with a CMS behind it for publishing, scheduling and broadcast management.',
      arch:'React client over Node.js/MongoDB REST APIs, with content modelled so non-technical staff can run the station.',
      decisions:'Design the CMS for the people who use it daily, not for the people who built it.',
      results:'A station that publishes, schedules and broadcasts without touching code.' } },
];

const METRICS = [
  { v:20000, fmt:'comma', label:'Users on platforms I scaled — grown from 10,000' },
  { v:10000, suffix:'+', fmt:'comma', label:'Daily API requests handled in production' },
  { v:99.9, suffix:'%', dec:1, label:'Uptime maintained across live services' },
  { v:50, prefix:'−', suffix:'%', label:'API response times, cut through optimisation' },
  { v:95, suffix:'%', label:'Jest test coverage — 30% fewer production bugs' },
  { v:40, prefix:'−', suffix:'%', label:'Release cycle time via CI/CD automation' },
];

const REPOS = [
  { name:'wallsync_backend', desc:'The API service behind WallSync — providers, curation and scheduled rotation.', lang:'JavaScript', when:'15 Dec 2026' },
  { name:'WallSync', desc:'React Native wallpaper app — masonry discovery, favourites, photographer profiles.', lang:'JavaScript', when:'15 Dec 2026' },
  { name:'appt_sys', desc:'Appointment-system build, drawing on the healthcare platform work.', lang:'', when:'12 Nov 2026' },
  { name:'islandsFly', desc:'IslandsFly — a Maldives travel project.', lang:'HTML', when:'1 Jul 2026' },
  { name:'ecome_microservice_BE', desc:'White-label multi-vendor e-commerce backend, split into microservices.', lang:'JavaScript', when:'20 Feb 2026' },
  { name:'ecom-backend', desc:'E-commerce backend services — catalogue, orders and APIs.', lang:'JavaScript', when:'22 Jan 2026' },
];

const SECTIONS = [['top','Top'],['impact','Impact'],['work','Work'],['github','GitHub'],['experience','Experience'],['craft','Craft'],['about','About'],['photography','Photography'],['contact','Contact']];

/* Photography — Shoaib's own captures.
   Drop his photos into public/photography/ and add one entry per photo:
     { src:'photography/01.jpg', title:'...', caption:'...', meta:'Shot on ...' }
   src is relative to BASE; title/caption/meta are optional. The gallery and
   lightbox render automatically once entries exist. Until then the section
   shows an honest "frames being selected" placeholder — never stock. */
const PHOTOS = [
  { src:'photography/01.jpg', title:'River at First Light', caption:'Dawn breaking over the river, birds crossing a sky still deciding its colours.', meta:'Golden hour · Riverbank' },
  { src:'photography/02.jpg', title:'Green Hills, Open Sky', caption:'Clouds drifting over green hills — the kind of light that makes you stop walking.', meta:'Golden hour · Hills' },
  { src:'photography/03.jpg', title:'The Bridge at Dusk', caption:'A long bridge silhouetted against a burning sunset, mirrored in still water.', meta:'Sunset · River' },
  { src:'photography/04.jpg', title:'Chimney & a Passing Bird', caption:'An orange evening sky, a lone chimney, and one bird crossing the frame.', meta:'Sunset · Silhouette' },
  { src:'photography/05.jpg', title:'Mist & Yellow Blooms', caption:'Yellow flowers glowing through cold mist in a quiet forest.', meta:'Mist · Forest' },
  { src:'photography/06.jpg', title:'Red Blooms in the Fog', caption:'Red flowers holding their colour against a wall of fog and green.', meta:'Mist · Forest' },
  { src:'photography/07.jpg', title:'Rain, a Bicycle, Two Boys', caption:'Monsoon street life in black and white — childhood, unbothered by the rain.', meta:'Monochrome · Street' },
  { src:'photography/08.jpg', title:'Broken, Still Golden', caption:'A storm-split tree catching the last gold of the day.', meta:'Golden hour · Detail' },
  { src:'photography/09.jpg', title:'Bougainvillea', caption:'Magenta bougainvillea against deep green and a clear sky.', meta:'Daylight · Flora' },
  { src:'photography/10.jpg', title:'Canopy', caption:'Looking up through a tree canopy, leaves lit from behind.', meta:'Daylight · Canopy' },
  { src:'photography/11.jpg', title:'Treetops in Golden Cloud', caption:'Evening light catching the treetops beneath a sky full of golden clouds.', meta:'Golden hour · Sky' },
  { src:'photography/12.jpg', title:'Bare Branches, Blue Sky', caption:'A leafless tree drawn in fine lines against an unbroken blue sky.', meta:'Daylight · Minimal' },
  { src:'photography/13.jpg', title:'Bougainvillea & the Cracked Wall', caption:'Magenta blooms and long shadows against a sun-warmed, cracked wall.', meta:'Golden hour · Flora' },
  { src:'photography/14.jpg', title:'Up the Trunk', caption:'Looking straight up a tree trunk into a canopy scattered with sky.', meta:'Daylight · Canopy' },
  { src:'photography/15.jpg', title:'Gulmohar in Bloom', caption:'Orange gulmohar flowers blazing against a clear blue sky.', meta:'Daylight · Flora' },
  { src:'photography/16.jpg', title:'Green Buds & Bokeh', caption:'Fresh green buds in soft focus, the forest dissolving into bokeh behind.', meta:'Daylight · Detail' },
  { src:'photography/17.jpg', title:'The Valley River', caption:'A turquoise river winding through a Himalayan valley village.', meta:'Landscape · Mountains' },
  { src:'photography/18.jpg', title:'White Blossom, Deep Blue', caption:'A single stem of white blossom reaching into a deep blue evening sky.', meta:'Dusk · Flora' },
  { src:'photography/19.jpg', title:'Blossom & a Passing Flock', caption:'White blossom in the foreground, a flock of birds crossing the evening sky.', meta:'Dusk · Birds' },
  { src:'photography/20.jpg', title:'White Oleander in the Dark', caption:'White oleander blooms and buds emerging from near-black shadow.', meta:'Low light · Flora' },
  { src:'photography/21.jpg', title:'Through the Arch', caption:'Charminar framed through its own arch — stone, shadow and symmetry in black and white.', meta:'Monochrome · Architecture' },
  { src:'photography/22.jpg', title:'Golden Eyes', caption:'A cat resting its chin on warm stone, golden eyes holding the camera.', meta:'Portrait · Cat' },
  { src:'photography/23.jpg', title:'Cat in the Ferns', caption:'Perched on a branch deep in green ferns, caught mid-yawn.', meta:'Daylight · Cat' },
  { src:'photography/24.jpg', title:'Charminar & the Crowd', caption:'The old city moving beneath Charminar, rendered in monochrome.', meta:'Monochrome · Street' },
  { src:'photography/25.jpg', title:'Sleeping in the Light', caption:'A cat asleep by the window, whiskers lit by a blade of sunlight.', meta:'Monochrome · Cat' },
  { src:'photography/26.jpg', title:'Palm Against the Blue', caption:'A lone coconut palm reaching into an unbroken blue sky.', meta:'Daylight · Minimal' },
  { src:'photography/27.jpg', title:'Platform Rush', caption:'A crowded railway platform in black and white — journeys beginning, ending, waiting.', meta:'Monochrome · Street' },
  { src:'photography/28.jpg', title:'That Smile', caption:'A boy folded into himself, grinning straight into the lens.', meta:'Monochrome · Portrait' },
  { src:'photography/29.jpg', title:'Bus Stand, Midday', caption:'Travellers crossing the bus stand under hard midday light and long shadows.', meta:'Monochrome · Street' },
  { src:'photography/30.jpg', title:'Half Asleep', caption:'A tabby resting its chin on stone, one eye barely open for the camera.', meta:'Portrait · Cat' },
  { src:'photography/31.jpg', title:'Evening Over the Ground', caption:'Golden clouds streaking over an empty ground as the day lets go.', meta:'Sunset · Sky' },
  { src:'photography/32.jpg', title:'Sunlit Slumber', caption:'A cat asleep on the windowsill, sunlight striping its fur.', meta:'Daylight · Cat' },
  { src:'photography/33.jpg', title:'Stone Steps, Small Feast', caption:'A street cat eating on worn stone steps, the city passing above.', meta:'Monochrome · Cat' },
  { src:'photography/34.jpg', title:'Guarding the Steps', caption:'Standing over its meal on the steps, tail curled, entirely unbothered.', meta:'Monochrome · Cat' },
  { src:'photography/35.jpg', title:'Charminar, Once More', caption:'The crowd flowing toward Charminar under a bright, cloud-scattered sky.', meta:'Monochrome · Street' },
  { src:'photography/36.jpg', title:'The Market Below', caption:'The old city from above — a river of people pouring through the great arch and its bazaars.', meta:'Monochrome · Aerial' },
  { src:'photography/37.jpg', title:'Domes Over the Bazaar', caption:'Onion domes and old facades watching over a market street that never sits still.', meta:'Monochrome · Architecture' },
  { src:'photography/38.jpg', title:'The Red Wall Road', caption:'A wet road between a red wall and still water, vanishing into fog.', meta:'Fog · Minimal' },
  { src:'photography/39.jpg', title:'Her Doll, the Dark', caption:'A little girl looking up from the shadows, her doll held tight over one shoulder.', meta:'Monochrome · Portrait' },
  { src:'photography/40.jpg', title:'Green Behind the Fence', caption:'Trees glowing green behind a wire fence under a hard blue sky.', meta:'Daylight · Detail' },
  { src:'photography/41.jpg', title:'Moon Through Branches', caption:'The moon burning through thin cloud, framed by night branches.', meta:'Night · Sky' },
  { src:'photography/42.jpg', title:'Minaret in Grey', caption:'A white minaret with a golden crown standing quiet against a grey sky.', meta:'Overcast · Architecture' },
];
const WALLS = [
  { name:'Aurora', css:'linear-gradient(160deg,#042f2e,#0f766e 45%,#a3e635 130%)' },
  { name:'Dusk', css:'linear-gradient(160deg,#1e1b4b,#7c3aed 55%,#f472b6 130%)' },
  { name:'Ember', css:'linear-gradient(160deg,#431407,#c2410c 55%,#fbbf24 130%)' },
  { name:'Abyss', css:'linear-gradient(160deg,#020617,#0c4a6e 55%,#22d3ee 130%)' },
];

function useClock() {
  const [t, setT] = useState('');
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString('en-IN', { timeZone:'Asia/Kolkata', hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:true }).toUpperCase());
    f(); const i = setInterval(f, 1000); return () => clearInterval(i);
  }, []);
  return t;
}

function Counter({ m }) {
  const ref = useRef(null); const inView = useInView(ref, { once:true, margin:'-60px' }); const [val, setVal] = useState(0);
  useEffect(() => { if (!inView) return; const c = animate(0, m.v, { duration:1.8, ease:[.16,1,.3,1], onUpdate:v => setVal(v) }); return () => c.stop(); }, [inView, m.v]);
  const shown = m.dec ? val.toFixed(m.dec) : Math.round(val).toLocaleString('en-IN');
  return <div className="metric" ref={ref}><div className="num">{m.prefix||''}{shown}{m.suffix||''}</div><p>{m.label}</p></div>;
}

function Magnetic({ children, className, href, download, onClick }) {
  const ref = useRef(null);
  const move = e => { const r = ref.current.getBoundingClientRect(); ref.current.style.transform = `translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`; };
  const leave = () => { ref.current.style.transform = ''; };
  const Tag = href ? 'a' : 'button';
  return <Tag ref={ref} href={href} download={download} onClick={onClick} className={className} onMouseMove={move} onMouseLeave={leave} style={{ transition:'transform .25s cubic-bezier(.2,.8,.2,1), box-shadow .3s' }}>{children}</Tag>;
}

function Tilt({ children, className }) {
  const ref = useRef(null);
  const move = e => { const r = ref.current.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
    ref.current.style.transform = `perspective(1100px) rotateY(${(x-.5)*9}deg) rotateX(${(.5-y)*9}deg)`;
    ref.current.style.setProperty('--gx', x*100+'%'); ref.current.style.setProperty('--gy', y*100+'%'); };
  const leave = () => { ref.current.style.transform = ''; };
  return <div ref={ref} className={className} onMouseMove={move} onMouseLeave={leave} style={{ transition:'transform .35s cubic-bezier(.2,.8,.2,1)' }}>{children}<div className="glint" /></div>;
}

function Phone() {
  const [i, setI] = useState(0); const clock = useClock();
  useEffect(() => { const t = setInterval(() => setI(v => (v+1)%WALLS.length), 3200); return () => clearInterval(t); }, []);
  return <div className="phone" aria-label="WallSync rotating wallpapers">
    {WALLS.map((w,idx) => <div key={w.name} className="screen" style={{ background:w.css, opacity: idx===i?1:0 }} />)}
    <div className="notch" /><div className="time">{clock}</div>
    <AnimatePresence mode="wait"><motion.div key={i} className="label" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.5}}>{WALLS[i].name}</motion.div></AnimatePresence>
  </div>;
}

function HeroCanvas() {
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

export default function Page() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState('dark');
  const [modal, setModal] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [palette, setPalette] = useState(false);
  const [terminal, setTerminal] = useState(false);
  const [active, setActive] = useState('top');
  const [copied, setCopied] = useState(false);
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
          <div className="art parallax">{p.phone ? <Phone/> : <span className="big">{p.glyph}</span>}</div>
        </Tilt>
      </article>)}
    </div></section>

    <section id="github"><div className="wrap">
      <p className="eyebrow reveal">03 · GitHub</p>
      <h2 className="title reveal">GitHub,<br/>in the <em>open</em></h2>
      <p className="lede reveal">Public work, public receipts — the contribution graph and the repositories I've touched most recently.</p>
      <div className="gh-grid">
        <div className="card reveal">
          <h4>318 contributions · last year</h4>
          <p className="muted">45 active days · Latest push Dec 2026 · WallSync<br/>Snapshot · 16 Dec 2026</p>
          <div className="contrib" aria-hidden="true">{contrib.map((l,i)=><i key={i} className={l?'l'+l:''} />)}</div>
          <p className="muted mono" style={{fontSize:12}}>Less &nbsp;■ ■ ■ ■&nbsp; More</p>
          <p style={{marginTop:18}}><a className="link-btn" href={GH} target="_blank" rel="noreferrer">View live on GitHub ↗</a></p>
        </div>
        <div className="card reveal">
          <h4>Recent repositories</h4>
          {REPOS.map(r => <div className="repo" key={r.name}>
            <div><b>{r.name}</b><p>{r.desc}</p></div>
            <div className="meta">{r.lang && <>{r.lang}<br/></>}Updated<br/>{r.when}</div>
          </div>)}
        </div>
      </div>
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
      {PHOTOS.length ? <div className="gallery">
        {PHOTOS.map((ph,i) => <button key={ph.src} className={'frame reveal f'+(i%6)} onClick={()=>setPhoto(i)} aria-label={'Open photo: '+(ph.title||('Frame '+(i+1)))}>
          <img src={BASE+'/'+ph.src} alt={ph.title||('Photograph by Shoaib Ullah Khan')} loading="lazy" />
          <span className="frame-cap"><b>{ph.title||('Frame '+String(i+1).padStart(2,'0'))}</b>{ph.meta && <span>{ph.meta}</span>}</span>
        </button>)}
      </div> : <div className="gallery-empty reveal">
        <span className="mono">FRAMES BEING SELECTED</span>
        <p>The gallery is being curated from my own captures — no stock, no placeholders pretending to be mine. Check back shortly.</p>
      </div>}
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

    <AnimatePresence>{modal && <motion.div className="overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setModal(null)}>
      <motion.div className="modal" initial={{y:56,opacity:0,scale:.97}} animate={{y:0,opacity:1,scale:1}} exit={{y:40,opacity:0}} transition={{type:'spring',stiffness:210,damping:26}} onClick={e=>e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="close-x" onClick={()=>setModal(null)} aria-label="Close case study">✕</button>
        <p className="no mono" style={{color:'var(--gold)',fontSize:12,letterSpacing:'.3em',textTransform:'uppercase'}}>{modal.no} · {modal.cat}</p>
        <h3>{modal.title}<em>{modal.em}</em></h3>
        <p style={{color:'var(--muted)',marginTop:8}}>{modal.sub}</p>
        <div className="tags">{modal.tags.map(t=><span className="tag" key={t}>{t}</span>)}</div>
        {[['The problem',modal.cs.problem],['What I built',modal.cs.build],['Architecture',modal.cs.arch],['Decisions',modal.cs.decisions],['Results',modal.cs.results]].map(([h,p]) =>
          <div className="sec" key={h}><h5>{h}</h5><p>{p}</p></div>)}
        {modal.link && <p style={{marginTop:32}}><a className="link-btn" href={modal.link} target="_blank" rel="noreferrer">View on GitHub ↗</a></p>}
      </motion.div>
    </motion.div>}</AnimatePresence>

    <AnimatePresence>{photo !== null && PHOTOS[photo] && <Lightbox photos={PHOTOS} index={photo} setIndex={setPhoto} close={()=>setPhoto(null)} />}</AnimatePresence>
    <AnimatePresence>{palette && <Palette close={()=>setPalette(false)} go={go} toggleTheme={toggleTheme}
      openTerminal={()=>{setPalette(false);setTerminal(true);}} />}</AnimatePresence>
    <AnimatePresence>{terminal && <Terminal close={()=>setTerminal(false)} go={go} />}</AnimatePresence>
  </>;
}

function Cursor() {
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

function Constellation() {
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

function ContactForm() {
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

function Palette({ close, go, toggleTheme, openTerminal }) {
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

function Terminal({ close, go }) {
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

function Lightbox({ photos, index, setIndex, close }) {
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
