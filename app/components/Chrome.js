'use client';
/* Global chrome island: nav, theme, section dots, progress, cursor,
   command palette / terminal, reveal + active-section observers.
   Everything else on the page is server-rendered static markup. */
import { useCallback, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { SECTIONS } from '../data/portfolio';
import { Cursor, ProgressBar } from './ui';

/* Overlays load on first open only — not in the initial bundle. */
const Palette = dynamic(() => import('./overlays').then(m => m.Palette), { ssr: false });
const Terminal = dynamic(() => import('./overlays').then(m => m.Terminal), { ssr: false });

const SunIcon = () => <svg className="icon-sun"  width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
  <circle cx="12" cy="12" r="4" />
  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
</svg>;
const MoonIcon = () => <svg className="icon-moon"  width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
  <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
</svg>;

export function goTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  });
}

export default function Chrome() {
  const [theme, setTheme] = useState('dark');
  const [palette, setPalette] = useState(false);
  const [terminal, setTerminal] = useState(false);
  const [active, setActive] = useState('top');
  const [menu, setMenu] = useState(false);

  useEffect(() => { setTheme(document.documentElement.dataset.theme || 'dark'); }, []);

  /* Reveal-on-scroll for server-rendered .reveal elements. Content is only
     hidden when JS is present (html.js), so no-JS still shows everything. */
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window) ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(el => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }
    }, { rootMargin: '0px 0px -12% 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
    }, { rootMargin: '-40% 0px -55% 0px' });
    for (const [id] of SECTIONS) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  const go = useCallback(id => { setPalette(false); setMenu(false); goTo(id); }, []);

  useEffect(() => {
    let typed = '';
    const onKey = e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault(); setPalette(p => !p); return;
      }
      if (e.key === 'Escape') { setPalette(false); setTerminal(false); setMenu(false); return; }
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      typed = (typed + e.key.toLowerCase()).slice(-6);
      if (typed === 'shoaib') { setTerminal(true); typed = ''; }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      return next;
    });
  }, []);

  return <>
    <Cursor />
    <ProgressBar />
    <nav><div className="wrap nav-in">
      <a className="logo" href="#top" onClick={e => { e.preventDefault(); go('top'); }}>
        <span className="mark">S</span>
        <span>Shoaib Ullah Khan<small>Full Stack · MERN</small></span>
      </a>
      <div className="nav-links">{SECTIONS.slice(1, 7).map(([id, label]) =>
        <a key={id} href={'#' + id} onClick={e => { e.preventDefault(); go(id); }}>{label}</a>)}</div>
      <div className="nav-actions">
        <span className="pill"><span className="dot" />Open to work · Immediate</span>
        <button className="cmdk-btn" onClick={() => setPalette(true)} aria-label="Open command palette">
          <span className="kbd">Ctrl K</span>
        </button>
        <button className="icon-btn theme-toggle" onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-pressed={theme === 'light'}><span className="theme-icon" aria-hidden="true"><SunIcon /><MoonIcon /></span></button>
        <button className={'menu-btn' + (menu ? ' open' : '')} onClick={() => setMenu(m => !m)}
          aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu}
          aria-controls="mobile-menu"><span /><span /></button>
      </div>
    </div>
    {/* Origin-aware: the panel grows out of the menu button (top-right),
        it never just appears. Mobile only — desktop keeps inline links. */}
    <div id="mobile-menu" className={'mobile-menu' + (menu ? ' open' : '')}
      aria-hidden={!menu}>
      {SECTIONS.slice(1).map(([id, label]) =>
        <a key={id} href={'#' + id} tabIndex={menu ? 0 : -1}
          className={active === id ? 'active' : ''}
          onClick={e => { e.preventDefault(); go(id); }}>{label}</a>)}
    </div>
    </nav>

    <div className="dots">{SECTIONS.map(([id, label]) =>
      <button key={id} className={active === id ? 'active' : ''} onClick={() => go(id)}
        aria-label={label}><span>{label}</span></button>)}</div>

    {palette && <Palette close={() => setPalette(false)} go={go} toggleTheme={toggleTheme}
      openTerminal={() => { setPalette(false); setTerminal(true); }} />}
    {terminal && <Terminal close={() => setTerminal(false)} go={go} />}
  </>;
}
