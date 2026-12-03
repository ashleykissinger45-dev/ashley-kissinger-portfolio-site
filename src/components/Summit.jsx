import React, { useEffect, useRef, useState } from 'react';
import { summit } from '../content';
import StoryShell from './StoryShell';
import './Summit.css';

const STEP_MS = 150;

// One big counter, 15 dots that fill in, and the real finds underneath.
function Audit() {
  const [found, setFound] = useState(0);
  const [state, setState] = useState('idle'); // idle | running | done
  const timer = useRef(null);

  const run = () => {
    clearInterval(timer.current);
    setFound(0);
    setState('running');
    let n = 0;
    timer.current = setInterval(() => {
      n += 1;
      setFound(n);
      if (n >= summit.total) {
        clearInterval(timer.current);
        setState('done');
      }
    }, STEP_MS);
  };
  useEffect(() => () => clearInterval(timer.current), []);

  const shownFinds = summit.finds.filter((_, i) => found > i * 4);

  return (
    <div className={`audit ${state}`}>
      <div className="audit-main">
        <span className="audit-n">{String(found).padStart(2, '0')}</span>
        <div className="audit-side">
          <span className="audit-label">
            errors caught
            <br />
            <span className={state === 'done' ? 'audit-zero on' : 'audit-zero'}>0 seen by attendees</span>
          </span>
          <ul className="audit-finds" aria-live="polite">
            {shownFinds.map((f) => (
              <li key={f}>{f}</li>
            ))}
            {state === 'done' && <li className="more">+ 13 more, fixed before the event</li>}
          </ul>
          {state === 'done' ? (
            <button className="btn-ghost" onClick={run}>
              Run it again
            </button>
          ) : (
            <button className="btn-run" onClick={run} disabled={state === 'running'}>
              {state === 'running' ? 'Checking the schedule…' : 'Run the audit'} <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
      </div>

      <div className="audit-dots" aria-hidden="true">
        {Array.from({ length: summit.total }, (_, i) => (
          <i key={i} className={i < found ? 'hit' : ''} />
        ))}
      </div>
    </div>
  );
}

function Summit() {
  return (
    <StoryShell data={summit} layout="stack">
      <Audit />
    </StoryShell>
  );
}

export default Summit;
