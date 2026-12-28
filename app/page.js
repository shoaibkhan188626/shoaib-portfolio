/* Server Component — static sections render to HTML at build time.
   Interactivity lives in small client islands:
   Chrome (nav/theme/palette/dots) · Work (case studies) ·
   Gallery (filters/lightbox) · ui primitives (clock, magnetic) ·
   GitHubLive (deferred API) · WallSyncPhone mockup.
   Content: app/data/portfolio.js */
import { BASE, EMAIL, GH, LI } from './data/portfolio';
import Chrome from './components/Chrome';
import Work from './components/Work';
import Gallery from './components/Gallery';
import GitHubCards from './components/GitHubLive';
import Ascii from './components/Ascii';
import { Clock, Magnetic, MagneticType, ContactForm, CopyEmail, MorphArrow, DotField } from './components/ui';

const RESUME = BASE + '/Shoaib-Ullah-Khan-Resume.pdf';

const HERO_STATS = [
  ['~4 yrs', 'shipping production apps'],
  ['100K+', 'Play Store downloads · Hit Radio'],
  ['550+', 'automated tests · WallSync'],
];

const SKILLS = [
  ['01', 'Front End', 'Interfaces people remember — component systems, state architecture and motion with restraint.',
    [['React', 'home ground'], ['Next.js'], ['TypeScript'], ['JavaScript'], ['TanStack Query'], ['Redux Toolkit'], ['Zustand'], ['Tailwind CSS'], ['SSR / SSG / ISR'], ['Vite / Webpack']]],
  ['02', 'Mobile & Desktop', 'Rider, driver and music apps shipped to real users, wired to the same APIs as the web.',
    [['React Native', 'shipped'], ['Android SDK'], ['Native Modules'], ['Kotlin'], ['Tauri'], ['Offline-first'], ['JWT / OAuth']]],
  ['03', 'Back End', 'The service layer — REST APIs, auth and data modelling behind the apps above.',
    [['Node.js', 'scale'], ['Express.js'], ['NestJS'], ['GraphQL'], ['Socket.IO'], ['Microservices'], ['Swagger / OpenAPI'], ['Webhooks'], ['Background jobs']]],
  ['04', 'Data & Cloud', 'Databases, caching and edge/serverless deployment.',
    [['MongoDB'], ['PostgreSQL'], ['Prisma ORM'], ['Mongoose'], ['Redis'], ['SQL'], ['Cloudflare Workers / D1 / KV'], ['AWS Lambda / API Gateway / IAM']]],
  ['05', 'AI & Automation', 'AI-powered features built into real products, not demos.',
    [['LLM Integration'], ['OpenAI API'], ['RAG'], ['AI Agents'], ['Agentic Workflows'], ['MCP'], ['Prompt Engineering'], ['Vector Databases'], ['Semantic Search'], ['Function Calling']]],
  ['06', 'Delivery & Quality', 'Tested, containerised and shipped properly — not thrown over the wall.',
    [['Docker'], ['GitHub Actions'], ['Jenkins · CI/CD'], ['Jest'], ['Playwright'], ['React Testing Library'], ['Supertest'], ['Nginx / Linux'], ['SOLID / Clean Architecture']]],
];

