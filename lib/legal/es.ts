import { pt } from './pt'
import type { LegalBundle, LegalDoc } from './types'
import { COMPANY_ADDRESS, COMPANY_NAME, LEGAL_EMAIL } from './types'

const privacidad: LegalDoc = {
  slug: 'privacidade',
  title: 'Política de Privacidad',
  intro:
    'Esta política explica qué datos personales recoge Boat Net, por qué los recoge, con quién los comparte, cuánto tiempo los conserva y qué derechos tiene usted sobre ellos.',
  seoTitle: 'Política de Privacidad | Boat Net',
  seoDescription: 'Cómo Boat Net recoge, usa, comparte y protege sus datos personales conforme a la ley brasileña de protección de datos.',
  blocks: [
    { t: 'h2', x: 'Quiénes somos' },
    { t: 'p', x: `${COMPANY_NAME}, con domicilio en ${COMPANY_ADDRESS}, Brasil, es la responsable del tratamiento de los datos personales en la aplicación y en este sitio, conforme a la Ley General de Protección de Datos de Brasil (Ley 13.709/2018, «LGPD»).` },
    { t: 'p', x: `Para cualquier asunto relacionado con datos personales, escriba a <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>.` },

    { t: 'h2', x: 'Qué datos recogemos' },
    { t: 'h3', x: 'Datos que usted proporciona' },
    { t: 'ul', x: [
      'Nombre, correo electrónico y teléfono, al registrarse.',
      'Foto de perfil, si decide subirla.',
      'Ciudad y región.',
      'Documentos de identificación, cuando solicita la verificación como socio.',
      'Datos de su empresa, si se registra como socio: razón social, identificación fiscal, segmento y contacto.',
      'Mensajes enviados por el chat de soporte de la aplicación.',
      'Fotos, descripciones y condiciones de los anuncios, si es socio.'
    ] },
    { t: 'h3', x: 'Datos recogidos automáticamente' },
    { t: 'ul', x: [
      'Ubicación aproximada, solo cuando usted la autoriza, para mostrar ofertas cercanas.',
      'Modelo del dispositivo, versión del sistema operativo e identificadores técnicos.',
      'Registros de acceso y de uso de la aplicación.',
      'Dirección IP.'
    ] },
    { t: 'h3', x: 'Datos de pago' },
    { t: 'note', x: 'Boat Net no almacena números de tarjeta de crédito. El procesamiento lo realiza Stripe, certificada PCI-DSS. Recibimos únicamente la confirmación de la transacción, los últimos dígitos de la tarjeta y la marca.' },

    { t: 'h2', x: 'Por qué tratamos sus datos' },
    { t: 'table', head: ['Finalidad', 'Base legal'], rows: [
      ['Crear y mantener su cuenta', 'Ejecución de contrato'],
      ['Intermediar reservas, compras y servicios', 'Ejecución de contrato'],
      ['Procesar pagos y transferencias', 'Ejecución de contrato'],
      ['Verificar la identidad de los socios', 'Interés legítimo y prevención del fraude'],
      ['Prestar soporte', 'Ejecución de contrato'],
      ['Enviar avisos sobre sus pedidos', 'Ejecución de contrato'],
      ['Mostrar ofertas cercanas', 'Consentimiento'],
      ['Prevenir fraude y uso indebido', 'Interés legítimo'],
      ['Cumplir obligaciones fiscales y legales', 'Obligación legal']
    ] },

    { t: 'h2', x: 'Con quién los compartimos' },
    { t: 'ul', x: [
      '<strong>Socios de la plataforma</strong> (marinas, operadores, tiendas, prestadores): reciben únicamente lo necesario para prestar el servicio contratado — su nombre, forma de contacto y datos del pedido.',
      '<strong>Stripe</strong>: procesamiento de pagos.',
      '<strong>Amazon Web Services</strong>: alojamiento de la infraestructura. Los datos se almacenan en la región de São Paulo.',
      '<strong>Autoridades públicas</strong>: únicamente mediante orden judicial u obligación legal.'
    ] },
    { t: 'note', x: 'Boat Net no vende datos personales ni los comparte con terceros con fines publicitarios.' },

    { t: 'h2', x: 'Cuánto tiempo los conservamos' },
    { t: 'table', head: ['Dato', 'Plazo', 'Motivo'], rows: [
      ['Datos de la cuenta', 'Mientras exista la cuenta', 'Prestación del servicio'],
      ['Registros de transacciones', '5 años tras la transacción', 'Legislación fiscal y Código de Defensa del Consumidor'],
      ['Documentos de verificación', 'Mientras el sello esté activo, y 5 años después', 'Prevención del fraude y defensa'],
      ['Registros de acceso', '6 meses', 'Marco Civil de Internet de Brasil'],
      ['Mensajes de soporte', '2 años', 'Historial de atención']
    ] },
    { t: 'p', x: 'Cerrada la cuenta, los datos se eliminan, salvo los que la ley obliga a conservar, que quedan en almacenamiento restringido y se usan solo para esa finalidad.' },

    { t: 'h2', x: 'Sus derechos' },
    { t: 'p', x: 'En cualquier momento usted puede:' },
    { t: 'ul', x: [
      'Confirmar que tratamos sus datos.',
      'Acceder a los datos que tenemos sobre usted.',
      'Corregir datos incompletos, inexactos o desactualizados.',
      'Solicitar la anonimización, el bloqueo o la eliminación de datos innecesarios o tratados de forma no conforme con la ley.',
      'Solicitar la portabilidad de sus datos.',
      'Saber con quién compartimos sus datos.',
      'Revocar consentimientos.',
      'Oponerse a un tratamiento basado en interés legítimo.'
    ] },
    { t: 'p', x: `Para ejercer cualquiera de estos derechos, escriba a <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. Respondemos en un plazo de 15 días.` },
    { t: 'p', x: 'También puede eliminar su cuenta directamente en la aplicación. Consulte <a href="./excluir-conta">Eliminar mi cuenta</a>.' },

    { t: 'h2', x: 'Permisos de la aplicación' },
    { t: 'h3', x: 'Ubicación' },
    { t: 'p', x: 'Solicitamos acceso a la ubicación únicamente cuando usa el mapa o la búsqueda por proximidad. Puede denegarlo y seguir usando la aplicación indicando la región manualmente. El permiso puede revocarse en cualquier momento en los ajustes del dispositivo.' },
    { t: 'h3', x: 'Fotos' },
    { t: 'p', x: 'Se usa para que elija imágenes de perfil y de anuncios desde su galería. Solo recibimos las imágenes que usted selecciona; no leemos su galería.' },
    { t: 'h3', x: 'Cámara' },
    { t: 'p', x: 'Se usa únicamente si decide escanear el número de su tarjeta al pagar en lugar de escribirlo.' },
    { t: 'p', x: 'Todos los permisos son opcionales y revocables en los ajustes del dispositivo.' },

    { t: 'h2', x: 'Seguridad' },
    { t: 'p', x: 'Aplicamos cifrado en tránsito (HTTPS/TLS) y en reposo, control de acceso por función, registro de auditoría de las operaciones sensibles y copia de seguridad continua de la base de datos.' },
    { t: 'p', x: 'Ningún sistema es inmune a incidentes. Si se produce un incidente de seguridad con riesgo relevante para sus derechos, se lo comunicaremos a usted y a la Autoridad Nacional de Protección de Datos de Brasil dentro de los plazos legales.' },

    { t: 'h2', x: 'Transferencias internacionales' },
    { t: 'p', x: 'Los datos se almacenan en Brasil. Algunos proveedores, como Stripe, pueden tratar datos fuera del país para ejecutar el pago. En esos casos la transferencia se ampara en las garantías previstas en la LGPD.' },

    { t: 'h2', x: 'Menores de edad' },
    { t: 'p', x: 'Boat Net está destinada a mayores de 18 años y no recoge datos de niños ni adolescentes de forma intencionada. Identificada una cuenta en esa situación, será cerrada y los datos eliminados.' },

    { t: 'h2', x: 'Cambios en esta política' },
    { t: 'p', x: 'Podemos actualizar esta política. Los cambios relevantes se comunicarán en la aplicación o por correo electrónico con al menos 15 días de antelación, y se modificará la fecha de actualización en la parte superior de esta página.' },

    { t: 'h2', x: 'Contacto' },
    { t: 'p', x: `Dudas, solicitudes o reclamaciones sobre privacidad: <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>.` },
    { t: 'p', x: 'También puede presentar una reclamación ante la Autoridad Nacional de Protección de Datos de Brasil (ANPD).' }
  ]
}

