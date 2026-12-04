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
  const [copied, setCopied] = useState(false);

  // Clicking the email copies it (works the same for everyone)
  const copy = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(profile.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section className="contact wrap" id="contact" data-bg="0.5" data-shield="0.9" data-mode="breathe">
      <h2 className="contact-title" data-reveal="write" data-fx="breathe" style={{ '--n': wordCount(contact.title[0]) + 1 }}>
        <Rise text={contact.title[0]} /> <em className="script" style={{ '--i': wordCount(contact.title[0]) }}>{contact.title[1]}</em>
      </h2>
      <p className="contact-sub" data-reveal style={{ '--d': '500ms' }}>
        {contact.sub}
      </p>
      <div className="contact-actions" data-reveal style={{ '--d': '650ms' }}>
        <button type="button" className="contact-email" onClick={copy}>
          {profile.email}
        </button>
        <p className="contact-note" aria-live="polite">
          {copied ? (
            <span className="contact-copied">Copied ✓</span>
          ) : (
            <>
              Click to copy · <a href={`mailto:${profile.email}`}>open in email app</a>
            </>
          )}
        </p>
        <a className="contact-linkedin" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn <span aria-hidden="true">↗</span>
        </a>
      </div>

      <footer className="footer">
        <span>
          {profile.location} · {profile.status}
        </span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </section>
  );
}
