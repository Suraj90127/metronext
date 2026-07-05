// Cookie consent functionality
function initCookieConsent() {
  if (!localStorage.getItem('cookieConsent')) {
    console.log('Show cookie consent banner');
  }
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCookieConsent);
} else {
  initCookieConsent();
}
