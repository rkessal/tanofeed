import './base.css';
import './pages/sobre.css';
import { renderNav, renderFooter, mountChrome } from './layout.js';

document.querySelector('#app').innerHTML = `
  <div class="noise"></div>
  <div class="glow"></div>

  ${renderNav('/sobre')}

  <main class="main">
    <section class="doc-hero wrap">
      <span class="eyebrow">Sobre Nós</span>
      <p class="doc-hero__lede">
        Para uma marca, somos uma agência. Para um criador, queremos ser outra coisa.
      </p>
    </section>

    <article class="doc">
      <div class="doc__block">
        <h2>Um agente, não uma agência</h2>
        <p>
          A maioria das agências gerencia criadores como se gerenciasse contas: um número numa lista, distribuído por várias
          pessoas. Não é assim que trabalhamos. Cada criador tem <strong>um agente pessoal</strong>, alguém que
          conhece a sua carreira, o seu tom e os seus limites, e que o acompanha em tudo, da primeira parceria à
          negociação seguinte, do dia da campanha ao dia em que ele só precisa de um conselho.
        </p>
        <p>
          Não é acompanhamento de campanha em campanha. É alguém do seu lado, sempre.
        </p>
      </div>

      <div class="doc__block">
        <h2>Por que só fazemos influência</h2>
        <p>
          Podíamos ter sido mais uma agência de marketing com um departamento de influenciadores. Escolhemos não ser.
          Achamos que fazer uma coisa bem exige foco total. Por isso é só isto que a Tanofeed faz: gerenciar criadores,
          criar campanhas de influência e conectar marcas às pessoas certas para representá-las.
        </p>
        <p>
          Nada de SEO, nada de branding corporativo, nada de gestão de tráfego pago genérica. Se o projeto não passa
          por um criador de conteúdo, não é com a gente.
        </p>
      </div>

      <div class="doc__block">
        <h2>Como trabalhamos</h2>
        <p>
          Cada parceria começa por entender o que a marca precisa comunicar e que criador, pela audiência, pelo
          tom, pela credibilidade no tema, consegue fazer isso de forma genuína. Preferimos <strong>menos parcerias,
          melhor ajustadas</strong> a listas longas de perfis que apenas cumprem números.
        </p>
        <p>
          Do lado dos criadores, isso significa um agente que responde quando você precisa dele, não só quando há uma
          proposta na mesa. Negociação séria, contratos claros e oportunidades que respeitam o trabalho de
          construir uma audiência, não pedidos de conteúdo grátis em troca de exposição.
        </p>
      </div>

      <div class="doc__block">
        <h2>Com quem trabalhamos</h2>
        <p>
          A Tanofeed trabalha com marcas nacionais e internacionais. A lista de marcas com
          quem já colaboramos está <a class="link-arrow" href="/marcas">na página Marcas</a>.
        </p>
      </div>

      <div class="doc__signoff">
        <p>Quer saber se somos a agência certa para a sua marca, ou o agente certo para você como criador?</p>
        <a class="btn" href="/contacto"><span>Fale Conosco</span><span class="cta-arrow">→</span></a>
      </div>
    </article>
  </main>

  ${renderFooter()}
`;

mountChrome();