export default function Page() {
  return <>
    <Chrome />

    {/* Brief cinematic intro — pure CSS, pointer-events:none, gone in
        ~0.6s and never blocks content or interaction. */}
    <div className="preloader" aria-hidden="true">
      <div className="name">{'Shoaib Ullah Khan'.split('').map((c, i) =>
        <span key={i} style={{ animationDelay: (.02 * i) + 's' }}>{c === ' ' ? ' ' : c}</span>)}</div>
      <div className="bar"><i /></div>
      <div className="sub">Full Stack · MERN · React</div>
    </div>

    <header className="hero" id="top">
      <div className="hero-glow" />
      <Ascii variant="rings" cols={210} rows={84} className="ascii-hero" />
      <DotField />
      <div className="wrap" style={{ width: '100%' }}>
        <div className="hero-grid">
          <div>
            <div className="hero-eyebrow hero-anim" style={{ animationDelay: '.05s' }}>
              <img className="hero-avatar" src={BASE + '/shoaib-portrait.webp'} alt="" width="48" height="48" />
              <p className="eyebrow">Nanded · Remote worldwide</p>
            </div>
            <h1 aria-label="Shoaib Ullah Khan">
              <span className="line" aria-hidden="true"><MagneticType text="SHOAIB" className="hero-line" style={{ animationDelay: '.1s' }} /></span>
              <span className="line" aria-hidden="true"><MagneticType text="Ullah Khan" em className="hero-line" style={{ animationDelay: '.2s' }} /></span>
            </h1>
            <p className="role-line">Full Stack MERN Developer<span className="caret" aria-hidden="true" /></p>
            <p className="intro">Four years turning ambitious ideas into production software — a healthcare CRM, two-sided mobility apps, a live radio platform and AI-powered products. React is my home ground; Node.js is where I make it scale.</p>
            <dl className="hero-stats">
              {HERO_STATS.map(([v, l]) => <div key={l}><dt>{v}</dt><dd>{l}</dd></div>)}
            </dl>
            <div className="cta-row">
              <Magnetic className="btn primary" href="#work">Explore my work <MorphArrow dir="s" /></Magnetic>
              <a className="text-link" href={RESUME} download>Download résumé (PDF)</a>
            </div>
          </div>
          <div className="portrait-wrap hero-anim" style={{ animationDelay: '.3s' }}>
            <div className="portrait-ring" />
            <div className="portrait"><img src={BASE + '/shoaib-portrait.webp'} fetchPriority="high" decoding="async" alt="Shoaib Ullah Khan in a suit and tie" /></div>
          </div>
        </div>
        <div className="avail">
          <span><b>Open to remote worldwide + relocation</b> · IST (UTC+5:30), flexible overlap</span>
          <Clock className="clock" />
        </div>
      </div>
    </header>

    <div className="ethos"><div className="wrap"><p className="eyebrow">Ethos</p><p className="ethos-line reveal">I build for the <em>weird, hard problems</em> — where uptime, trust and craft actually matter.</p></div></div>

    <section id="work"><div className="wrap">
      <p className="eyebrow reveal">01 · Selected work</p>
      <h2 className="title compact reveal">Selected work</h2>
      <p className="lede reveal">Healthcare, mobility, commerce, media — and one passion project I build for the love of it.</p>
      <Work />
    </div></section>

    <section id="experience"><div className="wrap">
      <p className="eyebrow reveal">02 · Experience</p>
      <h2 className="title compact reveal">The journey so far</h2>
      <p className="lede reveal">From first storefront to full-stack ownership — four years, three teams, and an independent build since — one standard: ship it properly.</p>
      <div className="timeline">
        <div className="job reveal"><p className="when">Jun 2025 — Now · Independent</p>
          <h4>Independent Product Build <span>· WallSync</span></h4><p className="where">Independent product build</p>
          <p>Building <b>WallSync</b> end to end — a React Native wallpaper app and its Cloudflare Workers backend aggregating seven licence-clean providers, guarded by 550+ automated tests, licence validation and caching with honest failure handling. Open to the right team; building properly until then.</p><p className="stack-line">Stack: React Native · Cloudflare Workers · Kotlin · REST APIs</p></div>
        <div className="job reveal"><p className="when">Apr 2025 — May 2025 · Remote</p>
          <h4>Full Stack Developer <span>· Falkondata</span></h4><p className="where">Falkon Data Solutions</p>
          <p>Built on <b>SimpleChime</b>, a healthcare CRM and appointment platform — full-stack features across React interfaces and Node.js APIs in a domain where uptime and accuracy are non-negotiable.</p><p className="stack-line">Stack: React · Node.js · Express · MongoDB · REST APIs</p></div>
        <div className="job reveal"><p className="when">Nov 2022 — Feb 2025 · Hyderabad</p>
          <h4>Full Stack (MERN) Developer <span>· Intware Technology</span></h4><p className="where">Mobility & media products — Shahen · Hit Radio</p>
          <p>The deep end: <b>React Native rider and Captain/driver apps</b> for a Saudi truck-booking platform — geo-fencing, live tracking and payments — plus the MERN services behind them. Also shipped <b>Hit Radio</b>, a live streaming app with a CMS behind it — <b>100K+ downloads</b> on Google Play (store total).</p><p className="stack-line">Stack: React Native · React · Node.js · MongoDB · Redux</p></div>
        <div className="job reveal"><p className="when">Sep 2021 — Nov 2022 · Nanded</p>
          <h4>Front End Developer <span>· Tekisky Pvt. Ltd.</span></h4><p className="where">E-commerce — Ever Shop</p>
          <p>Started in the browser and fell for it — crafting the <b>Ever Shop</b> e-commerce experience and learning that great front ends are equal parts engineering and empathy.</p><p className="stack-line">Stack: React · JavaScript · HTML · CSS · REST APIs</p></div>
      </div>

      <div className="about-block">
        <p className="quote reveal">“I don't just build features — I build the <em>feeling</em> that a product was made by someone who cared.”</p>
        <div className="about-cols">
          <p className="reveal">I'm a <b>perfectionist by temperament</b> and a pragmatist by experience. Four years across healthcare, mobility and commerce taught me that elegance and engineering aren't rivals — the cleanest interface usually sits on the cleanest architecture.</p>
          <p className="reveal">Today I build <b>WallSync</b> end-to-end as my own product, and I'm looking for a team where that same ownership — design sensibility, API depth, testing discipline, CI/CD rigour — compounds into something users love.</p>
        </div>
        <div className="edu reveal"><span className="mono" style={{ fontSize: 12, letterSpacing: '.2em' }}>2016 — 2019 · FIRST CLASS</span>
          <b>Bachelor of Computer Applications</b><span>Sabarmati University</span></div>
      </div>
    </div></section>

    <section id="github" className="proof-section"><div className="wrap">
      <p className="eyebrow reveal">03 · Proof</p>
      <div className="proof-head">
        <h2 className="title compact reveal">Proof, not praise.</h2>
        <div className="proof-links reveal">
          <a href={GH} target="_blank" rel="noreferrer">GitHub <MorphArrow /></a>
          <a href={LI} target="_blank" rel="noreferrer">LinkedIn <MorphArrow /></a>
          <a href={RESUME} download>Résumé <MorphArrow dir="s" /></a>
        </div>
      </div>
      <p className="lede reveal">No testimonials I can&apos;t point you to — the code, the profile and the résumé are one click away. References on request.</p>
      <GitHubCards />
    </div></section>

    <section id="craft"><div className="wrap">
      <p className="eyebrow reveal">04 · Craft</p>
      <h2 className="title compact reveal">The toolkit</h2>
      <p className="lede reveal">Honed in production — every tool here has shipped real features to real users.</p>
      <div className="skill-index">
        {SKILLS.map(([no, name, context, skills]) =>
          <article className="skill-row reveal" key={name} tabIndex={0}>
            <span className="s-no">{no}</span>
            <div className="s-main"><h3>{name}</h3><p>{context}</p></div>
            <ul className="s-list">{skills.map(([skill, note]) =>
              <li key={skill}>{skill}{note && <em>{note}</em>}</li>)}</ul>
            <MorphArrow className="s-arrow" />
          </article>)}
      </div>
      <p className="skill-note reveal">Depth where it counts — <b>React deepest</b>, Node.js close behind, everything else proven in production. No percentage bars; the work above is the evidence.</p>
    </div></section>

    <section id="photography"><div className="wrap">
      <p className="eyebrow reveal">05 · Photography</p>
      <h2 className="title compact reveal">Through my lens</h2>
      <p className="lede reveal">My other craft — the same obsession with light, composition and detail, pointed at the real world. Every frame is my own capture, edited in Lightroom.</p>
      <Gallery />
    </div></section>

    <section id="contact" className="contact-section"><div className="wrap">
      <p className="eyebrow reveal">06 · Contact</p>
      <div className="contact-grid">
        <div>
          <h2 className="title reveal">Let&apos;s build<br />something <em>beautiful.</em></h2>
          <p className="lede reveal">Open to remote roles worldwide and relocation. Immediate joiner — my next commit could be for your team.</p>
          <div className="cta-row reveal">
            <Magnetic className="btn primary" href={'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Opportunity for Shoaib Ullah Khan')}>Start a conversation</Magnetic>
            <a className="text-link" href={RESUME} download>Download résumé (PDF)</a>
          </div>
          <div className="email-row reveal"><span className="addr">{EMAIL}</span><CopyEmail /></div>
        </div>
        <ContactForm />
      </div>
    </div></section>

    <footer><Ascii variant="rain" cols={170} rows={44} className="ascii-foot" /><div className="wrap"><div className="foot-mark" aria-hidden="true">SHOAIB<em>.</em></div></div><div className="wrap foot">
      <span>© {new Date().getFullYear()} Shoaib Ullah Khan · Nanded, Maharashtra, India</span>
      <span>Psst — type <b className="mono">shoaib</b> anywhere, or press <span className="kbd">Ctrl K</span></span>
      <span style={{ display: 'flex', gap: 24 }}>
        <a href={GH} target="_blank" rel="noreferrer">GitHub</a>
        <a href={LI} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href="#top">Back to top <MorphArrow dir="n" /></a>
      </span>
    </div></footer>
  </>;
}
