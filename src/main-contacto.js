import './base.css';
import './pages/contacto.css';
import { renderNav, renderFooter, mountChrome } from './layout.js';

document.querySelector('#app').innerHTML = `
  <div class="noise"></div>
  <div class="glow"></div>

  ${renderNav('/contacto')}

  <main class="main">
    <section class="ct-hero wrap">
      <span class="eyebrow">Contato</span>
      <h1>Vamos conversar.</h1>
      <p>Conte se você é uma marca em busca de criadores ou um criador em busca de um agente pessoal. Respondemos sempre por email.</p>
    </section>

    <div class="ct-paths wrap">
      <div class="ct-path">
        <h2>Sou uma marca</h2>
        <p>Conte sobre a campanha, o público que você quer alcançar e o prazo que tem em mente.</p>
        <a class="btn" href="mailto:rayhan@tanofeed.com?subject=Parceria%20de%20Marca">
          <span>Falar sobre uma campanha</span><span class="cta-arrow">→</span>
        </a>
      </div>
      <div class="ct-path">
        <h2>Sou criador</h2>
        <p>Conte sobre o seu conteúdo e a sua audiência. Você vai falar diretamente com quem vai ser o seu agente, não com um formulário.</p>
        <a class="btn" href="mailto:rayhan@tanofeed.com?subject=Candidatura%20de%20Criador">
          <span>Quero me candidatar</span><span class="cta-arrow">→</span>
        </a>
      </div>
    </div>

    <div class="ct-direct wrap">
      <a href="mailto:rayhan@tanofeed.com">rayhan@tanofeed.com</a>
      <span>Portugal</span>
    </div>
  </main>

  ${renderFooter()}
`;

mountChrome();