const terminos: LegalDoc = {
  slug: 'termos',
  title: 'Términos de Uso',
  intro:
    'Al usar la aplicación o el sitio de Boat Net, usted acepta estos Términos. Explican qué hace la plataforma, de qué responde cada parte y cómo funcionan los pedidos, los pagos y las cancelaciones.',
  seoTitle: 'Términos de Uso | Boat Net',
  seoDescription: 'Condiciones de uso de Boat Net: intermediación, pedidos, pagos, cancelación y responsabilidades.',
  blocks: [
    { t: 'h2', x: '1. Qué es Boat Net' },
    { t: 'p', x: `Boat Net es una <strong>plataforma de intermediación</strong> operada por ${COMPANY_NAME}. Conectamos a personas interesadas en embarcaciones, paseos, servicios náuticos y amarres de marina con socios que ofrecen esos productos y servicios.` },
    { t: 'note', x: 'Boat Net no es propietaria de las embarcaciones, no opera paseos y no ejecuta servicios náuticos. Quien presta el servicio es el socio. Boat Net ofrece el entorno digital, el proceso de verificación, el medio de pago y el soporte.' },

    { t: 'h2', x: '2. Quién puede usarla' },
    { t: 'p', x: 'Es necesario tener 18 años o más y capacidad civil plena. Los socios necesitan registro empresarial activo o licencia profesional compatible con la actividad ofrecida, además de las licencias exigidas por la legislación náutica brasileña.' },

    { t: 'h2', x: '3. Su cuenta' },
    { t: 'p', x: 'Usted es responsable de mantener sus credenciales seguras y de toda la actividad realizada en su cuenta. Facilite datos veraces y manténgalos actualizados.' },
    { t: 'p', x: 'Podemos suspender o cerrar cuentas con información falsa, indicios de uso fraudulento o incumplimiento de estos Términos.' },

    { t: 'h2', x: '4. Socios verificados' },
    { t: 'p', x: 'El sello de socio verificado indica que hemos analizado los documentos presentados por el socio y que estaban en regla en el momento del análisis.' },
    { t: 'note', x: 'La verificación confirma identidad y regularidad documental. No es garantía de calidad, disponibilidad ni adecuación del servicio a sus expectativas.' },

    { t: 'h2', x: '5. Cómo funciona un pedido' },
    { t: 'ol', x: [
      'Usted elige una oferta y envía un pedido.',
      'El socio lo acepta o lo rechaza.',
      'Aceptado el pedido, se procesa el pago.',
      'El servicio se presta conforme a las condiciones indicadas en la oferta.',
      'Prestado el servicio, el pedido se cierra.'
    ] },
    { t: 'p', x: 'Las condiciones específicas de cada oferta — fecha, hora, duración, qué incluye, número de personas, punto de encuentro y reglas de cancelación — las define el socio y se muestran antes de su confirmación.' },

    { t: 'h2', x: '6. Pagos' },
    { t: 'p', x: 'Los pagos son procesados por <strong>Stripe</strong>. Boat Net no almacena datos completos de tarjeta.' },
    { t: 'p', x: 'Al confirmar un pedido, usted autoriza el cobro del importe total mostrado. En determinados flujos, el importe se autoriza al realizar el pedido y se captura solo cuando el socio confirma la prestación.' },
    { t: 'p', x: 'Los medios de pago aceptados se indican en la aplicación y pueden variar según el tipo de servicio.' },

    { t: 'h2', x: '7. Remuneración de Boat Net' },
    { t: 'p', x: 'Boat Net cobra una <strong>tarifa de intermediación</strong> sobre las transacciones realizadas en la plataforma. El porcentaje varía según el tipo de servicio, la categoría de la oferta y las condiciones acordadas con cada socio.' },
    { t: 'note', x: 'El importe exacto que usted paga se muestra siempre desglosado antes de confirmar el pedido. Nunca se le cobra un importe que no haya visto y confirmado previamente.' },
    { t: 'p', x: 'Para los socios, las condiciones comerciales aplicables — porcentajes, plazos de transferencia y eventuales tarifas fijas — constan en el contrato de colaboración firmado con Boat Net.' },

    { t: 'h2', x: '8. Cancelación y reembolso' },
    { t: 'p', x: 'Las reglas de cancelación de cada oferta las define el socio y se informan antes de la contratación. Léalas antes de confirmar.' },
    { t: 'h3', x: 'Derecho de desistimiento' },
    { t: 'p', x: 'Conforme al artículo 49 del Código de Defensa del Consumidor de Brasil, puede desistir de la contratación en un plazo de 7 días corridos desde la compra, siempre que el servicio aún no se haya prestado.' },
    { t: 'h3', x: 'Reembolsos' },
    { t: 'p', x: 'Los reembolsos aprobados se procesan por el mismo medio de pago utilizado. El plazo de abono depende del emisor de la tarjeta y escapa al control de Boat Net.' },
    { t: 'h3', x: 'No presentación' },
    { t: 'p', x: 'En caso de no presentación de cualquiera de las partes en la hora y el lugar acordados, se aplican las condiciones indicadas en la oferta en el momento de la contratación.' },
    { t: 'h3', x: 'Cancelación por el socio' },
    { t: 'p', x: 'Si el socio cancela un servicio ya pagado, usted tiene derecho al reembolso íntegro del importe abonado, sin perjuicio de otros derechos previstos en la ley.' },

    { t: 'h2', x: '9. Disputas' },
    { t: 'p', x: 'Si algo no ocurre según lo contratado, abra una conversación de soporte desde el propio pedido en la aplicación. Boat Net actuará como mediadora entre usted y el socio, con acceso al historial.' },
    { t: 'p', x: 'La mediación de Boat Net no excluye su derecho a acudir a los organismos de defensa del consumidor o a los tribunales.' },

    { t: 'h2', x: '10. Responsabilidades' },
    { t: 'h3', x: 'De Boat Net' },
    { t: 'ul', x: [
      'Mantener la plataforma disponible y funcional.',
      'Procesar los pagos con seguridad.',
      'Verificar la documentación presentada por los socios.',
      'Ofrecer soporte y mediar disputas.',
      'Tratar sus datos conforme a la Política de Privacidad.'
    ] },
    { t: 'h3', x: 'Del socio' },
    { t: 'ul', x: [
      'Prestar el servicio conforme a lo anunciado.',
      'Mantener al día la documentación, licencias y seguros exigidos por la legislación náutica.',
      'Garantizar condiciones adecuadas de seguridad y conservación de embarcaciones y equipos.',
      'Cumplir las normas de la autoridad marítima.',
      'Facilitar información veraz en los anuncios.'
    ] },
    { t: 'h3', x: 'Suya' },
    { t: 'ul', x: [
      'Facilitar información veraz.',
      'Presentarse en la hora y el lugar acordados.',
      'Seguir las instrucciones de seguridad del socio y de la tripulación.',
      'Usar la plataforma de buena fe y conforme a la ley.'
    ] },
    { t: 'p', x: 'Boat Net no responde por daños derivados de la prestación del servicio por el socio, salvo en los supuestos de responsabilidad previstos en la ley, en especial el Código de Defensa del Consumidor, y sin perjuicio de la mediación de disputas.' },

    { t: 'h2', x: '11. Contenido publicado' },
    { t: 'p', x: 'Los socios son responsables del contenido de sus anuncios. Al publicar, el socio declara poseer los derechos sobre las imágenes e informaciones y autoriza a Boat Net a exhibirlas en la plataforma y en material de divulgación de la propia plataforma.' },
    { t: 'p', x: 'Podemos retirar, sin aviso previo, contenido ilegal, engañoso, ofensivo, que vulnere derechos de terceros o incumpla estos Términos.' },

    { t: 'h2', x: '12. Uso indebido' },
    { t: 'p', x: 'Está prohibido usar la plataforma para: eludir el proceso de pago, contratar fuera de la plataforma servicios descubiertos a través de ella, publicar información falsa, discriminar, acosar a otros usuarios, extraer datos de forma automatizada o intentar comprometer la seguridad del sistema.' },

    { t: 'h2', x: '13. Soporte' },
    { t: 'p', x: 'El soporte de Boat Net se presta <strong>dentro de la aplicación</strong>, en nuestro propio chat, que conserva el contexto y el historial de su recorrido. Consulte la página de <a href="./suporte">Soporte</a>.' },

    { t: 'h2', x: '14. Cierre de la cuenta' },
    { t: 'p', x: 'Puede cerrar su cuenta en cualquier momento desde la aplicación. Los pedidos en curso deben concluirse o cancelarse antes. Consulte <a href="./excluir-conta">Eliminar mi cuenta</a>.' },
    { t: 'p', x: 'Podemos cerrar cuentas que incumplan estos Términos, con aviso previo siempre que sea posible.' },

    { t: 'h2', x: '15. Disponibilidad' },
    { t: 'p', x: 'Trabajamos para mantener la plataforma disponible, pero puede quedar inoperativa por mantenimiento, fallos técnicos o sucesos ajenos a nuestro control. No garantizamos disponibilidad ininterrumpida.' },

    { t: 'h2', x: '16. Modificaciones de estos Términos' },
    { t: 'p', x: 'Podemos modificar estos Términos. Los cambios relevantes se comunicarán con al menos 15 días de antelación en la aplicación o por correo electrónico. El uso continuado tras ese plazo implica aceptación de la nueva versión.' },

    { t: 'h2', x: '17. Ley aplicable y jurisdicción' },
    { t: 'p', x: 'Estos Términos se rigen por la ley brasileña. Se elige el foro de la comarca de São Paulo/SP para dirimir controversias, sin perjuicio del derecho del consumidor a demandar en su propio domicilio.' },

    { t: 'h2', x: '18. Contacto' },
    { t: 'p', x: `<a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>` }
  ]
}

