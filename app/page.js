/* Server Component — static sections render to HTML at build time.
   Interactivity lives in small client islands:
   Chrome (nav/theme/palette/dots) · Work (case studies) ·
   Gallery (filters/lightbox) · ui primitives (clock, counters, canvas) ·
   GitHubLive (deferred API) · WallSyncPhone mockup.
   Content: app/data/portfolio.js */
import { BASE, EMAIL, GH, LI, METRICS } from './data/portfolio';
import Chrome from './components/Chrome';
import Work from './components/Work';
import Gallery from './components/Gallery';
import GitHubCards from './components/GitHubLive';
import Ascii from './components/Ascii';
import SkillSphere from './components/SkillSphere';
import { Clock, RoleLine, Counter, DecodeText, Magnetic, MagneticType,
  HeroCanvas, ContactForm, CopyEmail } from './components/ui';

/* Deterministic contribution-graph snapshot visual (labelled as such). */
const CONTRIB = Array.from({ length: 26 * 7 }, (_, i) => {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  const r = x - Math.floor(x);
  return r < .34 ? 0 : r < .55 ? 1 : r < .74 ? 2 : r < .9 ? 3 : 4;
});

export default function Page() {
  return <>
    <Chrome />

    {/* Brief cinematic intro — pure CSS, pointer-events:none, gone in
        ~0.6s and never blocks content or interaction. */}
    <div className="preloader" aria-hidden="true">
      <div className="name">{'Shoaib Ullah Khan'.split('').map((c, i) =>
        <span key={i} style={{ animationDelay: (.02 * i) + 's' }}>{c === ' ' ? ' ' : c}</span>)}</div>
      <div className="bar"><i /></div>
      <div className="sub">Full Stack · MERN · React</div>
    </div>

    <header className="hero" id="top">
      <HeroCanvas /><div className="hero-glow" />
      <Ascii variant="rings" cols={170} rows={52} className="ascii-hero" />
      <svg className="global-arcs" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path className="arc arc-main" d="M-40 620 Q600 -140 1240 560"/>
        <path className="arc arc-echo" d="M60 680 Q620 30 1160 630"/>
        <path className="arc arc-faint" d="M-80 470 Q560 -260 1280 420"/>
        <g className="arc-node"><circle className="halo" cx="600" cy="225" r="16"/><circle cx="600" cy="225" r="5"/></g>
        <g className="arc-node"><circle className="halo" cx="190" cy="394" r="13"/><circle cx="190" cy="394" r="4"/></g>
        <g className="arc-node"><circle className="halo" cx="1010" cy="355" r="13"/><circle cx="1010" cy="355" r="4"/></g>
      </svg>
      <div className="hero-corner tl">Portfolio © {new Date().getFullYear()}</div><div className="hero-corner tr">19.15° N · 77.32° E</div>
      <div className="hero-corner bl">React · Node · React Native</div><div className="hero-corner br">Scroll ↓</div>
      <div className="wrap" style={{ width: '100%' }}>
        <div className="hero-grid">
          <div>
            <p className="eyebrow hero-anim" style={{ animationDelay: '.05s' }}>Nanded, India · Remote worldwide</p>
            <h1 aria-label="Shoaib Ullah Khan">
              <span className="line" aria-hidden="true"><MagneticType text="SHOAIB" className="hero-line" style={{ animationDelay: '.1s' }} /></span>
              <span className="line" aria-hidden="true"><MagneticType text="Ullah Khan" em className="hero-line" style={{ animationDelay: '.2s' }} /></span>
            </h1>
            <RoleLine />
            <p className="intro">Four years turning ambitious ideas into production software — healthcare platforms, mobility apps and commerce systems — platforms scaled to <b>20,000 active users</b> at <b>99.9% uptime</b>, with apps at 50K+ and 100K+ Play Store downloads. React is my home ground; Node.js is where I make it scale.</p>
            <div className="cta-row">
              <Magnetic className="btn primary" href="#work">Explore my work ↓</Magnetic>
              <Magnetic className="btn ghost" href={BASE + '/Shoaib-Ullah-Khan-Resume.pdf'} download>Download résumé · PDF</Magnetic>
            </div>
            <div className="hero-meta">
              <span>Based · <b>Nanded, Maharashtra</b></span>
              <span>Open to · <b>Remote worldwide + relocation</b></span>
              <span>Availability · <b>Immediate joiner</b></span>
            </div>
          </div>
          <div className="portrait-wrap hero-anim" style={{ animationDelay: '.3s' }}>
            <div className="portrait-ring" />
            <div className="portrait"><img src={BASE + '/shoaib-portrait.webp'} fetchPriority="high" decoding="async" alt="Shoaib Ullah Khan in a suit and tie" /></div>
            <div className="chip c1 float"><b>~4 years</b><span>Shipping products</span></div>
            <div className="chip c2 float"><b>20,000</b><span>Active users scaled to</span></div>
          </div>
        </div>
        <div className="avail">
          <span><b>Open to remote worldwide</b> · IST (UTC+5:30), flexible overlap across time zones</span>
          <Clock className="clock" />
          <span>Relocation open · Nanded, India</span>
        </div>
      </div>
    </header>

    <div className="ethos"><Ascii variant="waves" cols={170} rows={30} className="ascii-ethos" /><div className="wrap"><p className="eyebrow">Ethos</p><p className="ethos-line reveal">I build for the <em>weird, hard problems</em> — where uptime, trust and craft actually matter.</p>
      <div className="domain-marquee" aria-hidden="true"><div className="skill-track">{[0,1].map(d=><span key={d} className="skill-track-half">{['Healthcare','Mobility','Commerce','Media','WallSync','Photography'].map(x=><span key={x}>{x}<i>✦</i></span>)}</span>)}</div></div></div></div>
    <section id="impact"><div className="wrap">
      <p className="eyebrow reveal">01 · Impact</p>
      <h2 className="title reveal">Impact,<br />in <em><DecodeText text="numbers" /></em></h2>
      <p className="lede reveal">Not vanity metrics — outcomes from production systems real people depend on every day.</p>
      <div className="metrics">{METRICS.map((m, i) => <Counter key={i} m={m} />)}</div>
    </div></section>

    <section id="work"><div className="wrap">
      <p className="eyebrow reveal">02 · Selected work</p>
      <h2 className="title reveal">Selected<br /><em>work</em></h2>
      <p className="lede reveal">Healthcare, mobility, commerce, media — and one passion project I build for the love of it.</p>
      <Work />
    </div></section>

    <section className="archive"><div className="wrap"><p className="eyebrow reveal">Index</p>
      {[['WallSync','Product · Android + backend','2026'],['SimpleChime','Healthcare CRM','2025'],['Shahen','Mobility apps','2022—25'],['Ever Shop','E-commerce','2021—22'],['Photography','42 frames, own captures','Ongoing']].map(([t,c,y])=>
      <div className="archive-row reveal" key={t}><b>{t}</b><span>{c}</span><span className="mono">{y}</span></div>)}
      </div></section>
    <section id="github"><div className="wrap">
      <p className="eyebrow reveal">03 · GitHub</p>
      <h2 className="title reveal">GitHub,<br />in the <em>open</em></h2>
      <p className="lede reveal">Public work, public receipts — the contribution graph and the repositories I've touched most recently.</p>
      <GitHubCards contrib={CONTRIB} />
      <div className="proof reveal">
        <div><h4>Proof, <em>not praise.</em></h4>
          <p className="muted" style={{ color: 'var(--muted)', lineHeight: 1.75, marginTop: 14, fontWeight: 340 }}>I don't publish testimonials I can't point you to. Verify the work directly instead — the code, the profile and the résumé are all one click away. References available on request.</p></div>
        <div className="links">
          <a href={GH} target="_blank" rel="noreferrer">GitHub — code &amp; activity ↗</a>
          <a href={LI} target="_blank" rel="noreferrer">LinkedIn — roles &amp; history ↗</a>
          <a href={BASE + '/Shoaib-Ullah-Khan-Resume.pdf'} download>Résumé — PDF download ↓</a>
        </div>
      </div>
    </div></section>

    <section id="experience"><div className="wrap">
      <p className="eyebrow reveal">04 · Experience</p>
      <h2 className="title reveal">The<br /><em>journey</em></h2>
      <p className="lede reveal">From first storefront to full-stack ownership — four years, three teams, and an independent build since — one standard: ship it properly.</p>
      <div className="timeline">
        <div className="job reveal"><p className="when">Jun 2025 — Now · Independent</p>
          <h4>Founder-Developer <span>· WallSync</span></h4><p className="where">Independent product build</p>
          <p>Building <b>WallSync</b> end to end since Falkondata — a React Native wallpaper app and its Node.js/Express backend, seven licence-clean providers, 288 automated tests, founder-approved merges. Open to the right team; building properly until then.</p><p className="stack-line">Stack: React Native · Node.js · Express · Kotlin · REST APIs</p></div>
        <div className="job reveal"><p className="when">Apr 2025 — May 2025 · Remote</p>
          <h4>Full Stack Developer <span>· Falkondata</span></h4><p className="where">Falkon Data Solutions</p>
          <p>Built on <b>SimpleChime</b>, a healthcare CRM and appointment platform — full-stack features across React interfaces and Node.js APIs in a domain where uptime and accuracy are non-negotiable.</p><p className="stack-line">Stack: React · Node.js · Express · MongoDB · REST APIs</p></div>
        <div className="job reveal"><p className="when">Nov 2022 — Feb 2025 · Hyderabad</p>
          <h4>Full Stack (MERN) Developer <span>· Intware Technology</span></h4><p className="where">Mobility & media products — Shahen · Hit Radio</p>
          <p>The deep end: <b>React Native rider and Captain/driver apps</b> plus the MERN services behind them. Scaled platforms from <b>10,000 to 20,000 users</b>, handled <b>10,000+ daily API requests</b>, held <b>99.9% uptime</b> and cut API response times by up to <b>50%</b>. Also shipped <b>Hit Radio</b>, a live streaming app with a CMS behind it — now at <b>100K+ downloads</b> on Google Play.</p><p className="stack-line">Stack: React Native · React · Node.js · MongoDB · Redux</p></div>
        <div className="job reveal"><p className="when">Sep 2021 — Nov 2022 · Nanded</p>
          <h4>Front End Developer <span>· Tekisky Pvt. Ltd.</span></h4><p className="where">E-commerce — Ever Shop</p>
          <p>Started in the browser and fell for it — crafting the <b>Ever Shop</b> e-commerce experience and learning that great front ends are equal parts engineering and empathy.</p><p className="stack-line">Stack: React · JavaScript · HTML · CSS · REST APIs</p></div>
      </div>
    </div></section>

    <section id="craft" className="has-ascii"><Ascii variant="rain" cols={124} rows={34} className="ascii-craft" /><div className="wrap">
      <p className="eyebrow reveal">05 · Craft</p>
      <h2 className="title reveal">The<br /><em>craft</em></h2>
      <p className="lede reveal">A focused toolkit, honed in production — every tool here has shipped real features to real users.</p>
      <div className="skill-marquee reveal" aria-hidden="true"><div className="skill-track">
        {[0,1].map(dup => <span key={dup} className="skill-track-half">
          {['React','Node.js','React Native','JavaScript','Express','MongoDB','Redux','Docker','CI/CD','Jest'].map(skill =>
            <span key={skill}>{skill}<i>/</i></span>)}
        </span>)}
      </div></div>
      <SkillSphere />
      <div className="skill-index">
        {[
          ['01','Front End','Interfaces people remember — component systems, state architecture and motion with restraint.',
            [['React','home ground'],['JavaScript'],['Redux'],['Tailwind CSS'],['Material UI'],['Bootstrap']]],
          ['02','Mobile','Rider and driver apps shipped to real users, wired to the same APIs as the web.',
            [['React Native','shipped'],['Redux'],['REST integration'],['JWT / OAuth']]],
          ['03','Back End','The scale layer — 10,000+ daily API requests held at 99.9% uptime.',
            [['Node.js','scale'],['Express.js'],['REST APIs'],['MongoDB'],['SQL'],['Microservices']]],
          ['04','Delivery','Tested, containerised and shipped properly — not thrown over the wall.',
            [['Docker'],['Jenkins · CI/CD'],['Git / GitHub'],['Jest'],['Agile / Scrum']]],
        ].map(([no, name, context, skills]) =>
          <article className="skill-row reveal" key={name} tabIndex={0}>
            <span className="s-no">{no}</span>
            <div className="s-main"><h3>{name}</h3><p>{context}</p></div>
            <ul className="s-list">{skills.map(([skill, note]) =>
              <li key={skill}>{skill}{note && <em>{note}</em>}</li>)}</ul>
            <span className="s-arrow" aria-hidden="true">↗</span>
          </article>)}
      </div>
      <p className="skill-note reveal">Depth where it counts — <b>React deepest</b>, Node.js close behind, everything else proven in production. No percentage bars; the work above is the evidence.</p>
    </div></section>

    <section id="about"><div className="wrap">
      <p className="eyebrow reveal">06 · About</p>
      <h2 className="title reveal">Beyond the<br /><em>code</em></h2>
      <p className="quote reveal">“I don't just build features — I build the <em>feeling</em> that a product was made by someone who cared.”</p>
      <div className="about-cols">
        <p className="reveal">I'm a <b>perfectionist by temperament</b> and a pragmatist by experience. Four years across healthcare, mobility and commerce taught me that elegance and engineering aren't rivals — the cleanest interface usually sits on the cleanest architecture.</p>
        <p className="reveal">Today I build <b>WallSync</b> end-to-end as my own product, and I'm looking for a team where that same ownership — design sensibility, API depth, testing discipline, CI/CD rigour — compounds into something users love.</p>
      </div>
      <div className="edu reveal"><span className="mono" style={{ fontSize: 12, letterSpacing: '.2em' }}>2016 — 2019 · FIRST CLASS</span>
        <b>Bachelor of Computer Applications</b><span>Sabarmati University</span></div>
    </div></section>


    <section id="contact" className="has-ascii"><Ascii variant="waves" cols={124} rows={30} className="ascii-contact" /><div className="wrap">
      <p className="eyebrow reveal">07 · Contact</p>
      <div className="contact-grid">
        <div>
          <h2 className="title reveal">Let's build<br />something <em>beautiful.</em></h2>
          <p className="lede reveal">Open to remote roles worldwide and relocation. Immediate joiner — my next commit could be for your team.</p>
          <div className="cta-row reveal">
            <Magnetic className="btn primary" href={'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Opportunity for Shoaib Ullah Khan')}>Start a conversation</Magnetic>
            <Magnetic className="btn ghost" href={BASE + '/Shoaib-Ullah-Khan-Resume.pdf'} download>Download résumé · PDF</Magnetic>
          </div>
          <div className="email-row reveal"><span className="addr">{EMAIL}</span><CopyEmail /></div>
        </div>
        <ContactForm />
      </div>
    </div></section>

    <section id="photography"><div className="wrap">
      <p className="eyebrow reveal">08 · Photography</p>
      <h2 className="title reveal">Through<br />my <em>lens</em></h2>
      <p className="lede reveal">Photography is my other craft — the same obsession with light, composition and detail that shapes my interfaces, pointed at the real world. I shoot, I edit in Lightroom, and I chase the frames most people walk past. These are my own captures; click any frame to see it full-screen.</p>
      <Gallery />
    </div></section>

    <footer><Ascii variant="rain" cols={170} rows={44} className="ascii-foot" /><div className="wrap"><div className="foot-mark" aria-hidden="true">SHOAIB<em>.</em></div></div><div className="wrap foot">
      <span>© {new Date().getFullYear()} Shoaib Ullah Khan · Nanded, Maharashtra, India</span>
      <span>Psst — type <b className="mono">shoaib</b> anywhere, or press <span className="kbd">Ctrl K</span></span>
      <span style={{ display: 'flex', gap: 24 }}>
        <a href={GH} target="_blank" rel="noreferrer">GitHub</a>
        <a href={LI} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="#top">Back to top ↑</a>
      </span>
    </div></footer>
  </>;
}
