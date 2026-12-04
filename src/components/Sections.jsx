import React, { useEffect, useRef, useState } from 'react';
import { about, contact, placeGroups, profile } from '../content';
import { useInView } from './Visuals';
import './Sections.css';

// Where I've been, grouped into work, volunteer and school. A highlight
// steps through each place on its own; hovering one takes over.
const PLACES = placeGroups.flatMap((g) => g.items);

function Worked() {
  const ref = useRef(null);
  const seen = useInView(ref, 0.4);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (!seen || held || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setActive((a) => (a + 1) % PLACES.length), 1700);
    return () => clearInterval(id);
  }, [seen, held]);

  return (
    <div className="worked" ref={ref} onMouseLeave={() => setHeld(false)}>
      {placeGroups.map((g, gi) => (
        <div key={g.kind} className={`worked-group k-${g.kind.toLowerCase()}`} data-reveal style={{ '--d': `${300 + gi * 90}ms` }}>
          <p className="worked-kind">{g.kind}</p>
          <ul className="worked-list">
            {g.items.map((p) => {
              const i = PLACES.indexOf(p);
              return (
                <li
                  key={p.name}
                  data-on={i === active || undefined}
                  onMouseEnter={() => {
                    setActive(i);
                    setHeld(true);
                  }}
                >
                  <a className="worked-link" href={p.url} target="_blank" rel="noopener noreferrer">
                    <span className="worked-name">{p.name}</span>
                    <span className="worked-go" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function About() {
  return (
    <section className="about wrap" id="about" data-bg="0.68" data-mode="halo">
      <h2 className="big-title about-title" data-reveal>
        {about.title[0]} <em className="script">{about.title[1]}</em>
      </h2>
      <div className="about-photo" data-reveal>
        <span className="about-ring" aria-hidden="true" />
        <img src="/ashley.jpg" alt="Ashley Kissinger" width="360" height="360" loading="lazy" />
      </div>
      <div className="about-text">
        {about.body.map((p, i) => (
          <p key={p.slice(0, 16)} className="about-body" data-reveal style={{ '--d': `${100 + i * 80}ms` }}>
            {p}
          </p>
        ))}
        <p className="creds" data-reveal style={{ '--d': '260ms' }}>
          {about.creds.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </p>
        <Worked />
      </div>
    </section>
  );
}

export function Contact() {
  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState(false);

  const copy = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${contact.formspree}`, {
        method: 'POST',
        body: new FormData(e.target),
        headers: { Accept: 'application/json' },
      });
      setStatus(res.ok ? 'sent' : 'error');
      if (res.ok) e.target.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="contact wrap" id="contact" data-bg="0.3" data-shield="0.8" data-mode="breathe">
      <h2 className="contact-title" data-reveal>
        {contact.title[0]} <em className="script">{contact.title[1]}</em>
      </h2>
      <div className="contact-grid">
        <div className="contact-left" data-reveal style={{ '--d': '100ms' }}>
          <p className="contact-sub">{contact.sub}</p>
          <button className="contact-email" onClick={copy}>
            {profile.email}
            <span className="mono">{copied ? 'Copied ✓' : 'Copy'}</span>
          </button>
          <div className="contact-links">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </div>
        </div>

        {status === 'sent' ? (
          <div className="form-done" data-reveal>
            <span className="script">Got it.</span>
            <p>Thanks for reaching out. I’ll reply within a day.</p>
          </div>
        ) : (
          <form className="form" onSubmit={submit} data-reveal style={{ '--d': '180ms' }}>
            <label>
              <span className="mono">Name</span>
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              <span className="mono">Email</span>
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              <span className="mono">What’s going on?</span>
              <textarea name="message" rows="3" required />
            </label>
            {status === 'error' && <p className="form-err">That didn’t send. Email me directly instead.</p>}
            <button type="submit" className="btn-run" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send it'} <span aria-hidden="true">→</span>
            </button>
          </form>
        )}
      </div>

      <footer className="footer mono">
        <span>© 2026 {profile.name}</span>
        <span>{profile.location}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </section>
  );
}
