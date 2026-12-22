const UPDATED = '5 de novembro de 2026';

export const privacidade = {
  title: 'Política de Privacidade',
  intro: 'Explicamos quais dados pessoais a Tanofeed (Elvarionis Unipessoal Lda) trata, por quê, por quanto tempo e quais são os seus direitos.',
  updated: UPDATED,
  body: `
    <h2>1. Quem é o responsável</h2>
    <p>O responsável pelo tratamento dos dados descritos nesta política é a Elvarionis Unipessoal Lda (NIF 519612817), sociedade sediada em Portugal que opera a agência de influencer marketing Tanofeed. Para qualquer questão sobre privacidade, escreva para <a href="mailto:rayhan@tanofeed.com">rayhan@tanofeed.com</a>.</p>

    <h2>2. Quais dados tratamos e por quê</h2>
    <h3>Contatos que você nos envia</h3>
    <p>Quando você nos escreve por email (marca ou criador), tratamos o seu nome, email, o conteúdo da mensagem e a informação profissional que compartilhar, para responder e avaliar uma eventual colaboração. Fundamento: diligências pré-contratuais a seu pedido e, se avançarmos, execução do contrato (art. 6.º, n.º 1, al. b) do RGPD).</p>
    <h3>Candidaturas de criadores</h3>
    <p>Se você se candidatar à representação, tratamos os dados que nos enviar (perfis de redes sociais, estatísticas de audiência, contatos) para avaliar a candidatura e, se ela for aceita, gerenciar a relação. Se não avançarmos, apagamos estes dados no prazo de 12 meses, ou antes, se você pedir.</p>
    <h3>Contatos comerciais com marcas (prospecção B2B)</h3>
    <p>Entramos em contato por email com profissionais responsáveis por marketing ou parcerias em marcas, para propor colaborações com criadores. Tratamos nome, cargo, empresa e email profissional, obtidos de fontes profissionais públicas e de ferramentas de informações comerciais (como o Apollo). Fundamento: interesse legítimo em promover os nossos serviços junto a interlocutores empresariais (art. 6.º, n.º 1, al. f) do RGPD). Cada mensagem pode ser respondida com um pedido para deixar de receber contatos, e nós o respeitamos imediatamente. Conservamos estes dados até você se opor ou por no máximo 24 meses sem interação.</p>
    <h3>Utilização do site</h3>
    <p>Com o seu consentimento, usamos o Google Analytics (através do Google Tag Manager) para medir visitas e o desempenho das páginas. Ele coleta, por exemplo, páginas visualizadas, duração, origem do tráfego, tipo de dispositivo e localização aproximada. Sem consentimento, não carregamos nenhuma ferramenta de análise. Fundamento: consentimento (art. 6.º, n.º 1, al. a) do RGPD), que você pode retirar a qualquer momento em "Preferências de cookies", no rodapé de cada página. Os dados de análise são conservados por no máximo 14 meses.</p>
    <p>Os servidores que hospedam o site registram tecnicamente as solicitações (endereço IP, data, página solicitada) por motivos de segurança e funcionamento (interesse legítimo).</p>

    <h2>3. Com quem compartilhamos os dados</h2>
    <p>Não vendemos dados pessoais. Recorremos a prestadores de serviços que os tratam em nosso nome:</p>
    <ul>
      <li>Vercel Inc., hospedagem do site.</li>
      <li>Google Ireland Ltd., Google Analytics, Google Tag Manager e Google Fonts (fontes).</li>
      <li>Zoho Corporation, serviço de email.</li>
      <li>Apollo.io, plataforma de contatos e envio de emails comerciais.</li>
    </ul>
    <p>Quando uma marca e um criador avançam para uma colaboração, compartilhamos com cada parte os dados estritamente necessários, com o conhecimento de ambas.</p>

    <h2>4. Transferências para fora da UE</h2>
    <p>Alguns destes prestadores estão sediados nos Estados Unidos. As transferências se baseiam em decisões de adequação (como o Quadro de Privacidade de Dados UE-EUA) ou em cláusulas contratuais padrão aprovadas pela Comissão Europeia.</p>

    <h2>5. Os seus direitos</h2>
    <p>Você pode, a qualquer momento, pedir o acesso, a retificação ou a exclusão dos seus dados, a limitação do tratamento, a portabilidade, e opor-se ao tratamento baseado em interesse legítimo (incluindo a prospecção). Você também pode retirar o consentimento sem afetar o tratamento anterior. Escreva para <a href="mailto:rayhan@tanofeed.com">rayhan@tanofeed.com</a>; respondemos no prazo de um mês.</p>
    <p>Se você considerar que os seus direitos não foram respeitados, pode apresentar uma reclamação à Comissão Nacional de Proteção de Dados (<a href="https://www.cnpd.pt" rel="noopener">cnpd.pt</a>).</p>

    <h2>6. Cookies</h2>
    <p>Os cookies e tecnologias semelhantes que usamos estão descritos na <a href="/cookies">Política de Cookies</a>.</p>

    <h2>7. Alterações</h2>
    <p>Podemos atualizar esta política. A data da última atualização consta no topo da página.</p>
  `,
};

export const cookies = {
  title: 'Política de Cookies',
  intro: 'Quais cookies usamos, para que servem e como você pode gerenciar suas escolhas.',
  updated: UPDATED,
  body: `
    <h2>1. O que são cookies</h2>
    <p>Cookies são pequenos arquivos salvos no seu dispositivo quando você visita um site. Usamos também armazenamento local do navegador, que funciona de forma semelhante.</p>

    <h2>2. O que usamos</h2>
    <div class="legal-table-wrap">
      <table class="legal-table">
        <thead>
          <tr><th>Nome</th><th>Fornecedor</th><th>Finalidade</th><th>Duração</th><th>Tipo</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><code>tf-consent-v1</code></td>
            <td>Tanofeed</td>
            <td>Armazena a sua escolha sobre cookies (armazenamento local).</td>
            <td>6 meses</td>
            <td>Necessário</td>
          </tr>
          <tr>
            <td><code>_ga</code></td>
            <td>Google Analytics</td>
            <td>Distingue visitantes para estatísticas agregadas.</td>
            <td>2 anos</td>
            <td>Análise</td>
          </tr>
          <tr>
            <td><code>_ga_&lt;ID&gt;</code></td>
            <td>Google Analytics</td>
            <td>Mantém o estado da sessão.</td>
            <td>2 anos</td>
            <td>Análise</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>Os cookies de análise só são instalados se você os aceitar. Não usamos cookies de publicidade nem de marketing.</p>

    <h2>3. Fontes (Google Fonts)</h2>
    <p>O site carrega fontes a partir dos servidores do Google. Esta solicitação transmite o seu endereço IP ao Google, sem instalar cookies. Ela é necessária para exibir o site corretamente.</p>

    <h2>4. Como gerenciar as suas escolhas</h2>
    <p>Ao entrar no site, você pode aceitar ou recusar os cookies de análise com igual facilidade. Para mudar de ideias, use <button type="button" class="footer-link-btn" data-cookie-settings>Preferências de cookies</button> (também disponível no rodapé de todas as páginas). Se você recusar depois de ter aceitado, removemos os cookies de análise. Você também pode apagá-los nas configurações do seu navegador.</p>
    <p>Pedimos novamente a sua escolha a cada seis meses.</p>

    <h2>5. Mais informação</h2>
    <p>Para saber como tratamos os seus dados pessoais, consulte a <a href="/privacidade">Política de Privacidade</a>. Dúvidas: <a href="mailto:rayhan@tanofeed.com">rayhan@tanofeed.com</a>.</p>
  `,
};
