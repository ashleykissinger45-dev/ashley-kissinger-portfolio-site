import React, { useEffect, useRef } from 'react';
import { chapters } from '../content';
import { Audit } from './Summit';
import { BeforeAfter, Checker, Counter } from './Stories';
import './Story.css';
import './Journey.css';

const VISUALS = {
  school: () => (
    <div className="stats two">
      <Counter to={70} suffix="+" label="students signed up" />
      <Counter to={0} label="coding experience needed" />
    </div>
  ),
  building: () => <BeforeAfter />,
  summit: () => <Audit />,
  now: () => <Checker />,
};

// The story as chapters along a thread that fills as you scroll.
function Journey() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.5 - r.top) / r.height));
      el.style.setProperty('--prog', p.toFixed(4));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, []);

  return (
    <section className="journey wrap" id="story" ref={ref}>
      <div className="journey-rail" aria-hidden="true">
        <span className="journey-fill" />
      </div>
      {chapters.map((c, i) => {
        const Visual = VISUALS[c.key];
        return (
          <article key={c.key} className={`chapter${i % 2 ? ' flip' : ''}`}>
            <span className="chapter-node" data-reveal aria-hidden="true" />
            <div className="chapter-text">
              <p className="chapter-kicker" data-reveal>
                <span className="chapter-n">Chapter {String(i + 1).padStart(2, '0')}</span>
                <span>{c.where}</span>
              </p>
              <h2 className="chapter-title" data-reveal style={{ '--d': '80ms' }}>
                {c.title[0]} <em className="script">{c.title[1]}</em>
              </h2>
              <p className="chapter-body" data-reveal style={{ '--d': '160ms' }}>
                {c.text}
              </p>
              {c.aside && (
                <p className="chapter-aside" data-reveal style={{ '--d': '220ms' }}>
                  {c.aside}
                </p>
              )}
            </div>
            <div className="chapter-visual" data-reveal style={{ '--d': '200ms' }}>
              <Visual />
            </div>
          </article>
        );
      })}
    </section>
  );
}

export default Journey;
