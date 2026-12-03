import React, { useEffect, useRef, useState } from 'react';
import './Visuals.css';

// Each visual is a short before → after picture that plays on its own,
// starting when it scrolls into view and looping gently.

export function useInView(ref, threshold = 0.35) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return seen;
}

function Scene({ className, children }) {
  const ref = useRef(null);
  const on = useInView(ref);
  return (
    <div ref={ref} className={`scene ${className}${on ? ' on' : ''}`}>
      {children}
    </div>
  );
}

const Person = () => (
  <svg viewBox="0 0 64 64" className="ic person" aria-hidden="true">
    <circle cx="32" cy="22" r="11" />
    <path d="M12 56c0-11 9-19 20-19s20 8 20 19z" />
  </svg>
);

/* 01 · No coding → working app */
export function Learn() {
  return (
    <Scene className="learn">
      <div className="flow">
        <figure className="step">
          <Person />
          <figcaption>No coding</figcaption>
        </figure>
        <span className="plus">+ AI</span>
        <figure className="step">
          <div className="app" aria-hidden="true">
            <span className="app-bar" />
            <span className="app-blk b1" />
            <span className="app-blk b2" />
            <span className="app-blk b3" />
            <span className="app-ok">✓</span>
          </div>
          <figcaption>Working app</figcaption>
        </figure>
      </div>
      <p className="scene-cap">
        <b>70+</b> students signed up
      </p>
    </Scene>
  );
}

/* 02 · Paper sheet → online form → people joining */
export function Join() {
  return (
    <Scene className="joinv">
      <div className="flow">
        <figure className="step">
          <div className="sheet" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <span className="x">✕</span>
          </div>
          <figcaption>Paper sheet</figcaption>
        </figure>
        <span className="arrow">→</span>
        <figure className="step">
          <div className="phone" aria-hidden="true">
            <i className="f1" />
            <i className="f2" />
            <i className="btn" />
          </div>
          <figcaption>Online form</figcaption>
        </figure>
      </div>
      <div className="crowd12" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} style={{ '--i': i }} />
        ))}
      </div>
      <p className="scene-cap">
        <b>12</b> joined online
      </p>
    </Scene>
  );
}

/* 03 · Schedule scanned, errors flagged, then fixed */
const MARKS = [1, 6, 9, 14, 16];
export function Audit() {
  return (
    <Scene className="auditv">
      <div className="cal" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => {
          const m = MARKS.indexOf(i);
          return (
            <span key={i} className={m >= 0 ? 'err' : ''} style={{ '--m': m }}>
              {m >= 0 && (
                <>
                  <b className="bad">✕</b>
                  <b className="good">✓</b>
                </>
              )}
            </span>
          );
        })}
        <span className="scan" />
      </div>
      <p className="scene-cap">
        <b>15</b> errors caught · <b>0</b> seen by attendees
      </p>
    </Scene>
  );
}

/* 04 · Resume in, jobs ranked by fit */
const JOBS = [94, 81, 67];
export function JobFit() {
  return (
    <Scene className="jobfit">
      <div className="flow">
        <figure className="step">
          <div className="resume" aria-hidden="true">
            <span className="r-head" />
            <i />
            <i />
            <i />
            <i />
            <span className="r-ok">✓</span>
          </div>
          <figcaption>My resume</figcaption>
        </figure>
        <span className="arrow">→</span>
        <div className="jobs" aria-hidden="true">
          {JOBS.map((fit, i) => (
            <div key={fit} className={`job${i === 0 ? ' top' : ''}`} style={{ '--i': i, '--w': `${fit}%` }}>
              <span className="job-logo" />
              <span className="job-bar">
                <span />
              </span>
              <b>{fit}%</b>
            </div>
          ))}
        </div>
      </div>
      <p className="scene-cap">Jobs ranked by fit · resume tailored for each</p>
    </Scene>
  );
}
