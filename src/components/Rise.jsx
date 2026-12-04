import React from 'react';

// Splits a headline into words so each section can move them in its own way
// when the heading (data-reveal="write", style in data-fx) scrolls into view.
function Rise({ text, start = 0 }) {
  const words = text.split(' ');
  return words.map((w, i) => (
    <React.Fragment key={`${w}-${i}`}>
      <span className="w">
        <span className="wi" style={{ '--i': start + i }}>
          {w}
        </span>
      </span>{' '}
    </React.Fragment>
  ));
}

export const wordCount = (text) => text.split(' ').length;

export default Rise;
