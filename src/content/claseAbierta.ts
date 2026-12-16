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
  kitFormId: '',

  kicker: 'Masterclass gratuita · En vivo',
  title: 'Escribir desde la cuerpa',
  lead: 'Una hora para dejar que la sensación llegue antes que la idea.',
  when: 'Viernes 15 de enero, en vivo por YouTube',

  times: [
    { place: 'España', time: '19:00' },
    { place: 'México y Centroamérica', time: '12:00' },
    { place: 'Colombia, Perú, Ecuador, Panamá, Cuba', time: '13:00' },
    { place: 'Venezuela, Puerto Rico, República Dominicana', time: '14:00' },
    { place: 'Argentina, Chile, Uruguay', time: '15:00' },
  ],

  form: {
    button: 'Reserva tu lugar',
    note: 'Te llegará un email para confirmar tu lugar. Revisa también spam o promociones.',
    recording:
      'Si no puedes venir en directo, apúntate igual: la grabación estará disponible 48 horas.',
    success: 'Casi está. Revisa tu correo y pulsa Confirmar mi lugar para recibir el link.',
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
      'Qué es escribir desde la cuerpa, desde tu historia y tu poética.',
      'Una práctica en vivo: escribes conmigo, en el momento. No se escucha, se siente.',
      'Te llevas una frase verdadera y un regalo: "Cartografía de una cuerpa: mapa para escribir desde la intuición", para seguir escribiendo en casa.',
    ],
  },

  needs: {
    title: 'Qué necesitas',
    text: 'Papel, bolígrafo y un rincón donde puedas moverte. Nada más.',
  },

  bio: {
    title: 'Quién te acompaña',
    text: 'Yaknel Elorza es escritora y poeta queer venezolana, con base en Berlín, y autora de Bruma. Lleva más de quince años practicando y enseñando Ashtanga yoga, meditación y movimiento somático, y guía el taller semanal de escritura creativa en español en The Poetry Project Berlin.',
  },

  /** Vacío = no se muestra. Ejemplo: { quote: '…', author: 'M.' } */
  testimonial: null as { quote: string; author: string } | null,

  closing: {
    title: 'Viernes 15 de enero',
    facts: '19:00 CET · 12:00 México · 13:00 Bogotá · 15:00 Buenos Aires · 60 minutos · Gratis',
    note: 'El registro cierra el mismo día de la clase.',
  },

  photos: {
    hero: img('4.jpg', 'Yaknel con la cabeza hacia atrás sobre un fondo pintado de morado', '36% 50%'),
    needs: img('escritura.jpg', 'Una mano escribiendo en un cuaderno sobre una mesa de madera'),
    bio: img('img_20210616_182151.jpg', 'Retrato de Yaknel Elorza'),
  },
}
