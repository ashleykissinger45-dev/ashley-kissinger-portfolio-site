import React, { useState } from 'react';
import { about, contact, placeGroups, profile } from '../content';
import Rise, { wordCount } from './Rise';
import './Sections.css';

// Where I've been, grouped into work, volunteer and school.
// Hovering a place lights it up in its group's colour.
function Worked() {
  return (
    <div className="worked">
      {placeGroups.map((g, gi) => (
        <div key={g.kind} className={`worked-group k-${g.kind.toLowerCase()}`} data-reveal style={{ '--d': `${300 + gi * 90}ms` }}>
          <p className="worked-kind">{g.kind}</p>
          <ul className="worked-list">
            {g.items.map((p) => (
              <li key={p.name}>
                <a className="worked-link" href={p.url} target="_blank" rel="noopener noreferrer">
                  <span className="worked-name">{p.name}</span>
                  <span className="worked-go" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function About() {
  return (
    <section className="about wrap" id="about" data-bg="0.68" data-mode="halo">
      <h2 className="big-title about-title" data-reveal="write" data-fx="halo" style={{ '--n': wordCount(about.title[0]) + 1 }}>
        <Rise text={about.title[0]} /> <em className="script" style={{ '--i': wordCount(about.title[0]) }}>{about.title[1]}</em>
      </h2>
      <div className="about-photo" data-reveal="circle" style={{ '--d': '150ms' }}>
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
      <h2 className="contact-title" data-reveal="write" data-fx="breathe" style={{ '--n': wordCount(contact.title[0]) + 1 }}>
        <Rise text={contact.title[0]} /> <em className="script" style={{ '--i': wordCount(contact.title[0]) }}>{contact.title[1]}</em>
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
