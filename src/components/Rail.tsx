import type { RefObject } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { useSettings } from '../lib/settings';

/** Riel vertical del pipeline: la línea se dibuja con el scroll y un "paquete" viaja en la punta. */
export function Rail({ target }: { target: RefObject<HTMLElement | null> }) {
  const { fx } = useSettings();
  const { scrollYProgress } = useScroll({ target, offset: ['start 0.6', 'end 0.6'] });
  const draw = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.35 });
  const full = useMotionValue(1);
  const top = useTransform(draw, (v) => `${v * 100}%`);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-y-0 left-5 z-0 w-4 md:left-10">
      <svg viewBox="0 0 16 1000" preserveAspectRatio="none" className="h-full w-4" fill="none">
        <defs>
          <linearGradient id="rail-grad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1000">
            <stop offset="0" stopColor="var(--c-mint)" />
            <stop offset="0.5" stopColor="var(--c-blue)" />
            <stop offset="1" stopColor="var(--c-violet)" />
          </linearGradient>
        </defs>
        <path d="M8 0 V1000" className="stroke-line" strokeWidth="1" />
        <motion.path
          d="M8 0 V1000"
          stroke="url(#rail-grad)"
          strokeWidth="1.5"
          style={{ pathLength: fx ? draw : full }}
        />
      </svg>
      {fx && (
        <motion.span
          className="absolute left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
          style={{ top, boxShadow: '0 0 16px 3px rgba(var(--accent-rgb),.75)' }}
        />
      )}
    </div>
  );
}
