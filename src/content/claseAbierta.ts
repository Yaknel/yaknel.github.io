/**
 * Textos de la landing de la masterclass gratuita (/clase-abierta).
 * Edita aquí; la página solo lee estos datos.
 */
import type { Photo } from './photos'

const img = (file: string, alt: string, position?: string): Photo => ({
  src: `/images/${file}`,
  alt,
  position,
})

export const claseAbierta = {
  seo: {
    title: 'Masterclass gratuita: Escribir desde la cuerpa',
    description: 'Una hora gratuita en vivo para escribir desde la sensación. Viernes 15 de enero.',
    image: '/images/masterclass-banner.png',
  },

  /**
   * Formulario de Kit "Masterclass gratuita: Escribir desde la cuerpa".
   * Pega aquí el número del formulario (sale en el código de inserción de Kit:
   * app.kit.com/forms/NÚMERO/subscriptions). Vacío = el formulario se ve, pero no envía.
   */
  kitFormId: '10333357',

  kicker: 'Masterclass gratuita · En vivo',
  facts: ['Viernes 15 de enero de 2027', '19:00 hora de Berlín', '60 minutos', 'En vivo por YouTube', 'Grabación 48 horas'],
  price: 'Gratis',
  title: 'Escribir desde la cuerpa.',
  lead: 'Una hora para dejar que la sensación llegue antes que la idea.',
  when: 'Viernes 15 de enero de 2027 · en vivo por YouTube',
  times:
    '19:00 Berlín · 12:00 México · 13:00 Bogotá y Lima · 14:00 Caracas, San Juan y Santo Domingo · 15:00 Buenos Aires y Santiago',

  form: {
    button: 'Reserva tu lugar',
    note: 'Te llegará un email para confirmar tu lugar. Revisa también spam o promociones.',
    recording:
      'Si no puedes venir en directo, apúntate igual: la grabación estará disponible 48 horas.',
    success:
      '¡Ya casi estás dentro! Revisa tu correo y pulsa "Confirmar mi lugar" para recibir el enlace de la sesión. Si no lo ves, mira en spam o promociones.',
    error: 'No se pudo enviar. Inténtalo de nuevo en un momento.',
  },

  forWho: {
    title: 'Para quién es',
    intro: 'Esta clase es para ti si:',
    items: [
      'Escribes (o quieres escribir) y sientes que la cabeza ordena demasiado pronto lo que todavía no ha salido.',
      'Tienes una historia que vive en el cuerpo: un gesto heredado, el clima de una casa, un cansancio sin nombre.',
      'Quieres probar una práctica de escritura distinta, sin necesidad de experiencia previa.',
    ],
  },

  whatWeDo: {
    title: 'Qué vamos a hacer',
    items: [
      'Vamos a explorar qué significa escribir desde la cuerpa, desde las historias que viven dentro de ti.',
      'Una práctica en vivo donde escribes en el momento, desde la escucha plena.',
    ],
  },

  gift: {
    kicker: 'Descarga gratuita',
    title: 'Tu regalo',
    text: 'Al final de la clase podrás llevarte la guía "Escribir desde la cuerpa".',
  },

  needs: {
    title: 'Qué necesitas',
    text: 'Papel, bolígrafo y un rincón donde puedas moverte.',
  },

  bio: {
    title: 'Quién te acompaña',
    text: 'Yaknel Elorza confía en el poder de la escritura. Reactiva lenguas, cuenta las historias que pasan desapercibidas e imagina futuros alternativos. Es autora de Bruma, colaboró en la Porto Design Biennale ’21 y facilita talleres de escritura somática. Su escritura es un acto de autoría propia frente al lenguaje, la traducción y la identidad: una voz que se niega a ser traducida en los términos de alguien más.',
  },

  /** Vacío = no se muestra. Ejemplo: { quote: '…', author: 'M.' } */
  testimonial: null as { quote: string; author: string } | null,

  closing: {
    kicker: 'Masterclass gratuita · Viernes 15 de enero de 2027',
    title: 'Reserva tu lugar',
    note: 'El registro cierra el mismo día de la clase.',
  },

  /** Redes al pie de la página, en iconos. */
  socials: {
    title: 'Sigo Aquí',
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/yaknelelorza' },
      { label: 'Substack', href: 'https://yaknel.substack.com' },
    ],
  },

  photos: {
    hero: img('4.jpg', 'Yaknel con la cabeza hacia atrás sobre un fondo pintado de morado', '30% 50%'),
    gift: img(
      'regalo-escribir-desde-la-cuerpa.jpg',
      'Portada de la guía gratuita Escribir desde la cuerpa: un escaneo y cuatro movimientos para empezar a escribir',
    ),
    needs: img('escritura.jpg', 'Una mano escribiendo en un cuaderno sobre una mesa de madera'),
    bio: img('img_20210616_182151.jpg', 'Retrato de Yaknel Elorza'),
  },
}
