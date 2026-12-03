import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useReducedMotion } from 'framer-motion';
import { content, type Content, type Lang } from '../data/content';

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Content;
  pro: boolean;
  togglePro: () => void;
  /** true cuando se pueden usar animaciones (ni modo profesional ni reduced-motion). */
  fx: boolean;
};

const SettingsCtx = createContext<Ctx | null>(null);

const read = (k: string) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const write = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* modo privado */
  }
};

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const s = read('lang');
    if (s === 'es' || s === 'en') return s;
    return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es';
  });
  const [pro, setPro] = useState(() => read('pro') === '1');
  const reduced = !!useReducedMotion();
  const t = content[lang];

  // Las preferencias se guardan solo cuando la persona las elige: abrir la página no escribe nada.
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    write('lang', l);
  }, []);
  const togglePro = useCallback(
    () =>
      setPro((v) => {
        write('pro', v ? '0' : '1');
        return !v;
      }),
    [],
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.meta.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', t.meta.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', t.meta.description);
  }, [lang, t]);

  useEffect(() => {
    document.documentElement.classList.toggle('pro', pro);
  }, [pro]);

  // Atajo: tecla P (sin modificadores, y no cuando se escribe en un campo).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'p' || e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      togglePro();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [togglePro]);

  const value = useMemo<Ctx>(
    () => ({ lang, setLang, t, pro, togglePro, fx: !pro && !reduced }),
    [lang, setLang, t, pro, togglePro, reduced],
  );
  return <SettingsCtx.Provider value={value}>{children}</SettingsCtx.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsCtx);
  if (!ctx) throw new Error('useSettings fuera de SettingsProvider');
  return ctx;
}
