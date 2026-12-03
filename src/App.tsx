import { startTransition, useCallback, useEffect, useRef, useState } from 'react';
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
  // Quien llega con un enlace directo a una sección (#proyectos) no pasa por la intro.
  const [showIntro, setShowIntro] = useState(() => fx && !window.location.hash.slice(1) && !introAlreadySeen());
  const wrapRef = useRef<HTMLDivElement>(null);

  // Lo que está bajo el primer pantallazo se monta como transición: React lo renderiza en
  // trozos y no bloquea el hilo principal. Con un ancla en la URL se monta todo de una vez.
  const [rest, setRest] = useState(() => window.location.hash.length > 1);
  useEffect(() => {
    startTransition(() => setRest(true));
    // La página se pinta con JavaScript: el salto al ancla hay que hacerlo ya montada.
    const id = window.location.hash.slice(1);
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'instant' }));
  }, []);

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

      {/* La intro es opaca: no tiene sentido animar el fondo mientras lo tapa. */}
      {fx && !showIntro && <NodeField />}
      <AnimatePresence>{showIntro && <Intro onDone={finishIntro} />}</AnimatePresence>

      <Nav sectionsReady={rest} />

      <div
        ref={wrapRef}
        className={`relative z-10 mx-auto px-5 md:px-10 ${pro ? 'max-w-3xl' : 'max-w-6xl'}`}
      >
        {!pro && rest && <Rail target={wrapRef} />}
        <div className={pro ? '' : 'pl-9 md:pl-16'}>
          <main id="main" tabIndex={-1} className="outline-none">
            <Hero ready={!showIntro} />
            {rest && (
              <>
                <About />
                <Experience />
                <Projects />
                <Skills />
                <Credentials />
                <Contact />
              </>
            )}
          </main>
          {rest && <Footer />}
        </div>
      </div>
    </>
  );
}
