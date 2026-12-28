'use client';
/* Live GitHub data from the public REST API (no token, client-side).
   Only repositories with a real description are shown, so the strip
   never lists placeholder copy. Falls back to the curated snapshot in
   app/data/portfolio.js if the API is unreachable or rate-limited. */
import { memo, useEffect, useRef, useState } from 'react';
import { GH, REPOS } from '../data/portfolio';
import { MorphArrow } from './ui';

const SHOWN = 3;

const fmtDate = iso => new Date(iso).toLocaleDateString('en-IN',
  { day: 'numeric', month: 'short', year: 'numeric' });

export function useGitHub(enabled) {
  const [state, setState] = useState({ live: false, user: null, repos: REPOS.slice(0, SHOWN) });
  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    (async () => {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch('https://api.github.com/users/shoaibkhan188626'),
          fetch('https://api.github.com/users/shoaibkhan188626/repos?sort=updated&per_page=30'),
        ]);
        if (!uRes.ok || !rRes.ok) return;
        const user = await uRes.json();
        const described = (await rRes.json())
          .filter(r => !r.fork && r.description && r.name !== 'shoaibkhan188626')
          .slice(0, SHOWN)
          .map(r => ({
            name: r.name,
            desc: r.description,
            lang: r.language || '',
            when: fmtDate(r.pushed_at),
            url: r.html_url,
          }));
        const repos = described.length === SHOWN ? described : REPOS.slice(0, SHOWN);
        if (!cancelled) setState({ live: described.length === SHOWN, user, repos });
      } catch (e) { /* snapshot fallback stays */ }
    })();
    return () => { cancelled = true; };
  }, [enabled]);
  return state;
}

export default memo(function GitHubCards() {
  const ref = useRef(null); const [near, setNear] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin:'400px' });
    io.observe(el); return () => io.disconnect(); }, []);
  const { live, user, repos } = useGitHub(near);
  return <div className="gh-strip reveal" ref={ref}>
    <div className="gh-stat">
      <b>{user ? user.public_repos : '50+'}</b>
      <span>public repositories{user ? ` · on GitHub since ${new Date(user.created_at).getFullYear()}` : ''}</span>
      {live && <span className="gh-live"><span className="live-dot" />Live from GitHub</span>}
    </div>
    {repos.map(r => <a className="gh-repo" key={r.name} href={r.url || GH + '/' + r.name} target="_blank" rel="noreferrer">
      <b>{r.name} <MorphArrow /></b>
      <p>{r.desc}</p>
      <span className="gh-meta">{[r.lang, 'Updated ' + r.when].filter(Boolean).join(' · ')}</span>
    </a>)}
  </div>;
});
