import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSettings } from '../lib/settings';

type Step = { name: string; sub: string; tone: 'blue' | 'amber' | 'violet' | 'mint' };
const toneVar = (t: Step['tone']) => `var(--c-${t})`;

/**
 * Diagrama BUK → validación → Supabase → motor de cálculo.
 * Horizontal en pantallas grandes, vertical en móvil. Las líneas se dibujan al entrar en pantalla
 * y luego un "paquete de datos" recorre el flujo en bucle (SMIL, sin JS por fotograma).
 */
function Diagram({ steps, vertical, ariaHidden }: { steps: Step[]; vertical: boolean; ariaHidden?: boolean }) {
  const { fx } = useSettings();
  const [live, setLive] = useState(false);

  const W = vertical ? 260 : 170;
  const H = 100;
  const GAP = vertical ? 44 : 60;
  const PAD = 10;
  const pos = steps.map((_, i) =>
    vertical ? { x: PAD, y: PAD + i * (H + GAP) } : { x: PAD + i * (W + GAP), y: 30 },
  );
  const vbW = vertical ? W + PAD * 2 : PAD * 2 + steps.length * W + (steps.length - 1) * GAP;
  const vbH = vertical ? PAD * 2 + steps.length * H + (steps.length - 1) * GAP : 160;

  const seg = (i: number) => {
    const a = pos[i];
    const b = pos[i + 1];
    return vertical
      ? `M${a.x + W / 2} ${a.y + H} V${b.y - 6}`
      : `M${a.x + W} ${a.y + H / 2} H${b.x - 6}`;
  };
  const center = (i: number) => ({ x: pos[i].x + W / 2, y: pos[i].y + H / 2 });
  const first = center(0);
  const last = center(steps.length - 1);
  const packetPath = `M${first.x} ${first.y} ${vertical ? `V${last.y}` : `H${last.x}`}`;

  return (
    <svg
      viewBox={`0 0 ${vbW} ${vbH}`}
      className={`h-auto w-full ${vertical ? 'mx-auto max-w-[300px]' : ''} ${live ? 'flow-live' : ''}`}
      aria-hidden={ariaHidden}
      fill="none"
    >
      <defs>
        <marker id={`arrow-${vertical ? 'v' : 'h'}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M1 1 L8 5 L1 9" className="stroke-accent" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      {/* conectores */}
      {steps.slice(0, -1).map((_, i) => (
        <motion.path
          key={i}
          d={seg(i)}
          className="stroke-accent"
          strokeWidth="2"
          markerEnd={`url(#arrow-${vertical ? 'v' : 'h'})`}
          initial={fx ? { pathLength: 0, opacity: 0 } : false}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: '0px 0px -15% 0px' }}
          transition={{ delay: 0.5 + i * 0.55, duration: 0.5, ease: 'easeOut' }}
          onAnimationComplete={i === steps.length - 2 && fx ? () => setLive(true) : undefined}
        />
      ))}

      {/* nodos */}
      {steps.map((s, i) => (
        <motion.g
          key={s.name}
          initial={fx ? { opacity: 0, y: 8 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -15% 0px' }}
          transition={{ delay: i * 0.55, duration: 0.5 }}
        >
          <rect
            x={pos[i].x}
            y={pos[i].y}
            width={W}
            height={H}
            rx="12"
            strokeWidth="1.5"
            className="flow-node"
            style={{ animationDelay: `${i * 2}s`, ['--tone' as string]: toneVar(s.tone) }}
          />
          <rect x={pos[i].x} y={pos[i].y + 14} width="3" height={H - 28} rx="1.5" style={{ fill: toneVar(s.tone) }} />
          <text x={pos[i].x + 14} y={pos[i].y + 26} style={{ fill: toneVar(s.tone) }} className="font-mono" fontSize="12" letterSpacing="2">
            {String(i + 1).padStart(2, '0')}
          </text>
          <text x={pos[i].x + W / 2} y={pos[i].y + 56} textAnchor="middle" className="fill-ink font-mono" fontSize="14" fontWeight="600" letterSpacing="1.2">
            {s.name}
          </text>
          <text x={pos[i].x + W / 2} y={pos[i].y + 78} textAnchor="middle" style={{ fill: toneVar(s.tone), opacity: 0.85 }} className="font-mono" fontSize="10.5" letterSpacing="2.2">
            {s.sub}
          </text>
        </motion.g>
      ))}

      {/* paquete de datos viajando por el flujo */}
      {live && fx && (
        <circle r="5" className="fill-ink" style={{ filter: 'drop-shadow(0 0 6px var(--accent))' }}>
          <animateMotion
            dur="8s"
            repeatCount="indefinite"
            path={packetPath}
            keyPoints="0;1;1"
            keyTimes="0;0.75;1"
            calcMode="linear"
          />
          <animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.74;0.78;1" dur="8s" repeatCount="indefinite" />
        </circle>
      )}
    </svg>
  );
}

export function FlowDiagram({ steps, ariaLabel }: { steps: Step[]; ariaLabel: string }) {
  return (
    <div role="img" aria-label={ariaLabel}>
      <div className="hidden lg:block">
        <Diagram steps={steps} vertical={false} ariaHidden />
      </div>
      <div className="lg:hidden">
        <Diagram steps={steps} vertical ariaHidden />
      </div>
      <ol className="sr-only">
        {steps.map((s) => (
          <li key={s.name}>{s.name}</li>
        ))}
      </ol>
    </div>
  );
}
