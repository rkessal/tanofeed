import './base.css';
import './pages/legal.css';
import { renderNav, renderFooter, mountChrome } from './layout.js';
import { privacidade as doc } from './legal-content.js';

document.querySelector('#app').innerHTML = `
  <div class="noise"></div>
  <div class="glow"></div>

  ${renderNav('')}

  <main class="main">
    <article class="legal wrap">
      <span class="eyebrow">Legal</span>
      <h1>${doc.title}</h1>
      <p class="legal__intro">${doc.intro}</p>
      <p class="legal__updated">Última atualização: ${doc.updated}</p>
      <div class="legal__body">${doc.body}</div>
    </article>
  </main>

  ${renderFooter()}
`;

mountChrome();
