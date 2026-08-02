import type { Locale } from './i18n'

export const legalSlugs = ['privacidade', 'termos', 'suporte', 'excluir-conta'] as const
export type LegalSlug = (typeof legalSlugs)[number]

export const LEGAL_UPDATED = '2 de agosto de 2026'
export const LEGAL_EMAIL = 'contato@boatnet.com.br'
export const COMPANY_NAME = 'BOAT NET TECNOLOGIA E INTERMEDIAÇÃO LTDA'
export const COMPANY_ADDRESS = 'Rua Trasybulo P. de Albuquerque, 1501 — São Paulo/SP — CEP 04787-001'

export type Block =
  | { t: 'p'; x: string }
  | { t: 'h2'; x: string }
  | { t: 'h3'; x: string }
  | { t: 'ul'; x: string[] }
  | { t: 'ol'; x: string[] }
  | { t: 'note'; x: string }
  | { t: 'table'; head: string[]; rows: string[][] }

export type LegalDoc = {
  slug: LegalSlug
  title: string
  intro: string
  seoTitle: string
  seoDescription: string
  blocks: Block[]
}

/* Rótulos do menu legal por idioma (só a navegação é traduzida;
   o texto jurídico é em português e prevalece juridicamente). */
export const legalNav: Record<Locale, { heading: string; items: Record<LegalSlug, string>; foreignNotice: string; back: string }> = {
  pt: {
    heading: 'Legal',
    items: { privacidade: 'Política de Privacidade', termos: 'Termos de Uso', suporte: 'Suporte', 'excluir-conta': 'Excluir minha conta' },
    foreignNotice: '',
    back: 'Voltar ao início'
  },
  en: {
    heading: 'Legal',
    items: { privacidade: 'Privacy Policy', termos: 'Terms of Use', suporte: 'Support', 'excluir-conta': 'Delete my account' },
    foreignNotice: 'Boat Net operates in Brazil. These documents are published in Portuguese, the legally binding version. For help in English, write to contato@boatnet.com.br.',
    back: 'Back to home'
  },
  es: {
    heading: 'Legal',
    items: { privacidade: 'Política de Privacidad', termos: 'Términos de Uso', suporte: 'Soporte', 'excluir-conta': 'Eliminar mi cuenta' },
    foreignNotice: 'Boat Net opera en Brasil. Estos documentos se publican en portugués, que es la versión jurídicamente vinculante. Para ayuda en español, escriba a contato@boatnet.com.br.',
    back: 'Volver al inicio'
  },
  fr: {
    heading: 'Légal',
    items: { privacidade: 'Politique de confidentialité', termos: "Conditions d'utilisation", suporte: 'Assistance', 'excluir-conta': 'Supprimer mon compte' },
    foreignNotice: 'Boat Net opère au Brésil. Ces documents sont publiés en portugais, version juridiquement contraignante. Pour une aide en français, écrivez à contato@boatnet.com.br.',
    back: "Retour à l'accueil"
  },
  de: {
    heading: 'Rechtliches',
    items: { privacidade: 'Datenschutzerklärung', termos: 'Nutzungsbedingungen', suporte: 'Support', 'excluir-conta': 'Konto löschen' },
    foreignNotice: 'Boat Net ist in Brasilien tätig. Diese Dokumente werden auf Portugiesisch veröffentlicht; diese Fassung ist rechtsverbindlich. Für Hilfe auf Deutsch schreiben Sie an contato@boatnet.com.br.',
    back: 'Zurück zur Startseite'
  },
  ru: {
    heading: 'Правовая информация',
    items: { privacidade: 'Политика конфиденциальности', termos: 'Условия использования', suporte: 'Поддержка', 'excluir-conta': 'Удалить аккаунт' },
    foreignNotice: 'Boat Net работает в Бразилии. Эти документы публикуются на португальском языке — юридически обязательной является именно эта версия. Для помощи на русском пишите на contato@boatnet.com.br.',
    back: 'Вернуться на главную'
  }
}

/* ------------------------------------------------------------------ */
/* 1. POLÍTICA DE PRIVACIDADE                                          */
/* ------------------------------------------------------------------ */