const soporte: LegalDoc = {
  slug: 'suporte',
  title: 'Soporte',
  intro: 'El soporte de Boat Net se presta dentro de la aplicación, donde disponemos del historial de su pedido y de su cuenta. Así la atención es más rápida y precisa.',
  seoTitle: 'Soporte | Boat Net',
  seoDescription: 'Cómo contactar con Boat Net: soporte en la aplicación, correo de contacto y respuestas a las dudas más frecuentes.',
  blocks: [
    { t: 'h2', x: 'En la aplicación' },
    { t: 'p', x: '<strong>Soporte general:</strong> Perfil → Soporte → Nueva conversación.' },
    { t: 'p', x: '<strong>Sobre un pedido concreto:</strong> abra el pedido y pulse Soporte. La conversación llega ya vinculada al pedido, con todo el contexto.' },

    { t: 'h2', x: 'Por correo electrónico' },
    { t: 'p', x: `Si no puede acceder a la aplicación, escriba a <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. Respondemos en un plazo de 2 días hábiles.` },

    { t: 'h2', x: 'Privacidad y datos personales' },
    { t: 'p', x: `Las solicitudes sobre sus datos — acceso, corrección, eliminación, portabilidad — deben enviarse a <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. Respondemos en un plazo de 15 días, conforme a la ley brasileña de protección de datos.` },

    { t: 'h2', x: 'Colaboraciones' },
    { t: 'p', x: 'Si gestiona una marina, opera paseos, vende embarcaciones o presta servicios náuticos, use el formulario de colaboración de la página de inicio. El formulario del sitio es exclusivo para nuevas colaboraciones — no es canal de atención al cliente.' },

    { t: 'h2', x: 'Preguntas frecuentes' },
    { t: 'h3', x: 'No consigo entrar en mi cuenta.' },
    { t: 'p', x: 'Use «Olvidé mi contraseña» en la pantalla de inicio de sesión. Si el correo no llega en unos minutos, revise la carpeta de spam. Si persiste, escriba a la dirección indicada arriba con su correo registrado.' },
    { t: 'h3', x: 'Mi pago no fue aprobado.' },
    { t: 'p', x: 'Compruebe los datos de la tarjeta, el límite disponible y si el banco bloqueó la transacción por seguridad. Si continúa el problema, contáctenos por el chat de la aplicación.' },
    { t: 'h3', x: 'Quiero cancelar un pedido.' },
    { t: 'p', x: 'Abra el pedido en la aplicación y elija cancelar. Las condiciones dependen de la política indicada en la oferta en el momento de la contratación.' },
    { t: 'h3', x: 'El servicio no fue como se anunciaba.' },
    { t: 'p', x: 'Abra una conversación de soporte desde el propio pedido. Mediaremos con el socio, con acceso al historial.' },
    { t: 'h3', x: 'No he recibido mi reembolso.' },
    { t: 'p', x: 'Los reembolsos aprobados vuelven por el mismo medio de pago. El plazo depende del emisor de la tarjeta y suele ser de 5 a 30 días. Pasado ese plazo, contáctenos.' },
    { t: 'h3', x: 'Quiero eliminar mi cuenta.' },
    { t: 'p', x: 'Consulte <a href="./excluir-conta">Eliminar mi cuenta</a>.' },

    { t: 'h2', x: 'Dirección' },
    { t: 'p', x: `${COMPANY_NAME}<br>${COMPANY_ADDRESS}<br>Brasil` }
  ]
}

