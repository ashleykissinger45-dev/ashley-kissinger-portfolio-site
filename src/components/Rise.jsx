import React from 'react';

// Splits a line into words that flip up one after another when the
// heading (marked data-reveal="write") scrolls into view.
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
