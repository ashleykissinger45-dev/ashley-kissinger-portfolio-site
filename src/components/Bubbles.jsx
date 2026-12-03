import React, { useEffect, useRef, useState } from 'react';
import { places } from '../content';
import './Bubbles.css';

// Places orbit slowly around an open centre, each labelled with its tag.
// Hover one: it grows and the rest fade back, while the orbit carries on.
// Each bubble is a little window into the background: a soft mix of
// two blob colours on the same dark base. [main, second]
const ORBS = [
  ['#e85a3f', '#b0609e'], // coral + lavender
  ['#e9a752', '#d9573e'], // gold + coral
  ['#3f9a8e', '#c9a85a'], // teal + pale gold
  ['#a86aa8', '#e2704f'], // lavender + coral
  ['#d6b45e', '#4f9e92'], // pale gold + teal
  ['#c9434a', '#e9a752'], // red + gold
];
const SPEED = 0.00012; // radians per ms: one lap in about 50 seconds

// Loose, Apple Watch-style scatter: each bubble has its own distance,
// nudge and size, checked so none of them ever touch.
const LAYOUT = [
  { r: 0.86, a: 0, z: 1.0 },
  { r: 1.18, a: 8, z: 0.86 },
  { r: 0.92, a: -6, z: 1.08 },
  { r: 1.22, a: 10, z: 0.9 },
  { r: 0.88, a: -8, z: 0.96 },
  { r: 1.12, a: 4, z: 0.84 },
];

function Bubbles() {
  const ringRef = useRef(null);
  const els = useRef([]);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let angle = 0;
    let speed = reduce ? 0 : SPEED;
    let last = performance.now();
    let raf;

    const place = () => {
      els.current.forEach((el, i) => {
        if (!el) return;
        const L = LAYOUT[i % LAYOUT.length];
        const t = performance.now() * 0.0005 + i * 1.7; // each drifts on its own rhythm
        const r = L.r + 0.025 * Math.sin(t);
        const a = angle + (i / places.length) * Math.PI * 2 - Math.PI / 2 + (L.a * Math.PI) / 180 + 0.03 * Math.cos(t * 0.8);
        el.style.setProperty('--x', (Math.cos(a) * r).toFixed(4));
        el.style.setProperty('--y', (Math.sin(a) * r).toFixed(4));
      });
    };
    const frame = (t) => {
      const dt = Math.min(64, t - last);
      last = t;
            const target = reduce ? 0 : SPEED; // keeps orbiting, even on hover
      speed += (target - speed) * 0.08;
      angle += speed * dt;
      place();
      raf = requestAnimationFrame(frame);
    };
    place();
    if (!reduce) raf = requestAnimationFrame(frame);
    const onVis = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      if (!document.hidden && !reduce) raf = requestAnimationFrame(frame);
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const focus = (i) => setActive(i);

  const shown = active === null ? null : places[active];

  return (
    <div className="bubbles">
      <div className={`bubbles-ring${active !== null ? ' has-focus' : ''}`} ref={ringRef} onMouseLeave={() => focus(null)}>
        {places.map((p, i) => (
          <button
            key={p.name}
            ref={(el) => (els.current[i] = el)}
            className={`bubble${active === i ? ' is-focus' : ''}`}
            style={{ '--z': LAYOUT[i % LAYOUT.length].z, '--a': ORBS[i % ORBS.length][0], '--b': ORBS[i % ORBS.length][1] }}
            onMouseEnter={() => focus(i)}
            onFocus={() => focus(i)}
            onBlur={() => focus(null)}
            aria-label={`${p.name}, ${p.tag}`}
          >
            {p.logo ? <img src={p.logo} alt="" className="bubble-logo" /> : <span className="bubble-name">{p.short || p.name}</span>}
            <span className="bubble-tag">{p.tag}</span>
          </button>
        ))}
      </div>
      <p className="bubbles-caption" aria-live="polite">
        {shown ? (
          <>
            <strong>{shown.name}</strong> <span>{shown.tag}</span>
          </>
        ) : (
          <span>Places I’ve worked with</span>
        )}
      </p>
    </div>
  );
}

export default Bubbles;
