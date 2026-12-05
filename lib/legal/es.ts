import type { LegalBundle, LegalDoc } from './types'
import { COMPANY_ADDRESS, COMPANY_CNPJ, COMPANY_NAME, LEGAL_EMAIL } from './types'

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
    { t: 'p', x: `<strong>Registro de la empresa:</strong> CNPJ ${COMPANY_CNPJ}. <strong>Canal de privacidad (encargado):</strong> <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>, con el asunto “Privacidad”. Como agente de tratamiento de pequeño tamaño (Resolución ANPD 2/2022), mantenemos este canal para atender a los titulares.` },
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
    { t: 'ul', x: [`CPF (identificación fiscal brasileña), en el pago, para identificar al pagador y prevenir fraudes.`, `Denuncias y bloqueos que registras.`] },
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
  title: `Términos de Uso`,
  intro: `Al usar la aplicación o el sitio de Boat Net, aceptas estos Términos. Explican qué hace la plataforma, cómo funcionan las solicitudes, los pagos y las cancelaciones, y qué corresponde a cada parte.`,
  seoTitle: `Términos de Uso | Boat Net`,
  seoDescription: `Términos de uso de Boat Net: intermediación, solicitudes, pago, comisión, cancelación, compraventa de embarcaciones y responsabilidades.`,
  blocks: [
    { t: 'h2', x: `1. Quiénes somos` },
    { t: 'p', x: `Boat Net es operada por ${COMPANY_NAME}, CNPJ ${COMPANY_CNPJ}, con sede en ${COMPANY_ADDRESS}, Brasil. Al crear una cuenta o usar la aplicación y este sitio, declaras que leíste y aceptas estos Términos y la <a href="./privacidade">Política de Privacidad</a>.` },
    { t: 'h2', x: `2. Qué es Boat Net` },
    { t: 'p', x: `Boat Net es una <strong>plataforma de intermediación</strong> que conecta a personas con socios del mercado náutico: marinas, empresas de paseos, arrendadores de embarcaciones, prestadores de servicios náuticos y vendedores de embarcaciones. Las categorías son: alquiler de embarcaciones, paseos y turismo, servicios náuticos, amarres en marinas y compraventa.` },
    { t: 'note', x: `Boat Net no es propietaria de las embarcaciones, no presta los servicios anunciados y no es parte del contrato de compraventa de embarcaciones. Cada servicio lo ejecuta el socio identificado en el anuncio y en el pedido.` },
    { t: 'h2', x: `3. Quién puede usarla` },
    { t: 'ul', x: [
      `Personas de 18 años o más con plena capacidad civil.`,
      `Los socios que reciben pagos por la aplicación necesitan un registro empresarial brasileño activo (CNPJ o MEI), enviar los documentos solicitados en la verificación y aceptar los <a href="./parceiros">Términos para Socios</a>.`
    ] },
    { t: 'h2', x: `4. Tu cuenta` },
    { t: 'p', x: `Eres responsable de los datos que informas y de la seguridad de tu acceso. Avísanos por Soporte si sospechas de un uso indebido. Podemos suspender o cerrar cuentas con información falsa, fraude o incumplimiento de estos Términos.` },
    { t: 'h2', x: `5. Cómo funciona un pedido (alquiler, paseo, servicio y amarre)` },
    { t: 'ol', x: [
      `Eliges la oferta, el día y la hora de inicio. Todos los horarios son de <strong>Brasilia</strong>.`,
      `El pedido queda <strong>“Esperando al socio”</strong>. El socio puede aceptarlo o rechazarlo (por ejemplo, por falta de disponibilidad o mal tiempo). Si lo rechaza, no se cobra nada.`,
      `Una vez aceptado, verás el botón <strong>Pagar</strong>. Antes de pagar, la aplicación muestra un resumen: servicio, socio, fecha, importe total y política de cancelación.`,
      `El pago se cobra <strong>en el momento</strong> y el pedido pasa a <strong>“Confirmado”</strong>.`,
      `Después del servicio, el socio marca el pedido como <strong>“Concluido”</strong>.`
    ] },
    { t: 'p', x: `Los elementos no incluidos en el precio del pedido (por ejemplo, patrón, combustible extra o consumo a bordo) se indican en el anuncio o en el pedido y se acuerdan directamente con el socio en el chat del pedido. Si un pedido no se paga antes de la fecha del servicio, caduca y no se cobra nada.` },
    { t: 'h2', x: `6. Precio y pago` },
    { t: 'ul', x: [
      `El precio lo define el socio y lo calcula nuestro servidor. <strong>El importe que ves antes de pagar es el importe que se cobra.</strong>`,
      `<strong>No pagas ninguna tarifa de servicio a Boat Net.</strong>`,
      `Los pagos los procesa <strong>Stripe</strong>, institución de pago. Boat Net no almacena el número de tu tarjeta. El cargo aparece en tu extracto como <strong>BOAT NET</strong>.`,
      `Por ahora, los pagos en la aplicación se hacen con tarjeta de crédito.`
    ] },
    { t: 'h2', x: `7. Remuneración de Boat Net` },
    { t: 'p', x: `Boat Net es remunerada por los socios: <strong>10%</strong> del valor de los pedidos de alquiler, paseo, turismo, servicios y amarres; y <strong>1%</strong> del precio de venta en las compraventas cerradas a partir de un contacto hecho en la plataforma, pagado por el vendedor fuera de la aplicación. Clientes y compradores no pagan comisión.` },
    { t: 'h2', x: `8. Cancelación y reembolso` },
    { t: 'h3', x: `Cancelación por el cliente después del pago` },
    { t: 'table', head: [`Cuándo cancelas`, `Reembolso`], rows: [
      [`Hasta 7 días después del pago, siempre que el servicio aún no se haya realizado (derecho de desistimiento, art. 49 del Código de Defensa del Consumidor de Brasil)`, `<strong>100%</strong>`],
      [`Con 7 días o más de antelación a la fecha del servicio`, `<strong>100%</strong>`],
      [`Entre 7 días y 48 horas antes`, `<strong>50%</strong>`],
      [`Con menos de 48 horas, o no presentación`, `<strong>Sin reembolso</strong>`]
    ] },
    { t: 'p', x: `<strong>Cancelación por el socio, por mal tiempo, por orden de la Marina de Brasil o por Boat Net:</strong> reembolso del 100%.` },
    { t: 'ul', x: [
      `Antes del pago, puedes cancelar la solicitud en cualquier momento sin coste.`,
      `La aplicación muestra cuánto recibirás antes de que confirmes la cancelación.`,
      `El reembolso se hace automáticamente en la misma tarjeta usada en el pago. El plazo para que aparezca en tu extracto depende de tu banco.`
    ] },
    { t: 'h2', x: `9. Compraventa de embarcaciones` },
    { t: 'p', x: `En los anuncios de venta envías una <strong>solicitud de compra</strong>. No hay pago en la aplicación. La negociación, la visita, la inspección, la documentación (como el registro en la Capitanía de Puertos) y el pago se realizan directamente entre comprador y vendedor.` },
    { t: 'note', x: `Boat Net no garantiza el estado, la documentación ni la propiedad de la embarcación. Recomendamos una inspección profesional y verificar los documentos antes de cualquier pago.` },
    { t: 'h2', x: `10. Socios verificados` },
    { t: 'p', x: `El sello de verificado indica que analizamos los documentos del socio y que estaban en regla en el momento del análisis. No es garantía de calidad ni de que el servicio cumpla tus expectativas.` },
    { t: 'h2', x: `11. Seguridad y responsabilidades` },
    { t: 'h3', x: `Del socio` },
    { t: 'ul', x: [
      `Ejecutar el servicio tal como se anunció.`,
      `Mantener la embarcación y su documentación al día, patrón habilitado, equipos de seguridad y seguro cuando se exija.`,
      `Cumplir las normas de la Autoridad Marítima.`
    ] },
    { t: 'h3', x: `Tuyas` },
    { t: 'ul', x: [
      `Seguir las indicaciones de seguridad del socio y de la tripulación, respetar la capacidad máxima y usar chaleco cuando se indique.`,
      `Presentarte a la hora y en el lugar acordados y usar la plataforma de buena fe.`
    ] },
    { t: 'h3', x: `De Boat Net` },
    { t: 'p', x: `Verificar los documentos de los socios antes de liberar pagos, ofrecer pago protegido, soporte y mediación en la aplicación, y responder dentro de los límites del Código de Defensa del Consumidor de Brasil.` },
    { t: 'h2', x: `12. Contenido, denuncias y bloqueo` },
    { t: 'p', x: `Quien publica anuncios, fotos y mensajes es responsable de ese contenido. El contenido falso, ilegal, ofensivo o engañoso puede eliminarse y la cuenta suspenderse. Puedes <strong>denunciar</strong> anuncios y mensajes y <strong>bloquear</strong> usuarios directamente en la aplicación; analizamos las denuncias y tomamos medidas.` },
    { t: 'h2', x: `13. Lo que no está permitido` },
    { t: 'p', x: `Usar la aplicación para fraude; publicar información falsa; acordar el pago por fuera de la plataforma en pedidos iniciados en la aplicación; acosar u ofender a otras personas; extraer datos de forma automatizada; infringir la ley o derechos de terceros.` },
    { t: 'h2', x: `14. Soporte y reclamaciones` },
    { t: 'p', x: `La atención se realiza en el <strong>chat de Soporte</strong> de la aplicación (Perfil → Soporte) y por correo en <a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>. Respondemos en un plazo de 5 días. Consulta la página de <a href="./suporte">Soporte</a>.` },
    { t: 'h2', x: `15. Cerrar tu cuenta` },
    { t: 'p', x: `Puedes solicitar la eliminación de la cuenta en cualquier momento en <strong>Perfil → Privacidad → Solicitar eliminación de la cuenta</strong> (“Solicitar exclusão da conta”), después de concluir o cancelar los pedidos en curso. Consulta <a href="./excluir-conta">Eliminar mi cuenta</a>.` },
    { t: 'h2', x: `16. Disponibilidad` },
    { t: 'p', x: `Trabajamos para mantener la plataforma disponible, pero puede no estarlo por mantenimiento, fallos técnicos o hechos ajenos a nuestro control.` },
    { t: 'h2', x: `17. Cambios` },
    { t: 'p', x: `Podemos actualizar estos Términos. Los cambios relevantes se avisarán en la aplicación con al menos 15 días de antelación.` },
    { t: 'h2', x: `18. Ley y jurisdicción` },
    { t: 'p', x: `Se aplica la ley brasileña. Se eligen los tribunales de São Paulo/SP, sin perjuicio del derecho del consumidor a demandar en su domicilio.` },
    { t: 'h2', x: `19. Contacto` },
    { t: 'p', x: `${COMPANY_NAME} · CNPJ ${COMPANY_CNPJ}<br>${COMPANY_ADDRESS}<br><a href="mailto:${LEGAL_EMAIL}">${LEGAL_EMAIL}</a>` }
  ]
}

