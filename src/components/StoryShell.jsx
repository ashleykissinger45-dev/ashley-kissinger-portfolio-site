import React from 'react';
import './Story.css';

// Shared story layout. `layout` gives each section its own shape:
//   split  : text on one side, demo on the other (flip swaps sides)
//   stack  : headline and copy side by side, demo full width below
//   center : one big centred statement, demo underneath
function StoryShell({ data, layout = 'split', flip, className = '', children }) {
  return (
    <section className={`story ${layout}${flip ? ' flip' : ''} ${className} wrap`}>
      <div className="story-text">
        <div className="story-head">
          <div className="story-kicker" data-reveal>
            <span className="story-n mono">{data.n}</span>
            <span className="mono">{data.kicker}</span>
            <span className="mono story-role">{data.role}</span>
          </div>
          <h2 className="story-title" data-reveal style={{ '--d': '80ms' }}>
            {data.title[0]} <em className="script">{data.title[1]}</em>
          </h2>
        </div>
        <div className="story-copy">
          <p className="story-body" data-reveal style={{ '--d': '160ms' }}>
            {data.body}
          </p>
          <p className="story-body story-after" data-reveal style={{ '--d': '240ms' }}>
            {data.after}
          </p>
        </div>
      </div>
      <div className="story-demo" data-reveal style={{ '--d': '200ms' }}>
        {children}
      </div>
    </section>
  );
}

export default StoryShell;
