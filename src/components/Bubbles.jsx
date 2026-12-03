import React, { useEffect, useRef, useState } from 'react';
import { places } from '../content';
import './Bubbles.css';

// Apple Watch-style cluster: Ashley in the middle, places around her.
// Bubbles near the pointer swell, far ones shrink.
const FILLS = [
  'linear-gradient(140deg, #f7a28f, #e2523b)',
  'linear-gradient(140deg, #f8dca8, #e9a74f)',
  'linear-gradient(140deg, #9fd8cf, #3f8f86)',
  'linear-gradient(140deg, #e7c6ee, #a873b6)',
  'linear-gradient(140deg, #f4e7b4, #c9b25c)',
  'linear-gradient(140deg, #f3b1a7, #b8475e)',
];

function Bubbles() {
  const ref = useRef(null);
  const items = useRef([]);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const root = ref.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    let raf = 0;
    let px = null;
    let py = null;

    const apply = () => {
      raf = 0;
      items.current.forEach((el) => {
        if (!el) return;
        if (px === null) {
          el.style.setProperty('--s', 1);
          return;
        }
        const r = el.getBoundingClientRect();
        const d = Math.hypot(r.left + r.width / 2 - px, r.top + r.height / 2 - py);
        const s = Math.max(0.72, Math.min(1.28, 1.32 - d / 320));
        el.style.setProperty('--s', s.toFixed(3));
      });
    };
    const onMove = (e) => {
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      px = null;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const zone = root.closest('section') || root;
    zone.addEventListener('pointermove', onMove);
    zone.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      zone.removeEventListener('pointermove', onMove);
      zone.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const shown = active === null ? null : active === -1 ? { name: 'Ashley Kissinger', tag: 'Phoenix, AZ' } : places[active];

  return (
    <div className="bubbles" ref={ref}>
      <div className="bubbles-ring">
        <button
          className="bubble bubble-me"
          ref={(el) => (items.current[0] = el)}
          onMouseEnter={() => setActive(-1)}
          onMouseLeave={() => setActive(null)}
          onFocus={() => setActive(-1)}
          onBlur={() => setActive(null)}
          aria-label="Ashley Kissinger"
        >
          <img src="/ashley.jpg" alt="" />
        </button>
        {places.map((p, i) => {
          const a = (i / places.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <button
              key={p.name}
              className="bubble"
              ref={(el) => (items.current[i + 1] = el)}
              style={{ '--x': Math.cos(a).toFixed(3), '--y': Math.sin(a).toFixed(3), '--i': i, background: p.logo ? '#f4f1ec' : FILLS[i % FILLS.length] }}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              aria-label={`${p.name}, ${p.tag}`}
            >
              {p.logo ? <img src={p.logo} alt="" className="bubble-logo" /> : <span>{p.short || p.name}</span>}
            </button>
          );
        })}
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
