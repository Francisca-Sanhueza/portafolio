import { useEffect, useRef } from 'react';

type Pt = { x: number; y: number; vx: number; vy: number };

/**
 * Red de nodos en canvas. Reacciona al mouse (los nodos se apartan y se enlazan al cursor).
 * Rendimiento: DPR máx. 1.5, menos nodos en móvil/táctil, se pausa si la pestaña está oculta.
 */
export function NodeField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const readRgb = () =>
      getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim() ||
      '77,227,193';
    let rgb = readRgb();
    let tick = 0;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const mouse = { x: -1e4, y: -1e4 };
    let pts: Pt[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;

    const spawn = (): Pt => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(
        Math.min(coarse ? 32 : 70, Math.max(20, (w * h) / (coarse ? 26000 : 20000))),
      );
      while (pts.length < target) pts.push(spawn());
      pts.length = Math.min(pts.length, target);
    };

    const LINK = coarse ? 105 : 135;
    const REACH = 170;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (++tick % 45 === 0) rgb = readRgb(); // sigue los cambios de paleta
      ctx.clearRect(0, 0, w, h);

      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -20) p.x = w + 20;
        else if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        else if (p.y > h + 20) p.y = -20;

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < REACH * REACH && d2 > 1) {
          const d = Math.sqrt(d2);
          const f = (1 - d / REACH) * 0.4;
          p.x += (dx / d) * f;
          p.y += (dy / d) * f;
        }
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            const alpha = (1 - Math.sqrt(d2) / LINK) * 0.2;
            ctx.strokeStyle = `rgba(${rgb},${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const mx = a.x - mouse.x;
        const my = a.y - mouse.y;
        const md2 = mx * mx + my * my;
        if (md2 < REACH * REACH) {
          const alpha = (1 - Math.sqrt(md2) / REACH) * 0.42;
          ctx.strokeStyle = `rgba(${rgb},${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = `rgba(${rgb},0.55)`;
      for (const p of pts) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -1e4;
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(frame);
    };

    resize();
    raf = requestAnimationFrame(frame);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onLeave);
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onLeave);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 size-full"
    />
  );
}
