import React, { useRef } from 'react';
import { hero, places, profile } from '../content';
import './Hero.css';

function Places() {
  const row = places.map((p) => (
    <li key={p.name} className="place">
      {p.logo ? <img src={p.logo} alt={p.name} /> : <span className="place-name">{p.name}</span>}
      <span className="place-tag mono">{p.tag}</span>
    </li>
  ));
  return (
    <div className="places" data-reveal style={{ '--d': '700ms' }}>
      <span className="mono places-label">Worked with</span>
      <div className="places-track">
        <ul className="places-row">{row}</ul>
        <ul className="places-row" aria-hidden="true">
          {row}
        </ul>
      </div>
    </div>
  );
}

function Hero() {
  const ref = useRef(null);
  // The accent words pick up a glow that follows the pointer.
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    ref.current.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <section className="hero" id="top" ref={ref} onPointerMove={onMove}>
      <div className="wrap hero-inner">
        <div className="hero-meta" data-reveal>
          <span className="mono">{profile.name}</span>
          <span className="hero-status mono">
            <span className="pulse" /> {profile.status}
          </span>
        </div>

        <h1 className="hero-title">
          <span className="line" data-reveal style={{ '--d': '120ms' }}>
            {hero.lead} <em className="script hero-accent">{hero.accent}</em>
          </span>
          <span className="line" data-reveal style={{ '--d': '240ms' }}>
            {hero.tail}
          </span>
        </h1>

        <div className="hero-foot">
          <p className="hero-sub" data-reveal style={{ '--d': '420ms' }}>
            {hero.sub}
          </p>
          <a href="#stories" className="hero-scroll mono" data-reveal style={{ '--d': '560ms' }}>
            See how <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
      <Places />
    </section>
  );
}

export default Hero;
