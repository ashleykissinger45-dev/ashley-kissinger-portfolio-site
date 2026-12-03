import React, { useEffect, useRef, useState } from 'react';
import './Visuals.css';

// Fires once when the element scrolls into view.
function useInView(ref, threshold = 0.4) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return seen;
}

// Scale the items near the pointer up, like the hero bubbles.
function useFisheye(ref, selector, radius = 110) {
  useEffect(() => {
    const root = ref.current;
    let raf = 0;
    let pt = null;
    const apply = () => {
      raf = 0;
      root.querySelectorAll(selector).forEach((el) => {
        if (!pt) return el.style.setProperty('--f', 0);
        const r = el.getBoundingClientRect();
        const d = Math.hypot(r.left + r.width / 2 - pt.x, r.top + r.height / 2 - pt.y);
        return el.style.setProperty('--f', Math.max(0, 1 - d / radius).toFixed(3));
      });
    };
    const move = (e) => {
      pt = { x: e.clientX, y: e.clientY };
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const leave = () => {
      pt = null;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    root.addEventListener('pointermove', move);
    root.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerleave', leave);
    };
  }, [ref, selector, radius]);
}

/* 01 · 70 students, some of them now holding an app */
export function Crowd() {
  const ref = useRef(null);
  const seen = useInView(ref);
  useFisheye(ref, '.crowd i');
  return (
    <div className="crowd" ref={ref}>
      <div className={`crowd-grid${seen ? ' on' : ''}`} aria-hidden="true">
        {Array.from({ length: 70 }, (_, i) => (
          <i key={i} className={i % 6 === 2 ? 'app' : ''} style={{ '--i': i }} />
        ))}
      </div>
      <p className="vis-cap">
        <b>70+</b> signed up · <span className="app-key" /> built an app
      </p>
    </div>
  );
}

/* 02 · Paper sheet out, 12 people in */
export function Join() {
  const ref = useRef(null);
  const seen = useInView(ref);
  const [run, setRun] = useState(0);
  return (
    <div className="join" ref={ref}>
      <button className={`join-stage${seen ? ' on' : ''}`} key={run} onClick={() => setRun((r) => r + 1)} aria-label="Replay">
        <svg className="paper" viewBox="0 0 60 76" aria-hidden="true">
          <path d="M6 2h34l14 14v54a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4z" />
          <path className="fold" d="M40 2v14h14" />
          <path className="strike" d="M-4 72 L64 4" />
        </svg>
        <span className="join-arrow" aria-hidden="true">→</span>
        <span className="people" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => (
            <i key={i} style={{ '--i': i }} />
          ))}
        </span>
      </button>
      <p className="vis-cap">
        <b>12</b> joined online · tap to replay
      </p>
    </div>
  );
}

/* 03 · Sweep the schedule like a flashlight to find the 15 errors */
const COLS = 9;
const ROWS = 6;
const ERRORS = new Set([1, 6, 12, 17, 19, 24, 28, 31, 34, 38, 42, 44, 46, 50, 52]);

export function Flashlight() {
  const ref = useRef(null);
  const [found, setFound] = useState(() => new Set());
  const done = found.size === ERRORS.size;

  useEffect(() => {
    const root = ref.current;
    let raf = 0;
    let pt = null;
    const R = 80;
    const scan = () => {
      raf = 0;
      const hits = [];
      root.querySelectorAll('.blk').forEach((el) => {
        const r = el.getBoundingClientRect();
        const d = pt ? Math.hypot(r.left + r.width / 2 - pt.x, r.top + r.height / 2 - pt.y) : Infinity;
        el.style.setProperty('--f', Math.max(0, 1 - d / R).toFixed(3));
        const i = Number(el.dataset.i);
        if (d < R * 0.6 && ERRORS.has(i)) hits.push(i);
      });
      if (hits.length) {
        setFound((f) => {
          if (hits.every((h) => f.has(h))) return f;
          const n = new Set(f);
          hits.forEach((h) => n.add(h));
          return n;
        });
      }
    };
    const move = (e) => {
      pt = { x: e.clientX, y: e.clientY };
      if (!raf) raf = requestAnimationFrame(scan);
    };
    const leave = () => {
      pt = null;
      if (!raf) raf = requestAnimationFrame(scan);
    };
    root.addEventListener('pointermove', move);
    root.addEventListener('pointerdown', move);
    root.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerdown', move);
      root.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div className={`flash${done ? ' done' : ''}`}>
      <div className="flash-grid" ref={ref} style={{ '--cols': COLS }} aria-hidden="true">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <i key={i} data-i={i} className={`blk${found.has(i) ? ' hit' : ''}`} />
        ))}
      </div>
      <p className="vis-cap" aria-live="polite">
        {done ? (
          <>
            <b>15 / 15</b> caught · 0 seen by attendees
          </>
        ) : (
          <>
            <b>{found.size} / 15</b> found · {found.size ? 'keep going' : 'sweep across the schedule'}
          </>
        )}
        {found.size > 0 && (
          <button className="vis-reset" onClick={() => setFound(new Set())}>
            reset
          </button>
        )}
      </p>
    </div>
  );
}
