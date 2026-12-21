/**
 * Página del taller mensual de escritura somática (/taller).
 * Taller mensual de escritura creativa y somática. Precio especial de la masterclass hasta el 25 ene 2027.
 */
/**
 * Precio y enlaces de pago (Stripe, pago único).
 * Hasta el lunes 25 de enero de 2027 (incluido, hora de Berlín) se muestra el precio especial de 45 €
 * con su enlace; desde el martes 26 la página cambia sola a 65 € y al otro enlace.
 * `?locale=es` hace que la página de pago de Stripe salga siempre en español.
 */
const finPrecioEspecial = new Date('2027-01-26T00:00:00+01:00')
export const precioEspecial = Date.now() < finPrecioEspecial.getTime()

const pago = precioEspecial
  ? {
      price: '45 € · precio especial hasta el lunes 25 de enero',
      priceNote: 'Pago único por el taller de enero. A partir de febrero, cada taller cuesta 65 €.',
      href: 'https://buy.stripe.com/00wdR89hH2Fz6cl1dW0ZW00?locale=es',
      faq: 'El precio normal es 65 € por taller. Hasta el lunes 25 de enero, el taller de enero cuesta 45 €, en un pago único. A partir de febrero, cada taller cuesta 65 €. Pagas cada taller por separado, sin suscripción.',
      closingTitle: 'Domingo 31 de enero · 17:00 Berlín · 45 €',
      closingText:
        'Precio especial de 45 € hasta el lunes 25 de enero, en un pago único. Dos horas en vivo y la grabación durante un mes.',
    }
  : {
      price: '65 € por taller',
      priceNote: 'Pago único por taller, sin suscripción.',
      href: 'https://buy.stripe.com/6oUdR8ctTdkd8ktf4M0ZW01?locale=es',
      faq: 'Cada taller cuesta 65 €, en un pago único. Pagas cada taller por separado, sin suscripción.',
      closingTitle: 'Domingo 31 de enero · 17:00 Berlín · 65 €',
      closingText:
        'Dos horas en vivo y la grabación durante un mes, en un pago único de 65 €.',
    }

