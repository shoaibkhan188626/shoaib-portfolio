'use client';
/* Interactive 3D skill sphere — lightweight canvas 2D projection of a
   Fibonacci sphere (no Three.js/WebGL). ~23 text labels per frame is
   trivial work; capped at ~40fps idle, pauses offscreen / when the tab
   is hidden, DPR capped, drag + hover + keyboard, reduced-motion gets a
   static sphere that only moves when dragged. B/W/R only. */
import { memo, useEffect, useRef } from 'react';
import Ascii from './Ascii';

/* Resume-true skills. Core three render larger, serif-italic, red. */
const SKILLS = [
  ['React', 1], ['Node.js', 1], ['React Native', 1],
  ['JavaScript'], ['Express.js'], ['MongoDB'], ['Redux'],
  ['Tailwind CSS'], ['Material UI'], ['Bootstrap'], ['REST APIs'],
  ['SQL'], ['Microservices'], ['Docker'], ['Jenkins'], ['CI/CD'],
  ['Git'], ['GitHub'], ['Jest'], ['JWT / OAuth'], ['HTML'], ['CSS'],
  ['Agile / Scrum'],
];

const SkillSphere = memo(function SkillSphere() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current, canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(pointer:fine)').matches;

    /* Fibonacci sphere — even distribution, no clumping at the poles. */
    const n = SKILLS.length, golden = Math.PI * (3 - Math.sqrt(5));
    const pts = SKILLS.map(([label, core], i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const t = golden * i;
      return { label, core: !!core, x: Math.cos(t) * r, y, z: Math.sin(t) * r };
    });

    let W = 0, H = 0, raf = 0, visible = false, last = 0;
    let rotX = -0.34, rotY = 0.6;
    let velY = 0.0038, velX = 0;          // rad per 16.7ms frame
    let hoverVelY = null, hoverTilt = null, hoverIdx = -1;
    let dragging = false, dragMoved = 0, lastPX = 0, lastPY = 0;
    let projected = [];

    const resize = () => {
      W = wrap.clientWidth; H = wrap.clientHeight;
      const dpr = Math.min(devicePixelRatio || 1, W < 640 ? 1.25 : 1.5);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    function draw() {
      if (!W) return;
      const light = document.documentElement.dataset.theme === 'light';
      const ink = light ? '0,0,0' : '255,255,255';
      const red = light ? '217,4,41' : '255,43,43';
      const cx = W / 2, cy = H / 2;
      const R = Math.min(W, H) * (W < 640 ? 0.335 : 0.375);
      ctx.clearRect(0, 0, W, H);

      /* Faint core glow + orbit rings for depth. */
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.25);
      glow.addColorStop(0, `rgba(${red},${light ? 0.07 : 0.1})`);
      glow.addColorStop(1, `rgba(${red},0)`);
      ctx.fillStyle = glow;
      ctx.fillRect(cx - R * 1.3, cy - R * 1.3, R * 2.6, R * 2.6);

      ctx.save();
      ctx.translate(cx, cy);
      const ring = (rx, ry, rot, style, dash) => {
        ctx.save(); ctx.rotate(rot);
        ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = style; ctx.lineWidth = 1;
        ctx.setLineDash(dash || []); ctx.stroke(); ctx.restore();
      };
      ring(R * 1.14, R * 0.4, -0.32, `rgba(${red},0.4)`, [5, 7]);
      ring(R * 1.14, R * 0.4, 0.55, `rgba(${ink},0.16)`, [2, 8]);
      ring(R * 1.02, R * 1.02, 0, `rgba(${ink},0.1)`);
      ctx.restore();

      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      projected = pts.map((p, i) => {
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const persp = 3.2 / (3.2 - z2);
        return {
          i, label: p.label, core: p.core, z: z2,
          sx: cx + x1 * R * persp, sy: cy + y2 * R * persp, persp,
        };
      }).sort((a, b) => a.z - b.z); // back to front

      const base = W < 640 ? 12 : W < 900 ? 13.5 : 15;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const p of projected) {
        const t = (p.z + 1) / 2; // 0 back, 1 front
        const hovered = p.i === hoverIdx;
        const size = base * (p.core ? 1.5 : 1) * (0.68 + 0.5 * t) * p.persp
          * (hovered ? 1.22 : 1);
        ctx.font = p.core
          ? `italic 560 ${size}px Georgia, 'Times New Roman', serif`
          : `500 ${size}px ui-monospace, SFMono-Regular, Menlo, monospace`;
        const alpha = hovered ? 1 : 0.16 + 0.84 * Math.pow(t, 1.5);
        ctx.fillStyle = (p.core || hovered)
          ? `rgba(${red},${Math.max(alpha, p.core ? 0.45 : alpha)})`
          : `rgba(${ink},${alpha})`;
        if (hovered) {
          ctx.shadowColor = `rgba(${red},0.65)`;
          ctx.shadowBlur = 16;
        }
        ctx.fillText(p.core ? p.label : p.label.toUpperCase(), p.sx, p.sy);
        ctx.shadowBlur = 0;
        /* Node dot under front-facing labels. */
        if (t > 0.72) {
          ctx.beginPath();
          ctx.arc(p.sx, p.sy + size * 0.72, hovered ? 3 : 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${red},${alpha})`;
          ctx.fill();
        }
      }
    }

    const step = now => {
      raf = 0;
      if (!visible || document.hidden) return;
      const minGap = dragging ? 0 : 25; // ~40fps idle is plenty
      if (now - last >= minGap) {
        const dt = Math.min(3, (now - last) / 16.7 || 1);
        last = now;
        if (!dragging) {
          const targetVel = hoverVelY !== null ? hoverVelY : 0.0038;
          velY += (targetVel - velY) * 0.045 * dt;
          velX *= Math.pow(0.94, dt);
          rotY += velY * dt;
          rotX += velX * dt;
          if (hoverTilt !== null) rotX += (hoverTilt - rotX) * 0.05 * dt;
          else rotX += (-0.34 - rotX) * 0.012 * dt;
          rotX = Math.max(-1.15, Math.min(1.15, rotX));
        }
        draw();
      }
      raf = requestAnimationFrame(step);
    };
    const kick = () => {
      if (reduced) { draw(); return; }
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(step);
    };

    const pick = (px, py) => {
      let best = -1, bestD = 46;
      for (const p of projected) {
        if (p.z < -0.15) continue; // only front hemisphere is hoverable
        const d = Math.hypot(p.sx - px, p.sy - py);
        if (d < bestD) { bestD = d; best = p.i; }
      }
      return best;
    };

    const onDown = e => {
      dragging = true; dragMoved = 0;
      lastPX = e.clientX; lastPY = e.clientY;
      wrap.setPointerCapture?.(e.pointerId);
      wrap.classList.add('dragging');
    };
    const onMove = e => {
      const r = wrap.getBoundingClientRect();
      const px = e.clientX - r.left, py = e.clientY - r.top;
      if (dragging) {
        const dx = e.clientX - lastPX, dy = e.clientY - lastPY;
        lastPX = e.clientX; lastPY = e.clientY;
        dragMoved += Math.abs(dx) + Math.abs(dy);
        rotY += dx * 0.0052;
        rotX = Math.max(-1.15, Math.min(1.15, rotX + dy * 0.0038));
        velY = dx * 0.00085;               // inertia on release
        velX = dy * 0.0006;
        hoverIdx = -1;
        if (reduced) draw();
        return;
      }
      if (!fine || e.pointerType === 'touch') return;
      hoverIdx = pick(px, py);
      /* Steer: horizontal offset sets spin, vertical sets tilt. */
      hoverVelY = 0.0038 + ((px / r.width) - 0.5) * 0.016;
      hoverTilt = -0.34 + ((py / r.height) - 0.5) * 0.85;
      wrap.classList.toggle('hovering-skill', hoverIdx >= 0);
    };
    const onUp = () => {
      dragging = false;
      wrap.classList.remove('dragging');
      velY = Math.max(-0.045, Math.min(0.045, velY));
      velX = Math.max(-0.02, Math.min(0.02, velX));
      kick();
    };
    const onLeave = () => {
      hoverVelY = null; hoverTilt = null; hoverIdx = -1;
      wrap.classList.remove('hovering-skill');
      if (reduced) draw();
    };
    const onKey = e => {
      const k = { ArrowLeft: [-0.16, 0], ArrowRight: [0.16, 0],
                  ArrowUp: [0, -0.12], ArrowDown: [0, 0.12] }[e.key];
      if (!k) return;
      e.preventDefault();
      rotY += k[0];
      rotX = Math.max(-1.15, Math.min(1.15, rotX + k[1]));
      velY = k[0] * 0.02;
      if (reduced) draw(); else kick();
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) kick();
    }, { rootMargin: '80px' });
    io.observe(wrap);
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    const mo = new MutationObserver(() => { if (reduced || !visible) draw(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    wrap.addEventListener('pointerdown', onDown);
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerup', onUp);
    wrap.addEventListener('pointercancel', onUp);
    wrap.addEventListener('pointerleave', onLeave);
    wrap.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', kick);
    resize();

    return () => {
      io.disconnect(); ro.disconnect(); mo.disconnect();
      cancelAnimationFrame(raf);
      wrap.removeEventListener('pointerdown', onDown);
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerup', onUp);
      wrap.removeEventListener('pointercancel', onUp);
      wrap.removeEventListener('pointerleave', onLeave);
      wrap.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', kick);
    };
  }, []);

  return (
    <div className="skill-sphere reveal">
      <Ascii variant="rings" cols={110} rows={26} className="ascii-sphere" />
      <div className="sphere-corner tl">Fig. 01 — Toolkit</div>
      <div className="sphere-corner tr">23 tools · production-proven</div>
      <div
        ref={wrapRef}
        className="sphere-stage"
        tabIndex={0}
        role="img"
        aria-label={'Interactive sphere of skills: ' + SKILLS.map(s => s[0]).join(', ')
          + '. Drag or use arrow keys to rotate.'}
      >
        <canvas ref={canvasRef} aria-hidden="true" />
        {/* No-JS fallback — hidden once JS runs; index below lists all too. */}
        <ul className="sphere-fallback">
          {SKILLS.map(([s]) => <li key={s}>{s}</li>)}
        </ul>
      </div>
      <p className="sphere-hint"><span aria-hidden="true">⟲</span> Drag to spin · hover to steer</p>
    </div>
  );
});

export default SkillSphere;
