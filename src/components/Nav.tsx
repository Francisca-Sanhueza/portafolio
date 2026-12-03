import { useEffect, useState } from 'react';
import { SECTION_IDS } from '../data/content';
import { useSettings } from '../lib/settings';

export function NodeMark({ className = 'size-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none">
      <path d="M4 17 L11 7 L20 15" stroke="var(--accent)" strokeWidth="1.5" strokeLinejoin="round" opacity=".6" />
      <circle cx="4" cy="17" r="2.4" fill="var(--accent)" />
      <circle cx="11" cy="7" r="2.4" fill="var(--accent)" />
      <circle cx="20" cy="15" r="2.4" fill="var(--accent-2)" />
    </svg>
  );
}

export function Nav({ sectionsReady }: { sectionsReady: boolean }) {
  const { t, lang, setLang, pro, togglePro } = useSettings();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (e): e is HTMLElement => !!e,
    );
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [sectionsReady]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const link =
    'rounded-md px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-ink aria-[current=true]:text-accent';

  return (
    <header
      data-nav
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled || open ? 'border-line bg-bg/85 backdrop-blur-md' : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-5 md:px-10">
        <a href="#inicio" className="flex items-center gap-2.5" aria-label={t.ui.brand}>
          <NodeMark />
          <span className="label !text-ink">{t.ui.brand}</span>
        </a>

        <nav aria-label={t.ui.navLabel} className="hidden items-center xl:flex">
          {SECTION_IDS.map((id) => (
            <a key={id} href={`#${id}`} className={link} aria-current={active === id ? 'true' : undefined}>
              {t.sections[id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div role="group" aria-label={t.ui.langLabel} className="flex overflow-hidden rounded-md border border-line font-mono text-[11px]">
            {(['es', 'en'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                lang={l}
                className="px-2.5 py-1.5 uppercase tracking-widest text-muted transition-colors hover:text-ink aria-pressed:bg-accent aria-pressed:text-[var(--on-accent)]"
              >
                {l}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={togglePro}
            aria-pressed={pro}
            className="flex items-center gap-2 rounded-md border border-line px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-accent hover:text-accent aria-pressed:border-accent aria-pressed:text-accent"
          >
            <span className="hidden sm:inline">{pro ? t.ui.proOff : t.ui.proOn}</span>
            <kbd className="rounded border border-line px-1.5 text-[10px] leading-4">P</kbd>
            <span className="sr-only sm:hidden">{pro ? t.ui.proOff : t.ui.proOn}</span>
          </button>
          <button
            type="button"
            className="rounded-md border border-line p-2 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.ui.menuClose : t.ui.menuOpen}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label={t.ui.navLabel} className="border-t border-line px-5 pb-4 pt-2 xl:hidden">
          <ul>
            {SECTION_IDS.map((id, i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === id ? 'true' : undefined}
                  className="flex items-center gap-3 border-b border-line/60 py-3 text-lg aria-[current=true]:text-accent"
                >
                  <span className="label !text-accent">{String(i + 1).padStart(2, '0')}</span>
                  {t.sections[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