const eliminarCuenta: LegalDoc = {
  slug: 'excluir-conta',
  title: 'Eliminar mi cuenta',
  intro: 'Puede eliminar su cuenta de Boat Net en cualquier momento, directamente en la aplicación, sin necesidad de contactarnos.',
  seoTitle: 'Cómo eliminar su cuenta | Boat Net',
  seoDescription: 'Paso a paso para eliminar su cuenta Boat Net, qué se borra, qué obliga la ley a conservar y durante cuánto tiempo.',
  blocks: [
    { t: 'h2', x: 'En la aplicación' },
    { t: 'ol', x: [
      'Abra la aplicación Boat Net.',
      'Pulse <strong>Perfil</strong>.',
      'Pulse <strong>Configuración</strong>.',
      'Pulse <strong>Eliminar cuenta</strong>.',
      'Confirme la eliminación.'
    ] },
    { t: 'p', x: 'La solicitud se registra de inmediato y se procesa en un plazo máximo de 30 días.' },

    { t: 'h2', x: 'Si ya no tiene acceso a la aplicación' },
    { t: 'p', x: `Escriba a <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a> desde el correo registrado solicitando la eliminación de la cuenta.` },
    { t: 'p', x: 'Podemos solicitar información adicional para confirmar su identidad antes de continuar. Es una protección frente a solicitudes de eliminación hechas por terceros. Respondemos en un plazo de 15 días.' },

    { t: 'h2', x: 'Qué se borra' },
    { t: 'ul', x: [
      'Datos de registro: nombre, correo electrónico, teléfono y ciudad.',
      'Foto de perfil.',
      'Preferencias y ajustes.',
      'Lista de favoritos.',
      'Documentos de verificación.',
      'Historial de conversaciones de soporte.',
      'Anuncios publicados, si es socio.'
    ] },

    { t: 'h2', x: 'Qué debemos conservar, y por qué' },
    { t: 'p', x: 'Algunos datos no pueden eliminarse de inmediato porque la ley obliga a conservarlos:' },
    { t: 'table', head: ['Dato', 'Plazo', 'Fundamento'], rows: [
      ['Registros de transacciones y facturas', '5 años', 'Legislación fiscal y Código de Defensa del Consumidor'],
      ['Registros de acceso a la aplicación', '6 meses', 'Marco Civil de Internet de Brasil (Ley 12.965/2014)'],
      ['Datos de una disputa en curso', 'Hasta su resolución', 'Ejercicio regular de derechos en un proceso']
    ] },
    { t: 'p', x: 'Estos datos quedan en almacenamiento restringido, se usan exclusivamente para cumplir la obligación legal y se eliminan al vencer el plazo.' },

    { t: 'h2', x: 'Antes de eliminar' },
    { t: 'ul', x: [
      '<strong>Los pedidos en curso</strong> deben concluirse o cancelarse antes.',
      '<strong>Los reembolsos pendientes</strong> deben finalizarse antes, o podría tener dificultades para recibirlos.',
      '<strong>El saldo en la cartera</strong>, si lo hay, debe retirarse antes.',
      '<strong>La eliminación es definitiva.</strong> La cuenta no puede recuperarse después. Para volver, será necesario crear una cuenta nueva.'
    ] },

    { t: 'h2', x: '¿Solo quiere dejar de recibir notificaciones?' },
    { t: 'p', x: 'No es necesario eliminar la cuenta. En Perfil → Notificaciones puede desactivar cada tipo de aviso por separado.' },

    { t: 'h2', x: 'Dudas' },
    { t: 'p', x: `<a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>` }
  ]
}

export const es: LegalBundle = {
  chrome: {
    heading: 'Legal',
    items: {
      privacidade: 'Política de Privacidad',
      termos: 'Términos de Uso',
      suporte: 'Soporte',
      'excluir-conta': 'Eliminar mi cuenta',
      parceiros: 'Términos para Socios'
    },
    back: 'Volver al inicio',
    updatedLabel: 'Última actualización',
    updatedDate: '2 de agosto de 2026',
    prevailNotice:
      'Boat Net opera en Brasil. Esta es una traducción facilitada por conveniencia; en caso de discrepancia, prevalece la versión en portugués.',
    rights: 'Todos los derechos reservados.'
  },
  docs: { privacidade: privacidad, termos: terminos, suporte: soporte, 'excluir-conta': eliminarCuenta, parceiros: pt.docs.parceiros }
}
