import React, { useEffect, useRef, useState } from 'react';
import { summit } from '../content';
import './Story.css';
import './Summit.css';

const SCAN_MS = 2200;

function useCount(target, running, ms) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!running) {
      setN(0);
      return undefined;
    }
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / ms);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, running, ms]);
  return n;
}

function Schedule() {
  const [state, setState] = useState('idle'); // idle | scanning | done
  const [row, setRow] = useState(-1);
  const timers = useRef([]);
  const count = useCount(summit.total, state !== 'idle', SCAN_MS);

  const run = () => {
    timers.current.forEach(clearTimeout);
    setState('scanning');
    setRow(-1);
    const step = SCAN_MS / summit.times.length;
    timers.current = summit.times.map((_, i) => setTimeout(() => setRow(i), step * (i + 0.5)));
    timers.current.push(setTimeout(() => setState('done'), SCAN_MS + 150));
  };
  const reset = () => {
    timers.current.forEach(clearTimeout);
    setState('idle');
    setRow(-1);
  };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const cell = (r, t) => summit.sessions.filter(([room, time]) => room === r && time === t);

  return (
    <div className={`sched ${state}`} style={{ '--scan': `${SCAN_MS}ms` }}>
      <div className="sched-bar">
        <span className="mono sched-file">
          <i /> live-schedule<small> · day 1</small>
        </span>
        <span className="mono sched-count" aria-live="polite">
          <b>{String(count).padStart(2, '0')}</b> errors found
        </span>
      </div>

      <div className="sched-grid" style={{ '--rooms': summit.rooms.length }}>
        <span />
        {summit.rooms.map((r) => (
          <span key={r} className="mono sched-room">
            {r}
          </span>
        ))}
        {summit.times.map((time, t) => (
          <React.Fragment key={time}>
            <span className="mono sched-time">{time}</span>
            {summit.rooms.map((_, r) => {
              const items = cell(r, t);
              const err = items.find((s) => s[3]);
              const flagged = err && state !== 'idle' && row >= t;
              return (
                <div key={r} className={`slot${items.length ? '' : ' empty'}${items.length > 1 ? ' double' : ''}${flagged ? ' flag' : ''}`}>
                  {items.map((s, i) => (
                    <div key={s[2]} className={`sess${i ? ' stacked' : ''}`}>
                      {s[2]}
                    </div>
                  ))}
                  {err && <span className="mono slot-err">{err[3]}</span>}
                </div>
              );
            })}
          </React.Fragment>
        ))}
        <div className="sched-scanline" aria-hidden="true" />
      </div>

      <div className="sched-foot">
        <span className="mono sched-note">
          {state === 'done' ? 'Sample view. The real audit found 15. Attendees saw 0.' : 'Sample view of a real problem.'}
        </span>
        {state === 'done' ? (
          <button className="btn-ghost mono" onClick={reset}>
            Reset
          </button>
        ) : (
          <button className="btn-run" onClick={run} disabled={state === 'scanning'}>
            {state === 'scanning' ? 'Auditing…' : 'Run the audit'}
            <span aria-hidden="true">→</span>
          </button>
        )}
      </div>
    </div>
  );
}

function Summit() {
  return (
    <section className="story wrap">
      <div className="story-text">
        <div className="story-kicker" data-reveal>
          <span className="story-n mono">{summit.n}</span>
          <span className="mono">{summit.kicker}</span>
          <span className="mono story-role">{summit.role}</span>
        </div>
        <h2 className="story-title" data-reveal style={{ '--d': '80ms' }}>
          {summit.title[0]} <em className="script">{summit.title[1]}</em>
        </h2>
        <p className="story-body" data-reveal style={{ '--d': '160ms' }}>
          {summit.body}
        </p>
        <p className="story-body story-after" data-reveal style={{ '--d': '240ms' }}>
          {summit.after}
        </p>
      </div>
      <div className="story-demo" data-reveal style={{ '--d': '200ms' }}>
        <Schedule />
      </div>
    </section>
  );
}

export default Summit;
