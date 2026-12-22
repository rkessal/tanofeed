import './base.css';
import './pages/home.css';
import { renderNav, renderFooter, mountChrome } from './layout.js';

document.querySelector('#app').innerHTML = `
  <div class="noise"></div>
  <div class="glow"></div>

  ${renderNav('/')}

  <main class="main">
    <section class="hero wrap">
      <span class="eyebrow hero__eyebrow">Agência de Influencer Marketing</span>
      <h1>Menos ruído.<br />Mais influência.</h1>
      <div class="hero__foot">
        <p>A Tanofeed conecta marcas a criadores de conteúdo com estratégia, não apenas com alcance.</p>
        <span class="hero__scroll">Scroll ↓</span>
      </div>
    </section>

    <section class="intro">
      <div class="wrap intro__grid">
        <span class="eyebrow">O que fazemos</span>
        <p>
          Somos uma agência <strong>exclusivamente</strong> de influencer marketing: não fazemos SEO, não fazemos branding
          corporativo, não fazemos gestão de ads genérica. Gerenciamos criadores, criamos campanhas de influência e conectamos
          marcas às pessoas certas para representá-las.
        </p>
      </div>
    </section>

    <section class="section section--tight">
      <div class="wrap">
        <div class="section-head">
          <span class="eyebrow">Serviços</span>
          <h2>Foco do início ao fim da campanha.</h2>
        </div>
        <div class="svc-teaser">
          <div class="svc-card">
            <span>01</span>
            <div>
              <h3>Agente Pessoal</h3>
              <p>Um agente dedicado que acompanha a sua carreira de perto, não um departamento.</p>
            </div>
          </div>
          <div class="svc-card">
            <span>02</span>
            <div>
              <h3>Estratégia de Campanhas</h3>
              <p>Planeamento de campanhas de influência alinhadas aos objetivos da marca.</p>
            </div>
          </div>
          <div class="svc-card">
            <span>03</span>
            <div>
              <h3>Matchmaking Marca-Criador</h3>
              <p>Seleção criteriosa do criador certo para cada marca e campanha.</p>
            </div>
          </div>
        </div>
        <p class="svc-teaser-more">
          <a class="link-arrow" href="/servicos">Ver todos os serviços <span class="link-arrow__glyph">→</span></a>
        </p>
      </div>
    </section>

    <section class="split wrap">
      <div class="split-row">
        <div class="ph ph--4-5"><img src="/para-marcas.webp" alt="Ilustração de linha contínua de uma mão esboçando um plano de campanha" loading="lazy" /></div>
        <div class="split-row__body">
          <span class="eyebrow">Para marcas</span>
          <h3>Campanhas de influência com direção estratégica.</h3>
          <p>Da seleção de criadores ao relatório final, cuidamos de cada etapa da parceria para que a campanha sirva os seus objetivos, não apenas o algoritmo.</p>
          <a class="btn" href="/contacto"><span>Falar sobre uma campanha</span><span class="cta-arrow">→</span></a>
        </div>
      </div>
      <div class="split-row split-row--reverse">
        <div class="split-row__body">
          <span class="eyebrow">Para criadores</span>
          <h3>Um agente pessoal. Não uma agência.</h3>
          <p>Você não vai ser um perfil numa lista gerenciada por várias pessoas. Você tem um agente que te acompanha em cada decisão: negociações, contratos, oportunidades, como alguém do seu lado, não um departamento.</p>
          <a class="btn" href="/criadores"><span>Quero me candidatar</span><span class="cta-arrow">→</span></a>
        </div>
        <div class="ph ph--4-5"><img src="/para-criadores.webp" alt="Ilustração de linha contínua de uma mão segurando um celular" loading="lazy" /></div>
      </div>
    </section>

    <section class="brand-strip wrap">
      <span class="eyebrow">Marcas com quem trabalhamos</span>
      <ul class="brand-strip__list">
        <li>KFC</li>
        <li>M&amp;M&rsquo;s</li>
        <li>Garnier</li>
        <li>Carrefour</li>
        <li>Extreme</li>
        <li>Hugo Boss</li>
        <li>Rimmel London</li>
        <li>L&rsquo;Oréal Paris</li>
        <li>Superdry</li>
        <li>ABOUT YOU</li>
        <li>Huda Beauty</li>
        <li>Doritos</li>
        <li>Shark</li>
      </ul>
      <a class="link-arrow" href="/marcas">Ver todas <span class="link-arrow__glyph">→</span></a>
    </section>

    <section class="cta-strip wrap">
      <h2>Pronto para começar uma parceria?</h2>
      <a class="btn btn--solid" href="/contacto"><span>Vamos conversar</span><span class="cta-arrow">→</span></a>
    </section>
  </main>

  ${renderFooter()}
`;

mountChrome();
