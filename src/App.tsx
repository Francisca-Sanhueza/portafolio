import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useSettings } from './lib/settings';
import { NodeField } from './components/NodeField';
import { Intro } from './components/Intro';
import { Nav } from './components/Nav';
import { Rail } from './components/Rail';
import { Hero } from './components/Hero';
import { About, Contact, Credentials, Experience, Footer, Projects, Skills } from './components/Sections';

function introAlreadySeen() {
  try {
    return sessionStorage.getItem('intro-seen') === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const { t, fx, pro } = useSettings();
  const [showIntro, setShowIntro] = useState(() => fx && !introAlreadySeen());
  const wrapRef = useRef<HTMLDivElement>(null);

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem('intro-seen', '1');
    } catch {
      /* noop */
    }
    setShowIntro(false);
  }, []);

  // Si se activa el modo profesional (o reduced-motion) durante la intro, se cierra.
  useEffect(() => {
    if (!fx) setShowIntro(false);
  }, [fx]);

  return (
    <>
      <a href="#main" className="skip">
        {t.ui.skip}
      </a>

      {fx && <NodeField />}
      <AnimatePresence>{showIntro && <Intro onDone={finishIntro} />}</AnimatePresence>

      <Nav />

      <div
        ref={wrapRef}
        className={`relative z-10 mx-auto px-5 md:px-10 ${pro ? 'max-w-3xl' : 'max-w-6xl'}`}
      >
        {!pro && <Rail target={wrapRef} />}
        <div className={pro ? '' : 'pl-9 md:pl-16'}>
          <main id="main" tabIndex={-1} className="outline-none">
            <Hero ready={!showIntro} />
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Credentials />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}
