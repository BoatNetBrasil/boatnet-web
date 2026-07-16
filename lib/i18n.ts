export const locales = ['pt', 'en', 'es', 'fr', 'de', 'ru'] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'pt'

export const localeMeta: Record<Locale, { label: string; short: string; htmlLang: string }> = {
  pt: { label: 'Português', short: 'PT', htmlLang: 'pt-BR' },
  en: { label: 'English', short: 'EN', htmlLang: 'en' },
  es: { label: 'Español', short: 'ES', htmlLang: 'es' },
  fr: { label: 'Français', short: 'FR', htmlLang: 'fr' },
  de: { label: 'Deutsch', short: 'DE', htmlLang: 'de' },
  ru: { label: 'Русский', short: 'RU', htmlLang: 'ru' }
}

const messages = {
  pt: {
    seo: {
      title: 'Boat Net | Marketplace náutico premium',
      description: 'Compra, venda, aluguel, turismo e serviços náuticos com parceiros verificados, regras claras e suporte ponta a ponta.'
    },
    a11y: { skip: 'Ir para o conteúdo', menu: 'Abrir menu', close: 'Fechar menu', language: 'Escolher idioma' },
    nav: {
      explore: 'Explorar', experiences: 'Experiências', how: 'Como funciona', trust: 'Confiança', partners: 'Parceiros', faq: 'FAQ', app: 'Baixar o app'
    },
    hero: {
      eyebrow: 'Marketplace náutico premium',
      title: 'Do anúncio à água.', accent: 'Com padrão.',
      body: 'Descubra embarcações, experiências e serviços em um ecossistema com curadoria, parceiros verificados e uma jornada clara do início ao fim.',
      primary: 'Explorar o ecossistema', secondary: 'Quero ser parceiro',
      proof: ['Parceiros verificados', 'Pagamentos protegidos', 'Suporte Boat Net'],
      imageAlt: 'Embarcação navegando em águas abertas', imageLabel: 'Imagem principal • substituir em /public/images/hero.jpg'
    },
    rail: ['COMPRA & VENDA', 'ALUGUEL', 'TURISMO', 'SERVIÇOS', 'MARINAS', 'EXPERIÊNCIAS'],
    services: {
      eyebrow: 'Um só ecossistema', title: 'Tudo para viver o mundo náutico',
      body: 'Escolha sua intenção. A Boat Net organiza descoberta, negociação, reserva e execução com o mesmo padrão.', view: 'Conhecer',
      items: [
        { title: 'Comprar', text: 'Embarcações selecionadas, informações completas e contato qualificado.' },
        { title: 'Vender', text: 'Anúncios com padrão, visibilidade e suporte à negociação.' },
        { title: 'Alugar', text: 'Day-use e locações com disponibilidade, regras e depósitos claros.' },
        { title: 'Turismo', text: 'Passeios e roteiros para reservar com confiança.' },
        { title: 'Serviços', text: 'Profissionais, documentos e manutenção em um só fluxo.' },
        { title: 'Marinas', text: 'Vagas, estrutura e parceiros que sustentam a operação.' }
      ]
    },
    editorial: {
      eyebrow: 'Experiências selecionadas', title: 'Navegue do seu jeito',
      body: 'Da primeira busca ao pós-experiência, a plataforma reduz ruído e aumenta a confiança em cada decisão.',
      cards: [
        { tag: 'DESTINOS', title: 'Roteiros que começam antes do embarque', text: 'Descubra experiências pela região, ocasião e estilo de navegação.', alt: 'Destino náutico visto do mar' },
        { tag: 'CURADORIA', title: 'Ofertas apresentadas com clareza', text: 'Detalhes, mídia, regras e disponibilidade organizados para comparar melhor.', alt: 'Detalhes de uma embarcação premium' },
        { tag: 'LIFESTYLE', title: 'O mar como parte da sua rotina', text: 'Serviços e parceiros para transformar uma ocasião em recorrência.', alt: 'Experiência de lifestyle náutico' }
      ]
    },
    how: {
      eyebrow: 'Jornada Boat Net', title: 'Simples para escolher. Seguro para avançar.',
      body: 'Um processo previsível, com informação e evidências nos pontos que realmente importam.',
      steps: [
        { n: '01', title: 'Descubra', text: 'Explore ofertas por categoria, localização e intenção.' },
        { n: '02', title: 'Compare', text: 'Veja detalhes, condições, reputação e disponibilidade.' },
        { n: '03', title: 'Reserve ou negocie', text: 'Avance pelo app com regras e próximos passos claros.' },
        { n: '04', title: 'Viva a experiência', text: 'Conte com checklists, evidências e suporte quando necessário.' }
      ]
    },
    trust: {
      eyebrow: 'Confiança por design', title: 'Menos improviso. Mais previsibilidade.',
      body: 'A Boat Net conecta tecnologia a uma operação responsável: parceiros avaliados, políticas visíveis e histórico da jornada.',
      items: [
        { title: 'Verificação', text: 'Marinas e parceiros passam por validação antes de receber o selo.' },
        { title: 'Regras claras', text: 'Condições, cancelamento e responsabilidades aparecem antes da decisão.' },
        { title: 'Pagamentos', text: 'Fluxos digitais com confirmação, conciliação e trilha de auditoria.' },
        { title: 'Suporte próprio', text: 'Atendimento dentro do ecossistema Boat Net, com contexto e histórico.' }
      ],
      quote: 'Confiança não é uma promessa de campanha. É uma operação que pode ser verificada.'
    },
    app: {
      eyebrow: 'Boat Net no seu bolso', title: 'A jornada completa acontece no app.',
      body: 'Explore, favorite, converse, reserve, pague e acompanhe tudo em um único lugar.',
      download: 'Disponível em breve na App Store', test: 'Participar do lançamento',
      features: ['Catálogo e mapas', 'Reservas e pagamentos', 'Mensagens e suporte', 'Perfil e favoritos'],
      imageAlt: 'Telas do aplicativo Boat Net'
    },
    partner: {
      eyebrow: 'Rede Boat Net', title: 'Mais demanda. Menos ruído operacional.',
      body: 'Para marinas, operadores, lojas, brokers e prestadores que querem crescer com processo, reputação e visibilidade qualificada.',
      benefits: ['Onboarding e verificação', 'Gestão de ofertas e agenda', 'Pagamentos e repasses', 'Indicadores e reputação'],
      imageAlt: 'Marina e parceiro Boat Net', imageLabel: 'Imagem parceiros • substituir em /public/images/partners.jpg'
    },
    form: {
      eyebrow: 'Seja parceiro', title: 'Vamos construir a próxima referência náutica.',
      body: 'Conte sobre sua operação. Nossa equipe analisará o perfil e responderá por e-mail.',
      types: ['Operador / prestador', 'Marina', 'Loja / broker'],
      name: 'Nome completo', company: 'Empresa', role: 'Cargo', email: 'E-mail profissional', phone: 'Telefone', country: 'País', city: 'Cidade / região',
      taxId: 'CNPJ / identificação fiscal', setup: 'Empresa em abertura', segment: 'Segmento principal', website: 'Site ou rede social', message: 'Conte sobre sua operação',
      consent: 'Concordo em ser contatado pela Boat Net sobre esta solicitação.', submit: 'Enviar para análise', sending: 'Enviando…',
      success: 'Recebemos seus dados. Nossa equipe entrará em contato por e-mail.', demo: 'Teste local concluído. Configure a tabela AWS antes de publicar.',
      error: 'Não foi possível enviar agora. Tente novamente.', required: 'Preencha os campos obrigatórios.', select: 'Selecione',
      segments: ['Passeios e turismo', 'Aluguel / day-use', 'Compra e venda', 'Serviços e documentos', 'Marina e vagas', 'Outro'],
      countries: ['Brasil', 'Reino Unido', 'Portugal', 'Espanha', 'França', 'Alemanha', 'Rússia', 'Outro país']
    },
    faq: {
      eyebrow: 'Perguntas frequentes', title: 'O essencial, sem letras miúdas.',
      items: [
        { q: 'O que é a Boat Net?', a: 'Uma plataforma que conecta compra, venda, aluguel, turismo, serviços e marinas com curadoria e uma jornada operacional padronizada.' },
        { q: 'Posso navegar sem criar uma conta?', a: 'Sim. Você pode conhecer ofertas públicas. Para favoritar, conversar, reservar ou contratar, o app solicitará uma conta.' },
        { q: 'Como funciona a verificação?', a: 'Documentos e informações do parceiro são analisados. O selo aparece apenas depois da aprovação prevista para aquele perfil.' },
        { q: 'Onde acontecem pagamentos e reservas?', a: 'No aplicativo Boat Net. O site apresenta o ecossistema e direciona você para a jornada segura no app.' },
        { q: 'Como falo com o suporte?', a: 'O suporte ao cliente acontece no chat próprio do Boat Net, preservando contexto e histórico. O formulário deste site é exclusivo para novas parcerias.' },
        { q: 'Como minha empresa entra na plataforma?', a: 'Envie o formulário de parceria. A equipe analisa o perfil, orienta a verificação e configura a operação antes da publicação.' }
      ]
    },
    footer: {
      tagline: 'O marketplace de confiança do mercado náutico.', explore: 'Ecossistema', company: 'Empresa', contact: 'Contato',
      links: ['Explorar', 'Como funciona', 'Confiança', 'Parceiros'],
      app: 'Aplicativo', about: 'Sobre a Boat Net', faq: 'Perguntas frequentes', partner: 'Seja parceiro', rights: 'Todos os direitos reservados.',
      note: 'Do anúncio à água, com padrão.'
    }
  },
  en: {
    seo: { title: 'Boat Net | Premium boating marketplace', description: 'Buy, sell, charter, discover experiences and find marine services with verified partners, clear rules and end-to-end support.' },
    a11y: { skip: 'Skip to content', menu: 'Open menu', close: 'Close menu', language: 'Choose language' },
    nav: { explore: 'Explore', experiences: 'Experiences', how: 'How it works', trust: 'Trust', partners: 'Partners', faq: 'FAQ', app: 'Get the app' },
    hero: {
      eyebrow: 'Premium boating marketplace', title: 'From listing to water.', accent: 'With standards.',
      body: 'Discover boats, experiences and services in a curated ecosystem with verified partners and a clear journey from start to finish.',
      primary: 'Explore the ecosystem', secondary: 'Become a partner', proof: ['Verified partners', 'Protected payments', 'Boat Net support'],
      imageAlt: 'Boat cruising in open water', imageLabel: 'Hero image • replace /public/images/hero.jpg'
    },
    rail: ['BUY & SELL', 'CHARTER', 'TOURISM', 'SERVICES', 'MARINAS', 'EXPERIENCES'],
    services: {
      eyebrow: 'One ecosystem', title: 'Everything for life on the water', body: 'Choose your goal. Boat Net organises discovery, negotiation, booking and delivery to the same standard.', view: 'Discover',
      items: [
        { title: 'Buy', text: 'Selected boats, complete information and qualified contact.' }, { title: 'Sell', text: 'Standardised listings, visibility and negotiation support.' },
        { title: 'Charter', text: 'Day charters and rentals with clear availability, rules and deposits.' }, { title: 'Tourism', text: 'Trips and itineraries you can book with confidence.' },
        { title: 'Services', text: 'Professionals, documents and maintenance in one flow.' }, { title: 'Marinas', text: 'Berths, facilities and partners that keep operations moving.' }
      ]
    },
    editorial: {
      eyebrow: 'Curated experiences', title: 'Navigate your way', body: 'From the first search to aftercare, the platform reduces friction and builds confidence in every decision.',
      cards: [
        { tag: 'DESTINATIONS', title: 'Journeys that begin before boarding', text: 'Discover experiences by region, occasion and cruising style.', alt: 'Boating destination seen from the sea' },
        { tag: 'CURATION', title: 'Offers presented with clarity', text: 'Details, media, rules and availability arranged for easier comparison.', alt: 'Details of a premium boat' },
        { tag: 'LIFESTYLE', title: 'Make the water part of your routine', text: 'Services and partners that turn a special occasion into a habit.', alt: 'Premium boating lifestyle experience' }
      ]
    },
    how: {
      eyebrow: 'The Boat Net journey', title: 'Easy to choose. Safe to move forward.', body: 'A predictable process with information and evidence where they truly matter.',
      steps: [
        { n: '01', title: 'Discover', text: 'Explore offers by category, location and intent.' }, { n: '02', title: 'Compare', text: 'Review details, terms, reputation and availability.' },
        { n: '03', title: 'Book or negotiate', text: 'Move forward in the app with clear rules and next steps.' }, { n: '04', title: 'Enjoy the experience', text: 'Use checklists, evidence and support whenever needed.' }
      ]
    },
    trust: {
      eyebrow: 'Trust by design', title: 'Less improvisation. More predictability.', body: 'Boat Net connects technology with responsible operations: reviewed partners, visible policies and a traceable journey.',
      items: [
        { title: 'Verification', text: 'Marinas and partners are validated before receiving a badge.' }, { title: 'Clear rules', text: 'Terms, cancellations and responsibilities are visible before you decide.' },
        { title: 'Payments', text: 'Digital flows with confirmation, reconciliation and an audit trail.' }, { title: 'Native support', text: 'Support inside Boat Net, with full context and history.' }
      ],
      quote: 'Trust is not a campaign promise. It is an operation that can be verified.'
    },
    app: {
      eyebrow: 'Boat Net in your pocket', title: 'The complete journey happens in the app.', body: 'Explore, save, message, book, pay and track everything in one place.',
      download: 'Coming soon to the App Store', test: 'Join the launch', features: ['Catalogue and maps', 'Bookings and payments', 'Messages and support', 'Profile and favourites'], imageAlt: 'Boat Net app screens'
    },
    partner: {
      eyebrow: 'Boat Net network', title: 'More demand. Less operational noise.', body: 'For marinas, operators, dealers, brokers and service providers ready to grow through process, reputation and qualified visibility.',
      benefits: ['Onboarding and verification', 'Offer and schedule management', 'Payments and payouts', 'Insights and reputation'], imageAlt: 'Boat Net marina and partner', imageLabel: 'Partner image • replace /public/images/partners.jpg'
    },
    form: {
      eyebrow: 'Become a partner', title: 'Let’s build the next boating benchmark.', body: 'Tell us about your operation. Our team will review your profile and reply by email.',
      types: ['Operator / provider', 'Marina', 'Dealer / broker'], name: 'Full name', company: 'Company', role: 'Role', email: 'Business email', phone: 'Phone', country: 'Country', city: 'City / region',
      taxId: 'Company / tax ID', setup: 'Company being incorporated', segment: 'Main segment', website: 'Website or social profile', message: 'Tell us about your operation',
      consent: 'I agree to be contacted by Boat Net about this request.', submit: 'Submit for review', sending: 'Sending…', success: 'We received your details. Our team will contact you by email.',
      demo: 'Local test completed. Configure the AWS table before publishing.', error: 'Unable to submit right now. Please try again.', required: 'Complete the required fields.', select: 'Select',
      segments: ['Tours and tourism', 'Charter / day use', 'Buying and selling', 'Services and documents', 'Marina and berths', 'Other'],
      countries: ['Brazil', 'United Kingdom', 'Portugal', 'Spain', 'France', 'Germany', 'Russia', 'Another country']
    },
    faq: {
      eyebrow: 'Frequently asked questions', title: 'What matters, without the fine print.',
      items: [
        { q: 'What is Boat Net?', a: 'A platform connecting boat sales, charters, tourism, services and marinas through curation and a standardised operational journey.' },
        { q: 'Can I browse without an account?', a: 'Yes. You can explore public offers. The app asks you to create an account when you save, message, book or hire.' },
        { q: 'How does verification work?', a: 'Partner documents and information are reviewed. The badge is shown only after the checks required for that profile are approved.' },
        { q: 'Where do bookings and payments happen?', a: 'Inside the Boat Net app. The website presents the ecosystem and directs you to the secure in-app journey.' },
        { q: 'How do I contact support?', a: 'Customer support runs through Boat Net’s own chat, keeping context and history together. This website form is only for new partnerships.' },
        { q: 'How can my company join?', a: 'Submit the partnership form. The team reviews your profile, guides verification and configures the operation before it goes live.' }
      ]
    },
    footer: {
      tagline: 'The trusted marketplace for the boating world.', explore: 'Ecosystem', company: 'Company', contact: 'Contact', links: ['Explore', 'How it works', 'Trust', 'Partners'],
      app: 'App', about: 'About Boat Net', faq: 'Frequently asked questions', partner: 'Become a partner', rights: 'All rights reserved.', note: 'From listing to water, with standards.'
    }
  },
  es: {
    seo: { title: 'Boat Net | Marketplace náutico premium', description: 'Compra, venta, alquiler, turismo y servicios náuticos con socios verificados, reglas claras y soporte integral.' },
    a11y: { skip: 'Ir al contenido', menu: 'Abrir menú', close: 'Cerrar menú', language: 'Elegir idioma' },
    nav: { explore: 'Explorar', experiences: 'Experiencias', how: 'Cómo funciona', trust: 'Confianza', partners: 'Socios', faq: 'Preguntas', app: 'Descargar app' },
    hero: {
      eyebrow: 'Marketplace náutico premium', title: 'Del anuncio al agua.', accent: 'Con estándares.', body: 'Descubre embarcaciones, experiencias y servicios en un ecosistema seleccionado, con socios verificados y un recorrido claro de principio a fin.',
      primary: 'Explorar el ecosistema', secondary: 'Quiero ser socio', proof: ['Socios verificados', 'Pagos protegidos', 'Soporte Boat Net'], imageAlt: 'Embarcación navegando en mar abierto', imageLabel: 'Imagen principal • reemplazar /public/images/hero.jpg'
    },
    rail: ['COMPRA Y VENTA', 'ALQUILER', 'TURISMO', 'SERVICIOS', 'MARINAS', 'EXPERIENCIAS'],
    services: {
      eyebrow: 'Un solo ecosistema', title: 'Todo para vivir el mundo náutico', body: 'Elige tu objetivo. Boat Net organiza descubrimiento, negociación, reserva y ejecución con el mismo estándar.', view: 'Conocer',
      items: [
        { title: 'Comprar', text: 'Embarcaciones seleccionadas, información completa y contacto cualificado.' }, { title: 'Vender', text: 'Anuncios estandarizados, visibilidad y apoyo en la negociación.' },
        { title: 'Alquilar', text: 'Day-use y alquileres con disponibilidad, reglas y depósitos claros.' }, { title: 'Turismo', text: 'Paseos e itinerarios para reservar con confianza.' },
        { title: 'Servicios', text: 'Profesionales, documentos y mantenimiento en un único flujo.' }, { title: 'Marinas', text: 'Amarres, estructura y socios que sostienen la operación.' }
      ]
    },
    editorial: {
      eyebrow: 'Experiencias seleccionadas', title: 'Navega a tu manera', body: 'Desde la primera búsqueda hasta la posventa, la plataforma reduce fricciones y aumenta la confianza en cada decisión.',
      cards: [
        { tag: 'DESTINOS', title: 'Rutas que empiezan antes de embarcar', text: 'Descubre experiencias por región, ocasión y estilo de navegación.', alt: 'Destino náutico visto desde el mar' },
        { tag: 'SELECCIÓN', title: 'Ofertas presentadas con claridad', text: 'Detalles, contenido, reglas y disponibilidad organizados para comparar mejor.', alt: 'Detalles de una embarcación premium' },
        { tag: 'ESTILO DE VIDA', title: 'El mar como parte de tu rutina', text: 'Servicios y socios que convierten una ocasión en una experiencia recurrente.', alt: 'Experiencia de estilo de vida náutico' }
      ]
    },
    how: {
      eyebrow: 'Recorrido Boat Net', title: 'Fácil para elegir. Seguro para avanzar.', body: 'Un proceso predecible, con información y evidencias donde realmente importan.',
      steps: [
        { n: '01', title: 'Descubre', text: 'Explora ofertas por categoría, ubicación e intención.' }, { n: '02', title: 'Compara', text: 'Consulta detalles, condiciones, reputación y disponibilidad.' },
        { n: '03', title: 'Reserva o negocia', text: 'Avanza en la app con reglas y próximos pasos claros.' }, { n: '04', title: 'Vive la experiencia', text: 'Cuenta con listas de control, evidencias y soporte cuando lo necesites.' }
      ]
    },
    trust: {
      eyebrow: 'Confianza por diseño', title: 'Menos improvisación. Más previsibilidad.', body: 'Boat Net une tecnología y operación responsable: socios evaluados, políticas visibles e historial de cada etapa.',
      items: [
        { title: 'Verificación', text: 'Marinas y socios son validados antes de recibir el sello.' }, { title: 'Reglas claras', text: 'Condiciones, cancelación y responsabilidades aparecen antes de decidir.' },
        { title: 'Pagos', text: 'Flujos digitales con confirmación, conciliación y registro de auditoría.' }, { title: 'Soporte propio', text: 'Atención dentro de Boat Net, con todo el contexto y el historial.' }
      ], quote: 'La confianza no es una promesa de campaña. Es una operación que puede verificarse.'
    },
    app: {
      eyebrow: 'Boat Net en tu bolsillo', title: 'El recorrido completo sucede en la app.', body: 'Explora, guarda, conversa, reserva, paga y acompaña todo en un único lugar.',
      download: 'Próximamente en App Store', test: 'Participar en el lanzamiento', features: ['Catálogo y mapas', 'Reservas y pagos', 'Mensajes y soporte', 'Perfil y favoritos'], imageAlt: 'Pantallas de la app Boat Net'
    },
    partner: {
      eyebrow: 'Red Boat Net', title: 'Más demanda. Menos ruido operativo.', body: 'Para marinas, operadores, tiendas, brokers y proveedores que quieren crecer con procesos, reputación y visibilidad cualificada.',
      benefits: ['Incorporación y verificación', 'Gestión de ofertas y agenda', 'Pagos y transferencias', 'Indicadores y reputación'], imageAlt: 'Marina y socio Boat Net', imageLabel: 'Imagen socios • reemplazar /public/images/partners.jpg'
    },
    form: {
      eyebrow: 'Sé nuestro socio', title: 'Construyamos la próxima referencia náutica.', body: 'Cuéntanos sobre tu operación. Nuestro equipo analizará el perfil y responderá por correo.',
      types: ['Operador / proveedor', 'Marina', 'Tienda / broker'], name: 'Nombre completo', company: 'Empresa', role: 'Cargo', email: 'Correo profesional', phone: 'Teléfono', country: 'País', city: 'Ciudad / región',
      taxId: 'Empresa / identificación fiscal', setup: 'Empresa en constitución', segment: 'Segmento principal', website: 'Web o red social', message: 'Cuéntanos sobre tu operación',
      consent: 'Acepto que Boat Net me contacte sobre esta solicitud.', submit: 'Enviar para análisis', sending: 'Enviando…', success: 'Recibimos tus datos. Nuestro equipo te contactará por correo.',
      demo: 'Prueba local completada. Configura la tabla AWS antes de publicar.', error: 'No se pudo enviar ahora. Inténtalo de nuevo.', required: 'Completa los campos obligatorios.', select: 'Seleccionar',
      segments: ['Paseos y turismo', 'Alquiler / day-use', 'Compra y venta', 'Servicios y documentos', 'Marina y amarres', 'Otro'], countries: ['Brasil', 'Reino Unido', 'Portugal', 'España', 'Francia', 'Alemania', 'Rusia', 'Otro país']
    },
    faq: {
      eyebrow: 'Preguntas frecuentes', title: 'Lo esencial, sin letra pequeña.',
      items: [
        { q: '¿Qué es Boat Net?', a: 'Una plataforma que conecta compra, venta, alquiler, turismo, servicios y marinas mediante selección y un recorrido operativo estandarizado.' },
        { q: '¿Puedo explorar sin crear una cuenta?', a: 'Sí. Puedes ver ofertas públicas. Para guardar, conversar, reservar o contratar, la app solicitará una cuenta.' },
        { q: '¿Cómo funciona la verificación?', a: 'Se revisan los documentos y la información del socio. El sello aparece solo después de aprobar las verificaciones de ese perfil.' },
        { q: '¿Dónde se hacen reservas y pagos?', a: 'En la app Boat Net. La web presenta el ecosistema y te dirige al recorrido seguro de la aplicación.' },
        { q: '¿Cómo contacto con soporte?', a: 'El soporte al cliente se presta en el chat propio de Boat Net, conservando contexto e historial. Este formulario es solo para nuevas alianzas.' },
        { q: '¿Cómo puede entrar mi empresa?', a: 'Envía el formulario de socios. El equipo analiza el perfil, orienta la verificación y configura la operación antes de publicarla.' }
      ]
    },
    footer: { tagline: 'El marketplace de confianza del mundo náutico.', explore: 'Ecosistema', company: 'Empresa', contact: 'Contacto', links: ['Explorar', 'Cómo funciona', 'Confianza', 'Socios'], app: 'Aplicación', about: 'Sobre Boat Net', faq: 'Preguntas frecuentes', partner: 'Sé nuestro socio', rights: 'Todos los derechos reservados.', note: 'Del anuncio al agua, con estándares.' }
  },
  fr: {
    seo: { title: 'Boat Net | Marketplace nautique premium', description: 'Achat, vente, location, tourisme et services nautiques avec des partenaires vérifiés, des règles claires et un accompagnement complet.' },
    a11y: { skip: 'Aller au contenu', menu: 'Ouvrir le menu', close: 'Fermer le menu', language: 'Choisir la langue' },
    nav: { explore: 'Explorer', experiences: 'Expériences', how: 'Fonctionnement', trust: 'Confiance', partners: 'Partenaires', faq: 'FAQ', app: 'Télécharger' },
    hero: {
      eyebrow: 'Marketplace nautique premium', title: 'De l’annonce à l’eau.', accent: 'Avec exigence.', body: 'Découvrez bateaux, expériences et services dans un écosystème sélectionné, avec des partenaires vérifiés et un parcours clair de bout en bout.',
      primary: 'Explorer l’écosystème', secondary: 'Devenir partenaire', proof: ['Partenaires vérifiés', 'Paiements protégés', 'Assistance Boat Net'], imageAlt: 'Bateau naviguant au large', imageLabel: 'Image principale • remplacer /public/images/hero.jpg'
    },
    rail: ['ACHAT & VENTE', 'LOCATION', 'TOURISME', 'SERVICES', 'MARINAS', 'EXPÉRIENCES'],
    services: {
      eyebrow: 'Un seul écosystème', title: 'Tout pour vivre le monde nautique', body: 'Choisissez votre objectif. Boat Net organise découverte, négociation, réservation et exécution selon le même standard.', view: 'Découvrir',
      items: [
        { title: 'Acheter', text: 'Bateaux sélectionnés, informations complètes et contacts qualifiés.' }, { title: 'Vendre', text: 'Annonces standardisées, visibilité et accompagnement de la négociation.' },
        { title: 'Louer', text: 'Locations à la journée avec disponibilités, règles et cautions claires.' }, { title: 'Tourisme', text: 'Sorties et itinéraires à réserver en toute confiance.' },
        { title: 'Services', text: 'Professionnels, documents et entretien dans un même parcours.' }, { title: 'Marinas', text: 'Places, infrastructures et partenaires au service des opérations.' }
      ]
    },
    editorial: {
      eyebrow: 'Expériences sélectionnées', title: 'Naviguez à votre façon', body: 'De la première recherche au suivi, la plateforme réduit les frictions et renforce la confiance dans chaque décision.',
      cards: [
        { tag: 'DESTINATIONS', title: 'Des itinéraires qui commencent avant l’embarquement', text: 'Découvrez des expériences par région, occasion et style de navigation.', alt: 'Destination nautique vue depuis la mer' },
        { tag: 'SÉLECTION', title: 'Des offres présentées clairement', text: 'Détails, médias, règles et disponibilités organisés pour mieux comparer.', alt: 'Détails d’un bateau premium' },
        { tag: 'ART DE VIVRE', title: 'La mer au cœur de votre quotidien', text: 'Des services et partenaires pour transformer une occasion en habitude.', alt: 'Expérience d’art de vivre nautique' }
      ]
    },
    how: {
      eyebrow: 'Le parcours Boat Net', title: 'Simple à choisir. Sûr pour avancer.', body: 'Un processus prévisible, avec informations et preuves aux moments essentiels.',
      steps: [
        { n: '01', title: 'Découvrez', text: 'Explorez les offres par catégorie, lieu et intention.' }, { n: '02', title: 'Comparez', text: 'Consultez détails, conditions, réputation et disponibilités.' },
        { n: '03', title: 'Réservez ou négociez', text: 'Avancez dans l’app avec des règles et étapes claires.' }, { n: '04', title: 'Vivez l’expérience', text: 'Bénéficiez de listes de contrôle, preuves et assistance si nécessaire.' }
      ]
    },
    trust: {
      eyebrow: 'La confiance intégrée', title: 'Moins d’improvisation. Plus de prévisibilité.', body: 'Boat Net relie technologie et opérations responsables : partenaires évalués, politiques visibles et parcours traçable.',
      items: [
        { title: 'Vérification', text: 'Marinas et partenaires sont validés avant de recevoir leur badge.' }, { title: 'Règles claires', text: 'Conditions, annulations et responsabilités sont visibles avant la décision.' },
        { title: 'Paiements', text: 'Flux numériques avec confirmation, rapprochement et piste d’audit.' }, { title: 'Assistance intégrée', text: 'Assistance dans Boat Net, avec tout le contexte et l’historique.' }
      ], quote: 'La confiance n’est pas une promesse publicitaire. C’est une opération vérifiable.'
    },
    app: {
      eyebrow: 'Boat Net dans votre poche', title: 'Tout le parcours se déroule dans l’app.', body: 'Explorez, enregistrez, échangez, réservez, payez et suivez tout au même endroit.',
      download: 'Bientôt sur l’App Store', test: 'Participer au lancement', features: ['Catalogue et cartes', 'Réservations et paiements', 'Messages et assistance', 'Profil et favoris'], imageAlt: 'Écrans de l’application Boat Net'
    },
    partner: {
      eyebrow: 'Réseau Boat Net', title: 'Plus de demande. Moins de bruit opérationnel.', body: 'Pour les marinas, opérateurs, distributeurs, courtiers et prestataires qui veulent grandir grâce aux processus, à la réputation et à une visibilité qualifiée.',
      benefits: ['Intégration et vérification', 'Gestion des offres et plannings', 'Paiements et versements', 'Indicateurs et réputation'], imageAlt: 'Marina et partenaire Boat Net', imageLabel: 'Image partenaires • remplacer /public/images/partners.jpg'
    },
    form: {
      eyebrow: 'Devenir partenaire', title: 'Construisons la prochaine référence nautique.', body: 'Présentez-nous votre activité. Notre équipe étudiera votre profil et répondra par e-mail.',
      types: ['Opérateur / prestataire', 'Marina', 'Distributeur / courtier'], name: 'Nom complet', company: 'Entreprise', role: 'Fonction', email: 'E-mail professionnel', phone: 'Téléphone', country: 'Pays', city: 'Ville / région',
      taxId: 'Entreprise / identifiant fiscal', setup: 'Entreprise en création', segment: 'Activité principale', website: 'Site ou réseau social', message: 'Parlez-nous de votre activité',
      consent: 'J’accepte d’être contacté par Boat Net au sujet de cette demande.', submit: 'Envoyer pour étude', sending: 'Envoi…', success: 'Nous avons reçu vos informations. Notre équipe vous contactera par e-mail.',
      demo: 'Test local terminé. Configurez la table AWS avant publication.', error: 'Envoi impossible pour le moment. Réessayez.', required: 'Complétez les champs obligatoires.', select: 'Sélectionner',
      segments: ['Sorties et tourisme', 'Location / journée', 'Achat et vente', 'Services et documents', 'Marina et places', 'Autre'], countries: ['Brésil', 'Royaume-Uni', 'Portugal', 'Espagne', 'France', 'Allemagne', 'Russie', 'Autre pays']
    },
    faq: {
      eyebrow: 'Questions fréquentes', title: 'L’essentiel, sans petits caractères.',
      items: [
        { q: 'Qu’est-ce que Boat Net ?', a: 'Une plateforme qui relie achat, vente, location, tourisme, services et marinas grâce à une sélection et un parcours opérationnel standardisé.' },
        { q: 'Puis-je consulter sans créer de compte ?', a: 'Oui. Vous pouvez découvrir les offres publiques. Un compte est demandé dans l’app pour enregistrer, échanger, réserver ou acheter.' },
        { q: 'Comment fonctionne la vérification ?', a: 'Les documents et informations du partenaire sont examinés. Le badge apparaît uniquement après validation des contrôles requis.' },
        { q: 'Où se font réservations et paiements ?', a: 'Dans l’application Boat Net. Le site présente l’écosystème et vous oriente vers le parcours sécurisé dans l’app.' },
        { q: 'Comment contacter l’assistance ?', a: 'L’assistance client se fait dans le chat Boat Net, afin de conserver contexte et historique. Ce formulaire est réservé aux nouveaux partenariats.' },
        { q: 'Comment référencer mon entreprise ?', a: 'Envoyez le formulaire partenaire. L’équipe étudie votre profil, guide la vérification et configure l’activité avant sa publication.' }
      ]
    },
    footer: { tagline: 'Le marketplace de confiance du monde nautique.', explore: 'Écosystème', company: 'Entreprise', contact: 'Contact', links: ['Explorer', 'Fonctionnement', 'Confiance', 'Partenaires'], app: 'Application', about: 'À propos de Boat Net', faq: 'Questions fréquentes', partner: 'Devenir partenaire', rights: 'Tous droits réservés.', note: 'De l’annonce à l’eau, avec exigence.' }
  },
  de: {
    seo: { title: 'Boat Net | Premium-Marktplatz für Boote', description: 'Kauf, Verkauf, Charter, Tourismus und maritime Services mit geprüften Partnern, klaren Regeln und durchgängiger Betreuung.' },
    a11y: { skip: 'Zum Inhalt springen', menu: 'Menü öffnen', close: 'Menü schließen', language: 'Sprache wählen' },
    nav: { explore: 'Entdecken', experiences: 'Erlebnisse', how: 'So funktioniert es', trust: 'Vertrauen', partners: 'Partner', faq: 'FAQ', app: 'App laden' },
    hero: {
      eyebrow: 'Premium-Marktplatz für Boote', title: 'Vom Angebot aufs Wasser.', accent: 'Mit Standards.', body: 'Entdecken Sie Boote, Erlebnisse und Services in einem kuratierten Ökosystem mit geprüften Partnern und einem klaren Ablauf von Anfang bis Ende.',
      primary: 'Ökosystem entdecken', secondary: 'Partner werden', proof: ['Geprüfte Partner', 'Geschützte Zahlungen', 'Boat Net Support'], imageAlt: 'Boot auf offenem Wasser', imageLabel: 'Hauptbild • /public/images/hero.jpg ersetzen'
    },
    rail: ['KAUF & VERKAUF', 'CHARTER', 'TOURISMUS', 'SERVICES', 'MARINAS', 'ERLEBNISSE'],
    services: {
      eyebrow: 'Ein Ökosystem', title: 'Alles für das Leben auf dem Wasser', body: 'Wählen Sie Ihr Ziel. Boat Net organisiert Entdeckung, Verhandlung, Buchung und Durchführung nach demselben Standard.', view: 'Entdecken',
      items: [
        { title: 'Kaufen', text: 'Ausgewählte Boote, vollständige Angaben und qualifizierter Kontakt.' }, { title: 'Verkaufen', text: 'Einheitliche Angebote, Sichtbarkeit und Unterstützung bei Verhandlungen.' },
        { title: 'Chartern', text: 'Tagescharter und Miete mit klarer Verfügbarkeit, Regeln und Kautionen.' }, { title: 'Tourismus', text: 'Ausflüge und Routen, die Sie vertrauensvoll buchen können.' },
        { title: 'Services', text: 'Fachleute, Dokumente und Wartung in einem Ablauf.' }, { title: 'Marinas', text: 'Liegeplätze, Infrastruktur und Partner für einen stabilen Betrieb.' }
      ]
    },
    editorial: {
      eyebrow: 'Kuratierte Erlebnisse', title: 'Navigieren Sie auf Ihre Art', body: 'Von der ersten Suche bis zur Nachbetreuung reduziert die Plattform Reibung und schafft Sicherheit bei jeder Entscheidung.',
      cards: [
        { tag: 'ZIELE', title: 'Routen, die vor dem Ablegen beginnen', text: 'Entdecken Sie Erlebnisse nach Region, Anlass und Fahrstil.', alt: 'Maritimes Reiseziel vom Meer aus' },
        { tag: 'KURATION', title: 'Angebote klar präsentiert', text: 'Details, Medien, Regeln und Verfügbarkeit für einen einfachen Vergleich.', alt: 'Details eines Premium-Bootes' },
        { tag: 'LIFESTYLE', title: 'Das Wasser als Teil Ihres Alltags', text: 'Services und Partner, die aus einem Anlass eine Gewohnheit machen.', alt: 'Premium-Erlebnis auf dem Wasser' }
      ]
    },
    how: {
      eyebrow: 'Die Boat Net Reise', title: 'Einfach auswählen. Sicher fortfahren.', body: 'Ein berechenbarer Prozess mit Informationen und Nachweisen an den entscheidenden Stellen.',
      steps: [
        { n: '01', title: 'Entdecken', text: 'Angebote nach Kategorie, Ort und Absicht erkunden.' }, { n: '02', title: 'Vergleichen', text: 'Details, Bedingungen, Reputation und Verfügbarkeit prüfen.' },
        { n: '03', title: 'Buchen oder verhandeln', text: 'In der App mit klaren Regeln und nächsten Schritten fortfahren.' }, { n: '04', title: 'Erlebnis genießen', text: 'Bei Bedarf Checklisten, Nachweise und Support nutzen.' }
      ]
    },
    trust: {
      eyebrow: 'Vertrauen als Prinzip', title: 'Weniger Improvisation. Mehr Planbarkeit.', body: 'Boat Net verbindet Technologie mit verantwortungsvollem Betrieb: geprüfte Partner, sichtbare Richtlinien und ein nachvollziehbarer Verlauf.',
      items: [
        { title: 'Verifizierung', text: 'Marinas und Partner werden geprüft, bevor sie ein Siegel erhalten.' }, { title: 'Klare Regeln', text: 'Bedingungen, Stornierung und Pflichten sind vor der Entscheidung sichtbar.' },
        { title: 'Zahlungen', text: 'Digitale Abläufe mit Bestätigung, Abstimmung und Audit-Trail.' }, { title: 'Eigener Support', text: 'Support innerhalb von Boat Net, mit vollständigem Kontext und Verlauf.' }
      ], quote: 'Vertrauen ist kein Werbeversprechen. Es ist ein überprüfbarer Prozess.'
    },
    app: {
      eyebrow: 'Boat Net für unterwegs', title: 'Die gesamte Reise findet in der App statt.', body: 'Entdecken, speichern, schreiben, buchen, zahlen und alles an einem Ort verfolgen.',
      download: 'Bald im App Store', test: 'Am Launch teilnehmen', features: ['Katalog und Karten', 'Buchungen und Zahlungen', 'Nachrichten und Support', 'Profil und Favoriten'], imageAlt: 'Bildschirme der Boat Net App'
    },
    partner: {
      eyebrow: 'Boat Net Netzwerk', title: 'Mehr Nachfrage. Weniger Betriebsaufwand.', body: 'Für Marinas, Betreiber, Händler, Makler und Dienstleister, die mit Prozessen, Reputation und qualifizierter Sichtbarkeit wachsen wollen.',
      benefits: ['Onboarding und Prüfung', 'Angebots- und Terminverwaltung', 'Zahlungen und Auszahlungen', 'Kennzahlen und Reputation'], imageAlt: 'Boat Net Marina und Partner', imageLabel: 'Partnerbild • /public/images/partners.jpg ersetzen'
    },
    form: {
      eyebrow: 'Partner werden', title: 'Gemeinsam setzen wir den nächsten maritimen Maßstab.', body: 'Erzählen Sie uns von Ihrem Betrieb. Unser Team prüft Ihr Profil und antwortet per E-Mail.',
      types: ['Betreiber / Dienstleister', 'Marina', 'Händler / Makler'], name: 'Vollständiger Name', company: 'Unternehmen', role: 'Position', email: 'Geschäftliche E-Mail', phone: 'Telefon', country: 'Land', city: 'Stadt / Region',
      taxId: 'Unternehmens- / Steuer-ID', setup: 'Unternehmen in Gründung', segment: 'Hauptbereich', website: 'Website oder Social Media', message: 'Beschreiben Sie Ihren Betrieb',
      consent: 'Ich stimme zu, dass Boat Net mich zu dieser Anfrage kontaktiert.', submit: 'Zur Prüfung senden', sending: 'Wird gesendet…', success: 'Wir haben Ihre Daten erhalten. Unser Team meldet sich per E-Mail.',
      demo: 'Lokaler Test abgeschlossen. Konfigurieren Sie vor der Veröffentlichung die AWS-Tabelle.', error: 'Senden derzeit nicht möglich. Bitte erneut versuchen.', required: 'Füllen Sie die Pflichtfelder aus.', select: 'Auswählen',
      segments: ['Ausflüge und Tourismus', 'Charter / Tagesmiete', 'Kauf und Verkauf', 'Services und Dokumente', 'Marina und Liegeplätze', 'Sonstiges'], countries: ['Brasilien', 'Vereinigtes Königreich', 'Portugal', 'Spanien', 'Frankreich', 'Deutschland', 'Russland', 'Anderes Land']
    },
    faq: {
      eyebrow: 'Häufige Fragen', title: 'Das Wesentliche, ohne Kleingedrucktes.',
      items: [
        { q: 'Was ist Boat Net?', a: 'Eine Plattform für Bootskauf und -verkauf, Charter, Tourismus, Services und Marinas mit Kuration und standardisiertem Ablauf.' },
        { q: 'Kann ich ohne Konto suchen?', a: 'Ja. Öffentliche Angebote sind frei zugänglich. Zum Speichern, Schreiben, Buchen oder Beauftragen benötigen Sie ein Konto in der App.' },
        { q: 'Wie funktioniert die Verifizierung?', a: 'Dokumente und Angaben des Partners werden geprüft. Das Siegel erscheint erst nach Freigabe der für das Profil erforderlichen Prüfungen.' },
        { q: 'Wo finden Buchungen und Zahlungen statt?', a: 'In der Boat Net App. Die Website stellt das Ökosystem vor und führt Sie zum sicheren Ablauf in der App.' },
        { q: 'Wie erreiche ich den Support?', a: 'Der Kundensupport läuft im eigenen Boat Net Chat, damit Kontext und Verlauf erhalten bleiben. Dieses Formular ist nur für neue Partnerschaften.' },
        { q: 'Wie kommt mein Unternehmen auf die Plattform?', a: 'Senden Sie das Partnerformular. Das Team prüft Ihr Profil, begleitet die Verifizierung und richtet den Betrieb vor der Veröffentlichung ein.' }
      ]
    },
    footer: { tagline: 'Der vertrauenswürdige Marktplatz für die Bootswelt.', explore: 'Ökosystem', company: 'Unternehmen', contact: 'Kontakt', links: ['Entdecken', 'So funktioniert es', 'Vertrauen', 'Partner'], app: 'App', about: 'Über Boat Net', faq: 'Häufige Fragen', partner: 'Partner werden', rights: 'Alle Rechte vorbehalten.', note: 'Vom Angebot aufs Wasser, mit Standards.' }
  },
  ru: {
    seo: { title: 'Boat Net | Премиальный яхтенный маркетплейс', description: 'Покупка, продажа, аренда, туризм и морские услуги с проверенными партнёрами, понятными правилами и комплексной поддержкой.' },
    a11y: { skip: 'Перейти к содержанию', menu: 'Открыть меню', close: 'Закрыть меню', language: 'Выбрать язык' },
    nav: { explore: 'Каталог', experiences: 'Впечатления', how: 'Как это работает', trust: 'Надёжность', partners: 'Партнёры', faq: 'Вопросы', app: 'Скачать приложение' },
    hero: {
      eyebrow: 'Премиальный яхтенный маркетплейс', title: 'От объявления до выхода на воду.', accent: 'По высоким стандартам.', body: 'Открывайте для себя суда, впечатления и услуги в отобранной экосистеме с проверенными партнёрами и понятным процессом от начала до конца.',
      primary: 'Изучить экосистему', secondary: 'Стать партнёром', proof: ['Проверенные партнёры', 'Защищённые платежи', 'Поддержка Boat Net'], imageAlt: 'Судно в открытом море', imageLabel: 'Главное изображение • заменить /public/images/hero.jpg'
    },
    rail: ['ПОКУПКА И ПРОДАЖА', 'АРЕНДА', 'ТУРИЗМ', 'УСЛУГИ', 'МАРИНЫ', 'ВПЕЧАТЛЕНИЯ'],
    services: {
      eyebrow: 'Единая экосистема', title: 'Всё для жизни на воде', body: 'Выберите свою цель. Boat Net объединяет поиск, переговоры, бронирование и исполнение по единому стандарту.', view: 'Подробнее',
      items: [
        { title: 'Купить', text: 'Отобранные суда, полная информация и квалифицированный контакт.' }, { title: 'Продать', text: 'Стандартизированные объявления, охват и поддержка переговоров.' },
        { title: 'Арендовать', text: 'Аренда на день и чартер с понятной доступностью, правилами и депозитами.' }, { title: 'Туризм', text: 'Прогулки и маршруты, которые можно бронировать с уверенностью.' },
        { title: 'Услуги', text: 'Специалисты, документы и обслуживание в едином процессе.' }, { title: 'Марины', text: 'Стоянки, инфраструктура и партнёры для стабильной работы.' }
      ]
    },
    editorial: {
      eyebrow: 'Отобранные впечатления', title: 'Ваш собственный курс', body: 'От первого поиска до сопровождения после услуги платформа снижает сложность и укрепляет уверенность в каждом решении.',
      cards: [
        { tag: 'НАПРАВЛЕНИЯ', title: 'Маршрут начинается до посадки на борт', text: 'Выбирайте впечатления по региону, случаю и стилю навигации.', alt: 'Морское направление с воды' },
        { tag: 'ОТБОР', title: 'Предложения без неясностей', text: 'Характеристики, медиа, правила и доступность удобно собраны для сравнения.', alt: 'Детали премиального судна' },
        { tag: 'СТИЛЬ ЖИЗНИ', title: 'Море как часть привычной жизни', text: 'Услуги и партнёры, которые превращают особый случай в добрую традицию.', alt: 'Премиальный отдых на воде' }
      ]
    },
    how: {
      eyebrow: 'Путь Boat Net', title: 'Легко выбрать. Безопасно продолжить.', body: 'Предсказуемый процесс с информацией и подтверждениями в ключевых точках.',
      steps: [
        { n: '01', title: 'Найдите', text: 'Просматривайте предложения по категории, месту и цели.' }, { n: '02', title: 'Сравните', text: 'Изучите детали, условия, репутацию и доступность.' },
        { n: '03', title: 'Бронируйте или договаривайтесь', text: 'Продолжайте в приложении с ясными правилами и шагами.' }, { n: '04', title: 'Наслаждайтесь', text: 'При необходимости используйте чек-листы, подтверждения и поддержку.' }
      ]
    },
    trust: {
      eyebrow: 'Надёжность в основе', title: 'Меньше импровизации. Больше предсказуемости.', body: 'Boat Net объединяет технологии и ответственную работу: проверенные партнёры, открытые правила и отслеживаемая история.',
      items: [
        { title: 'Проверка', text: 'Марины и партнёры проходят проверку до получения отметки.' }, { title: 'Понятные правила', text: 'Условия, отмена и ответственность видны до принятия решения.' },
        { title: 'Платежи', text: 'Цифровые процессы с подтверждением, сверкой и журналом аудита.' }, { title: 'Собственная поддержка', text: 'Помощь внутри Boat Net с полным контекстом и историей.' }
      ], quote: 'Доверие — не рекламное обещание. Это процесс, который можно проверить.'
    },
    app: {
      eyebrow: 'Boat Net в вашем телефоне', title: 'Весь путь проходит в приложении.', body: 'Ищите, сохраняйте, общайтесь, бронируйте, оплачивайте и отслеживайте всё в одном месте.',
      download: 'Скоро в App Store', test: 'Присоединиться к запуску', features: ['Каталог и карты', 'Бронирования и платежи', 'Сообщения и поддержка', 'Профиль и избранное'], imageAlt: 'Экраны приложения Boat Net'
    },
    partner: {
      eyebrow: 'Сеть Boat Net', title: 'Больше спроса. Меньше операционного шума.', body: 'Для марин, операторов, продавцов, брокеров и поставщиков услуг, которые готовы расти благодаря процессам, репутации и качественной аудитории.',
      benefits: ['Подключение и проверка', 'Управление предложениями и расписанием', 'Платежи и выплаты', 'Показатели и репутация'], imageAlt: 'Марина и партнёр Boat Net', imageLabel: 'Фото партнёров • заменить /public/images/partners.jpg'
    },
    form: {
      eyebrow: 'Стать партнёром', title: 'Создадим новый ориентир яхтенного рынка.', body: 'Расскажите о своей компании. Команда изучит профиль и ответит по электронной почте.',
      types: ['Оператор / поставщик', 'Марина', 'Продавец / брокер'], name: 'Полное имя', company: 'Компания', role: 'Должность', email: 'Рабочая почта', phone: 'Телефон', country: 'Страна', city: 'Город / регион',
      taxId: 'Регистрационный / налоговый номер', setup: 'Компания регистрируется', segment: 'Основное направление', website: 'Сайт или соцсеть', message: 'Расскажите о своей работе',
      consent: 'Я согласен(-на), чтобы Boat Net связалась со мной по этому запросу.', submit: 'Отправить на рассмотрение', sending: 'Отправка…', success: 'Данные получены. Команда свяжется с вами по электронной почте.',
      demo: 'Локальная проверка завершена. Перед публикацией настройте таблицу AWS.', error: 'Сейчас отправить не удалось. Попробуйте ещё раз.', required: 'Заполните обязательные поля.', select: 'Выберите',
      segments: ['Прогулки и туризм', 'Аренда / day-use', 'Покупка и продажа', 'Услуги и документы', 'Марина и стоянки', 'Другое'], countries: ['Бразилия', 'Великобритания', 'Португалия', 'Испания', 'Франция', 'Германия', 'Россия', 'Другая страна']
    },
    faq: {
      eyebrow: 'Частые вопросы', title: 'Главное — без мелкого шрифта.',
      items: [
        { q: 'Что такое Boat Net?', a: 'Платформа, которая объединяет покупку, продажу, аренду, туризм, услуги и марины благодаря отбору и стандартизированному рабочему процессу.' },
        { q: 'Можно ли смотреть предложения без аккаунта?', a: 'Да. Публичный каталог доступен всем. Для избранного, сообщений, бронирования или заказа приложение предложит создать аккаунт.' },
        { q: 'Как проходит проверка?', a: 'Документы и сведения партнёра проверяются. Отметка появляется только после одобрения проверок, необходимых для этого профиля.' },
        { q: 'Где проходят бронирования и платежи?', a: 'В приложении Boat Net. Сайт знакомит с экосистемой и направляет в безопасный процесс внутри приложения.' },
        { q: 'Как связаться с поддержкой?', a: 'Поддержка клиентов работает в собственном чате Boat Net, сохраняя контекст и историю. Форма на сайте предназначена только для новых партнёров.' },
        { q: 'Как добавить мою компанию?', a: 'Отправьте партнёрскую анкету. Команда изучит профиль, поможет пройти проверку и настроит работу до публикации.' }
      ]
    },
    footer: { tagline: 'Надёжный маркетплейс для яхтенного мира.', explore: 'Экосистема', company: 'Компания', contact: 'Контакты', links: ['Каталог', 'Как это работает', 'Надёжность', 'Партнёры'], app: 'Приложение', about: 'О Boat Net', faq: 'Частые вопросы', partner: 'Стать партнёром', rights: 'Все права защищены.', note: 'От объявления до выхода на воду — по высоким стандартам.' }
  }
} as const

export type Messages = (typeof messages)[Locale]

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale)
}

export function getMessages(locale: Locale): Messages {
  return messages[locale]
}