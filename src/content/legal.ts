/** Páginas /impressum, /privacy-policy y /cookie-policy. Si cambias de herramientas, actualiza estos textos. */
export interface LegalPage {
  title: string
  updated?: string
  intro: string
  sections: {
    heading: string
    text?: string
    list?: string[]
    link?: { label: string; to: string }
  }[]
}

const updated = 'Última actualización: 23 de diciembre de 2026'

const address = '12359 Berlín, Alemania'

export const impressum: LegalPage = {
  title: 'Impressum',
  intro: 'Información según el § 5 DDG (Alemania).',
  sections: [
    { heading: 'Responsable de esta web', text: `Yaknel Elorza\n${address}` },
    { heading: 'Contacto', link: { label: 'Escríbeme desde el formulario', to: '/contacto' } },
  ],
}

export const privacy: LegalPage = {
  title: 'Política de privacidad',
  updated,
  intro:
    'Aquí te cuento qué datos se recogen en esta web, para qué se usan y quién más interviene.',
  sections: [
    {
      heading: 'Responsable',
      text: `Yaknel Elorza, ${address}. Para cualquier cosa relacionada con tus datos, escríbeme desde la página de contacto.`,
    },
    {
      heading: 'Qué datos se recogen y para qué',
      list: [
        'Formulario de contacto: tu nombre, tu correo, el tema y tu mensaje, para poder responderte. El envío pasa por Formspree.',
        'Inscripción a la masterclass: tu nombre y tu correo, para confirmar tu lugar y enviarte los emails de la masterclass y del taller mensual. Los gestiona Kit.',
        'Newsletter «Sigo Aquí»: tu correo, para enviarte la newsletter. La suscripción se completa en Substack.',
        'Pagos: se hacen en la página de Stripe. Esta web no ve ni guarda los datos de tu tarjeta.',
        'Datos técnicos: al abrir la web, el servicio que la aloja (Vercel o GitHub Pages) recibe datos como tu dirección IP y el navegador que usas, necesarios para mostrarte la página.',
      ],
    },
    {
      heading: 'Base legal',
      text: 'Los emails de la masterclass y la newsletter se envían con tu consentimiento (art. 6.1.a del RGPD). Los mensajes y los pagos se tratan para responder a lo que me pides o prestarte el servicio que compras (art. 6.1.b). Los datos técnicos, por el interés legítimo de que la web funcione (art. 6.1.f).',
    },
    {
      heading: 'Quién más interviene',
      text: 'Formspree, Kit, Substack, Stripe, Vercel y GitHub tratan los datos según sus propias políticas de privacidad. Son empresas con sede en Estados Unidos, así que tus datos pueden tratarse fuera de la Unión Europea. La entrevista con Michael Stone carga sus imágenes desde Medium, que recibe tu dirección IP al abrir esa página.',
    },
    {
      heading: 'Cuánto tiempo se guardan',
      text: 'Tu correo se guarda mientras sigas en la lista: puedes darte de baja cuando quieras desde el enlace que hay al final de cada email. Los mensajes se guardan el tiempo necesario para atenderte, y los datos de los pagos, el tiempo que exige la ley.',
    },
    {
      heading: 'Tus derechos',
      text: 'Puedes pedir ver, corregir o borrar tus datos, limitar u oponerte a su uso, recibirlos en un formato que puedas llevarte y retirar tu consentimiento en cualquier momento. También puedes presentar una reclamación ante la autoridad de protección de datos de Berlín (Berliner Beauftragte für Datenschutz und Informationsfreiheit).',
    },
  ],
}

export const cookies: LegalPage = {
  title: 'Política de cookies',
  updated,
  intro:
    'Esta web no usa cookies de publicidad ni de analítica, y por eso no te muestra ningún aviso para aceptarlas.',
  sections: [
    {
      heading: 'Páginas de otros servicios',
      text: 'Cuando sales de esta web, por ejemplo para pagar en Stripe, suscribirte en Substack o ver un video en YouTube, entras en páginas que sí pueden usar sus propias cookies. Las regulan las políticas de cada servicio.',
    },
    {
      heading: 'Cómo borrar cookies',
      text: 'Puedes ver, bloquear o borrar las cookies desde los ajustes de tu navegador. Esta web seguirá funcionando igual.',
    },
  ],
}
