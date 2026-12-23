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
  title: 'Escribir desde la cuerpa.',
  lead: 'Herramientas para acceder a las historias desde la intuición.',
  when: 'Viernes 15 de enero de 2027',
  details: 'En vivo por YouTube · 60 minutos · Gratis · Grabación en diferido',
  times: [
    '19:00 Berlín · 12:00 México · 13:00 Bogotá y Lima',
    '14:00 Caracas, San Juan y Santo Domingo · 15:00 Buenos Aires y Santiago',
  ],

  form: {
    button: 'Reserva tu lugar',
    note: 'Te llegará un email para confirmar tu lugar. Revisa también spam o promociones.',
    success:
      '¡Ya casi estás dentro! Revisa tu correo y pulsa "Confirmar mi lugar" para recibir el enlace de la sesión. Si no lo ves, mira en spam o promociones.',
    error: 'No se pudo enviar. Inténtalo de nuevo en un momento.',
  },

  forWho: {
    title: 'Para quién es',
    items: [
      'Escribes, o tienes una pulsión por comenzar a escribir, y te cuesta conectar: sientes que la cabeza ordena demasiado pronto lo que todavía no ha salido, lo que existe dentro de ti.',
      'Hay una historia que vive en la cuerpa, que todavía no tiene nombre. Buscas darle espacio para que florezca, dentro de la calma, sin tener que contarlo todo.',
      'Estás buscando probar una práctica de escritura diferente: una herramienta que te permita experimentar y sentirte libre y cómoda.',
    ],
  },

  whatWeDo: {
    title: 'Qué vamos a hacer',
    items: [
      'Vamos a explorar qué significa escribir desde la cuerpa, desde las historias que viven dentro de ti, a través de la intuición.',
      'Una práctica en vivo en donde escribes en el momento, desde la escucha plena.',
    ],
  },

  gift: {
    kicker: 'Descarga gratuita',
    title: 'Tu regalo',
    text: 'Al final de la clase podrás llevarte la guía "Cartografía de una cuerpa: mapa para escribir desde la intuición".',
  },

  needs: {
    title: 'Qué necesitas',
    text: 'Papel, bolígrafo y un rincón donde puedas moverte.',
  },

  bio: {
    title: 'Quién te acompaña',
    text: 'Confío en el poder de la escritura. Cuento historias que pasan desapercibidas, imaginando futuros alternativos. Soy autora de Bruma, colaboré en la Porto Design Biennale 2021 y facilito talleres de escritura somática. Mi escritura es un acto de autoría propia frente al lenguaje, la traducción y la identidad. Escribo con más de quince años de experiencia en prácticas somáticas, movimiento, meditación y escritura intuitiva.',
  },

  /** Vacío = no se muestra. Ejemplo: { quote: '…', author: 'M.' } */
  testimonial: null as { quote: string; author: string } | null,

  closing: {
    kicker: 'Masterclass gratuita · Viernes 15 de enero de 2027',
    title: 'Reserva tu lugar',
    note: 'El registro cierra el mismo día de la clase.',
  },

  /** Redes al pie de la página, en iconos. */
  footerMotto: 'Tejiendo con hilos invisibles caminos mágicos',

  socials: {
    title: 'Sigo Aquí',
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/yaknelelorza' },
      { label: 'Substack', href: 'https://yaknel.substack.com' },
    ],
  },

  photos: {
    hero: img(
      'masterclass-hero.jpg',
      'Yaknel con la cabeza hacia atrás sobre un fondo pintado de morado',
      '30% 50%',
    ),
    gift: img(
      'regalo-cartografia-de-una-cuerpa.jpg',
      'Portada de la guía gratuita Cartografía de una cuerpa: un escaneo y cuatro movimientos para empezar a escribir',
    ),
    needs: img('escritura.jpg', 'Una mano escribiendo en un cuaderno sobre una mesa de madera'),
    bio: img('img_20210616_182151.jpg', 'Retrato de Yaknel Elorza'),
  },
}
