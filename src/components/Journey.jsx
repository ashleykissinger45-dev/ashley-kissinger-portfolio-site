import React from 'react';
import { chapters } from '../content';
import { Checker } from './Stories';
import Rise, { wordCount } from './Rise';
import { Audit, JobFit, Join, Learn } from './Visuals';
import './Story.css';
import './Journey.css';

const VISUALS = {
  school: () => <Learn />,
  building: () => <Join />,
  summit: () => <Audit />,
  jobs: () => <JobFit />,
  now: () => <Checker />,
};

// What the background circles do behind each chapter
// How each chapter's headline and picture arrive, matched to what the
// background circles do there (BG_MODES below)
const FX = {
  school: ['spread', 'spread'],
  building: ['wave', 'wave'],
  summit: ['scan', 'scan'],
  jobs: ['spiral', 'spiral'],
  now: ['orbit', 'orbit'],
};

const BG_MODES = { school: 'spread', building: 'wave', summit: 'scan', jobs: 'spiral', now: 'orbit' };

// The story as chapters: one headline, one line, one simple visual each.
function Journey() {
  return (
    <section className="journey wrap" id="story">
      {chapters.map((c, i) => {
        const Visual = VISUALS[c.key];
        return (
          <article key={c.key} className={`chapter${i % 2 ? ' flip' : ''}`} data-bg={i % 2 ? '0.72' : '0.27'} data-mode={BG_MODES[c.key]}>
            <div className="chapter-text">
              <p className="chapter-kicker" data-reveal>
                <span className="chapter-n">Chapter {String(i + 1).padStart(2, '0')}</span>
                <span>{c.where}</span>
              </p>
              <h2 className="chapter-title" data-reveal="write" data-fx={FX[c.key][0]} style={{ '--d': '80ms', '--n': wordCount(c.title[0]) + 1 }}>
                <Rise text={c.title[0]} /> <em className="script" style={{ '--i': wordCount(c.title[0]) }}>{c.title[1]}</em>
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
            <div className="chapter-visual" data-reveal="blur" data-fx={FX[c.key][1]} style={{ '--d': '200ms' }}>
              <Visual />
            </div>
          </article>
        );
      })}
    </section>
  );
}

export default Journey;
