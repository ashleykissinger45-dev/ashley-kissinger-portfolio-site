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
    <section className="hero" id="top" ref={ref} onPointerMove={onMove} data-bg="0.3" data-shield="0.55" data-mode="left">
      <div className="wrap hero-inner">
        <p className="hero-hi" data-reveal>
          {hero.hi}
        </p>

        <h1 className="hero-title">
          <span className="line" data-reveal style={{ '--d': '120ms' }}>
            {hero.lead} <em className="script hero-accent">{hero.accent}</em>
          </span>
          <span className="line" data-reveal style={{ '--d': '240ms' }}>
            {hero.tail}
          </span>
        </h1>

        <div className="hero-foot">
          <p className="hero-sub" data-reveal style={{ '--d': '360ms' }}>
            {hero.sub}
          </p>
          <div className="hero-actions" data-reveal style={{ '--d': '460ms' }}>
            <a href="#contact" className="hero-cta">
              Let’s talk <span aria-hidden="true">→</span>
            </a>
            <a href="#story" className="hero-scroll">
              See my story <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="hero-status" data-reveal style={{ '--d': '560ms' }}>
            <span className="pulse" /> {profile.status} · {profile.location}
          </p>
        </div>
        <div className="hero-bubbles" data-reveal style={{ '--d': '500ms' }}>
          <Bubbles />
        </div>
      </div>
    </section>
  );
}

export default Hero;
