import React, { useEffect, useState } from 'react';
import './Nav.css';

const LINKS = [
  ['About', '#about'],
  ['Stories', '#stories'],
  ['How I think', '#think'],
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="nav-mark" aria-label="Ashley Kissinger, back to top">
          AK<span className="nav-dot" />
        </a>
        <nav className="nav-links" aria-label="Sections">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="nav-cta">
          Let’s talk
        </a>
      </div>
    </header>
  );
}

export default Nav;
