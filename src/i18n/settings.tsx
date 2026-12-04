import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { SETTINGS_KEY } from '../engine/progress';
import { strings, type Strings } from './strings';
import type { Bi, Lang } from '../data/types';

type Theme = 'light' | 'dark';
interface Settings {
  lang: Lang;
  theme: Theme;
  t: Strings;
  /** Pick the current language from bilingual content. */
  tr: (b: Bi) => string;
  setLang: (l: Lang) => void;
  setTheme: (t: Theme) => void;
}

const Ctx = createContext<Settings | null>(null);

function loadSettings(): { lang: Lang; theme: Theme } {
  let saved: { lang?: Lang; theme?: Theme } = {};
  try {
    saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
  } catch {
    /* ignore */
  }
  const prefersDark = typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  return { lang: saved.lang === 'ar' ? 'ar' : 'en', theme: saved.theme ?? (prefersDark ? 'dark' : 'light') };
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState(loadSettings);
  useEffect(() => {
    const root = document.documentElement;
    root.lang = s.lang;
    root.dir = s.lang === 'ar' ? 'rtl' : 'ltr';
    root.classList.toggle('dark', s.theme === 'dark');
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
    } catch {
      /* ignore */
    }
  }, [s]);
  const value = useMemo<Settings>(
    () => ({
      lang: s.lang,
      theme: s.theme,
      t: strings[s.lang] as unknown as Strings,
      tr: (b: Bi) => b[s.lang] || b.en,
      setLang: (lang) => setS((p) => ({ ...p, lang })),
      setTheme: (theme) => setS((p) => ({ ...p, theme })),
    }),
    [s],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSettings() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useSettings outside provider');
  return c;
}
