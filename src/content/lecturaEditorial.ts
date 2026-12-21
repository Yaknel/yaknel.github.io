const PAGO_450 = 'https://buy.stripe.com/4gM28qgK93JD8kt3m40ZW02?locale=es'

/**
 * Página del acompañamiento editorial 1:1 (/trabaja-conmigo/lectura-editorial).
 * Textos de tu página de venta "Del manuscrito al libro".
 */
export const lecturaEditorial = {
  eyebrow: 'Acompañamiento editorial 1:1',
  title: 'Del manuscrito al libro',
  lead: 'Una lectora atenta, una conversación honesta y notas concretas para que tu manuscrito diga lo que tú quieres decir.',
  facts: ['3 h de sesiones 1:1', 'Manuscrito anotado', 'Online por videollamada'],
  price: 'desde 350 €',
  cta: 'Empieza tu lectura editorial',
  // Enlace de pago de Stripe de la lectura completa (450 €).
  bookingHref: PAGO_450,

  forYou: {
    title: '¿Es para ti?',
    items: [
      'Escribes narrativa —novela, cuento, autoficción, narrativa poética— y tienes un borrador entre manos.',
      'Sientes que algo no termina de funcionar, pero no sabes qué ni por dónde empezar a reescribir.',
      'Quieres una mirada externa y cuidadosa antes de enviar tu texto a editoriales, agentes o convocatorias.',
    ],
  },

  steps: [
    {
      title: 'Sesión inicial · 60 min',
      text: 'Conversamos por videollamada sobre de qué trata tu texto, qué intención tienes como autora y dónde sientes que se atasca. Así leo tu manuscrito desde lo que tú quieres que sea.',
    },
    {
      title: 'Lectura y notas',
      text: 'Leo tu manuscrito completo y te lo devuelvo anotado, con notas de edición sobre la historia, cómo está escrita, los personajes y la estructura, más sugerencias concretas para reescribir. Armamos tu mundo.',
    },
    {
      title: 'Sesión de devolución · 120 min',
      text: 'Recorremos juntas las notas, resolvemos tus dudas y trazamos un plan de reescritura que puedas seguir por tu cuenta.',
    },
  ],

  includes: [
    '3 horas de conversación 1:1 por videollamada',
    'Tu manuscrito anotado página a página',
    'Notas de edición: historia, escritura y voz, personajes, estructura',
    'Sugerencias concretas y un plan de reescritura',
    'Una lectura que respeta tu voz y no intenta convertirla en otra',
  ],
  notThis:
    'No es corrección ortográfica ni de estilo línea a línea, ni reescribo tu texto. Es un acompañamiento de desarrollo: miramos el manuscrito entero para que sepas qué funciona, qué no y cómo seguir.',

  prices: [
    {
      kind: 'Lectura completa',
      amount: '450 €',
      text: 'Manuscritos de hasta 100 páginas. +150 € por cada 50 páginas adicionales.',
      href: PAGO_450,
    },
    {
      kind: 'Latinoamérica y Caribe',
      amount: '350 €',
      text: 'Tarifa para autoras que viven en Latinoamérica y el Caribe. Mismo servicio, mismas horas.',
      // Pendiente: enlace de pago de 350 €. Mientras tanto, lleva a contacto.
      href: '/contacto?asunto=editorial',
    },
  ],
  conditions: [
    'Una página son unas 250 palabras (1.800 caracteres con espacios). 100 páginas equivalen a unas 25.000 palabras.',
    'Entrega de notas: 3 semanas después de la sesión inicial.',
    'Plazas limitadas: acompaño 4 manuscritos al mes para dedicar a cada uno la atención que merece.',
  ],

  guide: {
    title: 'Quién lee tu manuscrito',
    paragraphs: [
      'Soy Yak, escritora y poeta venezolana caribeña. Autora de la novela Bruma (La Niña Azul). Coordino el taller semanal de escritura creativa en español en The Poetry Project Berlin y tengo un Diplomado en Escritura Creativa por FLACSO.',
      'Leo con el oído puesto en la voz de quien escribe, para que tu texto suene cada vez más a ti y llegue a ser plenamente tuyo.',
    ],
  },

  faq: [
    {
      q: '¿En qué idioma?',
      a: 'Manuscritos en español. Las sesiones son por videollamada.',
    },
    {
      q: '¿Y si mi texto es más largo?',
      a: 'Escríbeme con la extensión y te paso un presupuesto: cada 50 páginas extra suman 150 €.',
    },
    {
      q: '¿Tiene que estar terminado?',
      a: 'No. Puede ser un primer borrador completo o una parte avanzada; lo hablamos en la sesión inicial.',
    },
    { q: '¿Cómo se paga?', a: 'En un solo pago al reservar tu lectura.' },
  ],

  closing: {
    title: 'Tu texto merece una lectura entera.',
    text: 'Tres horas de conversación, tu manuscrito anotado y un plan para seguir escribiendo.',
  },
} as const
