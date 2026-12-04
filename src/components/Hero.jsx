import React, { useRef } from 'react';
import { hero, profile } from '../content';
import Rise, { wordCount } from './Rise';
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
    <section className="hero" id="top" ref={ref} onPointerMove={onMove} data-bg="0.5" data-shield="1.35" data-mode="drift">
      <div className="wrap hero-inner">
        <p className="hero-hi" data-reveal>
          {hero.hi}
        </p>

        <h1 className="hero-title">
          <span className="line" data-reveal="write" data-fx="drift" style={{ '--d': '120ms', '--n': wordCount(hero.lead) + 1 }}>
            <Rise text={hero.lead} /> <em className="script hero-accent" style={{ '--i': wordCount(hero.lead) }}>{hero.accent}</em>
          </span>
          <span className="line" data-reveal="write" data-fx="drift" style={{ '--d': '380ms', '--n': wordCount(hero.tail) }}>
            <Rise text={hero.tail} />
          </span>
        </h1>

        <div className="hero-foot">
          <p className="hero-sub" data-reveal style={{ '--d': '360ms' }}>
            {hero.sub}
          </p>
          <p className="hero-status" data-reveal style={{ '--d': '420ms' }}>
            {profile.status}
          </p>
          <div className="hero-actions" data-reveal style={{ '--d': '500ms' }}>
            <a href="#contact" className="hero-cta">
              Let’s talk <span aria-hidden="true">→</span>
            </a>
            <a href="#story" className="hero-scroll">
              See my story <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
