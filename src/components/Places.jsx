import React from 'react';
import { places } from '../content';
import './Places.css';

// The places I've worked with, as a clean list. Colour dots match the background.
const DOTS = ['#f0674f', '#f2a54a', '#4fb3a6', '#b07cc4', '#e4c66a', '#d0566e'];

function Places() {
  return (
    <div className="places">
      <p className="places-label">Where I’ve worked</p>
      <ul className="places-list">
        {places.map((p, i) => (
          <li key={p.name} style={{ '--c': DOTS[i % DOTS.length], '--d': `${600 + i * 70}ms` }} data-reveal>
            <span className="places-dot" />
            <span className="places-name">{p.name}</span>
            <span className="places-tag">{p.tag}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Places;
