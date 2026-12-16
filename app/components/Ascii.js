/* Dragonfly-style ASCII background texture — pre-rendered text generated
   deterministically at build time (server component). Zero client JS,
   zero images: just a <pre> of monospace characters, masked to fade at
   the edges in CSS. Variants are contour/wave fields mapped onto an
   ASCII density ramp, so the pattern reads as topographic art. */

const RAMP = ' .,:;+*x#@';

function field(variant, x, y, cols, rows) {
  if (variant === 'rings') {
    /* Topographic rings around an off-centre point, warped by a wave. */
    const cx = cols * 0.68, cy = rows * 0.42;
    const dx = (x - cx) * 0.52, dy = y - cy;
    const r = Math.sqrt(dx * dx + dy * dy);
    return (Math.sin(r * 0.62 + Math.sin(x * 0.045) * 2.4) + 1) / 2;
  }
  if (variant === 'rain') {
    /* Diagonal streams — density pulses travelling down-right. */
    const v = Math.sin((x + y * 2.6) * 0.32) * Math.cos(y * 0.21 - x * 0.028);
    return (v + 1) / 2;
  }
  /* 'waves' (default): interfering sine fields, contour-like bands. */
  const v = Math.sin(x * 0.085 + 2.3 * Math.sin(y * 0.17))
          + Math.cos(y * 0.3 + x * 0.032);
  return (v / 2 + 1) / 2;
}

export default function Ascii({ variant = 'waves', cols = 118, rows = 30, className = '' }) {
  const lines = [];
  for (let y = 0; y < rows; y++) {
    let line = '';
    for (let x = 0; x < cols; x++) {
      const v = field(variant, x, y, cols, rows);
      /* Sharpen the bands: sparse lows, dense crests. */
      const idx = Math.min(RAMP.length - 1, Math.floor(Math.pow(v, 1.65) * RAMP.length));
      line += RAMP[idx];
    }
    lines.push(line.replace(/\s+$/, ''));
  }
  return <pre className={'ascii-bg ' + className} aria-hidden="true">{lines.join('\n')}</pre>;
}
