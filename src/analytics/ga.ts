// Google Analytics 4 (gtag.js).
// - Loaded only on the live GitHub Pages site (never on localhost).
// - Loaded only after the visitor accepts, so no cookies are set before consent.
// - page_view is sent once per route change by the app (send_page_view is off),
//   so refreshes and repeated renders do not create duplicate events.

export const GA_ID = 'G-ZGCZDW6DNH';
const LIVE_HOST = 'omarksa20i.github.io';
const CONSENT_KEY = 'opl.consent.v1';

export type Consent = 'granted' | 'denied';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const isLiveSite = () => typeof location !== 'undefined' && location.hostname === LIVE_HOST;

export function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(c: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, c);
  } catch {
    /* storage unavailable: the banner may show again next visit */
  }
}

let loaded = false;
let lastPath: string | null = null;

export function loadGA() {
  if (loaded || !isLiveSite()) return;
  loaded = true;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
}

/** Sends one page_view for a route path (e.g. "/learn/m1-lists"). Query strings are never sent. */
export function trackPageView(path: string) {
  if (!loaded || !window.gtag || path === lastPath) return;
  lastPath = path;
  window.gtag('event', 'page_view', {
    page_path: path,
    page_location: `${location.origin}${location.pathname}#${path}`,
  });
}
