import React from 'react';
import './Story.css';

// Shared layout: story text on one side, the interactive bit on the other.
function StoryShell({ data, flip, children }) {
  return (
    <section className={`story wrap${flip ? ' flip' : ''}`}>
      <div className="story-text">
        <div className="story-kicker" data-reveal>
          <span className="story-n mono">{data.n}</span>
          <span className="mono">{data.kicker}</span>
          <span className="mono story-role">{data.role}</span>
        </div>
        <h2 className="story-title" data-reveal style={{ '--d': '80ms' }}>
          {data.title[0]} <em className="script">{data.title[1]}</em>
        </h2>
        <p className="story-body" data-reveal style={{ '--d': '160ms' }}>
          {data.body}
        </p>
        <p className="story-body story-after" data-reveal style={{ '--d': '240ms' }}>
          {data.after}
        </p>
      </div>
      <div className="story-demo" data-reveal style={{ '--d': '200ms' }}>
        {children}
      </div>
    </section>
  );
}

export default StoryShell;
