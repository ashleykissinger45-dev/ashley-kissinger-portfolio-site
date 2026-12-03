import React from 'react';
import { places } from '../content';
import './Places.css';

// The places I've worked with, gliding past in a loop.
// Hover pauses it and lights up that one.
const DOTS = ['#f0674f', '#f2a54a', '#4fb3a6', '#b07cc4', '#e4c66a', '#d0566e'];

function Places() {
  const row = (copy) =>
    places.map((p, i) => (
      <li key={`${copy}-${p.name}`} style={{ '--c': DOTS[i % DOTS.length] }} aria-hidden={copy > 0 || undefined}>
        <span className="places-dot" />
        <span className="places-name">{p.name}</span>
        <span className="places-tag">{p.tag}</span>
      </li>
    ));
  return (
    <div className="places" data-reveal style={{ '--d': '600ms' }}>
      <p className="places-label wrap">Where I’ve worked</p>
      <div className="places-strip">
        <ul className="places-track">
          {row(0)}
          {row(1)}
        </ul>
      </div>
    </div>
  );
}

export default Places;
