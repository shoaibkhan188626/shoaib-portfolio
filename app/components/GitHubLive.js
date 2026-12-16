'use client';
/* Live GitHub data from the public REST API (no token, client-side).
   Falls back to the dated snapshot in app/data/portfolio.js if the API
   is unreachable or rate-limited — and says which one you're looking at. */
import { memo, useEffect, useRef, useState } from 'react';
import { GH, REPOS } from '../data/portfolio';

const fmtDate = iso => new Date(iso).toLocaleDateString('en-IN',
  { day: 'numeric', month: 'short', year: 'numeric' });

export function useGitHub(enabled) {
  const [state, setState] = useState({ live: false, user: null, repos: REPOS });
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
        const repos = (await rRes.json())
          .filter(r => !r.fork && r.name !== 'shoaibkhan188626')
          .slice(0, 6)
          .map(r => ({
            name: r.name,
            desc: r.description || 'Public repository — see GitHub for details.',
            lang: r.language || '',
            stars: r.stargazers_count,
            when: fmtDate(r.pushed_at),
            url: r.html_url,
          }));
        if (!cancelled && repos.length) setState({ live: true, user, repos });
      } catch (e) { /* snapshot fallback stays */ }
    })();
    return () => { cancelled = true; };
  }, [enabled]);
  return state;
}

export default memo(function GitHubCards({ contrib }) {
  const ref = useRef(null); const [near, setNear] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin:'400px' });
    io.observe(el); return () => io.disconnect(); }, []);
  const { live, user, repos } = useGitHub(near);
  return <div className="gh-grid" ref={ref}>
    <div className="card reveal">
      <h4>{live && user
        ? `${user.public_repos} public repositories`
        : '318 contributions · last year'}</h4>
      <p className="muted">
        {live && user
          ? <>{user.followers} followers · on GitHub since {new Date(user.created_at).getFullYear()}
              <br /><span className="live-dot" /> Live from the GitHub API · just now</>
          : <>45 active days · Latest push Dec 2026 · WallSync<br />Snapshot · 16 Dec 2026</>}
      </p>
      <div className="contrib" aria-hidden="true">{contrib.map((l, i) => <i key={i} className={l ? 'l' + l : ''} />)}</div>
      <p className="muted mono" style={{ fontSize: 12 }}>Less &nbsp;■ ■ ■ ■&nbsp; More</p>
      <p style={{ marginTop: 18 }}><a className="link-btn" href={GH} target="_blank" rel="noreferrer">View live on GitHub ↗</a></p>
    </div>
    <div className="card reveal">
      <h4>Recent repositories {live && <span className="live-tag">LIVE</span>}</h4>
      {repos.map(r => <div className="repo" key={r.name}>
        <div>
          <b>{r.url
            ? <a href={r.url} target="_blank" rel="noreferrer">{r.name} ↗</a>
            : r.name}</b>
          <p>{r.desc}</p>
        </div>
        <div className="meta">{r.lang && <>{r.lang}<br /></>}
          {typeof r.stars === 'number' && <>★ {r.stars}<br /></>}
          Updated<br />{r.when}</div>
      </div>)}
    </div>
  </div>;
});
