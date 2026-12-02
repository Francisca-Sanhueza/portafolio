import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useSettings } from '../lib/settings';

const TOTAL_MS = 3200; // + 0.5 s de salida → menos de 4 s

export function Intro({ onDone }: { onDone: () => void }) {
  const { t } = useSettings();
  const [lines, setLines] = useState(0);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const timers = [350, 1000, 1650, 2300].map((ms, i) => setTimeout(() => setLines(i + 1), ms));
    timers.push(setTimeout(onDone, TOTAL_MS));
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onDone();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      timers.forEach(clearTimeout);
      window.removeEventListener('keydown', onKey);
    };
  }, [onDone]);

  const nodes = [30, 110, 190, 270];

  return (
    <motion.div
      role="dialog"
      aria-label={t.ui.introTitle}
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-bg px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
    >
      <svg viewBox="0 0 300 40" className="w-64 max-w-full" aria-hidden>
        <path d="M30 20 H270" className="stroke-line" strokeWidth="2" fill="none" />
        <motion.path
          d="M30 20 H270"
          className="stroke-accent"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.6, ease: 'easeInOut' }}
        />
        {nodes.map((x, i) => (
          <motion.circle
            key={x}
            cx={x}
            cy={20}
            r={6}
            className="fill-bg stroke-accent"
            strokeWidth="2"
            initial={{ opacity: 0.25, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            transition={{ delay: 0.3 + i * 0.75, duration: 0.35 }}
          />
        ))}
      </svg>

      <p className="label mt-8 !text-ink">{t.ui.introTitle}</p>

      <div className="mt-4 h-px w-64 max-w-full overflow-hidden bg-line">
        <motion.div
          className="h-full origin-left bg-accent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: TOTAL_MS / 1000 - 0.2, ease: 'easeInOut' }}
        />
      </div>

      <ul className="mt-6 h-24 w-64 max-w-full space-y-1 font-mono text-xs text-muted" aria-live="polite">
        {t.ui.introLines.slice(0, lines).map((l, i) => (
          <li key={l}>
            <span className="text-accent">{'>'}</span> {l}{' '}
            <span className="text-accent">{i === lines - 1 && i < 3 ? '…' : '[ok]'}</span>
          </li>
        ))}
      </ul>

      <button type="button" onClick={onDone} className="btn mt-6 !py-2" autoFocus>
        {t.ui.introSkip} <span aria-hidden>→</span>
      </button>
    </motion.div>
  );
}