export const somatica = {
  eyebrow: 'Taller de escritura somática · online',
  title: 'Escribir desde la cuerpa.',
  lead: 'Cada mes, una herramienta de escritura distinta, explorada a fondo desde la cuerpa.',
  facts: [
    'Primer taller: domingo 31 de enero de 2027',
    '17:00 hora de Berlín',
    'Último domingo del mes',
    '2 horas en vivo por Zoom',
    'Grabación disponible un mes',
  ],
  /** Horas de Latinoamérica, en una línea pequeña bajo los datos. */
  timesLatam:
    'Ciudad de México 10:00 · Bogotá y Lima 11:00 · Caracas, Puerto Rico y Santo Domingo 12:00 · Buenos Aires y Santiago 13:00',
  price: pago.price,
  priceNote: pago.priceNote,
  cta: 'Quiero reservar mi lugar',
  bookingHref: pago.href,

  invitation: {
    // Eslogan de Yak (21 dic).
    title: 'Tejiendo con hilos invisibles caminos mágicos',
    paragraphs: [
      'La intuición sabe antes que las palabras. Cuando escribimos desde la cuerpa, le damos espacio para hablar, y la escritura se vuelve una herramienta para contar las historias que viven dentro de nosotras: las que guardamos en silencio, las que aún no tienen nombre y las que esperan ser escuchadas.',
      'Cada mes nos reunimos para escucharla. Respiramos, nos enraizamos, meditamos y dejamos que la escritura aparezca como su eco. Con herramientas de grounding, meditación y respiración construimos la cuerpa como un lugar seguro, y desde ahí escribimos.',
      'Cada taller se dedica a una sola herramienta de escritura, distinta cada mes, y la exploramos a fondo: la practicamos, la probamos en la cuerpa y te la llevas para seguir usándola por tu cuenta.',
      'Es un espacio gentil para explorar. No necesitas experiencia previa ni tener nada claro. Solo llegar. Y como cada mes es una herramienta nueva, puedes entrar en cualquier momento.',
    ],
  },

  steps: [
    {
      title: 'Llegar a la cuerpa',
      text: 'Respiración, grounding y meditación para construir la cuerpa como lugar seguro.',
    },
    {
      title: 'La herramienta del mes',
      text: 'Conocemos la herramienta de escritura del mes y la exploramos a fondo con prompts guiados y escritura creativa.',
    },
    {
      title: 'Reflexionar y cerrar',
      text: 'Un momento para mirar lo escrito, compartir si quieres, y cerrar con suavidad.',
    },
  ],

  includes: [
    'Dos horas en vivo con ejercicios de respiración, meditación y grounding para la cuerpa',
    'Una herramienta de escritura distinta cada mes, explorada a fondo',
    'Un espacio seguro e íntimo para explorar a tu ritmo',
    'La grabación de la sesión, disponible durante un mes',
    'Herramientas para expandir tu práctica de escritura y reflexiones para seguir escribiendo desde la cuerpa durante el mes',
  ],
  disclaimer:
    'Este taller no es terapia ni la sustituye. Puedes pausar o saltarte cualquier ejercicio cuando lo necesites.',

  guide: {
    title: 'Yaknel Elorza',
    paragraphs: [
      'Soy escritora y poeta queer venezolana, con base en Berlín. Mi práctica artística se relaciona con el activismo de la vida cotidiana: creo en la escritura como un lugar para cultivar la creatividad y la autenticidad, en lo individual y en lo colectivo.',
      'Llevo más de quince años practicando y enseñando Ashtanga yoga, meditación y movimiento somático, con la respiración y la propia experiencia como maestras. En este taller uno esos dos caminos: la cuerpa como instrumento y la escritura como su eco.',
      'Soy autora de Bruma, una autoficción híbrida donde la poesía se encuentra con la fantasía. Mi texto más reciente, I don’t want to quote anyone but myself, apareció en Futuress (Basilea). He colaborado con Becoming Studio en prácticas de construcción poética de mundos (Porto Design Biennale ’21) y guío el taller semanal de escritura creativa en español en The Poetry Project Berlin.',
    ],
  },

  faq: [
    {
      q: '¿Qué es la escritura somática?',
      a: 'Es una práctica que escribe desde las sensaciones de la cuerpa y no solo desde la cabeza. A través de la respiración, el movimiento y la atención, la cuerpa se vuelve el instrumento y las palabras aparecen como su reflejo. A veces traen historias que no sabíamos que estaban ahí.',
    },
    {
      q: '¿Para quién es el taller?',
      a: 'Para escritoras, buscadoras y personas creativas. También para quien nunca ha escrito pero siente que tiene algo dentro esperando voz. Si quieres una relación más amable con tu escritura y con tu cuerpa, es para ti.',
    },
    {
      q: '¿Necesito experiencia previa?',
      a: 'No. No hace falta experiencia en escritura, meditación ni movimiento. Todo se guía paso a paso y cada quien va a su propio ritmo.',
    },
    {
      q: '¿Qué necesito para asistir?',
      a: 'Conexión a internet, un dispositivo con Zoom, cuaderno y bolígrafo (mejor a mano que en el teclado) y un rincón tranquilo donde puedas moverte un poco. Si quieres, ten cerca una manta, un cojín o algo caliente para tomar.',
    },
    {
      q: '¿Cuándo es y a qué hora?',
      a: 'El último domingo de cada mes a las 17:00, hora de Berlín. El primero es el domingo 31 de enero de 2027. En enero equivale a las 10:00 en Ciudad de México, 11:00 en Bogotá y Lima, 12:00 en Caracas, Puerto Rico y Santo Domingo, y 13:00 en Buenos Aires y Santiago. Si no puedes en vivo, tienes la grabación.',
    },
    {
      q: '¿Qué pasa si no puedo conectarme en vivo?',
      a: 'Todas las personas inscritas reciben la grabación, así que puedes hacer el taller en diferido cuando te venga bien. Estará disponible durante un mes.',
    },
    {
      q: '¿Tengo que leer lo que escribo?',
      a: 'Nunca. Compartir es siempre opcional. Lo que escribes es tuyo: puedes escuchar, escribir en silencio y quedarte con todo para ti.',
    },
    {
      q: '¿Es terapia?',
      a: 'No. Es un espacio creativo y de autoexploración. Puede mover cosas, por eso cuidamos el ritmo y siempre puedes pausar.',
    },
    {
      q: '¿Cuánto cuesta?',
      a: pago.faq,
    },
    {
      q: '¿Qué significa una herramienta distinta cada mes?',
      a: 'Cada taller se centra en una sola herramienta de escritura, y le dedicamos las dos horas enteras para conocerla bien y practicarla desde la cuerpa. Al mes siguiente llega una herramienta nueva, así que cada taller tiene sentido por sí mismo.',
    },
  ],

  closing: {
    eyebrow: 'Un taller íntimo de escritura somática',
    title: pago.closingTitle,
    text: pago.closingText,
    cta: 'Quiero entrar',
  },
} as const