const privacidade: LegalDoc = {
  slug: 'privacidade',
  title: 'Política de Privacidade',
  intro:
    'Esta política explica quais dados pessoais a Boat Net coleta, por que coleta, com quem compartilha, por quanto tempo guarda e quais direitos você tem sobre eles.',
  seoTitle: 'Política de Privacidade | Boat Net',
  seoDescription: 'Como a Boat Net coleta, usa, compartilha e protege seus dados pessoais, conforme a Lei Geral de Proteção de Dados.',
  blocks: [
    { t: 'h2', x: 'Quem somos' },
    { t: 'p', x: `${COMPANY_NAME}, estabelecida na ${COMPANY_ADDRESS}, é a controladora dos dados pessoais tratados no aplicativo e neste site, nos termos da Lei Geral de Proteção de Dados (Lei 13.709/2018).` },
    { t: 'p', x: `Para qualquer assunto relacionado a dados pessoais, o canal é <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>.` },

    { t: 'h2', x: 'Quais dados coletamos' },
    { t: 'h3', x: 'Dados que você fornece' },
    { t: 'ul', x: [
      'Nome, e-mail e telefone, no cadastro.',
      'Foto de perfil, se você optar por enviar.',
      'Cidade e região.',
      'Documentos de identificação, quando você solicita verificação como parceiro.',
      'Dados da sua empresa, se você se cadastra como parceiro: razão social, CNPJ, segmento e contato.',
      'Mensagens enviadas pelo chat de suporte.',
      'Fotos, descrições e condições dos anúncios, se você é parceiro.'
    ] },
    { t: 'h3', x: 'Dados coletados automaticamente' },
    { t: 'ul', x: [
      'Localização aproximada, apenas quando você autoriza, para mostrar ofertas próximas.',
      'Modelo do aparelho, versão do sistema operacional e identificadores técnicos do dispositivo.',
      'Registros de acesso e de uso do aplicativo.',
      'Endereço IP.'
    ] },
    { t: 'h3', x: 'Dados de pagamento' },
    { t: 'note', x: 'A Boat Net não armazena números de cartão de crédito. O processamento é feito pela Stripe, certificada PCI-DSS. Recebemos apenas a confirmação da transação, os últimos dígitos do cartão e a bandeira.' },

    { t: 'h2', x: 'Por que tratamos seus dados' },
    { t: 'table', head: ['Finalidade', 'Base legal'], rows: [
      ['Criar e manter sua conta', 'Execução de contrato'],
      ['Intermediar reservas, compras e serviços', 'Execução de contrato'],
      ['Processar pagamentos e repasses', 'Execução de contrato'],
      ['Verificar identidade de parceiros', 'Legítimo interesse e prevenção à fraude'],
      ['Prestar suporte', 'Execução de contrato'],
      ['Enviar avisos sobre seus pedidos', 'Execução de contrato'],
      ['Mostrar ofertas próximas a você', 'Consentimento'],
      ['Prevenir fraude e uso indevido', 'Legítimo interesse'],
      ['Cumprir obrigações fiscais e legais', 'Obrigação legal']
    ] },

    { t: 'h2', x: 'Com quem compartilhamos' },
    { t: 'ul', x: [
      '<strong>Parceiros da plataforma</strong> (marinas, operadores, lojas, prestadores): recebem apenas o necessário para executar o serviço que você contratou — nome, forma de contato e detalhes do pedido.',
      '<strong>Stripe</strong>: processamento de pagamentos.',
      '<strong>Amazon Web Services</strong>: hospedagem da infraestrutura. Os dados ficam armazenados na região de São Paulo.',
      '<strong>Autoridades públicas</strong>: apenas mediante ordem judicial ou obrigação legal.'
    ] },
    { t: 'note', x: 'A Boat Net não vende dados pessoais e não os compartilha com terceiros para fins publicitários.' },

    { t: 'h2', x: 'Por quanto tempo guardamos' },
    { t: 'table', head: ['Dado', 'Prazo', 'Motivo'], rows: [
      ['Dados da conta', 'Enquanto a conta existir', 'Prestação do serviço'],
      ['Registros de transações', '5 anos após a transação', 'Legislação fiscal e Código de Defesa do Consumidor'],
      ['Documentos de verificação', 'Enquanto o selo estiver ativo, e 5 anos após', 'Prevenção à fraude e defesa'],
      ['Registros de acesso', '6 meses', 'Marco Civil da Internet'],
      ['Mensagens de suporte', '2 anos', 'Histórico de atendimento']
    ] },
    { t: 'p', x: 'Encerrada a conta, os dados são eliminados, exceto os que a lei obriga a manter — que ficam em armazenamento restrito, usados apenas para essa finalidade.' },

    { t: 'h2', x: 'Seus direitos' },
    { t: 'p', x: 'A qualquer momento você pode:' },
    { t: 'ul', x: [
      'Confirmar que tratamos seus dados.',
      'Acessar os dados que temos sobre você.',
      'Corrigir dados incompletos, inexatos ou desatualizados.',
      'Solicitar anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei.',
      'Solicitar a portabilidade dos seus dados.',
      'Saber com quem compartilhamos seus dados.',
      'Revogar consentimentos.',
      'Se opor a um tratamento fundado em legítimo interesse.'
    ] },
    { t: 'p', x: `Para exercer qualquer desses direitos, escreva para <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. Respondemos em até 15 dias.` },
    { t: 'p', x: 'Você também pode excluir sua conta diretamente pelo aplicativo. Veja <a href="./excluir-conta">Excluir minha conta</a>.' },

    { t: 'h2', x: 'Permissões do aplicativo' },
    { t: 'h3', x: 'Localização' },
    { t: 'p', x: 'Pedimos acesso à localização apenas quando você usa o mapa ou a busca por proximidade. Você pode negar e continuar usando o aplicativo — bastará informar a região manualmente. A autorização pode ser revogada a qualquer momento nos ajustes do aparelho.' },
    { t: 'h3', x: 'Fotos' },
    { t: 'p', x: 'Usada para você escolher imagens de perfil e de anúncios a partir da sua galeria. Selecionamos apenas as imagens que você escolhe; não lemos sua galeria.' },
    { t: 'h3', x: 'Câmera' },
    { t: 'p', x: 'Usada apenas se você optar por escanear o número do cartão ao pagar, em vez de digitá-lo.' },
    { t: 'p', x: 'Todas as permissões são opcionais e revogáveis nos ajustes do aparelho.' },

    { t: 'h2', x: 'Segurança' },
    { t: 'p', x: 'Adotamos criptografia em trânsito (HTTPS/TLS) e em repouso, controle de acesso restrito por função, registro de auditoria das operações sensíveis e backup contínuo da base de dados.' },
    { t: 'p', x: 'Nenhum sistema está imune a incidentes. Caso ocorra um incidente de segurança com risco relevante aos seus direitos, comunicaremos você e a Autoridade Nacional de Proteção de Dados nos prazos legais.' },

    { t: 'h2', x: 'Transferência internacional' },
    { t: 'p', x: 'Os dados são armazenados no Brasil. Alguns prestadores, como a Stripe, podem processar dados fora do país para executar o pagamento. Nesses casos, a transferência ocorre com base nas garantias previstas na LGPD.' },

    { t: 'h2', x: 'Menores de idade' },
    { t: 'p', x: 'A Boat Net destina-se a maiores de 18 anos e não coleta dados de crianças e adolescentes de forma intencional. Identificado um cadastro nessa condição, a conta será encerrada e os dados eliminados.' },

    { t: 'h2', x: 'Alterações desta política' },
    { t: 'p', x: 'Podemos atualizar esta política. Alterações relevantes serão comunicadas pelo aplicativo ou por e-mail com pelo menos 15 dias de antecedência, e a data de atualização no topo desta página será alterada.' },

    { t: 'h2', x: 'Contato' },
    { t: 'p', x: `Dúvidas, solicitações ou reclamações sobre privacidade: <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>.` },
    { t: 'p', x: 'Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).' }
  ]
}

