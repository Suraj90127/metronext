// Google Analytics 4. The measurement ID is public (it ships in every page), so a default is safe;
// set NEXT_PUBLIC_GA_ID to override it, or to an empty value to turn analytics off.
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? 'G-Q2C4P2NBHP';

/** Send a GA4 event if the tag has loaded; does nothing on the server or without analytics. */
export function trackEvent(name, params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', name, params);
}
