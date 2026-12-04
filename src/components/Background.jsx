import React, { useEffect, useRef, useState } from 'react';
import './Background.css';

// A live version of sitebackground.png: soft colour blobs drifting on black,
// leaning toward the mouse and shifting with scroll. Falls back to the still
// image with reduced motion or no WebGL.

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform vec2 uMouse;
uniform vec3 uB[6];    // each blob: x, y (0-1) and size, placed per section in JS
uniform float uFocus;  // x (0-1) of the current section's text
uniform float uShield; // how dark to keep the area behind that text
uniform float uBeam;   // strength of the scan beam (summit section)
uniform float uBeamX;

vec3 blob(vec2 p, vec3 b, float aspect, vec2 m, vec3 edge, vec3 core, float k) {
  vec2 c = vec2(b.x * aspect, b.y);
  c = mix(c, m, 0.05);
  // On tall, narrow screens keep circles in proportion to the width
  float r = max(0.3 * b.z * (1.0 - (1.0 - clamp(aspect, 0.5, 1.0)) * 0.5), 0.001);
  float d = length(p - c);
  float w = exp(-(d * d) / (r * r)) * step(0.001, b.z);
  return mix(edge, core, w) * w * k;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec2 m = vec2(uMouse.x * aspect, uMouse.y);

  vec3 col = vec3(0.035);
  // Each blob goes from a lighter edge to a deeper core, so centers never wash out
  vec3 acc = vec3(0.0);
  acc += blob(p, uB[0], aspect, m, vec3(0.95, 0.45, 0.32), vec3(0.78, 0.20, 0.16), 0.95); // coral
  acc += blob(p, uB[1], aspect, m, vec3(0.96, 0.78, 0.50), vec3(0.86, 0.52, 0.22), 0.80); // gold
  acc += blob(p, uB[2], aspect, m, vec3(0.88, 0.80, 0.52), vec3(0.74, 0.60, 0.30), 0.70); // pale gold
  acc += blob(p, uB[3], aspect, m, vec3(0.40, 0.70, 0.64), vec3(0.18, 0.46, 0.44), 0.60); // teal
  acc += blob(p, uB[4], aspect, m, vec3(0.82, 0.60, 0.80), vec3(0.62, 0.34, 0.58), 0.75); // lavender
  acc += blob(p, uB[5], aspect, m, vec3(0.92, 0.38, 0.30), vec3(0.70, 0.18, 0.16), 0.65); // red

  // Soft scan beam
  float bx = uv.x - uBeamX;
  acc += vec3(1.0, 0.85, 0.62) * exp(-(bx * bx) / 0.0012) * uBeam * 0.35 * smoothstep(0.05, 0.4, uv.y) * smoothstep(0.95, 0.6, uv.y);

  acc *= 1.7;
  col += acc / (1.0 + acc * 0.55);

  // Soft dark pool behind the text
  float tx = uv.x - uFocus;
  // (on narrow screens text spans the full width, so darken evenly)
  float narrow = (1.0 - clamp(aspect, 0.5, 1.0)) * 2.0;
  // A shield above 1 (the hero) makes the pool wider and darker
  float wide = 0.05 * max(uShield, 1.0) * max(uShield, 1.0);
  vec2 rc = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
  float pool = mix(exp(-(tx * tx) / wide), exp(-dot(rc, rc) / (0.07 * max(uShield, 1.0))), narrow);
  col = mix(col, vec3(0.035), min(pool * uShield * 0.6, 0.9));

  float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  col += (n - 0.5) / 255.0 * 1.5;
  gl_FragColor = vec4(col, 1.0);
}`;

// Where the blobs go in each section. t = seconds, vx = x of the visual
// side, a = aspect. Returns [x, y, size] per blob:
// coral, gold, pale gold, teal, lavender, red.
const TAU = Math.PI * 2;
const SPOTS = [[0.06, 0.86], [0.5, 0.92], [0.94, 0.72], [0.78, 0.14], [0.36, 0.08], [0.62, 0.48]];
const MODES = {
  // Hero: colour pooled on the left, right side kept dark for the bubbles
  left: (t) => {
    const T = t * 0.11;
    return [
      [0.08 + 0.06 * Math.sin(1.3 * T), 0.8 + 0.08 * Math.cos(T), 1.0],
      [0.3 + 0.07 * Math.cos(0.9 * T), 0.95 + 0.06 * Math.sin(1.1 * T), 0.85],
      [0.02 + 0.05 * Math.sin(1.7 * T), 0.45 + 0.1 * Math.cos(1.4 * T), 0.7],
      [0.38 + 0.06 * Math.sin(1.5 * T), 0.12 + 0.06 * Math.cos(1.2 * T), 0.5],
      [0.14 + 0.07 * Math.cos(1.2 * T), 0.08 + 0.08 * Math.sin(0.8 * T), 1.0],
      [0.24 + 0.06 * Math.cos(1.6 * T), 0.3 + 0.08 * Math.sin(0.9 * T), 0.45],
    ];
  },
  // School: burst out and float all over the screen
  spread: (t) =>
    SPOTS.map(([x, y], i) => [
      x + 0.05 * Math.sin(t * 0.5 + i * 1.7),
      y + 0.06 * Math.cos(t * 0.42 + i * 2.3),
      0.58 + 0.16 * Math.sin(t * 0.8 + i),
    ]),
  // Building: a wave across the full width, two strands crossing
  wave: (t) =>
    [0, 1, 2, 3, 4, 5].map((i) => [
      0.06 + i * 0.176,
      0.5 + (i % 2 ? -1 : 1) * 0.17 * Math.sin(t * 0.45 + i * 0.7),
      0.36,
    ]),
  // Job app: spiral in toward the visual, fade, start again
  spiral: (t, vx, a) =>
    [0, 1, 2, 3, 4, 5].map((i) => {
      const ph = (t * 0.045 + i / 6) % 1;
      const r = 0.55 * (1 - ph) + 0.04;
      const ang = ph * TAU * 1.1 + i;
      return [vx + (r * Math.cos(ang)) / a, 0.5 + r * Math.sin(ang), 0.75 * Math.sin(Math.PI * ph)];
    }),
  // Hero: drift freely around the corners
  drift: (t) => {
    // Colour hugs the corners so the middle stays mostly black
    const T = t * 0.11;
    return [
      [0.02 + 0.05 * Math.sin(1.3 * T), 0.72 + 0.08 * Math.cos(T), 0.72],
      [0.96 + 0.05 * Math.cos(0.9 * T), 0.9 + 0.08 * Math.sin(1.1 * T), 0.95],
      [1.0 + 0.04 * Math.sin(1.7 * T), 0.3 + 0.1 * Math.cos(1.4 * T), 0.6],
      [0.95 + 0.04 * Math.sin(1.7 * T), 0.1 + 0.06 * Math.cos(1.4 * T), 0.3],
      [0.06 + 0.06 * Math.cos(1.2 * T), 0.06 + 0.06 * Math.sin(0.8 * T), 0.78],
      [0.04 + 0.05 * Math.cos(1.2 * T), 0.22 + 0.08 * Math.sin(0.8 * T), 0.34],
    ];
  },
  // About: a slow-turning halo around the photo
  halo: (t, vx, a) =>
    [0, 1, 2, 3, 4, 5].map((i) => {
      const ang = (i / 6) * TAU + t * 0.22;
      return [vx + (0.3 * Math.cos(ang)) / a, 0.5 + 0.3 * Math.sin(ang), 0.5];
    }),
  // School: a sunrise, an arc of colour lifting from the bottom
  rise: (t, vx, a) => {
    const cy = 0.02 + 0.1 * Math.sin(t * 0.35);
    return [0, 1, 2, 3, 4, 5].map((i) => {
      const ang = Math.PI * (0.12 + (i / 5) * 0.76);
      const r = 0.42 + 0.03 * Math.sin(t * 0.8 + i);
      return [vx + (r * Math.cos(ang)) / a, cy + r * Math.sin(ang), 0.6 + 0.12 * Math.sin(t * 0.6 + i)];
    });
  },
  // Building: blocks stacked in a column, bobbing into place
  stack: (t, vx) =>
    [4, 3, 0, 5, 2, 1].map((slot) => [
      vx + 0.015 * Math.sin(t * 0.7 + slot),
      0.12 + slot * 0.15 + 0.025 * Math.sin(t * 1.3 + slot * 0.9),
      0.42,
    ]),
  // Summit: a row of blobs with a light sweeping across, like a scan
  scan: (t, vx) =>
    [0, 1, 2, 3, 4, 5].map((i) =>
      i === 2
        ? [vx + 0.24 * Math.sin(t * 0.7), 0.5, 0.75]
        : [vx - 0.24 + [0, 1, 0, 2, 3, 4][i] * 0.12, 0.5 + 0.05 * Math.sin(t * 0.8 + i), 0.38],
    ),
  // Job app: a ranked list, biggest at the top
  rank: (t, vx) => {
    const order = [1, 0, 2, 5, 4, 3]; // rank of each blob
    const size = [0.72, 0.6, 0.5, 0.42, 0.36, 0.3];
    return [0, 1, 2, 3, 4, 5].map((i) => {
      const r = order[i];
      return [vx - 0.06 + 0.02 * Math.sin(t * 0.8 + r), 0.84 - r * 0.135, size[r]];
    });
  },
  // Now: orbiting the checker, with a little depth
  orbit: (t, vx, a) =>
    [0, 1, 2, 3, 4, 5].map((i) => {
      const ang = (i / 6) * TAU + t * 0.22;
      return [vx + (0.36 * Math.cos(ang)) / a, 0.5 + 0.2 * Math.sin(ang), 0.42 + 0.16 * Math.sin(ang)];
    }),
  // Contact: gathered together, breathing
  breathe: (t, vx, a) =>
    [0, 1, 2, 3, 4, 5].map((i) => {
      const ang = (i / 6) * TAU + t * 0.1;
      const r = 0.27 + 0.04 * Math.sin(t * 0.9);
      return [vx + (r * Math.cos(ang)) / a, 0.5 + r * Math.sin(ang), 0.44 + 0.08 * Math.sin(t * 0.9 + i * 0.4)];
    }),
};

const VERT = 'attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }';

function useLive() {
  const [live, setLive] = useState(false);
  useEffect(() => {
    const ok =
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      !!document.createElement('canvas').getContext('webgl');
    setLive(ok);
  }, []);
  return live;
}

function Background() {
  const ref = useRef(null);
  const live = useLive();

  useEffect(() => {
    if (!live) return undefined;
    const canvas = ref.current;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) return undefined;

    const sh = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (n) => gl.getUniformLocation(prog, n);
    const uRes = u('uRes');
    const uMouse = u('uMouse');
    const uB = u('uB');
    const uBeam = u('uBeam');
    const uBeamX = u('uBeamX');
    const uFocus = u('uFocus');
    const uShield = u('uShield');

    // Sections say where their text sits with data-bg="0.3" (0 left, 1 right)
    const focus = { x: 0.3, s: 0.6, tx: 0.3, ts: 0.6, mode: 'left' };
    const pickSection = () => {
      const mid = window.innerHeight / 2;
      const secs = document.querySelectorAll('[data-bg]');
      for (let i = 0; i < secs.length; i += 1) {
        const r = secs[i].getBoundingClientRect();
        if (r.top <= mid && r.bottom >= mid) {
          focus.tx = parseFloat(secs[i].dataset.bg);
          focus.ts = secs[i].dataset.shield ? parseFloat(secs[i].dataset.shield) : 1;
          focus.mode = secs[i].dataset.mode || 'drift';
          return;
        }
      }
    };

    // Sharp on retina, capped for speed; lighter on small screens (it's all soft blur anyway)
    const SCALE = window.innerWidth < 700 ? 0.75 : Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      canvas.width = Math.round(window.innerWidth * SCALE);
      canvas.height = Math.round(window.innerHeight * SCALE);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();

    const target = { x: 0.5, y: 0.5 };
    const mouse = { x: 0.5, y: 0.5 };
    const blobs = MODES.left(0).map((b) => b.slice());
    const buf = new Float32Array(18);
    let beam = 0;
    const onMove = (e) => {
      target.x = e.clientX / window.innerWidth;
      target.y = 1 - e.clientY / window.innerHeight;
    };

    let raf;
    const start = performance.now();
    const frame = () => {
      mouse.x += (target.x - mouse.x) * 0.03;
      mouse.y += (target.y - mouse.y) * 0.03;
      const t = (performance.now() - start) / 1000;
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      pickSection();
      focus.x += (focus.tx - focus.x) * 0.025;
      focus.s += (focus.ts - focus.s) * 0.025;
      gl.uniform1f(uFocus, focus.x);
      gl.uniform1f(uShield, focus.s);

      // Ease every blob toward where this section wants it
      const want = (MODES[focus.mode] || MODES.drift)(t, 1 - focus.x, window.innerWidth / window.innerHeight);
      for (let i = 0; i < 6; i += 1) {
        for (let k = 0; k < 3; k += 1) {
          blobs[i][k] += (want[i][k] - blobs[i][k]) * 0.035;
          buf[i * 3 + k] = blobs[i][k];
        }
      }
      gl.uniform3fv(uB, buf);
      beam += ((focus.mode === 'scan' ? 1 : 0) - beam) * 0.04;
      gl.uniform1f(uBeam, beam);
      gl.uniform1f(uBeamX, blobs[2][0]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(frame);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    document.addEventListener('visibilitychange', onVis);
    raf = requestAnimationFrame(frame);
    canvas.classList.add('on');

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [live]);

  return (
    <div className="bg" aria-hidden="true">
      <div className="bg-still" style={{ backgroundImage: 'url(/sitebackground.png)' }} />
      {live && <canvas ref={ref} className="bg-canvas" />}
      <div className="bg-vignette" />
      <div className="bg-grain" />
    </div>
  );
}

export default Background;