/* ------------------------------------------------------------------ */
/* 2. TERMOS DE USO                                                    */
/* ------------------------------------------------------------------ */

const termos: LegalDoc = {
  slug: 'termos',
  title: 'Termos de Uso',
  intro:
    'Ao usar o aplicativo ou o site da Boat Net, você concorda com estes Termos. Eles explicam o que a plataforma faz, o que cada parte é responsável e como funcionam pedidos, pagamentos e cancelamentos.',
  seoTitle: 'Termos de Uso | Boat Net',
  seoDescription: 'Condições de uso da plataforma Boat Net: intermediação, pedidos, pagamentos, cancelamento e responsabilidades.',
  blocks: [
    { t: 'h2', x: '1. O que é a Boat Net' },
    { t: 'p', x: `A Boat Net é uma <strong>plataforma de intermediação</strong> operada por ${COMPANY_NAME}. Conectamos pessoas interessadas em embarcações, passeios, serviços náuticos e vagas de marina a parceiros que oferecem esses produtos e serviços.` },
    { t: 'note', x: 'A Boat Net não é proprietária das embarcações, não opera passeios e não executa serviços náuticos. Quem presta o serviço é o parceiro. A Boat Net oferece o ambiente digital, o processo de verificação, o meio de pagamento e o suporte.' },

    { t: 'h2', x: '2. Quem pode usar' },
    { t: 'p', x: 'É necessário ter 18 anos ou mais e capacidade civil plena. Parceiros precisam de CNPJ ativo ou registro profissional compatível com a atividade oferecida, além das licenças exigidas pela legislação náutica.' },

    { t: 'h2', x: '3. Sua conta' },
    { t: 'p', x: 'Você é responsável por manter suas credenciais em segurança e por toda atividade realizada na sua conta. Informe dados verdadeiros e mantenha-os atualizados.' },
    { t: 'p', x: 'Podemos suspender ou encerrar contas com informações falsas, indício de uso fraudulento ou violação destes Termos.' },

    { t: 'h2', x: '4. Parceiros verificados' },
    { t: 'p', x: 'O selo de parceiro verificado indica que analisamos os documentos apresentados pelo parceiro e que eles estavam regulares no momento da análise.' },
    { t: 'note', x: 'A verificação é confirmação de identidade e regularidade documental. Não é garantia de qualidade, disponibilidade ou adequação do serviço às suas expectativas.' },

    { t: 'h2', x: '5. Como funciona um pedido' },
    { t: 'ol', x: [
      'Você escolhe uma oferta e envia um pedido.',
      'O parceiro aprova ou recusa.',
      'Aprovado o pedido, o pagamento é processado.',
      'O serviço é executado conforme as condições informadas na oferta.',
      'Concluído o serviço, o pedido é encerrado.'
    ] },
    { t: 'p', x: 'As condições específicas de cada oferta — data, horário, duração, itens inclusos, número de pessoas, ponto de encontro e regras de cancelamento — são definidas pelo parceiro e apresentadas antes da sua confirmação.' },

    { t: 'h2', x: '6. Pagamentos' },
    { t: 'p', x: 'Os pagamentos são processados pela <strong>Stripe</strong>. A Boat Net não armazena dados completos de cartão.' },
    { t: 'p', x: 'Ao confirmar um pedido, você autoriza a cobrança do valor total apresentado. Em determinados fluxos, o valor é autorizado no momento do pedido e efetivamente capturado apenas quando o parceiro confirma a prestação.' },
    { t: 'p', x: 'Os meios de pagamento aceitos são informados no aplicativo e podem variar conforme o tipo de serviço.' },

    { t: 'h2', x: '7. Remuneração da Boat Net' },
    { t: 'p', x: 'A Boat Net cobra uma <strong>taxa de intermediação</strong> sobre as transações realizadas na plataforma. O percentual varia conforme o tipo de serviço, a categoria da oferta e as condições acordadas com cada parceiro.' },
    { t: 'note', x: 'O valor exato que você paga é sempre apresentado de forma discriminada antes da confirmação do pedido. Você nunca é cobrado por valor que não tenha visto e confirmado previamente.' },
    { t: 'p', x: 'Para parceiros, as condições comerciais aplicáveis — percentuais, prazos de repasse e eventuais taxas fixas — constam do contrato de parceria firmado com a Boat Net.' },

    { t: 'h2', x: '8. Cancelamento e reembolso' },
    { t: 'p', x: 'As regras de cancelamento de cada oferta são definidas pelo parceiro e informadas antes da contratação. Leia-as antes de confirmar.' },
    { t: 'h3', x: 'Direito de arrependimento' },
    { t: 'p', x: 'Nos termos do artigo 49 do Código de Defesa do Consumidor, você pode desistir da contratação em até 7 dias corridos, contados da contratação, desde que o serviço ainda não tenha sido prestado.' },
    { t: 'h3', x: 'Reembolsos' },
    { t: 'p', x: 'Reembolsos aprovados são processados pelo mesmo meio de pagamento utilizado. O prazo de crédito depende da operadora do cartão e foge ao controle da Boat Net.' },
    { t: 'h3', x: 'Não comparecimento' },
    { t: 'p', x: 'Em caso de não comparecimento de qualquer das partes no horário e local combinados, aplicam-se as condições informadas na oferta no momento da contratação.' },
    { t: 'h3', x: 'Cancelamento pelo parceiro' },
    { t: 'p', x: 'Se o parceiro cancelar um serviço já pago, você tem direito ao reembolso integral do valor pago, sem prejuízo de outros direitos previstos em lei.' },

    { t: 'h2', x: '9. Disputas' },
    { t: 'p', x: 'Se algo não ocorrer conforme o contratado, abra uma conversa de suporte pelo próprio pedido no aplicativo. A Boat Net atuará como mediadora entre você e o parceiro, com acesso ao histórico da jornada.' },
    { t: 'p', x: 'A mediação da Boat Net não afasta o seu direito de recorrer aos órgãos de defesa do consumidor ou ao Poder Judiciário.' },

    { t: 'h2', x: '10. Responsabilidades' },
    { t: 'h3', x: 'Da Boat Net' },
    { t: 'ul', x: [
      'Manter a plataforma disponível e funcional.',
      'Processar pagamentos com segurança.',
      'Verificar a documentação apresentada pelos parceiros.',
      'Oferecer suporte e mediar disputas.',
      'Tratar seus dados conforme a Política de Privacidade.'
    ] },
    { t: 'h3', x: 'Do parceiro' },
    { t: 'ul', x: [
      'Executar o serviço conforme anunciado.',
      'Manter documentação, licenças e seguros exigidos pela legislação náutica.',
      'Garantir condições adequadas de segurança e conservação das embarcações e equipamentos.',
      'Cumprir as normas da autoridade marítima.',
      'Prestar informações verdadeiras nos anúncios.'
    ] },
    { t: 'h3', x: 'Sua' },
    { t: 'ul', x: [
      'Fornecer informações verdadeiras.',
      'Comparecer no horário e local combinados.',
      'Seguir as orientações de segurança do parceiro e da tripulação.',
      'Usar a plataforma de boa-fé e conforme a lei.'
    ] },
    { t: 'p', x: 'A Boat Net não responde por danos decorrentes da execução do serviço pelo parceiro, ressalvadas as hipóteses de responsabilidade previstas em lei, especialmente no Código de Defesa do Consumidor, e sem prejuízo da mediação de disputas.' },

    { t: 'h2', x: '11. Conteúdo publicado' },
    { t: 'p', x: 'Os parceiros são responsáveis pelo conteúdo de seus anúncios. Ao publicar, o parceiro declara possuir os direitos sobre as imagens e informações e autoriza a Boat Net a exibi-las na plataforma e em materiais de divulgação da própria plataforma.' },
    { t: 'p', x: 'Podemos remover, sem aviso prévio, conteúdo ilegal, enganoso, ofensivo, que viole direitos de terceiros ou estes Termos.' },

    { t: 'h2', x: '12. Uso indevido' },
    { t: 'p', x: 'É vedado usar a plataforma para: contornar o processo de pagamento, contratar fora da plataforma serviços descobertos por meio dela, publicar informação falsa, praticar discriminação, assediar outros usuários, extrair dados de forma automatizada ou tentar comprometer a segurança do sistema.' },

    { t: 'h2', x: '13. Suporte' },
    { t: 'p', x: 'O suporte da Boat Net acontece <strong>dentro do aplicativo</strong>, no chat próprio, que preserva o contexto e o histórico da sua jornada. Veja a página de <a href="./suporte">Suporte</a>.' },

    { t: 'h2', x: '14. Encerramento da conta' },
    { t: 'p', x: 'Você pode encerrar sua conta a qualquer momento pelo aplicativo. Pedidos em andamento devem ser concluídos ou cancelados antes. Veja <a href="./excluir-conta">Excluir minha conta</a>.' },
    { t: 'p', x: 'Podemos encerrar contas que violem estes Termos, com aviso prévio sempre que possível.' },

    { t: 'h2', x: '15. Disponibilidade' },
    { t: 'p', x: 'Trabalhamos para manter a plataforma disponível, mas ela pode ficar indisponível por manutenção, falhas técnicas ou eventos fora do nosso controle. Não garantimos disponibilidade ininterrupta.' },

    { t: 'h2', x: '16. Alterações destes Termos' },
    { t: 'p', x: 'Podemos alterar estes Termos. Mudanças relevantes serão comunicadas com pelo menos 15 dias de antecedência pelo aplicativo ou por e-mail. O uso continuado após esse prazo significa concordância com a nova versão.' },

    { t: 'h2', x: '17. Lei aplicável e foro' },
    { t: 'p', x: 'Estes Termos são regidos pela lei brasileira. Fica eleito o foro da Comarca de São Paulo/SP para dirimir controvérsias, ressalvado o direito do consumidor de demandar no foro do seu domicílio.' },

    { t: 'h2', x: '18. Contato' },
    { t: 'p', x: `<a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>` }
  ]
}

