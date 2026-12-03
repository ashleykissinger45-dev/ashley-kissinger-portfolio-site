import React, { useRef } from 'react';
import { hero, profile } from '../content';
import Bubbles from './Bubbles';
import './Hero.css';

function Hero() {
  const ref = useRef(null);
  // The accent words pick up a glow that follows the pointer.
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    ref.current.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <section className="hero" id="top" ref={ref} onPointerMove={onMove} data-bg="0.3" data-shield="0.7" data-mode="drift">
      <div className="wrap hero-inner">
        <div className="hero-meta" data-reveal>
          <span>{profile.name}</span>
          <span className="hero-status">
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
          <a href="#about" className="hero-scroll" data-reveal style={{ '--d': '560ms' }}>
            See how <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero-bubbles" data-reveal style={{ '--d': '500ms' }}>
          <Bubbles />
        </div>
      </div>
    </section>
  );
}

export default Hero;
