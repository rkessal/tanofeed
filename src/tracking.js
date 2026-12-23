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

// Who a button is aimed at, from its label. Used where there is no email subject.
function ctaAudience(text) {
  const t = text.toLowerCase();
  if (t.includes('campanha')) return 'brand';
  if (t.includes('candidatar')) return 'creator';
  return 'general';
}

function linkLocation(el) {
  if (el.closest('.site-nav, .site-nav__mobile')) return 'header';
  if (el.closest('.site-footer')) return 'footer';
  return 'body';
}

export function initTracking() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href') || '';

    // Email links = the real conversion (the site has no form).
    if (href.startsWith('mailto:')) {
      track('generate_lead', { method: 'email', lead_type: leadType(href), link_location: linkLocation(a) });
      return;
    }

    // Creator category cards on /criadores
    if (a.classList.contains('pg-card')) {
      track('creator_category_click', { category: a.dataset.category, lead_type: 'creator' });
      return;
    }

    // Buttons, and every other link to the contact page (menu, footer, header CTA)
    if (a.classList.contains('btn') || href === '/contacto') {
      const text = a.textContent.replace(/[→\s]+$/, '').trim();
      track('cta_click', {
        cta_text: text,
        cta_destination: href,
        lead_type: ctaAudience(text),
        link_location: linkLocation(a),
      });
    }
  });

  // Visitors who copy the address instead of clicking it (common on desktop webmail).
  // The address itself is never sent. Counted once per page.
  let copied = false;
  document.addEventListener('copy', () => {
    if (copied) return;
    const sel = document.getSelection();
    if (!sel || !sel.toString().includes('@tanofeed.com')) return;
    copied = true;
    const node = sel.anchorNode;
    const el = node?.nodeType === Node.ELEMENT_NODE ? node : node?.parentElement;
    track('email_copy', { method: 'copy', link_location: el ? linkLocation(el) : 'body' });
  });

  // Creator category filter
  document.addEventListener('click', (e) => {
    const f = e.target.closest('.pg-filter');
    if (f) track('creator_category_filter', { category: f.dataset.filter });
  });
}