/* ------------------------------------------------------------------ */
/* 3. SUPORTE                                                          */
/* ------------------------------------------------------------------ */

const suporte: LegalDoc = {
  slug: 'suporte',
  title: 'Suporte',
  intro: 'O suporte da Boat Net acontece dentro do aplicativo, onde temos o histórico do seu pedido e da sua conta. Assim o atendimento é mais rápido e preciso.',
  seoTitle: 'Suporte | Boat Net',
  seoDescription: 'Como falar com a Boat Net: suporte pelo aplicativo, e-mail de contato e respostas para as dúvidas mais comuns.',
  blocks: [
    { t: 'h2', x: 'Pelo aplicativo' },
    { t: 'p', x: '<strong>Suporte geral:</strong> Perfil → Suporte → Nova conversa.' },
    { t: 'p', x: '<strong>Sobre um pedido específico:</strong> abra o pedido e toque em Suporte. A conversa já chega vinculada ao pedido, com todo o contexto.' },

    { t: 'h2', x: 'Por e-mail' },
    { t: 'p', x: `Se você não consegue acessar o aplicativo, escreva para <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. Respondemos em até 2 dias úteis.` },

    { t: 'h2', x: 'Privacidade e dados pessoais' },
    { t: 'p', x: `Solicitações sobre seus dados — acesso, correção, exclusão, portabilidade — devem ser enviadas para <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. Respondemos em até 15 dias, conforme a LGPD.` },

    { t: 'h2', x: 'Parcerias' },
    { t: 'p', x: 'Se você tem uma marina, opera passeios, vende embarcações ou presta serviços náuticos, use o formulário de parceria na página inicial. O formulário do site é exclusivo para novas parcerias — não é canal de atendimento ao cliente.' },

    { t: 'h2', x: 'Perguntas frequentes' },
    { t: 'h3', x: 'Não consigo entrar na minha conta.' },
    { t: 'p', x: 'Use "Esqueci minha senha" na tela de login. Se o e-mail não chegar em alguns minutos, verifique a caixa de spam. Persistindo, escreva para o contato acima informando o e-mail cadastrado.' },
    { t: 'h3', x: 'Meu pagamento não foi aprovado.' },
    { t: 'p', x: 'Confira os dados do cartão, o limite disponível e se o banco não bloqueou a transação por segurança. Continuando o problema, fale com a gente pelo chat do aplicativo.' },
    { t: 'h3', x: 'Quero cancelar um pedido.' },
    { t: 'p', x: 'Abra o pedido no aplicativo e escolha cancelar. As condições dependem da política informada na oferta no momento da contratação.' },
    { t: 'h3', x: 'O serviço não foi como o anunciado.' },
    { t: 'p', x: 'Abra uma conversa de suporte pelo próprio pedido. Vamos mediar com o parceiro, com acesso ao histórico.' },
    { t: 'h3', x: 'Não recebi meu reembolso.' },
    { t: 'p', x: 'Reembolsos aprovados voltam pelo mesmo meio de pagamento. O prazo depende da operadora do cartão e costuma levar de 5 a 30 dias. Passado esse prazo, fale com a gente.' },
    { t: 'h3', x: 'Quero excluir minha conta.' },
    { t: 'p', x: 'Veja <a href="./excluir-conta">Excluir minha conta</a>.' },

    { t: 'h2', x: 'Endereço' },
    { t: 'p', x: `${COMPANY_NAME}<br>${COMPANY_ADDRESS}` }
  ]
}

