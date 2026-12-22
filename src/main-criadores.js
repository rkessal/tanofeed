import './base.css';
import './pages/criadores.css';
import { renderNav, renderFooter, mountChrome } from './layout.js';

const CATEGORIES = [
  {
    id: 'moda',
    name: 'Moda & Lifestyle',
    desc: 'Criadores que moldam tendências de estilo e apresentam marcas no seu dia a dia.',
    img: '/criador-moda-lifestyle.webp',
    alt: 'Ilustração de linha contínua de um cabide com um vestido',
  },
  {
    id: 'beleza',
    name: 'Beleza',
    desc: 'Skincare, maquiagem e rotinas de beleza com credibilidade junto à audiência.',
    img: '/criador-beleza.webp',
    alt: 'Ilustração de linha contínua de um batom',
  },
  {
    id: 'fitness',
    name: 'Fitness',
    desc: 'Treino, nutrição e bem-estar contados por quem vive disso todos os dias.',
    img: '/criador-fitness.webp',
    alt: 'Ilustração de linha contínua de um haltere',
  },
  {
    id: 'viagens',
    name: 'Viagens',
    desc: 'Destinos, experiências e conteúdo de viagem com alcance nacional e internacional.',
    img: '/criador-viagens.webp',
    alt: 'Ilustração de linha contínua de um avião de papel',
  },
  {
    id: 'humor',
    name: 'Humor',
    desc: 'Formatos criativos e virais que aproximam marcas de audiências jovens.',
    img: '/criador-humor.webp',
    alt: 'Ilustração de linha contínua de um balão de fala com um ícone de reprodução',
  },
];

document.querySelector('#app').innerHTML = `
  <div class="noise"></div>
  <div class="glow"></div>

  ${renderNav('/criadores')}

  <main class="main">
    <section class="pg-hero wrap">
      <span class="eyebrow">Criadores</span>
      <h1>As áreas que procuramos representar.</h1>
      <p>
        Estamos construindo a rede de criadores da Tanofeed com cuidado. Por isso, em vez de perfis, mostramos as
        áreas onde já estamos selecionando talentos. Cada criador que entra fica com um agente pessoal, não um número
        numa lista. Se você é criador de conteúdo, veja onde se encaixa e candidate-se.
      </p>
    </section>

    <div class="pg-filters wrap" id="pg-filters">
      <button class="pg-filter is-active" data-filter="all">Todas</button>
      ${CATEGORIES.map((c) => `<button class="pg-filter" data-filter="${c.id}">${c.name}</button>`).join('')}
    </div>

    <section class="pg-grid wrap" id="pg-grid">
      ${CATEGORIES.map(
        (c) => `
        <a class="pg-card" data-category="${c.id}" href="/contacto">
          <div class="ph ph--4-5"><img src="${c.img}" alt="${c.alt}" loading="lazy" /></div>
          <h3>${c.name}</h3>
          <p>${c.desc}</p>
        </a>
      `
      ).join('')}
    </section>

    <section class="pg-cta wrap">
      <div>
        <h2>Você é criador de conteúdo?</h2>
        <p>Queremos conhecer o seu trabalho, mesmo que a sua área não esteja na lista acima. Você vai falar com o seu futuro agente, não com um formulário genérico.</p>
      </div>
      <a class="btn btn--solid" href="mailto:rayhan@tanofeed.com?subject=Candidatura%20de%20Criador">
        <span>Quero me candidatar</span><span class="cta-arrow">→</span>
      </a>
    </section>
  </main>

  ${renderFooter()}
`;

mountChrome();

const filters = document.querySelectorAll('.pg-filter');
const cards = document.querySelectorAll('.pg-card');
filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    filters.forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const value = btn.dataset.filter;
    cards.forEach((card) => {
      const match = value === 'all' || card.dataset.category === value;
      card.classList.toggle('pg-card--hidden', !match);
    });
  });
});
