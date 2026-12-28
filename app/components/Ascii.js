'use client';
/* Dragonfly-style ASCII background — animated + cursor-reactive.
   Server-rendered initial frame (same deterministic field as before) so
   first paint / no-JS is identical; on mount a single shared rAF loop
   animates every visible field (~24fps cap) and the cursor bends the
   field around it like a ripple. Pauses offscreen / hidden tab,
   reduced-motion stays static. B/W/R via CSS colour only. */
import { useEffect, useRef } from 'react';

const RAMP = ' .,:;+*x#@';

function field(variant, x, y, cols, rows, t) {
  if (variant === 'rings') {
    const cx = cols * 0.68, cy = rows * 0.42;
    const dx = (x - cx) * 0.52, dy = y - cy;
    const r = Math.sqrt(dx * dx + dy * dy);
    /* Density floor so the field covers the full hero — no empty bands
       on the right/bottom where the ring value happens to bottom out. */
    return 0.3 + 0.7 * ((Math.sin(r * 0.62 - t * 1.6 + Math.sin(x * 0.045 + t * 0.4) * 2.4) + 1) / 2);
  }
  if (variant === 'rain') {
    const v = Math.sin((x + y * 2.6) * 0.32 - t * 2.2) * Math.cos(y * 0.21 - x * 0.028 + t * 0.3);
    return (v + 1) / 2;
  }
  const v = Math.sin(x * 0.085 + t * 0.7 + 2.3 * Math.sin(y * 0.17 + t * 0.45))
          + Math.cos(y * 0.3 + x * 0.032 - t * 0.55);
  return (v / 2 + 1) / 2;
}

function render(variant, cols, rows, t, cursor) {
  const lines = [];
  for (let y = 0; y < rows; y++) {
    let line = '';
    for (let x = 0; x < cols; x++) {
      let v = field(variant, x, y, cols, rows, t);
      if (cursor) {
        /* Cursor ripple: denser ring + bright core around the pointer. */
        const dx = (x - cursor.x) * 0.52, dy = y - cursor.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        v += Math.exp(-d * d / 90) * 0.85
           + Math.sin(d * 1.15 - t * 6) * Math.exp(-d / 11) * 0.38;
      }
      const idx = Math.max(0, Math.min(RAMP.length - 1,
        Math.floor(Math.pow(Math.max(0, Math.min(1.25, v)), 1.65) * RAMP.length)));
      line += RAMP[idx];
    }
    lines.push(line.replace(/\s+$/, ''));
  }
  return lines.join('\n');
}

/* Shared engine: one rAF + one pointer listener for all fields. */
const fields = new Set();
let raf = 0, last = 0, pointer = null, listening = false;

function tick(now) {
  raf = requestAnimationFrame(tick);
  if (now - last < 42) return; /* ~24fps */
  last = now;
  const t = now / 1000;
  for (const f of fields) {
    if (!f.visible || document.hidden) continue;
    let cursor = null;
    if (pointer) {
      const r = f.el.getBoundingClientRect();
      if (pointer.x > r.left - 160 && pointer.x < r.right + 160 &&
          pointer.y > r.top - 160 && pointer.y < r.bottom + 160) {
        cursor = {
          x: (pointer.x - r.left) / r.width * f.cols,
          y: (pointer.y - r.top) / r.height * f.rows,
        };
      }
    }
    const text = render(f.variant, f.cols, f.rows, t, cursor);
    if (text !== f.lastText) { f.el.textContent = text; f.lastText = text; }
  }
}

function ensureEngine() {
  if (listening) return;
  listening = true;
  addEventListener('pointermove', (e) => { pointer = { x: e.clientX, y: e.clientY }; }, { passive: true });
  addEventListener('pointerleave', () => { pointer = null; });
  raf = requestAnimationFrame(tick);
}

export default function Ascii({ variant = 'waves', cols = 118, rows = 30, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const f = { el, variant, cols, rows, visible: false, lastText: '' };
    fields.add(f);
    ensureEngine();
    const io = new IntersectionObserver(
      ([e]) => { f.visible = e.isIntersecting; }, { rootMargin: '120px' });
    io.observe(el);
    return () => {
      io.disconnect();
      fields.delete(f);
      if (!fields.size && raf) { cancelAnimationFrame(raf); raf = 0; listening = false; }
    };
  }, [variant, cols, rows]);

  return (
    <pre ref={ref} className={'ascii-bg ' + className} aria-hidden="true">
      {render(variant, cols, rows, 0, null)}
    </pre>
  );
}
