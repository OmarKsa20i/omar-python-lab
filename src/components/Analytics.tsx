import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { isLiveSite, loadGA, readConsent, saveConsent, trackPageView, type Consent } from '../analytics/ga';
import { useSettings } from '../i18n/settings';
import { Button } from './ui';

/** Consent banner + GA4 page views. Renders nothing for localhost and after a choice is made. */
export function Analytics() {
  const { t } = useSettings();
  const loc = useLocation();
  const [consent, setConsent] = useState<Consent | null>(readConsent);

  useEffect(() => {
    if (consent === 'granted') loadGA();
  }, [consent]);

  useEffect(() => {
    if (consent === 'granted') trackPageView(loc.pathname);
  }, [consent, loc.pathname]);

  if (consent !== null || !isLiveSite()) return null;

  const decide = (c: Consent) => {
    saveConsent(c);
    setConsent(c);
  };

  return (
    <div role="dialog" aria-label={t.consent.title} className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-4 shadow-lg dark:border-slate-700 dark:bg-slate-900">
      <p className="text-sm text-slate-700 dark:text-slate-300">
        {t.consent.text}{' '}
        <Link to="/about" className="font-medium text-brand-700 underline dark:text-brand-300">{t.consent.more}</Link>
      </p>
      <div className="mt-3 flex justify-end gap-2">
        <Button variant="secondary" onClick={() => decide('denied')}>{t.consent.decline}</Button>
        <Button onClick={() => decide('granted')}>{t.consent.accept}</Button>
      </div>
    </div>
  );
}
