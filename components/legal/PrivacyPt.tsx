import LegalArticle, { LegalTable } from './LegalArticle';

/* Os dados e os prazos vêm do código do Clowk auth. Mude aqui quando mudar lá, nos dois idiomas. */
export default function PrivacyPt() {
  return (
    <LegalArticle title="Política de Privacidade" updated="Última atualização: 26 de dezembro de 2026">
      <p>
        O Clowk auth faz o login de outros aplicativos. Se você chegou aqui por uma tela de login, você está entrando em um
        app que usa o Clowk. Esta página diz os principais dados que guardamos, para quê, por quanto tempo e como você pode apagá-los.
      </p>

      <h2>1. Quem decide sobre os seus dados</h2>
      <LegalTable
        head={['Situação', 'Quem decide', 'Papel da Clowk']}
        rows={[
          [
            'Você entra em um app que usa o Clowk',
            'O dono do app (controlador)',
            'Operadora: guardamos os dados para o app e seguimos as configurações dele',
          ],
          ['Você tem uma conta no painel, em app.clowk.in', 'Clowk (controladora)', 'Controladora'],
        ]}
      />
      <p>
        O app recebe os dados do seu login. O que ele faz com esses dados está na política de privacidade dele, não nesta.
      </p>

      <h2>2. Principais dados que guardamos quando você entra em um app</h2>
      <LegalTable
        head={['Dado', 'Para quê', 'Por quanto tempo']}
        rows={[
          ['Nome, e-mail e foto', 'Identificar você no app', 'Enquanto a sua conta no app existir'],
          [
            'Identificador e tokens da conta social (Google, GitHub, X, Apple ou Facebook)',
            'Ligar a conta social ao seu login e, no caso da Apple, desfazer essa ligação quando você apaga a conta',
            'Enquanto a sua conta no app existir',
          ],
          [
            'Sessões: data e hora, endereço IP, navegador e forma de login',
            'Segurança: avisar sobre um acesso novo e permitir encerrar sessões',
            'Enquanto a sua conta no app existir, mesmo depois de você sair',
          ],
          [
            'Verificação em duas etapas, se você ligar',
            'Conferir o código. A chave fica criptografada e os códigos de recuperação ficam em hash',
            'Até ser desligada',
          ],
          [
            'Registro dos avisos enviados ao app, com o seu e-mail, nome e, em um login, endereço IP',
            'Avisar o app de um login, um cadastro ou uma conta apagada, e repetir um aviso que falhou',
            'Enquanto o app mantiver esse canal de avisos. Pode continuar depois que a sua conta é apagada',
          ],
        ]}
      />
      <ul>
        <li>
          Das contas sociais, pedimos só o que serve para o login, como nome, e-mail e foto. Um app pode pedir mais
          permissões. Nesse caso, a tela do provedor mostra quais são antes de você aceitar.
        </li>
        <li>Um app pode oferecer entrada sem conta. Nesse caso, criamos um usuário anônimo, sem o seu e-mail, que é apagado no prazo que o app escolher.</li>
      </ul>

      <h2>3. Cookies</h2>
      <p>Usamos só cookies que fazem o login funcionar. Não há cookies de publicidade nem de estatística nas telas de login.</p>
      <LegalTable
        head={['Cookie', 'Para quê', 'Duração']}
        rows={[
          ['Sessão', 'Manter o login em andamento e proteger os formulários', 'Até fechar o navegador ou terminar a sessão'],
          ['Último login social', 'Marcar o botão que você usou, como o do Google. Guarda só o nome do provedor', '1 ano'],
          ['Idioma', 'Lembrar o idioma, quando o app escolhe um', '1 ano'],
        ]}
      />

      <h2>4. Com quem compartilhamos</h2>
      <ul>
        <li><strong>O app em que você entra</strong> recebe os dados do seu login.</li>
        <li>
          <strong>O provedor da conta social</strong> sabe que você entrou por ele. O que ele faz com isso está na política
          dele.
        </li>
        <li>
          <strong>Empresas que trabalham para nós</strong> hospedam, protegem e enviam os e-mails do serviço. Elas tratam os
          dados só para esse trabalho.
        </li>
        <li>
          <strong>Have I Been Pwned</strong>, se o app ligar a proteção contra senhas vazadas. Enviamos só os 5 primeiros
          caracteres do hash da senha, nunca a senha nem o seu e-mail.
        </li>
        <li><strong>Autoridades</strong>, quando a lei exigir.</li>
      </ul>
      <p>Não vendemos dados e não os usamos para publicidade nem para criar perfis.</p>

      <h2>5. Contas no painel da Clowk</h2>
      <p>De quem cria uma conta em app.clowk.in, também guardamos:</p>
      <ul>
        <li>as organizações, os apps e as configurações que você cadastra, com as chaves secretas criptografadas;</li>
        <li>o plano, os pagamentos e as faturas. A cobrança passa pelo ContaGorda Pay;</li>
        <li>as mensagens que você nos escreve.</li>
      </ul>
      <p>
        O painel e os nossos e-mails carregam uma fonte do Google Fonts, e com isso o Google recebe o seu endereço IP. Ao
        apagar a conta, você tem 30 dias para mudar de ideia. Depois, os dados são apagados.
      </p>

      <h2>6. Brasil: LGPD</h2>
      <p>
        Nos apps, quem define a base legal é o dono do app. Nas contas do painel, tratamos os dados para executar o contrato
        (art. 7º, V, da Lei 13.709/2018), por legítimo interesse, na segurança do serviço (art. 7º, IX), e para cumprir
        obrigações legais, como as fiscais (art. 7º, II).
      </p>
      <p>
        Você pode pedir confirmação do tratamento, acesso, correção, anonimização, bloqueio ou eliminação, portabilidade e
        informação sobre quem recebeu os seus dados (art. 18). Também pode reclamar à ANPD. Os servidores podem ficar fora
        do Brasil. Nesse caso, a transferência segue os artigos 33 a 36 da LGPD.
      </p>

      <h2>7. Outros países</h2>
      <p>
        Oferecemos os direitos de saber, acessar, corrigir, levar e apagar os seus dados a todas as pessoas, onde quer que
        morem. Isso inclui quem é protegido pelo GDPR, na União Europeia, e pela CCPA, na Califórnia. Não vendemos nem
        compartilhamos informações pessoais para publicidade, e não tratamos você de forma diferente por usar esses direitos.
      </p>

      <h2>8. Como apagar os seus dados ou usar os seus direitos</h2>
      <ul>
        <li>
          <strong>Você entrou em um app:</strong> fale com o dono do app. Ele pode ver, corrigir e apagar a sua conta. Se
          ele não responder, escreva para nós e ajudamos no contato.
        </li>
        <li><strong>Você tem conta no painel:</strong> apague a conta em Security, nas configurações, ou escreva para nós.</li>
      </ul>
      <p>
        O nosso contato para privacidade é <a href="mailto:support@clowk.in">support@clowk.in</a>. Podemos pedir que você
        confirme o seu e-mail antes de responder.
      </p>

      <h2>9. Segurança</h2>
      <p>
        O tráfego é criptografado. Um backup pode manter uma cópia de dados apagados até ser substituído. Nenhum sistema é perfeitamente seguro, e não prometemos isso.
      </p>

      <h2>10. Outros produtos</h2>
      <p>
        Esta página cobre o Clowk auth. O <a href="https://voodu.clowk.in/pt-br/privacy/">voodu</a> e o{' '}
        <a href="https://bitspeak.clowk.in/privacy/">bitspeak</a> têm as próprias políticas de privacidade.
      </p>

      <h2>11. Mudanças</h2>
      <p>Se esta página mudar, a data no topo muda também. Avisamos sobre mudanças importantes por e-mail ou no painel.</p>
    </LegalArticle>
  );
}
