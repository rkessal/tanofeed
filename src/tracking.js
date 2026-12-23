// Custom GA4 events, sent straight to the Google tag with gtag().
// A plain dataLayer.push({ event }) would need a GA4 event tag in GTM to reach GA4.
// Nothing is pushed unless the visitor accepted analytics cookies.
import { gtag, hasAnalyticsConsent } from './consent.js';

export function track(event, params = {}) {
  if (!hasAnalyticsConsent()) return;
  gtag('event', event, { page_path: location.pathname, ...params });
}

function leadType(href) {
  const subject = decodeURIComponent((href.split('subject=')[1] || '').toLowerCase());
  if (subject.includes('marca')) return 'brand';
  if (subject.includes('criador')) return 'creator';
  return 'general';
}

export function initTracking() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href') || '';

    // Email links = the real conversion (the site has no form).
    if (href.startsWith('mailto:')) {
      track('generate_lead', { method: 'email', lead_type: leadType(href) });
      return;
    }

    // Creator category cards on /criadores
    if (a.classList.contains('pg-card')) {
      track('creator_category_click', { category: a.dataset.category });
      return;
    }

    // Buttons and header CTA that lead to the contact page
    if (a.classList.contains('btn') || a.classList.contains('site-nav__cta')) {
      track('cta_click', {
        cta_text: a.textContent.replace(/[→\s]+$/, '').trim(),
        cta_destination: href,
      });
    }
  });

  // Creator category filter
  document.addEventListener('click', (e) => {
    const f = e.target.closest('.pg-filter');
    if (f) track('creator_category_filter', { category: f.dataset.filter });
  });
}
