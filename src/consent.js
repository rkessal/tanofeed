// Cookie consent + Google Tag Manager loader.
// Nothing from Google loads until the visitor accepts analytics cookies.
// The choice is kept in localStorage for 6 months, then asked again.

const GTM_ID = 'GTM-T2M6BV96';
const KEY = 'tf-consent-v1';
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 180;

window.dataLayer = window.dataLayer || [];
export function gtag() {
  window.dataLayer.push(arguments);
}

// Consent Mode v2: everything denied until the visitor decides.
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  wait_for_update: 500,
});

function readChoice() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    if (v && typeof v.analytics === 'boolean' && Date.now() - v.at < MAX_AGE_MS) return v;
  } catch {}
  return null;
}

function saveChoice(analytics) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ analytics, at: Date.now() }));
  } catch {}
}

let gtmLoaded = false;
let analyticsGranted = false;
export const hasAnalyticsConsent = () => analyticsGranted;
function loadGtm() {
  if (gtmLoaded) return;
  gtmLoaded = true;
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(s);
}

function apply(analytics) {
  analyticsGranted = analytics;
  gtag('consent', 'update', { analytics_storage: analytics ? 'granted' : 'denied' });
  if (analytics) loadGtm();
}

function clearGoogleCookies() {
  const host = location.hostname;
  const domains = [host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`];
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim();
    if (name === '_ga' || name.startsWith('_ga_') || name === '_gid' || name.startsWith('_gat')) {
      domains.forEach((d) => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${d}`;
      });
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    }
  });
}

function closeBanner() {
  document.getElementById('cookie-banner')?.remove();
}

function decide(analytics) {
  saveChoice(analytics);
  apply(analytics);
  if (!analytics) clearGoogleCookies();
  closeBanner();
}

function openBanner() {
  if (document.getElementById('cookie-banner')) return;
  const el = document.createElement('section');
  el.id = 'cookie-banner';
  el.className = 'cookie-banner';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', 'Preferências de cookies');
  el.innerHTML = `
    <div class="cookie-banner__text">
      <h2>Cookies</h2>
      <p>Usamos cookies de análise (Google Analytics) para entender como o site é usado e melhorá-lo. Só os ativamos se você aceitar. <a href="/cookies">Saiba mais</a></p>
    </div>
    <div class="cookie-banner__actions">
      <button type="button" class="cookie-btn" data-consent="reject">Recusar</button>
      <button type="button" class="cookie-btn" data-consent="accept">Aceitar</button>
    </div>
  `;
  el.addEventListener('click', (e) => {
    const t = e.target.closest('[data-consent]');
    if (t) decide(t.dataset.consent === 'accept');
  });
  document.body.appendChild(el);
}

export function initConsent() {
  const choice = readChoice();
  if (choice) apply(choice.analytics);
  else openBanner();

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-cookie-settings]')) {
      e.preventDefault();
      openBanner();
    }
  });
}
