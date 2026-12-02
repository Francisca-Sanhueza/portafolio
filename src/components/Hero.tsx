import { motion, type Variants } from 'framer-motion';
import { NAME } from '../data/content';
import { useSettings } from '../lib/settings';
import { Card, PipeNode } from './ui';

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.05 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero({ ready }: { ready: boolean }) {
  const { t, fx, pro } = useSettings();
  const state = ready || !fx ? 'show' : 'hidden';
  const dim = pro ? '' : 'md:grid-cols-[1.35fr_1fr]';

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center py-28 pro:min-h-0 pro:pb-12 pro:pt-28"
    >
      <motion.div
        variants={container}
        initial={fx ? 'hidden' : false}
        animate={state}
        className={`grid w-full items-center gap-12 ${dim}`}
      >
        <div className="relative">
          {!pro && <PipeNode active className="-left-9 top-0.5 md:-left-16" />}
          <motion.p variants={item} className="label flex items-center gap-3">
            <span
              aria-hidden
              className="size-2 rounded-full bg-accent"
              style={{ boxShadow: '0 0 10px var(--accent)', animation: 'blink 2.4s ease-in-out infinite' }}
            />
            {t.hero.status}
          </motion.p>

          <motion.h1
            id="hero-title"
            variants={item}
            className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl"
          >
            <span className="grad-text">{NAME}</span>
          </motion.h1>

          <motion.p variants={item} className="mt-5 font-mono text-sm uppercase tracking-[0.14em] text-accent md:text-base">
            {t.hero.role}
          </motion.p>

          <motion.p variants={item} className="mt-6 max-w-xl text-lg text-muted">
            {t.hero.availability}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
            <a href="#proyectos" className="btn btn-primary">
              {t.hero.ctaProjects} <span aria-hidden>→</span>
            </a>
            <a href="#contacto" className="btn">
              {t.hero.ctaContact}
            </a>
          </motion.div>
        </div>

        {/* Panel de estado del pipeline (decorativo; se oculta en modo profesional) */}
        {!pro && (
          <motion.div variants={item} aria-hidden className="hidden md:block">
            <Card className="p-5 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <span className="text-muted">{t.hero.panelTitle}</span>
                <span className="flex items-center gap-2 text-accent">
                  <span className="size-1.5 rounded-full bg-accent" /> {t.hero.panelOnline}
                </span>
              </div>
              <ul className="space-y-3 py-5">
                {t.hero.panelRows.map((r, i) => (
                  <motion.li
                    key={r}
                    className="flex items-center justify-between"
                    initial={fx ? { opacity: 0, x: -10 } : false}
                    animate={state === 'show' ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.9 + i * 0.25, duration: 0.5 }}
                  >
                    <span className="tracking-[0.14em] text-ink">
                      <span className="mr-3 text-muted">{String(i + 1).padStart(2, '0')}</span>
                      {r}
                    </span>
                    <span className="text-accent">✓</span>
                  </motion.li>
                ))}
              </ul>
              <svg viewBox="0 0 280 28" className="w-full" fill="none">
                <path id="hero-path" d="M14 14 H266" className="stroke-line" strokeWidth="1.5" />
                {[14, 98, 182, 266].map((x, i) => (
                  <circle key={x} cx={x} cy="14" r="4.5" className={i === 3 ? 'fill-accent-2' : 'fill-accent'} />
                ))}
                {fx && (
                  <circle r="3" className="fill-ink">
                    <animateMotion dur="3.6s" repeatCount="indefinite" path="M14 14 H266" />
                  </circle>
                )}
              </svg>
            </Card>
          </motion.div>
        )}
      </motion.div>

      {fx && (
        <a
          href="#sobre-mi"
          className="no-print absolute bottom-7 left-0 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted hover:text-accent"
        >
          <span aria-hidden className="h-8 w-px origin-top bg-accent" style={{ animation: 'blink 2s ease-in-out infinite' }} />
          {t.ui.scroll}
        </a>
      )}
    </section>
  );
}
