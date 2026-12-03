import React, { useEffect, useRef, useState } from 'react';
import { church, consent, freeway, workshop } from '../content';
import StoryShell from './StoryShell';
import './Stories.css';

/* 02 · Flip the public directory off */
function Directory() {
  const [open, setOpen] = useState(true);
  return (
    <div className={`dir${open ? ' is-open' : ' is-off'}`}>
      <div className="demo-head">
        <span className="mono demo-label">{open ? 'Attendee directory · flip it off →' : 'Attendee directory'}</span>
        <button className="switch" role="switch" aria-checked={open} onClick={() => setOpen((o) => !o)}>
          <span className="mono">{open ? 'Public' : 'Off'}</span>
          <span className="switch-track">
            <span className="switch-knob" />
          </span>
        </button>
      </div>
      <ul className="dir-list">
        {consent.people.map((p) => (
          <li key={p}>
            <span>{p}</span>
            <span className="mono dir-mail">{p.split(' ')[1].toLowerCase()}@•••••.com</span>
          </li>
        ))}
      </ul>
      <p className="mono demo-foot">
        {open ? (
          <>
            <span className="warn">●</span> Anyone with the link · indexed by search
          </>
        ) : (
          <>
            <span className="ok">●</span> Shut off same day · 9 fixes assigned · 80 asked for consent
          </>
        )}
      </p>
    </div>
  );
}

/* 03 · Duplicate checker */
function Checker() {
  const [q, setQ] = useState('');
  const name = q.trim().toLowerCase();
  const hit = freeway.master.find((m) => m.toLowerCase() === name);
  const follow = hit && freeway.followUp.includes(hit);
  let result = null;
  if (name.length > 1) {
    if (follow) result = { cls: 'gold', text: 'Already contacted · follow-up due', mark: '↻' };
    else if (hit) result = { cls: 'coral', text: 'Already contacted · skip', mark: '✕' };
    else result = { cls: 'green', text: 'New lead · safe to reach out', mark: '✓' };
  }
  return (
    <div className="check">
      <span className="mono demo-label">Check a lead</span>
      <label className="check-field">
        <span className="sr-only">Company name</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Type a company…"
          spellCheck="false"
          autoComplete="off"
        />
        <span className={`check-mark ${result ? result.cls : ''}`} aria-hidden="true">
          {result ? result.mark : ''}
        </span>
      </label>
      <p className={`check-result mono ${result ? result.cls : ''}`} aria-live="polite">
        {result ? result.text : 'Checks against the team’s master sheet'}
      </p>
      <div className="check-tries">
        <span className="mono">Try</span>
        {freeway.tries.map((t) => (
          <button key={t} onClick={() => setQ(t)}>
            {t}
          </button>
        ))}
      </div>
      <p className="mono demo-foot">Sample data. The real one runs on the team’s live sheet.</p>
    </div>
  );
}

/* 04 · Drag to wipe from the paper version to the new one */
function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const list = (items, cls, label) => (
    <div className={`wipe-layer ${cls}`}>
      <span className="wipe-label mono">{label}</span>
      <ol>
        {items.map((s, i) => (
          <li key={s}>
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>
            <span className="wipe-text">{s}</span>
          </li>
        ))}
      </ol>
    </div>
  );
  return (
    <div className="wipe" style={{ '--pos': `${pos}%` }}>
      {list(church.afterSteps, 'after', 'After · 12 people joined through the site')}
      {list(church.before, 'before', 'Before · every week, by hand')}
      <div className="wipe-handle" aria-hidden="true">
        <span>⟷</span>
      </div>
      <input
        className="wipe-range"
        type="range"
        min="0"
        max="100"
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Drag to compare before and after"
      />
    </div>
  );
}

/* 05 · Count up when it scrolls into view */
function Counter({ to, from = 0, prefix = '', suffix = '', label }) {
  const ref = useRef(null);
  const [n, setN] = useState(from);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / 1400);
        setN(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, from]);
  return (
    <div className="stat" ref={ref}>
      <span className="stat-n">
        {prefix}
        {n}
        {suffix}
      </span>
      <span className="mono stat-l">{label}</span>
    </div>
  );
}

export function Consent() {
  return (
    <StoryShell data={consent} layout="center" className="consent">
      <Directory />
    </StoryShell>
  );
}

export function Freeway() {
  return (
    <StoryShell data={freeway}>
      <Checker />
    </StoryShell>
  );
}

export function Church() {
  return (
    <StoryShell data={church} layout="stack">
      <BeforeAfter />
    </StoryShell>
  );
}

export function Workshop() {
  return (
    <StoryShell data={workshop} layout="center" className="workshop">
      <div className="stats">
        {workshop.stats.map((s) => (
          <Counter key={s.label} {...s} />
        ))}
      </div>
    </StoryShell>
  );
}
