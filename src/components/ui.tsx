import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { isTodo } from '../data/content';
import { useSettings } from '../lib/settings';

/** Texto normal, o marcador ámbar si empieza con "TODO". */
export function Txt({ children }: { children: string }) {
  return isTodo(children) ? <span className="todo">{children}</span> : <>{children}</>;
}

export function Chip({ children }: { children: string }) {
  return isTodo(children) ? (
    <span className="todo">{children}</span>
  ) : (
    <span className="chip">{children}</span>
  );
}

/** Aparición escalonada al entrar en pantalla. Sin animación en modo profesional / reduced-motion. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { fx } = useSettings();
  if (!fx) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Tarjeta con brillo que sigue al cursor (solo actualiza variables CSS, sin re-render). */
export function Card({
  as: Tag = 'div',
  className = '',
  children,
  ...rest
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  [k: string]: unknown;
}) {
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <Tag className={`card ${className}`} onPointerMove={onMove} {...rest}>
      {children}
    </Tag>
  );
}

/** Contador que sube al entrar en pantalla. */
export function Counter({ to, prefix = '', pad = 0 }: { to: number; prefix?: string; pad?: number }) {
  const { fx, lang } = useSettings();
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const [v, setV] = useState(fx ? 0 : to);

  useEffect(() => {
    if (!fx) {
      setV(to);
      return;
    }
    if (!seen) return;
    const c = animate(0, to, { duration: 1.4, ease: 'easeOut', onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [seen, fx, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {pad
        ? String(v).padStart(pad, '0')
        : String(v).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'es' ? '.' : ',')}
    </span>
  );
}

/** Nodo del pipeline: anillo + punto; se enciende al llegar el scroll. */
export function PipeNode({ active, className = '' }: { active: boolean; className?: string }) {
  const { fx } = useSettings();
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute size-4 ${className}`}
    >
      <span
        className="absolute inset-0 rounded-full border bg-bg transition-colors duration-500"
        style={{ borderColor: active ? 'var(--accent)' : 'var(--line)' }}
      />
      <span
        className="absolute inset-[5px] rounded-full transition-all duration-500"
        style={{
          background: active ? 'var(--accent)' : 'var(--line)',
          boxShadow: active ? '0 0 14px rgba(var(--accent-rgb),.8)' : 'none',
        }}
      />
      {active && fx && (
        <span
          className="absolute inset-0 rounded-full border border-accent"
          style={{ animation: 'ring 1.4s ease-out 1 forwards' }}
        />
      )}
    </span>
  );
}

/** Encabezado de sección: nodo en el riel + conector que se dibuja + título. */
export function SectionHeader({ index, title }: { index: number; title: string }) {
  const { fx, pro } = useSettings();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: '-30% 0px -50% 0px' });
  const active = seen || !fx;
  const id = `h-${index}`;

  return (
    <div ref={ref} className="relative mb-10 md:mb-14">
      {!pro && (
        <>
          <PipeNode active={active} className="-left-9 top-0.5 md:-left-16" />
          <motion.span
            aria-hidden
            className="absolute -left-5 top-[10px] h-px w-5 origin-left bg-accent md:-left-12 md:w-12"
            initial={false}
            animate={{ scaleX: active ? 1 : 0 }}
            transition={{ duration: fx ? 0.7 : 0, ease: 'easeOut' }}
          />
        </>
      )}
      <p className="label">
        <span className="text-accent">{String(index).padStart(2, '0')}</span> / {title}
      </p>
      <h2 id={id} className="mt-2 text-3xl font-semibold tracking-tight md:text-5xl">
        {title}
      </h2>
    </div>
  );
}

/** Enlace externo, o marcador TODO si todavía no hay URL. */
export function ExtLink({
  href,
  children,
  className = '',
  missing,
  label,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  missing: string;
  label: string;
}) {
  if (isTodo(href)) return <span className="todo">{missing}</span>;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <span className="sr-only"> ({label})</span>
    </a>
  );
}
