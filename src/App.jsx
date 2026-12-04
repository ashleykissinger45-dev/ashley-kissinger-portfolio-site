import React, { useEffect } from 'react';
import Background from './components/Background';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Journey from './components/Journey';
import { About, Contact } from './components/Sections';

// Old multi-page links (/work, /about...) land on the matching section.
const OLD_PATHS = { '/work': 'story', '/experience': 'story', '/about': 'about', '/contact': 'contact' };

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (watched.get(e.target) || []).forEach((el) => el.classList.add('in'));
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    // Masked items start fully clipped (invisible to the observer), so watch their parent
    const watched = new Map();
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      const clipped = el.dataset.reveal === 'circle' || el.dataset.fx === 'halo' || (el.dataset.reveal === 'blur' && el.dataset.fx === 'scan');
      const target = clipped ? el.parentElement : el;
      if (!watched.has(target)) watched.set(target, []);
      watched.get(target).push(el);
      io.observe(target);
    });
    return () => io.disconnect();
  }, []);
}

function App() {
  useReveal();

  useEffect(() => {
    const id = OLD_PATHS[window.location.pathname.replace(/\/$/, '')];
    if (id) {
      window.history.replaceState(null, '', `/#${id}`);
      setTimeout(() => document.getElementById(id)?.scrollIntoView(), 50);
    }
  }, []);

  return (
    <>
      <Background />
      <Nav />
      <main>
        <Hero />
        <About />
        <Journey />
        <Contact />
      </main>
    </>
  );
}

export default App;
