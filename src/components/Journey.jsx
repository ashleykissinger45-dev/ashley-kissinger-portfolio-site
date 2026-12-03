import React from 'react';
import { chapters } from '../content';
import { Checker, Counter } from './Stories';
import './Story.css';
import './Journey.css';

const VISUALS = {
  school: () => <Counter to={70} suffix="+" label="students signed up to build with AI" />,
  building: () => (
    <div className="swap">
      <span className="swap-old script">Paper sign-up sheet</span>
      <span className="swap-arrow" aria-hidden="true">↓</span>
      <span className="swap-new">Online form</span>
      <span className="swap-note">12 people have joined through it</span>
    </div>
  ),
  summit: () => <Counter to={15} label="errors caught · 0 seen by attendees" />,
  now: () => <Checker />,
};

// The story as chapters: one headline, one line, one simple visual each.
function Journey() {
  return (
    <section className="journey wrap" id="story">
      {chapters.map((c, i) => {
        const Visual = VISUALS[c.key];
        return (
          <article key={c.key} className={`chapter${i % 2 ? ' flip' : ''}`}>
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
