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
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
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