const partnerTerms: LegalDoc = {
  slug: 'parceiros',
  title: `Términos para Socios`,
  intro: `Condiciones para marinas, operadores de paseos, arrendadores, prestadores de servicios náuticos y vendedores que ofrecen sus servicios en Boat Net. La aceptación se hace en la aplicación, al registrarse como socio.`,
  seoTitle: `Términos para Socios | Boat Net`,
  seoDescription: `Reglas para socios de Boat Net: requisitos, anuncios, comisión del 10% y 1%, pagos, cancelaciones, facturas y responsabilidades.`,
  blocks: [
    { t: 'h2', x: `1. Partes y objeto` },
    { t: 'p', x: `Estos Términos se celebran entre ${COMPANY_NAME}, CNPJ ${COMPANY_CNPJ} (“Boat Net”) y el socio identificado en el registro (“Socio”). El objeto es la <strong>intermediación remunerada</strong>: Boat Net promociona las ofertas del Socio, recibe pedidos y pagos de clientes y transfiere los importes al Socio. El Socio ejecuta el servicio y responde por él. Estos Términos complementan los <a href="./termos">Términos de Uso</a>.` },
    { t: 'h2', x: `2. Requisitos del Socio` },
    { t: 'ul', x: [
      `CNPJ o MEI activo, con actividad compatible.`,
      `Embarcaciones inscritas en la Capitanía de Puertos, documentación al día, patrón habilitado, equipos de seguridad y seguro cuando se exija.`,
      `Registro en Cadastur (Ministerio de Turismo de Brasil) cuando la actividad lo exija (paseos y turismo).`,
      `Cuenta bancaria o clave Pix a nombre del propio Socio para recibir los pagos.`,
      `Mantener todo lo anterior vigente durante la asociación e informar a Boat Net de cualquier cambio.`
    ] },
    { t: 'h2', x: `3. Anuncios, precios y disponibilidad` },
    { t: 'ul', x: [
      `El Socio define precios, condiciones e información del anuncio y garantiza que son verdaderos. Los elementos no incluidos en el precio deben estar descritos.`,
      `El Socio debe aceptar o rechazar cada solicitud con rapidez y rechazarla cuando no tenga disponibilidad.`,
      `Boat Net puede revisar, pausar o eliminar anuncios y suspender cuentas en caso de información falsa, denuncia procedente, reclamaciones reiteradas o incumplimiento de estos Términos.`
    ] },
    { t: 'h2', x: `4. Comisión` },
    { t: 'ul', x: [
      `<strong>10%</strong> sobre el valor de cada pedido de alquiler, paseo, turismo, servicio o amarre pagado en la aplicación. La tarifa del medio de pago está incluida en ese 10%.`,
      `<strong>1%</strong> sobre el precio de venta de una embarcación vendida a un comprador presentado por Boat Net, pagado por el vendedor fuera de la aplicación (Pix o boleto, contra factura de Boat Net) en un plazo de 5 días hábiles tras la firma del contrato de compraventa. La comisión se debe aunque el negocio se cierre directamente entre las partes dentro de los 12 meses siguientes a la presentación del comprador por Boat Net (arts. 725 y 727 del Código Civil de Brasil). El Socio debe registrar en la aplicación “Negocio cerrado” o “No se cerró”.`
    ] },
    { t: 'h2', x: `5. Pagos al Socio` },
    { t: 'ul', x: [
      `El valor del pedido, menos la comisión, queda disponible <strong>7 días después</strong> de que el pedido se marque como Concluido, siempre que no haya reembolso ni disputa abiertos. Hasta entonces aparece en el panel como “Por recibir”.`,
      `El pago se realiza en un plazo de <strong>30 días</strong> tras la conclusión del servicio, por transferencia a la cuenta del Socio.`,
      `En una cancelación tardía por el cliente (reembolso del 50% o sin reembolso), el importe retenido se paga al Socio, menos la comisión, con las mismas reglas.`
    ] },
    { t: 'h2', x: `6. Cancelaciones por el Socio` },
    { t: 'ul', x: [
      `Si el Socio cancela un pedido pagado por motivos propios (falta de disponibilidad, problema en la embarcación, desistimiento), el cliente recibe el 100% y la tarifa del medio de pago de esa transacción podrá descontarse de pagos futuros.`,
      `La cancelación por mal tiempo o por orden de la Autoridad Marítima no genera descuento.`,
      `Las cancelaciones reiteradas pueden llevar a la suspensión de la cuenta.`
    ] },
    { t: 'h2', x: `7. Facturas e impuestos` },
    { t: 'p', x: `El Socio emite la factura del servicio al cliente por el valor total del pedido. Boat Net emite factura solo de su comisión. Cada parte responde por sus propios impuestos.` },
    { t: 'h2', x: `8. Responsabilidad y derecho de repetición` },
    { t: 'p', x: `El Socio responde por la ejecución del servicio, por la seguridad a bordo y por los daños que cause a clientes o terceros. Si Boat Net es condenada o tiene que indemnizar a alguien por una falla del Socio, el Socio reembolsará a Boat Net, que podrá descontar el importe de pagos futuros.` },
    { t: 'h2', x: `9. Conducta` },
    { t: 'p', x: `Está prohibido acordar el pago por fuera en pedidos iniciados en la aplicación, pedir datos de la tarjeta al cliente, publicar contenido falso o de terceros sin autorización, discriminar a clientes e incumplir normas de seguridad.` },
    { t: 'h2', x: `10. Datos personales` },
    { t: 'p', x: `El Socio usa los datos de los clientes (nombre, contacto y detalles del pedido) solo para ejecutar el pedido, no los comparte con terceros y no los usa para marketing sin el consentimiento del cliente.` },
    { t: 'h2', x: `11. Vigencia y terminación` },
    { t: 'p', x: `Plazo indefinido. Cualquiera de las partes puede terminar la asociación por la aplicación o por correo, manteniendo las obligaciones de los pedidos ya confirmados y las comisiones debidas.` },
    { t: 'h2', x: `12. Cambios y jurisdicción` },
    { t: 'p', x: `Boat Net puede actualizar estos Términos con 15 días de aviso. Se eligen los tribunales de São Paulo/SP.` },
    { t: 'h2', x: `13. Contacto` },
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
      'Abre la aplicación Boat Net.',
      'Toca <strong>Perfil</strong>.',
      'Toca <strong>Privacidad</strong>.',
      'Toca <strong>Solicitar eliminación de la cuenta</strong> (“Solicitar exclusão da conta”).',
      'Confirma la solicitud.'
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
      '<strong>Socios:</strong> los importes aún “Por recibir” se seguirán pagando según los Términos para Socios.',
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
    updatedDate: '5 de diciembre de 2026',
    prevailNotice:
      'Boat Net opera en Brasil. Esta es una traducción facilitada por conveniencia; en caso de discrepancia, prevalece la versión en portugués.',
    rights: 'Todos los derechos reservados.'
  },
  docs: { privacidade: privacidad, termos: terminos, suporte: soporte, 'excluir-conta': eliminarCuenta, parceiros: partnerTerms }
}
