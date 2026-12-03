import React, { useEffect, useRef, useState } from 'react';
import { about, contact, profile, think } from '../content';
import './Sections.css';

export function Think() {
  return (
    <section className="think wrap" id="think">
      <h2 className="big-title" data-reveal>
        {think.title[0]} <em className="script">{think.title[1]}</em>
      </h2>
      <ol className="think-list">
        {think.items.map((it, i) => (
          <li key={it.line} data-reveal style={{ '--d': `${i * 80}ms` }} tabIndex={0}>
            <span className="mono think-n">{String(i + 1).padStart(2, '0')}</span>
            <span className="think-line">{it.line}</span>
            <span className="think-proof">{it.proof}</span>
          </li>
        ))}
      </ol>
      <blockquote className="think-quote" data-reveal>
        <span className="script">“{think.quote}”</span>
      </blockquote>
    </section>
  );
}

// Scroll-driven zoom: the About section pins, the photo glides to the
// centre and grows to fill the screen, then dissolves into Contact.
function useZoom(stageRef, photoRef, innerRef) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)');
    const set = () => setOn(mq.matches);
    set();
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const photo = photoRef.current;
    const inner = innerRef.current;
    if (!on || !stage || !photo || !inner) {
      if (inner) inner.removeAttribute('style');
      if (stage) stage.style.removeProperty('--z');
      return undefined;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const r = stage.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
      // First 30% of the scroll just holds so the text can be read
      const z = Math.min(1, Math.max(0, (p - 0.3) / 0.7));
      const e = z * z * (3 - 2 * z); // smoothstep
      const b = photo.getBoundingClientRect();
      const dx = vw / 2 - (b.left + b.width / 2);
      const dy = vh / 2 - (b.top + b.height / 2);
      const S = (Math.hypot(vw, vh) / b.width) * 1.05;
      inner.style.transform = `translate(${dx * e}px, ${dy * e}px) scale(${1 + (S - 1) * e})`;
      inner.style.opacity = String(1 - Math.max(0, (z - 0.72) / 0.28));
      stage.style.setProperty('--z', e.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [on, stageRef, photoRef, innerRef]);
  return on;
}

export function About() {
  const stage = useRef(null);
  const photo = useRef(null);
  const inner = useRef(null);
  const zoom = useZoom(stage, photo, inner);

  return (
    <div className={`about-stage${zoom ? ' zoom' : ''}`} ref={stage} id="about">
      <section className="about wrap">
        <div className="about-photo" ref={photo} data-reveal>
          <div className="about-photo-inner" ref={inner}>
            <span className="about-ring" aria-hidden="true" />
            <img src="/ashley-lg.jpg" alt="Ashley Kissinger" width="360" height="360" loading="lazy" />
          </div>
        </div>
        <div className="about-text">
          <h2 className="big-title" data-reveal>
            {about.title[0]} <em className="script">{about.title[1]}</em>
          </h2>
          {about.body.map((p, i) => (
            <p key={p.slice(0, 16)} className="about-body" data-reveal style={{ '--d': `${100 + i * 80}ms` }}>
              {p}
            </p>
          ))}
          <ul className="creds" data-reveal style={{ '--d': '260ms' }}>
            {about.creds.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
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
    <section className="contact wrap" id="contact">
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
