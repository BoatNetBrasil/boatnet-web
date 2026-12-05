import type { LegalBundle, LegalDoc } from './types'
import { COMPANY_ADDRESS, COMPANY_CNPJ, COMPANY_NAME, LEGAL_EMAIL } from './types'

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
    { t: 'p', x: `${COMPANY_NAME}, estabelecida na ${COMPANY_ADDRESS}, CNPJ ${COMPANY_CNPJ}, é a controladora dos dados pessoais tratados no aplicativo e neste site, nos termos da Lei Geral de Proteção de Dados (Lei 13.709/2018).` },
    { t: 'p', x: `<strong>Canal de privacidade (encarregado):</strong> <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>, com o assunto “Privacidade”. Como agente de tratamento de pequeno porte (Resolução CD/ANPD nº 2/2022), mantemos este canal para atender os titulares.` },

    { t: 'h2', x: 'Quais dados coletamos' },
    { t: 'h3', x: 'Dados que você fornece' },
    { t: 'ul', x: [
      'Nome, e-mail e telefone, no cadastro.',
      'Foto de perfil, se você optar por enviar.',
      'Cidade e região.',
      'Documentos de identificação, quando você solicita verificação como parceiro.',
      'Dados da sua empresa, se você se cadastra como parceiro: razão social, CNPJ, segmento e contato.',
      'CPF, no momento do pagamento, para identificar o pagador e prevenir fraude.',
      'Mensagens enviadas pelo chat do pedido e pelo suporte.',
      'Denúncias e bloqueios que você registra.',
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
      ['Moderar conteúdo (denúncias e bloqueios)', 'Legítimo interesse'],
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
      ['Mensagens de suporte e do chat do pedido', '2 anos', 'Histórico de atendimento'],
      ['Denúncias e bloqueios', '2 anos', 'Segurança da comunidade']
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
    'Ao usar o aplicativo ou o site da Boat Net, você concorda com estes Termos. Eles explicam o que a plataforma faz, como funcionam pedidos, pagamentos e cancelamentos e o que cabe a cada parte.',
  seoTitle: 'Termos de Uso | Boat Net',
  seoDescription: 'Condições de uso da Boat Net: intermediação, pedidos, pagamento, comissão, cancelamento, compra e venda e responsabilidades.',
  blocks: [
    { t: 'h2', x: '1. Quem somos' },
    { t: 'p', x: `A Boat Net é operada por ${COMPANY_NAME}, CNPJ ${COMPANY_CNPJ}, com sede na ${COMPANY_ADDRESS}. Ao criar uma conta ou usar o aplicativo e este site, você declara que leu e aceita estes Termos e a <a href="./privacidade">Política de Privacidade</a>.` },

    { t: 'h2', x: '2. O que é a Boat Net' },
    { t: 'p', x: 'A Boat Net é uma <strong>plataforma de intermediação</strong> que conecta pessoas a parceiros do mercado náutico: marinas, empresas de passeio, locadores de embarcações, prestadores de serviços náuticos e anunciantes de embarcações à venda. As categorias são: aluguel de embarcações, passeios e turismo, serviços náuticos, vagas de marina e compra e venda.' },
    { t: 'note', x: 'A Boat Net não é proprietária das embarcações, não presta os serviços anunciados e não é parte do contrato de compra e venda de embarcações. Quem executa cada serviço é o parceiro identificado no anúncio e no pedido.' },

    { t: 'h2', x: '3. Quem pode usar' },
    { t: 'ul', x: [
      'Pessoas com 18 anos ou mais e plena capacidade civil.',
      'Parceiros que recebem pagamentos pelo app precisam de CNPJ ou MEI ativo, enviar os documentos pedidos na verificação e aceitar o <a href="./parceiros">Termo de Parceiro</a>.'
    ] },

    { t: 'h2', x: '4. Sua conta' },
    { t: 'p', x: 'Você é responsável pelos dados informados e pela segurança do seu login. Avise-nos pelo Suporte se suspeitar de uso indevido. Podemos suspender ou encerrar contas com informações falsas, fraude ou violação destes Termos.' },

    { t: 'h2', x: '5. Como funciona um pedido (aluguel, passeio, serviço e vaga)' },
    { t: 'ol', x: [
      'Você escolhe a oferta, o dia e o horário de início. Todos os horários são de <strong>Brasília</strong>.',
      'O pedido fica <strong>“Aguardando parceiro”</strong>. O parceiro pode aceitar ou recusar (por exemplo, por indisponibilidade ou mau tempo). Recusado, nada é cobrado.',
      'Aceito, você vê o botão <strong>Pagar</strong>. Antes de pagar, o app mostra o resumo: serviço, parceiro, data, valor total e política de cancelamento.',
      'O pagamento é cobrado <strong>na hora</strong> e o pedido passa para <strong>“Confirmado”</strong>.',
      'Depois do serviço, o parceiro marca o pedido como <strong>“Concluído”</strong>.'
    ] },
    { t: 'p', x: 'Itens que não estão incluídos no valor do pedido (por exemplo, marinheiro, combustível extra ou consumo a bordo) são informados no anúncio ou no pedido e combinados diretamente com o parceiro pelo chat do pedido. Se o pedido não for pago até a data do serviço, ele expira e nada é cobrado.' },

    { t: 'h2', x: '6. Preço e pagamento' },
    { t: 'ul', x: [
      'O preço é definido pelo parceiro e calculado pelo nosso servidor. <strong>O valor que você vê antes de pagar é o valor cobrado.</strong>',
      '<strong>Você não paga taxa de serviço à Boat Net.</strong>',
      'Os pagamentos são processados pela <strong>Stripe</strong>, instituição de pagamento. A Boat Net não armazena o número do seu cartão. A cobrança aparece na fatura como <strong>BOAT NET</strong>.',
      'No momento, os pagamentos pelo app são feitos com cartão de crédito.'
    ] },

    { t: 'h2', x: '7. Remuneração da Boat Net' },
    { t: 'p', x: 'A Boat Net é remunerada pelos parceiros: <strong>10%</strong> do valor dos pedidos de aluguel, passeio, turismo, serviços e vagas de marina; e <strong>1%</strong> do valor da venda nos negócios de compra e venda fechados a partir de contato feito pela plataforma, pago pelo anunciante fora do app. O cliente e o comprador não pagam comissão.' },

    { t: 'h2', x: '8. Cancelamento e reembolso' },
    { t: 'h3', x: 'Cancelamento pelo cliente, depois de pago' },
    { t: 'table', head: ['Quando você cancela', 'Reembolso'], rows: [
      ['Em até 7 dias após o pagamento, desde que o serviço ainda não tenha acontecido (direito de arrependimento, art. 49 do CDC)', '<strong>100%</strong>'],
      ['Com 7 dias ou mais de antecedência da data do serviço', '<strong>100%</strong>'],
      ['Entre 7 dias e 48 horas antes', '<strong>50%</strong>'],
      ['Com menos de 48 horas, ou não comparecimento', '<strong>Sem reembolso</strong>']
    ] },
    { t: 'p', x: '<strong>Cancelamento pelo parceiro, por mau tempo, por determinação da Marinha ou pela Boat Net:</strong> reembolso de 100%.' },
    { t: 'ul', x: [
      'Antes do pagamento, você pode cancelar a solicitação a qualquer momento, sem custo.',
      'O app mostra quanto você vai receber antes de você confirmar o cancelamento.',
      'O reembolso é feito automaticamente no mesmo cartão usado no pagamento. O prazo para aparecer na fatura depende do seu banco.'
    ] },

    { t: 'h2', x: '9. Compra e venda de embarcações' },
    { t: 'p', x: 'Nos anúncios de venda, você envia uma <strong>solicitação de compra</strong>. Não há pagamento pelo app. A negociação, a visita, a vistoria, a documentação (como o TIE/TIEM na Capitania dos Portos) e o pagamento são feitos diretamente entre comprador e vendedor.' },
    { t: 'note', x: 'A Boat Net não garante o estado, a documentação ou a propriedade da embarcação. Recomendamos vistoria por profissional e conferência dos documentos antes de qualquer pagamento.' },

    { t: 'h2', x: '10. Parceiros verificados' },
    { t: 'p', x: 'O selo de verificado indica que analisamos os documentos do parceiro e que eles estavam regulares no momento da análise. Não é garantia de qualidade ou de adequação do serviço às suas expectativas.' },

    { t: 'h2', x: '11. Segurança e responsabilidades' },
    { t: 'h3', x: 'Do parceiro' },
    { t: 'ul', x: [
      'Executar o serviço conforme anunciado.',
      'Manter a embarcação e a documentação em dia, condutor habilitado, equipamentos de segurança e seguro quando exigido.',
      'Cumprir as normas da Autoridade Marítima.'
    ] },
    { t: 'h3', x: 'Sua' },
    { t: 'ul', x: [
      'Seguir as orientações de segurança do parceiro e da tripulação, respeitar a lotação e usar colete quando indicado.',
      'Comparecer no horário e local combinados e usar a plataforma de boa-fé.'
    ] },
    { t: 'h3', x: 'Da Boat Net' },
    { t: 'p', x: 'Verificar documentos dos parceiros antes de liberar recebimentos, oferecer pagamento protegido, suporte e mediação pelo app, e responder nos limites previstos no Código de Defesa do Consumidor.' },

    { t: 'h2', x: '12. Conteúdo, denúncias e bloqueio' },
    { t: 'p', x: 'Quem publica anúncios, fotos e mensagens é responsável pelo conteúdo. Conteúdo falso, ilegal, ofensivo ou enganoso pode ser removido e a conta suspensa. Você pode <strong>denunciar</strong> anúncios e mensagens e <strong>bloquear</strong> usuários diretamente no app; analisamos as denúncias e tomamos providências.' },

    { t: 'h2', x: '13. O que não é permitido' },
    { t: 'p', x: 'Usar o app para fraude; publicar informações falsas; combinar o pagamento por fora para escapar da plataforma em pedidos iniciados pelo app; assediar ou ofender outras pessoas; extrair dados de forma automatizada; violar a lei ou direitos de terceiros.' },

    { t: 'h2', x: '14. Suporte e reclamações' },
    { t: 'p', x: `O atendimento é feito pelo <strong>chat de Suporte</strong> do app (Perfil → Suporte) e pelo e-mail <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. Respondemos em até 5 dias. Você também pode procurar o Procon ou o consumidor.gov.br. Veja a página de <a href="./suporte">Suporte</a>.` },

    { t: 'h2', x: '15. Encerrar sua conta' },
    { t: 'p', x: 'Você pode pedir a exclusão da conta a qualquer momento em <strong>Perfil → Privacidade → Solicitar exclusão da conta</strong>, depois de concluir ou cancelar os pedidos em andamento. Veja <a href="./excluir-conta">Excluir minha conta</a>.' },

    { t: 'h2', x: '16. Disponibilidade' },
    { t: 'p', x: 'Trabalhamos para manter a plataforma disponível, mas ela pode ficar indisponível por manutenção, falhas técnicas ou eventos fora do nosso controle.' },

    { t: 'h2', x: '17. Alterações' },
    { t: 'p', x: 'Podemos atualizar estes Termos. Mudanças relevantes serão avisadas no app com pelo menos 15 dias de antecedência.' },

    { t: 'h2', x: '18. Lei e foro' },
    { t: 'p', x: 'Aplica-se a lei brasileira. Fica eleito o foro da Comarca de São Paulo/SP, ressalvado o direito do consumidor de propor ação no foro do seu domicílio.' },

    { t: 'h2', x: '19. Contato' },
    { t: 'p', x: `${COMPANY_NAME} · CNPJ ${COMPANY_CNPJ}<br>${COMPANY_ADDRESS}<br><a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>` }
  ]
}

/* ------------------------------------------------------------------ */
/* 2b. TERMO DE PARCEIRO                                               */
/* ------------------------------------------------------------------ */

const parceiros: LegalDoc = {
  slug: 'parceiros',
  title: 'Termo de Parceiro',
  intro:
    'Condições para marinas, operadores de passeio, locadores, prestadores de serviços náuticos e anunciantes que oferecem seus serviços pela Boat Net. O aceite é feito no app, no cadastro de parceiro.',
  seoTitle: 'Termo de Parceiro | Boat Net',
  seoDescription: 'Regras para parceiros da Boat Net: requisitos, anúncios, comissão de 10% e 1%, repasse, cancelamentos, notas fiscais e responsabilidades.',
  blocks: [
    { t: 'h2', x: '1. Partes e objeto' },
    { t: 'p', x: `Este Termo é celebrado entre ${COMPANY_NAME}, CNPJ ${COMPANY_CNPJ} (“Boat Net”) e o parceiro identificado no cadastro (“Parceiro”). O objeto é a <strong>intermediação remunerada</strong>: a Boat Net divulga as ofertas do Parceiro, recebe pedidos e pagamentos de clientes e repassa os valores ao Parceiro. O Parceiro executa o serviço e responde por ele. Este Termo complementa os <a href="./termos">Termos de Uso</a>.` },

    { t: 'h2', x: '2. Requisitos do Parceiro' },
    { t: 'ul', x: [
      'CNPJ ou MEI ativo, com atividade compatível.',
      'Embarcações inscritas na Capitania dos Portos, com documentação em dia (TIE/TIEM), condutor habilitado, equipamentos de segurança e seguro quando exigido.',
      'Cadastro no Cadastur, quando a atividade exigir (passeios e turismo).',
      'Conta bancária ou chave Pix de titularidade do próprio Parceiro para receber repasses.',
      'Manter tudo isso válido durante a parceria e informar a Boat Net sobre qualquer mudança.'
    ] },

    { t: 'h2', x: '3. Anúncios, preços e agenda' },
    { t: 'ul', x: [
      'O Parceiro define preços, condições e informações do anúncio e garante que são verdadeiros. Itens não incluídos no preço devem estar descritos.',
      'O Parceiro deve aceitar ou recusar cada solicitação com rapidez e recusar quando não tiver disponibilidade.',
      'A Boat Net pode revisar, pausar ou remover anúncios e suspender contas em caso de informação falsa, denúncia procedente, reclamações recorrentes ou violação deste Termo.'
    ] },

    { t: 'h2', x: '4. Comissão' },
    { t: 'ul', x: [
      '<strong>10%</strong> sobre o valor de cada pedido de aluguel, passeio, turismo, serviço ou vaga pago pelo app. A tarifa do meio de pagamento está incluída nesses 10%.',
      '<strong>1%</strong> sobre o valor da venda de embarcação fechada com comprador apresentado pela Boat Net, pago pelo anunciante fora do app (Pix ou boleto, contra nota fiscal da Boat Net), em até 5 dias úteis após a assinatura do contrato de compra e venda. A comissão é devida mesmo que o negócio seja fechado diretamente entre as partes em até 12 meses após a apresentação do comprador pela Boat Net (arts. 725 e 727 do Código Civil). O Parceiro deve registrar no app “Negócio fechado” ou “Não fechou”.'
    ] },

    { t: 'h2', x: '5. Repasse' },
    { t: 'ul', x: [
      'O valor do pedido, menos a comissão, fica disponível para repasse <strong>7 dias depois</strong> de o pedido ser marcado como Concluído, desde que não haja reembolso ou disputa em aberto. Antes disso, aparece no painel como “A receber”.',
      'O repasse é feito em até <strong>30 dias</strong> após a conclusão do serviço, por transferência para a conta do Parceiro.',
      'Em cancelamento tardio pelo cliente (reembolso de 50% ou sem reembolso), o valor retido é repassado ao Parceiro, menos a comissão, nas mesmas regras.'
    ] },

    { t: 'h2', x: '6. Cancelamentos pelo Parceiro' },
    { t: 'ul', x: [
      'Se o Parceiro cancelar um pedido pago por motivo seu (indisponibilidade, problema na embarcação, desistência), o cliente recebe 100% e a tarifa do meio de pagamento dessa transação poderá ser descontada de repasses futuros.',
      'Cancelamento por mau tempo ou determinação da Autoridade Marítima não gera desconto ao Parceiro.',
      'Cancelamentos recorrentes podem levar à suspensão da conta.'
    ] },

    { t: 'h2', x: '7. Notas fiscais e tributos' },
    { t: 'p', x: 'O Parceiro emite a nota fiscal do serviço ao cliente, pelo valor integral do pedido. A Boat Net emite nota fiscal apenas da sua comissão. Cada parte responde pelos próprios tributos.' },

    { t: 'h2', x: '8. Responsabilidade e direito de regresso' },
    { t: 'p', x: 'O Parceiro responde pela execução do serviço, pela segurança a bordo e pelos danos que causar a clientes ou terceiros. Se a Boat Net for condenada ou tiver que indenizar alguém por falha do Parceiro, o Parceiro reembolsará a Boat Net, que poderá descontar o valor de repasses futuros.' },

    { t: 'h2', x: '9. Conduta' },
    { t: 'p', x: 'É proibido combinar o pagamento por fora em pedidos iniciados pelo app, pedir dados do cartão do cliente, publicar conteúdo falso ou de terceiros sem autorização, discriminar clientes e descumprir normas de segurança.' },

    { t: 'h2', x: '10. Dados pessoais (LGPD)' },
    { t: 'p', x: 'O Parceiro usa os dados dos clientes (nome, contato e detalhes do pedido) somente para executar o pedido, não os compartilha com terceiros e não os usa para marketing sem consentimento do cliente.' },

    { t: 'h2', x: '11. Vigência e encerramento' },
    { t: 'p', x: 'Prazo indeterminado. Qualquer parte pode encerrar a parceria pelo app ou por e-mail, mantidas as obrigações dos pedidos já confirmados e as comissões devidas.' },

    { t: 'h2', x: '12. Alterações e foro' },
    { t: 'p', x: 'A Boat Net pode atualizar este Termo, com aviso de 15 dias. Fica eleito o foro da Comarca de São Paulo/SP.' },

    { t: 'h2', x: '13. Contato' },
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
      'Toque em <strong>Privacidade</strong>.',
      'Toque em <strong>Solicitar exclusão da conta</strong>.',
      'Confirme a solicitação.'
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
      '<strong>Parceiros:</strong> valores ainda “A receber” continuam sendo repassados conforme o Termo de Parceiro.',
      '<strong>A exclusão é definitiva.</strong> Não é possível recuperar a conta depois. Para voltar, será preciso criar uma conta nova.'
    ] },

    { t: 'h2', x: 'Só quer parar de receber notificações?' },
    { t: 'p', x: 'Não é preciso excluir a conta. Em Perfil → Notificações você desliga cada tipo de aviso separadamente.' },

    { t: 'h2', x: 'Dúvidas' },
    { t: 'p', x: `<a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>` }
  ]
}

export const pt: LegalBundle = {
  chrome: {
    heading: 'Legal',
    items: {
      privacidade: 'Política de Privacidade',
      termos: 'Termos de Uso',
      suporte: 'Suporte',
      'excluir-conta': 'Excluir minha conta',
      parceiros: 'Termo de Parceiro'
    },
    back: 'Voltar ao início',
    updatedLabel: 'Última atualização',
    updatedDate: '5 de dezembro de 2026',
    prevailNotice: '',
    rights: 'Todos os direitos reservados.'
  },
  docs: { privacidade, termos, suporte, 'excluir-conta': excluirConta, parceiros }
}
