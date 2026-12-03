import React, { useEffect, useRef, useState } from 'react';
import { places } from '../content';
import './Bubbles.css';

// Places orbit slowly around Ashley, each labelled with its tag.
// Hover one: the orbit pauses, that bubble grows, the rest fade back.
const FILLS = [
  'linear-gradient(140deg, #f7a28f, #e2523b)',
  'linear-gradient(140deg, #f8dca8, #e9a74f)',
  'linear-gradient(140deg, #9fd8cf, #3f8f86)',
  'linear-gradient(140deg, #e7c6ee, #a873b6)',
  'linear-gradient(140deg, #f4e7b4, #c9b25c)',
  'linear-gradient(140deg, #f3b1a7, #b8475e)',
];
const SPEED = 0.00012; // radians per ms: one lap in about 50 seconds

function Bubbles() {
  const ringRef = useRef(null);
  const els = useRef([]);
  const hovering = useRef(false);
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
        const a = angle + (i / places.length) * Math.PI * 2 - Math.PI / 2;
        el.style.setProperty('--x', Math.cos(a).toFixed(4));
        el.style.setProperty('--y', Math.sin(a).toFixed(4));
      });
    };
    const frame = (t) => {
      const dt = Math.min(64, t - last);
      last = t;
      // Ease the orbit to a stop on hover, and back up after
      const target = hovering.current || reduce ? 0 : SPEED;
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

  const focus = (i) => {
    hovering.current = i !== null;
    setActive(i);
  };

  const shown = active === null ? null : active === -1 ? { name: 'Ashley Kissinger', tag: 'Phoenix, AZ' } : places[active];

  return (
    <div className="bubbles">
      <div className={`bubbles-ring${active !== null ? ' has-focus' : ''}`} ref={ringRef} onMouseLeave={() => focus(null)}>
        <span className="orbit-path" aria-hidden="true" />
        <button
          className={`bubble bubble-me${active === -1 ? ' is-focus' : ''}`}
          onMouseEnter={() => focus(-1)}
          onFocus={() => focus(-1)}
          onBlur={() => focus(null)}
          aria-label="Ashley Kissinger"
        >
          <img src="/ashley.jpg" alt="" />
        </button>
        {places.map((p, i) => (
          <button
            key={p.name}
            ref={(el) => (els.current[i] = el)}
            className={`bubble${active === i ? ' is-focus' : ''}`}
            style={{ background: p.logo ? '#f4f1ec' : FILLS[i % FILLS.length] }}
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