/* ------------------------------------------------------------------ */
/* 4. EXCLUIR CONTA                                                    */
/* ------------------------------------------------------------------ */

const excluirConta: LegalDoc = {
  slug: 'excluir-conta',
  title: 'Excluir minha conta',
  intro: 'Você pode excluir sua conta da Boat Net a qualquer momento, diretamente pelo aplicativo, sem precisar entrar em contato.',
  seoTitle: 'Como excluir sua conta | Boat Net',
  seoDescription: 'Passo a passo para excluir sua conta Boat Net, o que é apagado, o que a lei obriga a manter e por quanto tempo.',
  blocks: [
    { t: 'h2', x: 'Pelo aplicativo' },
    { t: 'ol', x: [
      'Abra o aplicativo Boat Net.',
      'Toque em <strong>Perfil</strong>.',
      'Toque em <strong>Configurações</strong>.',
      'Toque em <strong>Excluir conta</strong>.',
      'Confirme a exclusão.'
    ] },
    { t: 'p', x: 'A solicitação é registrada imediatamente e processada em até 30 dias.' },

    { t: 'h2', x: 'Se você não tem mais acesso ao aplicativo' },
    { t: 'p', x: `Escreva para <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a> a partir do e-mail cadastrado, pedindo a exclusão da conta.` },
    { t: 'p', x: 'Podemos solicitar informações adicionais para confirmar sua identidade antes de prosseguir. É uma proteção contra pedidos de exclusão feitos por terceiros. Respondemos em até 15 dias.' },

    { t: 'h2', x: 'O que é apagado' },
    { t: 'ul', x: [
      'Dados de cadastro: nome, e-mail, telefone e cidade.',
      'Foto de perfil.',
      'Preferências e configurações.',
      'Lista de favoritos.',
      'Documentos de verificação.',
      'Histórico de conversas de suporte.',
      'Anúncios publicados, se você é parceiro.'
    ] },

    { t: 'h2', x: 'O que precisamos manter, e por quê' },
    { t: 'p', x: 'Alguns dados não podem ser eliminados de imediato porque a lei obriga a guardá-los:' },
    { t: 'table', head: ['Dado', 'Prazo', 'Fundamento'], rows: [
      ['Registros de transações e notas fiscais', '5 anos', 'Legislação fiscal e Código de Defesa do Consumidor'],
      ['Registros de acesso à aplicação', '6 meses', 'Marco Civil da Internet (Lei 12.965/2014)'],
      ['Dados de disputa em andamento', 'Até a conclusão', 'Exercício regular de direito em processo']
    ] },
    { t: 'p', x: 'Esses dados ficam em armazenamento restrito, usados exclusivamente para cumprir a obrigação legal, e são eliminados ao término do prazo.' },

    { t: 'h2', x: 'Antes de excluir' },
    { t: 'ul', x: [
      '<strong>Pedidos em andamento</strong> precisam ser concluídos ou cancelados antes da exclusão.',
      '<strong>Reembolsos pendentes</strong> devem ser finalizados antes, ou você poderá ter dificuldade em recebê-los.',
      '<strong>Saldo em carteira</strong>, se houver, deve ser resgatado antes.',
      '<strong>A exclusão é definitiva.</strong> Não é possível recuperar a conta depois. Para voltar, será preciso criar uma conta nova.'
    ] },

    { t: 'h2', x: 'Só quer parar de receber notificações?' },
    { t: 'p', x: 'Não é preciso excluir a conta. Em Perfil → Notificações você desliga cada tipo de aviso separadamente.' },

    { t: 'h2', x: 'Dúvidas' },
    { t: 'p', x: `<a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>` }
  ]
}

export const legalDocs: Record<LegalSlug, LegalDoc> = {
  privacidade,
  termos,
  suporte,
  'excluir-conta': excluirConta
}

export function getLegalDoc(slug: string): LegalDoc | null {
  return (legalDocs as Record<string, LegalDoc>)[slug] ?? null
}
