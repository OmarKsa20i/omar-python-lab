import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useSettings } from '../i18n/settings';
import { DEVELOPER } from '../i18n/strings';

export function Wordmark({ small = false }: { small?: boolean }) {
  const { t } = useSettings();
  return (
    <span className="inline-flex items-center gap-2" dir="ltr">
      <svg aria-hidden="true" viewBox="0 0 32 32" className={small ? 'h-6 w-6' : 'h-8 w-8'}>
        <rect width="32" height="32" rx="7" className="fill-brand-600 dark:fill-brand-500" />
        <path d="M9 11l5 5-5 5M16 22h7" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={`font-semibold tracking-tight text-slate-900 dark:text-white ${small ? 'text-base' : 'text-lg'}`}>{t.brand}</span>
    </span>
  );
}

const Icon = {
  sun: <path d="M12 4V2m0 20v-2m8-8h2M2 12h2m13.66-5.66 1.41-1.41M4.93 19.07l1.41-1.41m0-11.32L4.93 4.93m14.14 14.14-1.41-1.41M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" />,
  moon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
};
export function Svg({ d, className = 'h-5 w-5' }: { d: ReactNode; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {d}
    </svg>
  );
}

function Header() {
  const { t, lang, setLang, theme, setTheme } = useSettings();
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => setOpen(false), [loc.pathname]);
  const links: [string, string][] = [
    ['/learn', t.nav.learn],
    ['/lab', t.nav.lab],
    ['/practice', t.nav.practice],
    ['/mock', t.nav.mock],
    ['/progress', t.nav.progress],
    ['/about', t.nav.about],
  ];
  const navCls = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-2 text-sm font-medium ${isActive ? 'bg-brand-50 text-brand-700 dark:bg-brand-700/20 dark:text-brand-300' : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`;
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
        <Link to="/" aria-label={t.nav.home} className="shrink-0">
          <Wordmark small />
        </Link>
        <nav aria-label="Main" className="ms-4 hidden items-center gap-1 lg:flex">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} className={navCls}>{label}</NavLink>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-1">
          <button
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            aria-label={t.lang.label}
            className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
            lang={lang === 'en' ? 'ar' : 'en'}
          >
            {t.lang.switch}
          </button>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={t.theme.toggle}
            title={theme === 'dark' ? t.theme.light : t.theme.dark}
            className="rounded-md p-2 text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Svg d={theme === 'dark' ? Icon.sun : Icon.moon} />
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={t.menu}
            className="rounded-md p-2 text-slate-700 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Svg d={open ? Icon.close : Icon.menu} />
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-slate-200 px-4 py-3 lg:hidden dark:border-slate-800">
          <div className="flex flex-col gap-1">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} className={navCls}>{label}</NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  const { t, tr } = useSettings();
  const year = new Date().getFullYear();
  const links: [string, string][] = [
    ['/learn', t.nav.learn], ['/lab', t.nav.lab], ['/practice', t.nav.practice], ['/mock', t.nav.mock], ['/progress', t.nav.progress], ['/about', t.nav.about],
  ];
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <Wordmark small />
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{t.tagline}</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-500">{t.description}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {links.map(([to, label]) => (
              <li key={to}><Link className="text-slate-700 hover:text-brand-700 hover:underline dark:text-slate-300 dark:hover:text-brand-300" to={to}>{label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="text-sm">
          <p className="font-medium text-slate-900 dark:text-white">{tr(DEVELOPER.name)}</p>
          <ul className="mt-2 space-y-1">
            <li><a className="text-slate-700 hover:underline dark:text-slate-300" href={`mailto:${DEVELOPER.email}`}>{t.footer.contact}: <span dir="ltr">{DEVELOPER.email}</span></a></li>
            <li><a className="text-slate-700 hover:underline dark:text-slate-300" href={DEVELOPER.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a className="text-slate-700 hover:underline dark:text-slate-300" href={DEVELOPER.x} target="_blank" rel="noopener noreferrer">X</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-4 text-xs text-slate-500 sm:px-6 dark:text-slate-400">
          <p>{t.footer.short}</p>
          <p className="mt-1">© {year} {t.brand} · {tr(DEVELOPER.name)}. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { t } = useSettings();
  const loc = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [loc.pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        onClick={(e) => {
          // HashRouter uses the URL hash for routes, so focus the main element manually.
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
        className="sr-only focus:not-sr-only focus:absolute focus:start-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 dark:focus:bg-slate-900">
        {t.skip}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="mx-auto outline-none w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">{children}</main>
      <Footer />
    </div>
  );
}
