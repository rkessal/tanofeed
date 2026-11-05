import './consent.css';
import { initConsent } from './consent.js';
import { initTracking } from './tracking.js';

const NAV_LINKS = [
  { href: '/', label: 'Início' },
  { href: '/sobre', label: 'Sobre Nós' },
  { href: '/criadores', label: 'Criadores' },
  { href: '/servicos', label: 'Serviços' },
  { href: '/marcas', label: 'Marcas' },
];

function navLinksHtml(current, links = NAV_LINKS) {
  return links
    .map(
      (l) =>
        `<a href="${l.href}"${current === l.href ? ' aria-current="page"' : ''}>${l.label}</a>`
    )
    .join('');
}

export function renderNav(current) {
  return `
    <header class="site-nav" id="site-nav">
      <a class="site-nav__mark" href="/">
        <img src="/tanofeed-logo.svg" alt="" width="20" height="27" class="site-nav__mark-icon" />
        <span class="site-nav__mark-text">TANO<span>FEED</span></span>
      </a>
      <nav aria-label="Principal">
        <ul class="site-nav__links">${navLinksHtml(current)}</ul>
      </nav>
      <a class="site-nav__cta" href="/contacto">Fala Connosco</a>
      <button class="site-nav__toggle" id="nav-toggle" aria-label="Abrir menu" aria-expanded="false">
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true">
          <path d="M0 1H16M0 6H16M0 11H16" stroke="currentColor" stroke-width="1.4"/>
        </svg>
      </button>
    </header>
    <nav class="site-nav__mobile" id="nav-mobile" aria-label="Móvel">
      <button class="site-nav__mobile-close" id="nav-close" aria-label="Fechar menu">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M1 1L15 15M15 1L1 15" stroke="currentColor" stroke-width="1.4"/>
        </svg>
      </button>
      ${navLinksHtml(current, [...NAV_LINKS, { href: '/contacto', label: 'Contacto' }])}
    </nav>
  `;
}

export function renderFooter() {
  const year = new Date().getFullYear();
  return `
    <footer class="site-footer">
      <div class="wrap">
        <img src="/tanofeed-logo.svg" alt="Tanofeed" width="26" height="35" class="site-footer__mark" />
        <div class="site-footer__top">
          <div class="site-footer__brand">
            <h3>Agência de influencer marketing. Agente pessoal de cada criador.</h3>
            <p>Sedeada em Portugal, a Tanofeed liga marcas a criadores de conteúdo e acompanha cada criador de perto, não como mais um nome numa lista.</p>
          </div>
          <nav class="site-footer__col" aria-label="Rodapé">
            <h4>Navegação</h4>
            <ul>
              <li><a href="/sobre">Sobre Nós</a></li>
              <li><a href="/criadores">Criadores</a></li>
              <li><a href="/servicos">Serviços</a></li>
              <li><a href="/marcas">Marcas</a></li>
              <li><a href="/contacto">Contacto</a></li>
            </ul>
          </nav>
          <div class="site-footer__col">
            <h4>Contacto</h4>
            <ul>
              <li><a href="mailto:rayhan@tanofeed.com">rayhan@tanofeed.com</a></li>
              <li><a href="/contacto">Falar com a equipa</a></li>
            </ul>
          </div>
          <div class="site-footer__col">
            <h4>Legal</h4>
            <ul>
              <li><a href="/privacidade">Política de Privacidade</a></li>
              <li><a href="/cookies">Política de Cookies</a></li>
              <li><button type="button" class="footer-link-btn" data-cookie-settings>Preferências de cookies</button></li>
            </ul>
          </div>
        </div>
        <div class="site-footer__bottom">
          <span>&copy; ${year} Tanofeed, Todos os direitos reservados</span>
          <span>Portugal</span>
        </div>
      </div>
    </footer>
  `;
}

export function mountChrome() {
  initConsent();
  initTracking();
  const glow = document.querySelector('.glow');
  if (glow) {
    window.addEventListener('pointermove', (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      glow.style.setProperty('--x', `${x}%`);
      glow.style.setProperty('--y', `${y}%`);
    });
  }

  const nav = document.getElementById('site-nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  const toggle = document.getElementById('nav-toggle');
  const closeBtn = document.getElementById('nav-close');
  const mobile = document.getElementById('nav-mobile');
  if (toggle && mobile) {
    const open = () => {
      mobile.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
    };
    const close = () => {
      mobile.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    };
    toggle.addEventListener('click', open);
    closeBtn?.addEventListener('click', close);
    mobile.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
  }
}
