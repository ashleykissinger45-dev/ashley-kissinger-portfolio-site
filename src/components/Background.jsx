import React, { useEffect, useRef, useState } from 'react';
import './Background.css';

// A live version of sitebackground.png: soft colour blobs drifting on black,
// leaning toward the mouse and shifting with scroll. Falls back to the still
// image on small screens, reduced motion, or no WebGL.

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uScroll;

float blob(vec2 p, vec2 c, float r) {
  float d = length(p - c);
  return exp(-(d * d) / (r * r));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec2 m = vec2(uMouse.x * aspect, uMouse.y);
  float t = uTime * 0.06;
  float s = uScroll;

  vec3 col = vec3(0.035);

  vec2 c1 = vec2(0.10 * aspect + 0.08 * sin(t * 1.3), 0.78 + 0.06 * cos(t) - s * 0.25);
  vec2 c2 = vec2(0.86 * aspect + 0.10 * cos(t * 0.9), 0.82 + 0.10 * sin(t * 1.1) - s * 0.15);
  vec2 c3 = vec2(0.92 * aspect + 0.06 * sin(t * 1.7), 0.18 + 0.08 * cos(t * 1.4) + s * 0.2);
  vec2 c4 = vec2(0.14 * aspect + 0.09 * cos(t * 1.2), 0.10 + 0.07 * sin(t * 0.8) + s * 0.3);
  c1 = mix(c1, m, 0.06);
  c2 = mix(c2, m, 0.10);
  c3 = mix(c3, m, 0.05);

  // Each blob shifts from a lighter edge tone to a deeper, richer core,
  // so the middle never washes out to white.
  vec3 acc = vec3(0.0);
  float w;
  w = blob(p, c1, 0.27);                       acc += mix(vec3(0.95, 0.45, 0.32), vec3(0.78, 0.20, 0.16), w) * w * 0.95; // coral
  w = blob(p, c2, 0.38 + 0.03 * sin(t * 2.0)); acc += mix(vec3(0.96, 0.78, 0.50), vec3(0.86, 0.52, 0.22), w) * w * 0.80; // gold
  w = blob(p, c3, 0.22);                       acc += mix(vec3(0.88, 0.80, 0.52), vec3(0.74, 0.60, 0.30), w) * w * 0.55; // pale gold
  w = blob(p, c3 - vec2(0.12, 0.02), 0.10);    acc += mix(vec3(0.40, 0.70, 0.64), vec3(0.18, 0.46, 0.44), w) * w * 0.45; // teal
  w = blob(p, c4, 0.31);                       acc += mix(vec3(0.82, 0.60, 0.80), vec3(0.62, 0.34, 0.58), w) * w * 0.75; // lavender
  w = blob(p, c4 + vec2(0.10, 0.04), 0.12);    acc += mix(vec3(0.92, 0.38, 0.30), vec3(0.70, 0.18, 0.16), w) * w * 0.50; // red
  // Soft tone map: overlaps blend instead of blowing out
  acc *= 1.7;
  col += acc / (1.0 + acc * 0.55);

  // Dither so the soft gradients never show colour bands
  float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  col += (n - 0.5) / 255.0 * 1.5;
  gl_FragColor = vec4(col, 1.0);
}`;

const VERT = 'attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }';

function useLive() {
  const [live, setLive] = useState(false);
  useEffect(() => {
    const ok =
      window.innerWidth >= 700 &&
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
    const uTime = u('uTime');
    const uMouse = u('uMouse');
    const uScroll = u('uScroll');

    const SCALE = Math.min(window.devicePixelRatio || 1, 1.5); // sharp on retina, capped for speed
    const resize = () => {
      canvas.width = Math.round(window.innerWidth * SCALE);
      canvas.height = Math.round(window.innerHeight * SCALE);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();

    const target = { x: 0.5, y: 0.5 };
    const mouse = { x: 0.5, y: 0.5 };
    let scroll = 0;
    const onMove = (e) => {
      target.x = e.clientX / window.innerWidth;
      target.y = 1 - e.clientY / window.innerHeight;
    };

    let raf;
    const start = performance.now();
    const frame = () => {
      mouse.x += (target.x - mouse.x) * 0.03;
      mouse.y += (target.y - mouse.y) * 0.03;
      const max = document.documentElement.scrollHeight - window.innerHeight || 1;
      scroll += (window.scrollY / max - scroll) * 0.05;
      gl.uniform1f(uTime, (performance.now() - start) / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uScroll, scroll);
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
